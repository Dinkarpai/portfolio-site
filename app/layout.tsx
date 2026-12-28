import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dinkar Pai | Level 2 IT Support & Operations",
  description: "Toronto-based IT operations professional with nearly four years of enterprise support experience, Microsoft Azure Fundamentals certification and postgraduate studies in Cloud Computing and Applied Artificial Intelligence.",
  icons: { icon: "/dp-favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}