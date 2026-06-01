import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "API Playground — Test Endpoints Live",
  description: "Interactive API playground. Test any APIScout endpoint with your API key — no setup required.",
  alternates: { canonical: "https://apiscout.net/playground" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
