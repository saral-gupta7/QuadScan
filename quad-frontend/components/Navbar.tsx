import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="w-full border-b border-neutral-800">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-sm font-medium">
          QuadScan
        </Link>

        <div className="flex items-center gap-4 text-sm text-neutral-400">
          <Link href="/scan">Scan</Link>
          <Link href="/docs">Docs</Link>
          <Link href="/status">Status</Link>
          <Link href="/results">Results</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
