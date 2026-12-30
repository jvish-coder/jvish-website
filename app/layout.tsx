import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import { BackgroundVariant } from "@/components/BackgroundVariant";
import { COMPANY, OG_IMAGE_ALT, OG_IMAGE_PATH, SITE_URL } from "@/lib/site";
import "./globals.css";

const defaultBackground =
  process.env.NEXT_PUBLIC_BG_VARIANT === "clean" ? "clean" : "tone";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jvish Sdn Bhd — Event Management & Brand Activation Malaysia",
    template: "%s · Jvish Sdn Bhd",
  },
  description:
    "Jvish Sdn Bhd is Malaysia's event management and brand activation partner. We plan, fabricate, and run roadshows, launches, walkathons, and corporate experiences.",
  applicationName: COMPANY.legalName,
  authors: [{ name: COMPANY.legalName }],
  alternates: {
    canonical: SITE_URL,
    languages: {
      "en-MY": SITE_URL,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_MY",
    siteName: COMPANY.legalName,
    images: [{ url: OG_IMAGE_PATH, width: 1200, height: 630, alt: OG_IMAGE_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE_PATH],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-MY"
      className={`${montserrat.variable} h-full antialiased`}
      data-bg={defaultBackground}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <Script id="bg-variant" strategy="beforeInteractive">{`
          (function () {
            try {
              var params = new URLSearchParams(location.search);
              var bg = (params.get("bg") || "").toLowerCase();
              var variant = bg === "clean" || bg === "b" ? "clean" : bg === "tone" || bg === "a" ? "tone" : null;
              if (!variant) {
                var stored = sessionStorage.getItem("jvish-bg");
                if (stored === "clean" || stored === "tone") variant = stored;
              }
              if (!variant) variant = ${JSON.stringify(defaultBackground)};
              document.documentElement.setAttribute("data-bg", variant);
              sessionStorage.setItem("jvish-bg", variant);
            } catch (e) {}
          })();
        `}</Script>
        <BackgroundVariant />
        {children}
      </body>
    </html>
  );
}
