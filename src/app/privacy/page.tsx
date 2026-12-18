import type { Metadata } from "next";
import { privacyPolicy } from "@/content/legal";
import { LegalDocumentView } from "@/components/legal/legal-document";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Avanti Hub collects, uses, shares, and protects personal data, including data accessed through the Google Workspace integration.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalDocumentView document={privacyPolicy} href="/privacy" />
  );
}
