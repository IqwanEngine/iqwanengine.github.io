import type { ResumeDeliveryMode } from "@/types/resume-request";
import { assertServerOnlyRuntime } from "./runtime-guard";

assertServerOnlyRuntime("resume-storage");

export interface PrivateResumePdfArtifact {
  filename: string;
  contentType: "application/pdf";
  byteLength: number;
  contentBase64: string;
  storageBucket: string;
  storageObjectKey: string;
  mode: ResumeDeliveryMode;
}

export interface ResumeStorageAdapter {
  getMode(): ResumeDeliveryMode;
  retrieveExecutiveBriefPdf(): Promise<PrivateResumePdfArtifact>;
}

const SYNTHETIC_MOCK_PDF_TEXT = [
  "%PDF-1.4",
  "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
  "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
  "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] >> endobj",
  "xref",
  "0 4",
  "0000000000 65535 f ",
  "trailer << /Root 1 0 R /Size 4 >>",
  "%%EOF",
].join("\n");

let mockStorageFailureReason: string | null = null;

export function setMockResumeStorageFailure(reason: string | null): void {
  mockStorageFailureReason = reason;
}

export function isPrivateResumeStorageConfigured(): boolean {
  return Boolean(
    process.env.SUPABASE_URL?.trim() &&
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() &&
    process.env.RESUME_STORAGE_BUCKET?.trim() &&
    process.env.RESUME_STORAGE_OBJECT_KEY?.trim(),
  );
}

class DefaultResumeStorageAdapter implements ResumeStorageAdapter {
  getMode(): ResumeDeliveryMode {
    return isPrivateResumeStorageConfigured() ? "configured" : "mock";
  }

  async retrieveExecutiveBriefPdf(): Promise<PrivateResumePdfArtifact> {
    if (mockStorageFailureReason) {
      throw new Error(mockStorageFailureReason);
    }

    const bucket =
      process.env.RESUME_STORAGE_BUCKET?.trim() || "private-executive-brief";
    const objectKey =
      process.env.RESUME_STORAGE_OBJECT_KEY?.trim() || "executive-brief.pdf";

    if (!isPrivateResumeStorageConfigured()) {
      const buffer = Buffer.from(SYNTHETIC_MOCK_PDF_TEXT, "utf8");
      return {
        filename: "Hairul-Iqwan-Executive-Brief.pdf",
        contentType: "application/pdf",
        byteLength: buffer.byteLength,
        contentBase64: buffer.toString("base64"),
        storageBucket: bucket,
        storageObjectKey: objectKey,
        mode: "mock",
      };
    }

    const supabaseUrl = process.env.SUPABASE_URL!.trim().replace(/\/+$/, "");
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!.trim();
    const privateEndpoint = `${supabaseUrl}/storage/v1/object/${encodeURIComponent(
      bucket,
    )}/${objectKey
      .split("/")
      .map((part) => encodeURIComponent(part))
      .join("/")}`;

    const response = await fetch(privateEndpoint, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${serviceRoleKey}`,
        apikey: serviceRoleKey,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(
        `Private storage retrieval failed with HTTP ${response.status}`,
      );
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    return {
      filename: "Hairul-Iqwan-Executive-Brief.pdf",
      contentType: "application/pdf",
      byteLength: buffer.byteLength,
      contentBase64: buffer.toString("base64"),
      storageBucket: bucket,
      storageObjectKey: objectKey,
      mode: "configured",
    };
  }
}

let activeStorageAdapter: ResumeStorageAdapter =
  new DefaultResumeStorageAdapter();

export function getResumeStorageAdapter(): ResumeStorageAdapter {
  return activeStorageAdapter;
}

export function setResumeStorageAdapter(adapter: ResumeStorageAdapter): void {
  activeStorageAdapter = adapter;
}

export function resetResumeStorageAdapter(): void {
  mockStorageFailureReason = null;
  activeStorageAdapter = new DefaultResumeStorageAdapter();
}
