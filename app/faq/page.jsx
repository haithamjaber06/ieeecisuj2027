import PageHead from "@/components/PageHead/PageHead";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "FAQ",
  description: "Answers to the questions students ask most about IEEE CIS UJ.",
});

export default function FaqPage() {
  return (
    <div className="wrap">
      <PageHead kicker="Support channel" title="Got questions?" />
      <p>This page is being built.</p>
    </div>
  );
}
