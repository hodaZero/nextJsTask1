import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "My Next.js Assignment",
  description: "Next.js Assignment by Hoda Sharawy",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gradient-to-br from-red-100 to-red-50">
        {/* NavBar */}
        <nav className="bg-black text-white p-5 flex justify-between items-center shadow-md">
          <h1 className="font-extrabold text-2xl tracking-wide">My Website</h1>
          <div className="space-x-6 text-lg">
            <Link href="/" className="hover:text-red-400 transition duration-300">Home</Link>
            <Link href="/about" className="hover:text-red-400 transition duration-300">About</Link>
            <Link href="/services" className="hover:text-red-400 transition duration-300">Services</Link>
            <Link href="/contact" className="hover:text-red-400 transition duration-300">Contact</Link>
            <Link href="/blog" className="hover:text-red-400 transition duration-300">Blog</Link>
            <Link href="/weather" className="hover:text-red-400 transition duration-300">Weather</Link>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow p-10">{children}</main>

        {/* Footer */}
        <footer className="bg-black text-white text-center p-4 mt-10 shadow-inner">
          <p className="font-medium">
            © 2025 Hoda Sharawy — All Rights Reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}
