import Link from "next/link";
import PageHead from "@/components/PageHead/PageHead";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap">
      <PageHead kicker="Error 404" title="Page not found.">
        This address doesn’t exist, or the page has moved.
      </PageHead>
      <p style={{ marginTop: 28 }}>
        <Link className="btn btn-sky" href="/">
          Back to Home
        </Link>
      </p>
    </div>
  );
}
