import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "News Blog",
  description: "News reader with local slugs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="min-h-screen text-gray-900">
        <div className="border-b border-gray-200 bg-white">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4">
            <div className="font-semibold">News Blog</div>
            <div className="text-xs text-gray-500">Next.js 16 + Tailwind</div>
          </div>
        </div>

        {children}

        <div className="mt-10 border-t border-gray-200 bg-white">
          <div className="mx-auto w-full max-w-5xl px-4 py-6 text-sm text-gray-500">
            © {new Date().getFullYear()} News Blog
          </div>
        </div>
      </body>
    </html>
  );
}
