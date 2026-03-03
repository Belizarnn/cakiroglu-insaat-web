# Çakıroğlu İnşaat A.Ş. - Kurumsal Web Sitesi

Kocaeli / Gölcük merkezli inşaat firması için premium kurumsal web sitesi.

## Teknoloji Yığını

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** TailwindCSS 4
- **UI:** shadcn/ui (Radix primitives)
- **Database:** Prisma + PostgreSQL
- **Auth:** NextAuth (Credentials)
- **Form:** react-hook-form + zod
- **Server Actions:** Tüm iş mantığı (REST API yok)
- **Deploy:** Vercel

## Hızlı Başlangıç

### 1. Bağımlılıkları Yükle

```bash
npm install
```

### 2. Ortam Değişkenleri

`.env.example` dosyasını `.env` olarak kopyalayın:

```bash
cp .env.example .env
```

`.env` dosyasını düzenleyin:

- `DATABASE_URL`: PostgreSQL bağlantı dizesi
- `NEXTAUTH_SECRET`: `openssl rand -base64 32` ile üretin
- `NEXTAUTH_URL`: Geliştirme için `http://localhost:3000`
- `NEXT_PUBLIC_SITE_URL`: Site URL'i (sitemap, OpenGraph için)

### 3. Veritabanı Migrasyonu

```bash
npx prisma migrate dev --name init
```

veya ilk kurulumda:

```bash
npx prisma db push
```

### 4. Seed Verileri

```bash
npm run db:seed
```

Bu komut:

- Admin kullanıcı: `admin@cakiroglu.com` / `Admin123!`
- 3 örnek proje
- 4 hizmet
- 5 iletişim mesajı

oluşturur.

### 5. Geliştirme Sunucusu

```bash
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresine gidin.

## Vercel Deploy

### Adım 1: Vercel'a Bağlayın

1. [vercel.com](https://vercel.com) üzerinde projeyi import edin
2. Git repository'yi seçin veya manuel deploy yapın

### Adım 2: Ortam Değişkenleri

Vercel Dashboard > Project > Settings > Environment Variables:

| Değişken | Değer |
|----------|-------|
| `DATABASE_URL` | PostgreSQL bağlantı dizesi (Vercel Postgres veya başka sağlayıcı) |
| `NEXTAUTH_SECRET` | `openssl rand -base64 32` çıktısı |
| `NEXTAUTH_URL` | `https://your-domain.vercel.app` |
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.vercel.app` |

### Adım 3: Deploy

```bash
vercel
```

veya Git push ile otomatik deploy.

### Adım 4: İlk Kurulum (Production)

Vercel deploy tamamlandıktan sonra:

1. Vercel'e bağlı bir PostgreSQL veritabanı kullanın (örn. Vercel Postgres, Neon, Supabase)
2. Production ortamında migration çalıştırın:
   - Vercel CLI ile: `vercel env pull` sonrası lokal `prisma migrate deploy`
   - Veya sağlayıcının CLI/dashboard üzerinden
3. Seed verileri production'da çalıştırın (opsiyonel):
   ```bash
   DATABASE_URL="your-production-url" npx prisma db seed
   ```

## Rotalar

### Genel

- `/` - Ana sayfa
- `/hakkimizda` - Hakkımızda
- `/hizmetler` - Hizmetler listesi
- `/hizmetler/[slug]` - Hizmet detay
- `/projeler` - Projeler listesi
- `/projeler/[slug]` - Proje detay
- `/iletisim` - İletişim formu

### Admin (Korumalı)

- `/admin/login` - Giriş
- `/admin` - Dashboard
- `/admin/projeler` - Proje CRUD
- `/admin/hizmetler` - Hizmet CRUD
- `/admin/mesajlar` - İletişim mesajları

## Proje Yapısı

```
app/
  actions/         # Server Actions
  admin/            # Admin sayfaları
  api/auth/         # NextAuth route
  hakkimizda/
  hizmetler/
  projeler/
  iletisim/
components/
  admin/            # Admin bileşenleri
  ui/               # shadcn bileşenleri
lib/
  auth.ts           # NextAuth config
  prisma.ts         # Prisma client
  slug.ts           # Türkçe slug
prisma/
  schema.prisma
  seed.ts
```
