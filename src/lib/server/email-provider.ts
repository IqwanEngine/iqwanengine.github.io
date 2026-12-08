import { randomBytes } from "node:crypto";
import type { SupportedLocale } from "@/types/project";
import type {
  AdminAlertReason,
  AdminAlertRecord,
  AdminAlertSeverity,
  ResumeDeliveryMode,
} from "@/types/resume-request";
import type { PrivateResumePdfArtifact } from "./resume-storage";
import { assertServerOnlyRuntime } from "./runtime-guard";

assertServerOnlyRuntime("email-provider");

export interface SendVerificationEmailInput {
  requestId: string;
  toEmail: string;
  recipientName: string;
  otpCode: string;
  expiresAtIso: string;
  locale: SupportedLocale;
  idempotencyKey: string;
}

export interface SendExecutiveBriefEmailInput {
  requestId: string;
  toEmail: string;
  recipientName: string;
  locale: SupportedLocale;
  idempotencyKey: string;
  pdfArtifact: PrivateResumePdfArtifact;
}

export interface EmailProviderDispatchResult {
  accepted: boolean;
  providerMessageId: string;
  mode: ResumeDeliveryMode;
  idempotentReplay: boolean;
}

export interface MockDispatchedEmailSummary {
  kind: "verification" | "executive_brief";
  requestId: string;
  toEmail: string;
  idempotencyKey: string;
  providerMessageId: string;
  dispatchedAt: string;
  attachmentFilename?: string;
  attachmentBytes?: number;
  /**
   * Stored only in the in-memory test/mock outbox so unit tests can assert
   * OTP issuance and single-use rotation without logging plaintext OTPs to stdout.
   */
  mockOtpForTestInspectionOnly?: string;
}

export interface MockEmailProviderBehavior {
  failVerificationEmail?: boolean;
  failExecutiveBriefDelivery?: boolean;
  failureMessage?: string;
}

export interface TransactionalEmailAdapter {
  getMode(): ResumeDeliveryMode;
  sendVerificationEmail(
    input: SendVerificationEmailInput,
  ): Promise<EmailProviderDispatchResult>;
  sendExecutiveBriefEmail(
    input: SendExecutiveBriefEmailInput,
  ): Promise<EmailProviderDispatchResult>;
  sendAdminAlert(input: {
    requestId: string;
    reason: AdminAlertReason;
    severity: AdminAlertSeverity;
    message: string;
    metadata?: Record<string, string | number | boolean | null>;
  }): Promise<AdminAlertRecord>;
}

export function isEmailProviderConfigured(): boolean {
  return Boolean(
    process.env.RESUME_EMAIL_PROVIDER_API_KEY?.trim() &&
    process.env.RESUME_EMAIL_FROM?.trim(),
  );
}

let mockBehavior: MockEmailProviderBehavior = {};
const mockDispatchedEmails: MockDispatchedEmailSummary[] = [];
const mockIdempotencyRegistry = new Map<string, string>();
const mockAdminAlerts: AdminAlertRecord[] = [];

export function setMockEmailProviderBehavior(
  behavior: MockEmailProviderBehavior,
): void {
  mockBehavior = { ...behavior };
}

export function getMockDispatchedEmails(): ReadonlyArray<MockDispatchedEmailSummary> {
  return [...mockDispatchedEmails];
}

export function getMockAdminAlerts(): ReadonlyArray<AdminAlertRecord> {
  return [...mockAdminAlerts];
}

export function resetMockEmailProvider(): void {
  mockBehavior = {};
  mockDispatchedEmails.length = 0;
  mockIdempotencyRegistry.clear();
  mockAdminAlerts.length = 0;
  activeEmailAdapter = new DefaultTransactionalEmailAdapter();
}

class DefaultTransactionalEmailAdapter implements TransactionalEmailAdapter {
  getMode(): ResumeDeliveryMode {
    return isEmailProviderConfigured() ? "configured" : "mock";
  }

