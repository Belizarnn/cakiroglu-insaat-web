import { PrismaClient, ProjectType, ProjectStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("Admin123!", 10);

  await prisma.user.upsert({
    where: { email: "admin@cakiroglu.com" },
    update: { password: hashedPassword },
    create: {
      email: "admin@cakiroglu.com",
      name: "Admin",
      password: hashedPassword,
    },
  });

  const projectData = [
    {
      title: "Merkez Konut Projesi",
      slug: "merkez-konut-projesi",
      summary: "Gölcük merkezde 24 daireli modern konut projesi.",
      description:
        "Gölcük ilçe merkezinde inşa edilen 24 daireli konut projemiz, yüksek kalite standartları ve çağdaş mimarisiyle dikkat çekmektedir. Proje 2022 yılında tamamlanmış olup müşterilerimize teslim edilmiştir.",
      location: "Gölcük, Kocaeli",
      areaM2: 3200,
      type: "RESIDENTIAL" as ProjectType,
      status: "COMPLETED" as ProjectStatus,
      coverImageUrl: null,
      galleryImageUrls: [],
      features: ["Asansör", "Otopark", "Güvenlik", "Sosyal tesisler"],
    },
    {
      title: "Deniz Manzaralı Villa",
      slug: "deniz-manzarali-villa",
      summary: "İzmit Körfezi manzaralı lüks villa projesi.",
      description:
        "İzmit Körfezi'ne hakim konumuyla öne çıkan bu villa projesi, 450 m² kapalı alanı ve geniş bahçesiyle müşterilerimize sunulmuştur. Proje devam etmektedir.",
      location: "Gölcük Sahil, Kocaeli",
      areaM2: 450,
      type: "VILLA" as ProjectType,
      status: "ONGOING" as ProjectStatus,
      coverImageUrl: null,
      galleryImageUrls: [],
      features: ["Havuz", "Teras", "Smart home", "Güvenlik sistemi"],
    },
    {
      title: "Sanayi Bölgesi Ticari Yapı",
      slug: "sanayi-bolgesi-ticari-yapi",
      summary: "Organize Sanayi Bölgesi'nde ofis ve depo alanı.",
      description:
        "Kocaeli Organize Sanayi Bölgesi'nde inşa edilecek 2000 m² kapalı alanlı ticari yapı projemiz planlama aşamasındadır. Ofis ve depo birimleri içerecektir.",
      location: "Körfez OSB, Kocaeli",
      areaM2: 2000,
      type: "COMMERCIAL" as ProjectType,
      status: "PLANNED" as ProjectStatus,
      coverImageUrl: null,
      galleryImageUrls: [],
      features: ["Yükleme rampası", "Asansör", "Yangın sistemi", "Güvenlik"],
    },
  ];

  for (const p of projectData) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }

  const serviceData = [
    {
      title: "Konut İnşaatı",
      slug: "konut-insaati",
      shortDesc: "Çok katlı konut binalarında anahtar teslim inşaat hizmetleri.",
      content: `<p>Konut inşaatı hizmetlerimiz kapsamında çok katlı binalar, site projeleri ve müstakil konut yapıları inşa etmekteyiz. Tüm projelerimizde TSE standartlarına uygun malzeme kullanımı ve işçilik kalitesi garanti edilmektedir.</p>
        <h3>Hizmet Kapsamı</h3>
        <ul>
          <li>Temel ve zemin işleri</li>
          <li>Kaba inşaat</li>
          <li>İnce inşaat ve boya</li>
          <li>Tesisat ve elektrik</li>
          <li>Anahtar teslim projeler</li>
        </ul>`,
    },
    {
      title: "Villa İnşaatı",
      slug: "villa-insaati",
      shortDesc: "Lüks villa ve müstakil ev projeleri.",
      content: `<p>Villa ve müstakil ev projelerimizde müşteri isteklerine özel tasarım ve inşaat hizmetleri sunuyoruz. Her proje için özel proje yönetimi ve danışmanlık hizmeti vermekteyiz.</p>
        <h3>Özellikler</h3>
        <ul>
          <li>Özel mimari tasarım</li>
          <li>Yüksek kalite malzeme</li>
          <li>Enerji verimliliği</li>
          <li>Akıllı ev sistemleri</li>
        </ul>`,
    },
    {
      title: "Ticari Yapı İnşaatı",
      slug: "ticari-yapi-insaati",
      shortDesc: "Ofis, depo ve sanayi yapıları inşaatı.",
      content: `<p>Ticari ve endüstriyel yapı projelerinde uzman kadromuz ve deneyimimizle hizmet vermekteyiz. Ofis binaları, depo yapıları ve fabrika projeleri ana hizmet alanlarımızdır.</p>
        <h3>Proje Tipleri</h3>
        <ul>
          <li>Ofis binaları</li>
          <li>Depo ve lojistik merkezleri</li>
          <li>Fabrika ve atölye yapıları</li>
          <li>Alışveriş merkezleri</li>
        </ul>`,
    },
    {
      title: "Tadilat ve Restorasyon",
      slug: "tadilat-ve-restorasyon",
      shortDesc: "Mevcut yapıların tadilatı ve restorasyon projeleri.",
      content: `<p>Mevcut yapıların yenilenmesi, tadilatı ve restorasyon projelerinde de hizmet vermekteyiz. Tarihi yapı restorasyonu konusunda deneyimli ekibimiz bulunmaktadır.</p>
        <h3>Hizmetler</h3>
        <ul>
          <li>İç mekan tadilatı</li>
          <li>Dış cephe yenileme</li>
          <li>Tarihi yapı restorasyonu</li>
          <li>Güçlendirme projeleri</li>
        </ul>`,
    },
  ];

  for (const s of serviceData) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
  }

  const contactData = [
    {
      fullName: "Ahmet Yılmaz",
      email: "ahmet@example.com",
      phone: "0555 111 22 33",
      subject: "Villa projesi hakkında",
      message:
        "Merhaba, deniz manzaralı villa projeniz hakkında bilgi almak istiyorum. Fiyatlandırma ve süre konusunda detay verebilir misiniz?",
      kvkkAccepted: true,
      status: "NEW" as const,
    },
    {
      fullName: "Fatma Kaya",
      email: "fatma@example.com",
      phone: null,
      subject: "Konut projesi",
      message:
        "Gölcük'te konut projeniz var mı? 3+1 daire arayışındayız. Bilgi alabilir miyiz?",
      kvkkAccepted: true,
      status: "READ" as const,
    },
    {
      fullName: "Mehmet Demir",
      email: "mehmet@firma.com",
      phone: "0533 444 55 66",
      subject: "Ticari yapı",
      message:
        "Organize Sanayi Bölgesi'nde depo alanı için teklif istiyoruz. Yaklaşık 1000 m² kapalı alan düşünüyoruz.",
      kvkkAccepted: true,
      status: "FOLLOWED_UP" as const,
    },
    {
      fullName: "Elif Öztürk",
      email: "elif@email.com",
      phone: "0544 777 88 99",
      subject: null,
      message:
        "Merhaba, tadilat hizmetiniz hakkında bilgi almak istiyorum. 150 m² daire için kabaca bir maliyet tahmini yapabilir misiniz?",
      kvkkAccepted: true,
      status: "NEW" as const,
    },
    {
      fullName: "Can Aksoy",
      email: "can@mail.com",
      phone: null,
      subject: "İş başvurusu",
      message:
        "Firmanızda inşaat mühendisi olarak çalışmak istiyorum. CV'mi inceleyebilir misiniz?",
      kvkkAccepted: true,
      status: "NEW" as const,
    },
  ];

  await prisma.contact.deleteMany({});
  await prisma.contact.createMany({ data: contactData });

  console.log("Seed completed successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
