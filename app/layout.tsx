import type { Metadata } from "next";
import "@/app/globals.css";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Aavash Bhattarai | AI Engineer",
  description:
    "AI engineer who builds production agentic systems and deploys them with clients: LLM agents, RAG, and evaluations in Python and TypeScript, shipped on AWS and Azure with Kubernetes and Terraform."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
