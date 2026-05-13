import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Restorant",
  description: "Fine Dining Experience",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
