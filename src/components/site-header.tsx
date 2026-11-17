import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header border-b border-[#e8e5df] bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 md:px-8">
        <Link href="/" aria-label="Home Logic home" className="text-2xl font-extrabold tracking-tight text-[#172b46]">
          HOME<span className="text-[#8e6938]">LOGIC</span>
        </Link>
        <nav aria-label="Main navigation" className="order-last flex w-full flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#ece9e3] pt-2 text-sm font-medium text-[#46515c] md:order-none md:w-auto md:gap-x-5 md:border-0 md:pt-0">
          <Link href="/" className="py-3 hover:text-[#172b46]">Home</Link>
          <Link href="/#categories" className="py-3 hover:text-[#172b46]">Categories</Link>
          <Link href="/#latest" className="py-3 hover:text-[#172b46]">Latest guides</Link>
          <Link href="/resources" className="py-3 hover:text-[#172b46]">Resources</Link>
          <Link href="/about" className="py-3 hover:text-[#172b46]">About</Link>
        </nav>
        <Link href="/search" className="motion-button rounded-md bg-[#172b46] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#294765]">Search guides</Link>
      </div>
    </header>
  );
}
