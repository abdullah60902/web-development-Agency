import Link from 'next/link';

export default function Header() {
  return (
    <header className="py-4 px-6 border-b sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          DevAgency
        </Link>
        <nav className="hidden md:flex gap-6">
          <Link href="/services" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Services
          </Link>
          <Link href="/portfolio" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Portfolio
          </Link>
          <Link href="/careers" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Careers
          </Link>
          <Link href="/about" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            About
          </Link>
          <Link href="/contact" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
