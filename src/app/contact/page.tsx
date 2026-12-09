import type { Metadata } from "next";
import { contactPage } from "@/content/forms";
import { ContactExperience } from "@/components/forms/contact-experience";
import { FormSplitLayout } from "@/components/forms/form-split-layout";
import { PageTransition } from "@/components/layout/page-transition";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Questions about connecting custom or internal applications via OAuth 2.0 or SAML, rolling out across multiple locations, or migrating from disconnected tools? Our team is here to help.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageTransition>
      <FormSplitLayout
        eyebrow={contactPage.eyebrow}
        title={contactPage.title}
        description={contactPage.description}
      >
        {/* Help cards (left) and form (right) share state: a card pre-selects the Inquiry Type. */}
        <ContactExperience />
      </FormSplitLayout>
    </PageTransition>
  );
}
