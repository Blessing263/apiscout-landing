import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Sign In to Your APIScout Account",
  description: "Sign in to your APIScout account to manage API keys, view your token balance, and access your billing.",
  alternates: { canonical: "https://apiscout.net/login" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
