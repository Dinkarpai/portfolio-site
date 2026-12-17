import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dinkar Pai | Level 2 IT Support & Operations",
  description:
  "Toronto-based Level 2 IT support professional with nearly four years supporting Orange Business Services customers. Experienced in ServiceNow incident management, SolarWinds monitoring, and troubleshooting Microsoft Teams Phone and Cisco VoIP.",
  icons: {
    icon: "/dp-favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}