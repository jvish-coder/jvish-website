import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { COMPANY, OG_IMAGE_ALT, OG_IMAGE_PATH, SITE_URL } from "@/lib/site";
import "./globals.css";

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
    "Jvish is a Kuala Lumpur on-ground activation company: ideation, event management and in-house booth and stage fabrication, working directly with project owners and organisers across Malaysia.",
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
    <html lang="en-MY" className={`${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var h=new URLSearchParams(location.search).get("header");if(h==="stripe"||h==="yellow")document.documentElement.setAttribute("data-header",h)}catch(e){}',
          }}
        />
        {children}
      </body>
    </html>
  );
}
