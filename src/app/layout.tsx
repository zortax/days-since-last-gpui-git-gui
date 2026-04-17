import type { Metadata } from "next";
import { Space_Mono } from "next/font/google";
import "./global.css";

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Days Since Last GPUI Git GUI",
  description:
    "Tracking the relentless tide of Git GUIs built with Zed's GPUI framework.",
  openGraph: {
    title: "Days Since Last GPUI Git GUI",
    description:
      "Tracking the relentless tide of Git GUIs built with Zed's GPUI framework.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceMono.className} bg-neutral-950 text-neutral-100 min-h-screen antialiased`}
      >
        <main className="flex flex-col items-center">{children}</main>
        <footer className="text-center text-neutral-700 text-xs py-8">
          A community shitpost. Not affiliated with Zed.
        </footer>
      </body>
    </html>
  );
}
