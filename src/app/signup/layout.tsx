import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Create Your Free APIScout Account",
  description: "Sign up for a free APIScout account. Get 25 tokens every month, create API keys, and access all five products — no credit card required.",
  alternates: { canonical: "https://apiscout.net/signup" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
