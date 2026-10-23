import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "TripGo — Go somewhere good", template: "%s | TripGo" },
  description: "Find inspiration for your next trip with TripGo. Explore sample flights, stays and destinations.",
  openGraph: { title: "TripGo — Go somewhere good", description: "Find inspiration for your next trip.", siteName: "TripGo", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
