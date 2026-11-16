import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[#172b46] px-5 py-9 text-center text-[#d9e0e7]">
      <Link href="/" aria-label="Home Logic home" className="text-lg font-extrabold text-white">
        HOME<span className="text-[#d6b47e]">LOGIC</span>
      </Link>
      <p className="mt-2 text-sm">Independent information for Canadian households.</p>
      <nav aria-label="Footer" className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
        <Link className="py-2 hover:text-white" href="/about">About</Link>
        <Link className="py-2 hover:text-white" href="/contact">Contact</Link>
        <Link className="py-2 hover:text-white" href="/resources">Resources</Link>
        <Link className="py-2 hover:text-white" href="/privacy-policy">Privacy Policy</Link>
        <Link className="py-2 hover:text-white" href="/terms">Terms</Link>
        <Link className="py-2 hover:text-white" href="/disclaimer">Disclaimer</Link>
      </nav>
      <p className="mt-6 text-xs text-[#c1cbd4]">© {new Date().getFullYear()} Home Logic. All rights reserved.</p>
    </footer>
  );
}
