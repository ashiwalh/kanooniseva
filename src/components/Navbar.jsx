"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-[#0A1628] border-b border-yellow-500 sticky top-0 z-50">
      
      {/* LOGO */}
      <h1 className="text-2xl font-bold text-white">
        Kanoon<span className="text-yellow-400">ISeva</span>
      </h1>

      {/* LINKS */}
      <div className="hidden md:flex gap-6 text-sm text-gray-300">
        <Link href="/" className="hover:text-yellow-400">Home</Link>
        <Link href="/documents" className="hover:text-yellow-400">Documents</Link>
        <Link href="/verify" className="hover:text-yellow-400">Verify</Link>
        <Link href="/ai" className="hover:text-yellow-400">AI</Link>
        <Link href="/locations" className="hover:text-yellow-400">Near Me</Link>
      </div>

      {/* CTA */}
      <button className="bg-yellow-400 text-black px-4 py-2 rounded-md font-semibold hover:scale-105 transition">
        Order Now
      </button>
    </nav>
  );
}