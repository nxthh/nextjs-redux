import Link from "next/link";

const links = [
  { href: "/rtk/products", label: "Products" },
  { href: "/cart", label: "Cart" },
  { href: "/table", label: "Table" },
];

export default function Navbar() {
  return (
    <header className="border-b bg-background">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Redux Store
        </Link>
        <ul className="flex flex-wrap items-center gap-1">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