  async sendVerificationEmail(
    input: SendVerificationEmailInput,
  ): Promise<EmailProviderDispatchResult> {
    const existingMessageId = mockIdempotencyRegistry.get(input.idempotencyKey);
    if (existingMessageId) {
      return {
        accepted: true,
        providerMessageId: existingMessageId,
        mode: this.getMode(),
        idempotentReplay: true,
      };
    }

    if (mockBehavior.failVerificationEmail) {
      throw new Error(
        mockBehavior.failureMessage ||
          "Transactional email provider failed to accept verification email",
      );
    }

    if (!isEmailProviderConfigured()) {
      const providerMessageId = `mock_verif_${randomBytes(8).toString("hex")}`;
      mockIdempotencyRegistry.set(input.idempotencyKey, providerMessageId);
      mockDispatchedEmails.push({
        kind: "verification",
        requestId: input.requestId,
        toEmail: input.toEmail,
        idempotencyKey: input.idempotencyKey,
        providerMessageId,
        dispatchedAt: new Date().toISOString(),
        mockOtpForTestInspectionOnly: input.otpCode,
      });

      return {
        accepted: true,
        providerMessageId,
        mode: "mock",
        idempotentReplay: false,
      };
    }

    // Configured provider adapter (Resend-compatible HTTPS REST API contract)
    const apiKey = process.env.RESUME_EMAIL_PROVIDER_API_KEY!.trim();
    const fromAddress = process.env.RESUME_EMAIL_FROM!.trim();
    const subject =
      input.locale === "ms"
        ? "Kod Pengesahan Profil Eksekutif — HAIRUL IQWAN // I.E"
        : "Executive Brief Verification Code — HAIRUL IQWAN // I.E";

    const textBody =
      input.locale === "ms"
        ? `Salam ${input.recipientName},\n\nKod pengesahan sekali guna anda untuk permintaan Profil Eksekutif ialah: ${input.otpCode}\nKod ini sah sehingga ${input.expiresAtIso}.\n\nSelepas pengesahan, Profil Eksekutif akan dihantar dalam tempoh 24 jam.`
        : `Hello ${input.recipientName},\n\nYour single-use verification code for the Executive Brief request is: ${input.otpCode}\nThis code expires at ${input.expiresAtIso}.\n\nOnce verified, your Executive Brief PDF will be sent within 24 hours.`;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": input.idempotencyKey,
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [input.toEmail],
        subject,
        text: textBody,
      }),
    });

    if (!response.ok) {
      throw new Error(
        `Verification email provider returned HTTP ${response.status}`,
      );
    }

    const payload = (await response.json()) as { id?: string };
    const providerMessageId =
      payload.id || `prov_verif_${randomBytes(8).toString("hex")}`;
    mockIdempotencyRegistry.set(input.idempotencyKey, providerMessageId);

    return {
      accepted: true,
      providerMessageId,
      mode: "configured",
      idempotentReplay: false,
    };
  }

  async sendExecutiveBriefEmail(
    input: SendExecutiveBriefEmailInput,
  ): Promise<EmailProviderDispatchResult> {
    const existingMessageId = mockIdempotencyRegistry.get(input.idempotencyKey);
    if (existingMessageId) {
      return {
        accepted: true,
        providerMessageId: existingMessageId,
        mode: this.getMode(),
        idempotentReplay: true,
      };
    }

    if (mockBehavior.failExecutiveBriefDelivery) {
      throw new Error(
        mockBehavior.failureMessage ||
          "Transactional email provider failed to accept Executive Brief PDF email",
      );
    }

    if (!isEmailProviderConfigured()) {
      const providerMessageId = `mock_pdf_${randomBytes(8).toString("hex")}`;
      mockIdempotencyRegistry.set(input.idempotencyKey, providerMessageId);
      mockDispatchedEmails.push({
        kind: "executive_brief",
        requestId: input.requestId,
        toEmail: input.toEmail,
        idempotencyKey: input.idempotencyKey,
        providerMessageId,
        dispatchedAt: new Date().toISOString(),
        attachmentFilename: input.pdfArtifact.filename,
        attachmentBytes: input.pdfArtifact.byteLength,
      });

      return {
        accepted: true,
        providerMessageId,
        mode: "mock",
        idempotentReplay: false,
      };
    }

    const apiKey = process.env.RESUME_EMAIL_PROVIDER_API_KEY!.trim();
    const fromAddress = process.env.RESUME_EMAIL_FROM!.trim();
    const subject =
      input.locale === "ms"
        ? "Profil Eksekutif — HAIRUL IQWAN // I.E"
        : "Executive Brief — HAIRUL IQWAN // I.E";

    const textBody =
      input.locale === "ms"
        ? `Salam ${input.recipientName},\n\nTerima kasih kerana mengesahkan alamat emel anda. Dilampirkan ialah dokumen Profil Eksekutif (Executive Brief) yang anda minta.`
        : `Hello ${input.recipientName},\n\nThank you for verifying your email address. Attached is the Executive Brief PDF you requested.`;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": input.idempotencyKey,
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [input.toEmail],
        subject,
        text: textBody,
        attachments: [
          {
            filename: input.pdfArtifact.filename,
            content: input.pdfArtifact.contentBase64,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(
        `Executive Brief email provider returned HTTP ${response.status}`,
      );
    }

    const payload = (await response.json()) as { id?: string };
    const providerMessageId =
      payload.id || `prov_pdf_${randomBytes(8).toString("hex")}`;
    mockIdempotencyRegistry.set(input.idempotencyKey, providerMessageId);

    return {
      accepted: true,
      providerMessageId,
      mode: "configured",
      idempotentReplay: false,
    };
  }

  async sendAdminAlert(input: {
    requestId: string;
    reason: AdminAlertReason;
    severity: AdminAlertSeverity;
    message: string;
    metadata?: Record<string, string | number | boolean | null>;
  }): Promise<AdminAlertRecord> {
    const alert: AdminAlertRecord = {
      alert_id: `alert_${randomBytes(8).toString("hex")}`,
      request_id: input.requestId,
      reason: input.reason,
      severity: input.severity,
      message: input.message,
      created_at: new Date().toISOString(),
      metadata: input.metadata,
    };

    mockAdminAlerts.push(alert);
    return alert;
  }
}

let activeEmailAdapter: TransactionalEmailAdapter =
  new DefaultTransactionalEmailAdapter();

export function getTransactionalEmailAdapter(): TransactionalEmailAdapter {
  return activeEmailAdapter;
}

export function setTransactionalEmailAdapter(
  adapter: TransactionalEmailAdapter,
): void {
  activeEmailAdapter = adapter;
}
