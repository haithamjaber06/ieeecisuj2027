export const SITE_NAME = "IEEE CIS UJ";

// Title, description and link preview (WhatsApp, Instagram) for one page.
export function pageMetadata({ title, description }) {
  return {
    title,
    description,
    openGraph: {
      title: title ? `${title} | ${SITE_NAME}` : SITE_NAME,
      description,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
    },
  };
}
