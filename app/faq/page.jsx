import FaqList from "@/components/FaqList/FaqList";
import PageHead from "@/components/PageHead/PageHead";
import { faq, site } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "FAQ",
  description: "Answers to the questions students ask most about IEEE CIS UJ.",
});

export default function FaqPage() {
  return (
    <div className="wrap">
      <PageHead kicker="Support channel" title="Got questions?">
        The things students ask us most. Can’t find yours? Email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </PageHead>
      <FaqList items={faq} />
    </div>
  );
}
