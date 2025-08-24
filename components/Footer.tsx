import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="py-6 px-6 border-t mt-12">
      <div className="container mx-auto text-center text-muted-foreground">
        <div className="flex justify-center gap-6 mb-4">
          <Link href="/privacy" className="text-sm hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-sm hover:text-primary transition-colors">
            Terms of Service
          </Link>
        </div>
        <p className="text-sm">&copy; {new Date().getFullYear()} DevAgency. All rights reserved.</p>
      </div>
    </footer>
  );
}
