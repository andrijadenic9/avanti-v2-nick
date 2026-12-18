import type { Metadata } from "next";
import { termsOfService } from "@/content/legal";
import { LegalDocumentView } from "@/components/legal/legal-document";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of the Avanti Hub website, applications, and services, including the Google Workspace integration.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalDocumentView document={termsOfService} href="/terms" />
  );
}
