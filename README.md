# Toast Builder

Vue 3, Pinia ve TypeScript kullanılarak geliştirilmiş, geliştiriciler için özelleştirilebilir bir bildirim (Toast) yapılandırma aracıdır.

## Kurulum ve Çalıştırma (Setup)

Projeyi yerel bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin:

1. **Projeyi klonlayın:**

   ```bash
   git clone https://github.com/canboz/toast-builder.git

   ```

2. **Bağımlılıkları Yükleyin:**

   npm install

3. **Geliştirme Sunucusunu Başlatın:**
   npm run dev

4. **Testleri Çalıştırın:**
   npm run test

5. **Proje Yapısı**

├── src/
│ ├── components/ # Tekrar kullanılabilir UI bileşenleri
│ ├── stores/ # Pinia Store
│ ├── composables/ # Paylaşılabilir mantıklar (Tema yönetimi, useTheme vb.)
│ ├── utils/ # Yardımcı fonksiyonlar, formatlayıcılar ve renk sabitleri
│ ├── types/ # TypeScript Interface ve Tip tanımları
│ ├── assets/  
│ ├── style.css # Global stiller, CSS değişkenleri ve reset kuralları
│ └── App.vue # Uygulamanın ana giriş noktası ve layout bileşeni
├── tests/ # Jest .spec.ts dosyaları (Birim testleri)
├── .gitignore  
├── package.json  
├── tsconfig.json  
├── vite.config.ts  
└── README.md # Proje tanıtım ve kullanım rehberi
