SenyuzPay - Kişisel Harcama Takip Uygulaması
Senyuz Pay, kullanıcıların günlük harcamalarını kaydedebildiği, kategorize edebildiği ve verilerini güvenli bir şekilde PostgreSQL veritabanında saklayabildiği bir mobil finans yönetim uygulamasıdır.

 Özellikler
Kullanıcı Girişi: Kullanıcı adı ve şifre ile güvenli giriş.

Harcama Yönetimi: Yeni harcama ekleme ve geçmiş harcamaları listeleme.

Kişiselleştirme: Her kullanıcı sadece kendi harcamalarını görür (AsyncStorage & kullanici_id eşleşmesi).

🛠 Kullanılan Teknolojiler
Frontend: React Native, Expo, Expo Router, TypeScript

Backend: Node.js, Express.js

Veritabanı: PostgreSQL

Depolama: AsyncStorage (Local Session Management)

 Kurulum
1. Backend Kurulumu
Bash
 Projeyi klonlayın
git clone https://github.com/mustafasenyusz/senyuszPay.git

Backend klasörüne gidin (varsa)
cd backend

 Gerekli paketleri kurun
npm install

Sunucuyu başlatın
node index.js
2. Veritabanı Yapılandırması
PostgreSQL üzerinde finansyonetimdb adında bir veritabanı oluşturun ve aşağıdaki tabloları ekleyin:

SQL
CREATE TABLE kullanicilar (
    id SERIAL PRIMARY KEY,
    kullanici_adi VARCHAR(50),
    sifre VARCHAR(50)
);

CREATE TABLE harcamalar (
    id SERIAL PRIMARY KEY,
    kullanici_id INTEGER REFERENCES kullanicilar(id),
    harcamaBalik VARCHAR(100),
    harcamaMiktar DECIMAL(10,2)
);
3. Mobil Uygulama Kurulumu
Bash
Ana dizine dönün
cd ..

Gerekli paketleri kurun
npm install

Uygulamayı başlatın
npx expo start
⚠️ Önemli Not
Uygulamanın fiziksel cihazda veya emülatörde backend ile iletişim kurabilmesi için fetch isteklerindeki IP adresini kendi yerel IP adresinizle değiştirmeyi unutmayın.
