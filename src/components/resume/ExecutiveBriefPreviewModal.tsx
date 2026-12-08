"use client";

import {
  ResumeRequestModal,
  type ResumeRequestModalProps,
} from "./ResumeRequestModal";

export type ExecutiveBriefPreviewModalProps = ResumeRequestModalProps;

export function ExecutiveBriefPreviewModal(
  props: ExecutiveBriefPreviewModalProps,
) {
  return <ResumeRequestModal {...props} />;
}
