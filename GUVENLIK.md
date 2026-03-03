# Güvenlik Rehberi

## ✅ Yapılanlar

- **Security Headers:** X-Frame-Options, X-Content-Type-Options, Referrer-Policy
- **Admin Koruması:** Middleware ile /admin rotaları korunuyor
- **İletişim Formu:** Honeypot (bot koruması), input boyut limitleri
- **.env:** Git'e eklenmiyor (.gitignore)

---

## 🔐 Yapmanız Gerekenler

### 1. Neon Veritabanı Şifresini Değiştir

Şifreniz daha önce paylaşıldı. **Mutlaka değiştirin:**

1. **Neon.tech** → Projeniz → **Settings**
2. **Reset password** veya **Connection string** yenile
3. Yeni connection string'i al
4. **Vercel** → Proje → Settings → Environment Variables
5. `DATABASE_URL` değerini yeni URL ile güncelle
6. **Redeploy** yap
7. Lokal `.env` dosyasını da güncelle

### 2. NEXTAUTH_SECRET Değiştir (Önerilir)

Yeni secret üret:
```powershell
openssl rand -base64 32
```

1. **Vercel** → Environment Variables → `NEXTAUTH_SECRET` güncelle
2. **Redeploy** yap
3. Lokal `.env` güncelle

### 3. Admin Şifresini Değiştir

Varsayılan: `Admin123!` — Production'da değiştirin:

1. Veritabanında User tablosu → admin kullanıcısının password'ünü bcrypt ile güncelleyin
2. Veya yeni bir seed script ile: `bcrypt.hash("YeniGucluSifre!", 10)`

---

## 📋 Kontrol Listesi

- [ ] Neon veritabanı şifresi değiştirildi
- [ ] NEXTAUTH_SECRET güncellendi (isteğe bağlı)
- [ ] Admin şifresi production için değiştirildi
- [ ] Vercel env variables güncel
