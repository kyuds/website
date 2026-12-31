import { Entry, Page, Section } from "@/components/page";
import { cv } from "@/content/cv";

export const metadata = { title: "CV" };

export default function CV() {
  return (
    <Page title="CV">
      {cv.map(({ heading, entries }) => (
        <Section key={heading} heading={heading} spacing="space-y-2.5">
          {entries.map((entry) => (
            <Entry key={entry.title} {...entry} />
          ))}
        </Section>
      ))}
    </Page>
  );
}
