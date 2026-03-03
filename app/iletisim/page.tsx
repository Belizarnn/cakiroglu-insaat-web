import { Container } from "@/components/Container";
import { ContactForm } from "@/components/ContactForm";

export const metadata = {
  title: "İletişim",
  description:
    "Çakıroğlu İnşaat A.Ş. ile iletişime geçin. Projeleriniz için ücretsiz danışmanlık.",
  openGraph: {
    title: "İletişim | Çakıroğlu İnşaat A.Ş.",
  },
};

export default function IletisimPage() {
  return (
    <div className="py-16">
      <Container>
        <div className="mx-auto max-w-2xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-stone-900">İletişim</h1>
            <p className="mt-4 text-stone-600">
              Projeleriniz hakkında bize ulaşın. En kısa sürede size dönüş yapacağız.
            </p>
          </div>
          <div className="mt-12">
            <ContactForm />
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2">
            <div className="rounded-xl border border-stone-200 bg-white p-6">
              <h3 className="font-semibold text-stone-900">Adres</h3>
              <p className="mt-2 text-stone-600">Gölcük, Kocaeli, Türkiye</p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-6">
              <h3 className="font-semibold text-stone-900">Bilgi</h3>
              <p className="mt-2 text-stone-600">
                Form üzerinden mesaj göndererek bize ulaşabilirsiniz.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
