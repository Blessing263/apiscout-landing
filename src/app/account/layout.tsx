import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Your Account",
  description: "Manage your APIScout account — view your plan, token balance, API keys, and billing settings.",
  alternates: { canonical: "https://apiscout.net/account" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
