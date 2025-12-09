# UI Builder - Gelişmiş Arayüz Tasarım Aracı

UI Builder, sürükle-bırak yöntemiyle modern ve duyarlı (responsive) web arayüzleri tasarlamanızı sağlayan, aynı zamanda tasarımlarınızı HTML, Python ve Kotlin kodlarına dönüştürebilen güçlü bir web uygulamasıdır.

## 🚀 Özellikler

- **Sürükle & Bırak Tasarım**: Kenar çubuğundan araçları (Kutu, Daire, Metin, Buton, Resim vb.) tuvale sürükleyerek tasarım yapın.
- **Form Elemanları**: `Input`, `Textarea` ve `Checkbox` gibi form bileşenlerini destekler. Interaktif önizleme modunda test edilebilir.
- **Detaylı Özelleştirme (Inspector)**: Seçili öğenin rengini, boyutunu, kenarlıklarını, gölgelerini ve tipografisini "Özellikler" panelinden değiştirin.
- **Canlı Önizleme Modu**: Editör araçlarını gizleyerek tasarımınızı son kullanıcı gözüyle deneyimleyin.
- **Animasyonlar**: Öğelere tıklama, üzerine gelme (hover) gibi durumlarda tepki veren animasyonlar (Glow, Bounce, Shake vb.) ekleyin.
- **Çoklu Dil Desteği**: Türkçe (TR) ve İngilizce (EN) dil seçenekleri arasında anında geçiş yapın. Otomatik dil algılama mevcuttur.
- **Karanlık/Aydınlık Mod**: Göz yormayan Karanlık Mod (Dark Mode) veya ferah Aydınlık Mod (Light Mode) seçenekleri.
- **Kodu Dışa Aktar**: Tasarımınızı tek tıkla `HTML/CSS`, `Python (Tkinter/PyQt)`, veya `Kotlin (Android Compose)` formatında indirin.
- **Geçmiş Yönetimi**: Hatalı işlemleri Geri Al (Undo) ve İleri Al (Redo) özellikleri ile düzeltin.
- **Kaydet & Yükle**: Projelerinizi `.json` formatında bilgisayarınıza kaydedin ve daha sonra kaldığınız yerden devam edin.

---

## 🛠️ Kurulum ve Çalıştırma (Yerel)

Projeyi yerel makinenizde çalıştırmak için [Node.js](https://nodejs.org/) (Sürüm 16 veya üzeri) gereklidir.

1.  **Projeyi Klonlayın veya İndirin:**
    ```bash
    git clone <proje-url>
    cd ilk proje
    ```

2.  **Bağımlılıkları Yükleyin:**
    ```bash
    npm install
    ```

3.  **Uygulamayı Başlatın:**
    ```bash
    npm run dev
    ```

4.  **Tarayıcıda Açın:**
    Terminalde gösterilen adrese gidin (genellikle `http://localhost:5173`).

---

## 🐳 Docker ile Kurulum

Uygulamayı herhangi bir Node.js kurulumuna ihtiyaç duymadan Docker konteyneri içinde çalıştırabilirsiniz.

**Gereksinimler:** Bilgisayarınızda [Docker Desktop](https://www.docker.com/products/docker-desktop/) kurulu ve çalışıyor olmalıdır.

1.  **Docker İmajını Oluşturun (Build):**
    Proje ana dizininde terminali açın ve şu komutu girin:
    ```bash
    docker build -t ui-builder .
    ```
    *(Not: Bu işlem ilk seferde birkaç dakika sürebilir.)*

2.  **Konteyneri Başlatın (Run):**
    Oluşturulan imajı çalıştırmak için:
    ```bash
    docker run -p 5173:5173 ui-builder
    ```

3.  **Uygulamaya Erişin:**
    Tarayıcınızdan `http://localhost:5173` adresine gidin.

### Docker Komutları Hakkında Notlar
- `-t ui-builder`: Oluşturulan imaja `ui-builder` adını verir.
- `-p 5173:5173`: Konteynerin 5173 portunu, bilgisayarınızın 5173 portuna yönlendirir.
- Konteyneri durdurmak için terminalde `Ctrl + C` tuşlarına basabilirsiniz.

---

## 📖 Kullanım İpuçları

- **Öğe Ekleme**: Sol paneldeki "Basic Shapes" veya "Controls" altındaki öğeleri orta alandaki tuvale sürükleyin.
- **Düzenleme**: Tuvaldeki bir öğeye tıklayın. Sağ taraftaki "Inspector" paneli açılacaktır. Buradan rengi, yazıyı ve boyutu değiştirebilirsiniz.
- **Geri Alma**: Hata yaparsanız üst menüdeki "Geri Al" (Undo) butonunu veya `Ctrl + Z` kısayolunu kullanın.
- **Tuval Ayarları**: Hiçbir öğe seçili değilken Inspector paneli "Tuval Ayarları"nı gösterir. Buradan çalışma alanı boyutunu ve arka plan rengini değiştirebilirsiniz.
- **Önizleme**: Üst menüdeki 👁️ (Göz) ikonuna tıklayarak editör araçlarını gizleyip tasarımınızı test edebilirsiniz. Input ve Checkbox'lar bu modda çalışır hale gelir.
