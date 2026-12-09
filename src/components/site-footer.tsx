import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[#172b46] px-5 py-9 text-center text-[#d9e0e7]">
      <Link href="/" aria-label="Home Logic Canada home" className="mx-auto inline-flex">
        <Image
          src="/images/home-logic-canada-logo-dark.png"
          alt=""
          width={476}
          height={296}
          className="h-[58px] w-auto"
        />
      </Link>
      <p className="mt-2 text-sm">Independent information for Canadian households.</p>
      <nav aria-label="Footer" className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
        <Link className="py-2 hover:text-white" href="/about">About</Link>
        <Link className="py-2 hover:text-white" href="/editorial-policy">Editorial Policy</Link>
        <Link className="py-2 hover:text-white" href="/contact">Contact</Link>
        <Link className="py-2 hover:text-white" href="/resources">Resources</Link>
        <Link className="py-2 hover:text-white" href="/privacy-policy">Privacy Policy</Link>
        <Link className="py-2 hover:text-white" href="/cookie-policy">Cookie Policy</Link>
        <Link className="py-2 hover:text-white" href="/terms">Terms of Use</Link>
        <Link className="py-2 hover:text-white" href="/disclaimer">Disclaimer</Link>
      </nav>
      <p className="mt-6 text-xs text-[#c1cbd4]">© {new Date().getFullYear()} Home Logic. All rights reserved.</p>
    </footer>
  );
}
