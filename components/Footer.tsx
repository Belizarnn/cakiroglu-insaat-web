import Link from "next/link";
import { Container } from "./Container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200 bg-stone-50">
      <Container>
        <div className="py-12 md:py-16">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-900">
                Çakıroğlu İnşaat A.Ş.
              </h3>
              <p className="mt-3 text-sm text-stone-600">
                Kocaeli / Gölcük merkezli inşaat firmamız, konut, villa ve
                ticari projelerde 20 yılı aşkın deneyimle hizmet vermektedir.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-900">
                Hızlı Linkler
              </h3>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link
                    href="/hakkimizda"
                    className="text-sm text-stone-600 hover:text-amber-600"
                  >
                    Hakkımızda
                  </Link>
                </li>
                <li>
                  <Link
                    href="/hizmetler"
                    className="text-sm text-stone-600 hover:text-amber-600"
                  >
                    Hizmetler
                  </Link>
                </li>
                <li>
                  <Link
                    href="/projeler"
                    className="text-sm text-stone-600 hover:text-amber-600"
                  >
                    Projeler
                  </Link>
                </li>
                <li>
                  <Link
                    href="/iletisim"
                    className="text-sm text-stone-600 hover:text-amber-600"
                  >
                    İletişim
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-900">
                Konum
              </h3>
              <p className="mt-3 text-sm text-stone-600">
                Gölcük, Kocaeli
                <br />
                Türkiye
              </p>
            </div>
          </div>
          <div className="mt-12 border-t border-stone-200 pt-8">
            <p className="text-center text-sm text-stone-500">
              © {currentYear} Çakıroğlu İnşaat A.Ş. Tüm hakları saklıdır.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
