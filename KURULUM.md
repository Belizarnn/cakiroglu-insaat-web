# Çakıroğlu İnşaat - Adım Adım Kurulum

## 1. Neon.tech ile PostgreSQL

1. https://neon.tech → Ücretsiz hesap aç
2. **New Project** → Region: **Europe (Frankfurt)**
3. Database name: `cakiroglu`
4. Connection string'i kopyala (örnek):
   ```
   postgresql://username:password@ep-xxx.eu-central-1.aws.neon.tech/cakiroglu?sslmode=require
   ```

## 2. .env Dosyası

`.env` dosyasını aç ve **DATABASE_URL** satırını Neon URL'in ile değiştir:

```env
DATABASE_URL="postgresql://USER:PASS@ep-xxx.eu-central-1.aws.neon.tech/cakiroglu?sslmode=require"
NEXTAUTH_SECRET="bTQxZjTrCTdPO1TR9ZHfQD7SdTJqoScdbzgXHE+izAM="
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

Yeni secret üretmek için: `openssl rand -base64 32`

## 3. Bağımlılıklar

```bash
npm install
```

## 4. Migration

```bash
npx prisma migrate dev --name init
```

Hata alırsan:

```bash
npx prisma db push
```

## 5. Seed

```bash
npm run db:seed
```

## 6. Dev Server

```bash
npm run dev
```

Tarayıcıda: http://localhost:3000/admin/login

- **E-posta:** admin@cakiroglu.com  
- **Şifre:** Admin123!

---

## Kontrol Listesi

### Middleware (Admin Koruması)
- `/admin` → Giriş yoksa `/admin/login`'e yönlendirir
- `/admin/projeler`, `/admin/hizmetler`, `/admin/mesajlar` → Korumalı
- `/admin/login` → Herkese açık

### Slug (Türkçe Karakter)
- `slugify("İstanbul")` → `istanbul`
- `slugify("çalışma")` → `calisma`
- `slugify("Merkez Konut")` → `merkez-konut`

### İletişim Formu
- `/iletisim` sayfasında form
- KVKK checkbox işaretlenmezse hata
- Geçersiz e-posta → hata mesajı
- Başarılı gönderimde yeşil onay mesajı
