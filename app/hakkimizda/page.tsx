import { Container } from "@/components/Container";

export const metadata = {
  title: "Hakkımızda",
  description:
    "Çakıroğlu İnşaat A.Ş. olarak Kocaeli ve Gölcük bölgesinde 20 yılı aşkın deneyimle inşaat sektöründe hizmet vermekteyiz.",
  openGraph: {
    title: "Hakkımızda | Çakıroğlu İnşaat A.Ş.",
    description:
      "Kocaeli / Gölcük merkezli inşaat firmamızın hikayesi ve misyonu.",
  },
};

export default function HakkimizdaPage() {
  return (
    <div className="py-16">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-stone-900">Hakkımızda</h1>
          <p className="mt-4 text-lg text-stone-600">
            Çakıroğlu İnşaat A.Ş. olarak Kocaeli ve Gölcük bölgesinde faaliyet gösteren,
            konut, villa ve ticari projelerde uzman kadrosuyla hizmet veren bir inşaat
            firmasıyız.
          </p>

          <div className="mt-12 space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-stone-900">Vizyonumuz</h2>
              <p className="mt-3 text-stone-600">
                Müşterilerimizin hayallerini en kaliteli malzeme ve işçilik standartlarıyla
                gerçeğe dönüştürmek. Bölgemizin en güvenilir inşaat firması olmak.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-stone-900">Misyonumuz</h2>
              <p className="mt-3 text-stone-600">
                Zamanında teslimat, şeffaf süreç yönetimi ve müşteri memnuniyetini
                ön planda tutarak, her projede kaliteyi garanti altına almak.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-stone-900">Değerlerimiz</h2>
              <ul className="mt-3 list-inside list-disc space-y-2 text-stone-600">
                <li>Kalite ve güvenilirlik</li>
                <li>Zamanında teslimat</li>
                <li>Müşteri odaklı yaklaşım</li>
                <li>Deneyimli ve uzman kadro</li>
                <li>Çevre ve güvenlik standartlarına uyum</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-stone-900">Konumumuz</h2>
              <p className="mt-3 text-stone-600">
                Merkezimiz Kocaeli ili Gölcük ilçesindedir. Bölgeye yakınlığımız sayesinde
                projelerimizi etkin şekilde yönetiyor ve müşterilerimizle sürekli iletişim
                halinde oluyoruz.
              </p>
            </section>
          </div>
        </div>
      </Container>
    </div>
  );
}
