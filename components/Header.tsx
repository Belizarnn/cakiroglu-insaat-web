import Link from "next/link";
import { Container } from "./Container";

const navLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/projeler", label: "Projeler" },
  { href: "/iletisim", label: "İletişim" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <Container>
        <nav className="flex h-16 items-center justify-between gap-8">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-stone-900"
          >
            Çakıroğlu İnşaat A.Ş.
          </Link>
          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-stone-600 transition-colors hover:text-amber-600"
              >
                {link.label}
              </Link>
            ))}
          </div>
          {/* Mobile menu placeholder - can be enhanced later */}
          <div className="flex md:hidden">
            <Link href="/" className="text-sm font-medium text-stone-600">
              Menü
            </Link>
          </div>
        </nav>
      </Container>
    </header>
  );
}
