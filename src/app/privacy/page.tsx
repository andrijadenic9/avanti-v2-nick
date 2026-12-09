import type { Metadata } from "next";
import { privacyPolicy } from "@/content/legal";
import { PageTransition } from "@/components/layout/page-transition";
import { LegalDocumentView } from "@/components/legal/legal-document";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Avanti Hub collects, uses, shares, and protects personal data, including data accessed through the Google Workspace integration.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PageTransition>
      <LegalDocumentView document={privacyPolicy} href="/privacy" />
    </PageTransition>
  );
}
