import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FitLife",
  description: "Transform your body and mind with FitLife Gym & Fitness Club",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <header className="p-6 bg-gradient-to-r from-red-800 to-black text-white flex justify-between items-center shadow-md">
          <h1 className="text-2xl font-bold">💪 FitLife</h1>
          <nav className="space-x-6 font-medium">
            <a href="/" className="hover:text-yellow-400">Home</a>
            <a href="/about" className="hover:text-yellow-400">About</a>
            <a href="/contact" className="hover:text-yellow-400">Contact</a>
          </nav>
        </header>
        <main className="p-8">{children}</main>
        <footer className="p-4 bg-black text-center text-white mt-8">
          © 2025 FitLife | Push Your Limits
        </footer>
      </body>
    </html>
  );
}
