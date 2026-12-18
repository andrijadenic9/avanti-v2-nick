import type { Metadata } from "next";
import { getStartedPage } from "@/content/forms";
import { contactEmail } from "@/config/site";
import { GetStartedForm } from "@/components/forms/get-started-form";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Get Started",
  description:
    "Tell us about your trucking company and we’ll set up your Avanti Hub workspace: one sign-in for every app, access control, and your office team in one place.",
  alternates: { canonical: "/get-started" },
};

/* /get-started: one centered column, the same calm style as the rest. A quiet
   email line sits under the form card (it stays after a mock submit too). */
export default function GetStartedPage() {
  return (
    <section aria-labelledby="get-started-title" className="pt-16 pb-24 sm:pt-24 md:pb-32">
      <Container className="max-w-[37rem]">
        <header className="text-center">
          <h1 id="get-started-title" className="fade-up text-title text-balance">
            {getStartedPage.title}
          </h1>
          <p
            className="fade-up mt-4 text-lead text-balance text-ink-2"
            style={{ animationDelay: "80ms" }}
          >
            {getStartedPage.description}
          </p>
        </header>
        <div
          className="fade-up mt-10 rounded-card bg-surface p-6 sm:p-10"
          style={{ animationDelay: "160ms" }}
        >
          <GetStartedForm />
        </div>
        <p
          className="fade-up mt-8 text-center text-pretty text-ink-2"
          style={{ animationDelay: "240ms" }}
        >
          {getStartedPage.contact.before}{" "}
          <a
            href={`mailto:${contactEmail}`}
            className="text-link decoration-1 underline-offset-4 hover:underline"
          >
            {contactEmail}
          </a>
          {getStartedPage.contact.after}
        </p>
      </Container>
    </section>
  );
}
