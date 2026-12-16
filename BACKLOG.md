# Backlog

Yapılacak işler. En üstteki en öncelikli.

## Build your bundle (poster seti oluştur)

**Eklenme:** 16 Aralık 2026
**Durum:** Fikir aşamasında

Ziyaretçi birkaç poster seçip tek seferde bir set olarak istesin. Sette ne kadar çok poster olursa avantaj o kadar büyük olsun.

### Referanstaki yapı

Sayfa iki sütunlu:

- **Sol sütun, poster ızgarası:**
  - Üstte filtreler: renk, boyut, stil, tema, oda.
  - Her kartta poster, adı, sanatçısı ve bir "+ Ekle" butonu.
  - Kartın köşesinde hızlı önizleme (göz) ikonu.
- **Sağ sütun, set paneli (sayfayla birlikte sabit duruyor):**
  1. **Set büyüklüğü seçimi:** 2'li, 3'lü, 4'lü, 5'li... Her seçenekte indirim oranı ve kaç bedava poster kazanıldığı yazıyor.
  2. **Poster slotları:**
     - Seçilen set büyüklüğü kadar boş slot ("Boş slot – poster ekle").
     - Ayrıca vurgulu bir renkle "Bedava poster" slotları.
     - Eklenen poster slotta görünüyor; slottan çıkarılabiliyor.
  3. **Alt buton:** Slotlar dolana kadar "Poster ekle, %30 indirimi aç" gibi ilerleme mesajı gösteriyor; dolunca isteğe geçiliyor.

### Referansta posterler eklenince

- **Kart butonları duruma göre değişiyor:**
  - Sette olan poster: kart soluklaşıyor, buton "Eklendi" oluyor (içi boş, kenarlı).
  - Az önce eklenen: "Çıkar" butonu.
  - Ücretli slotlar dolunca: diğer kartlarda "Bedava poster ekle".
- **Slottaki her poster için:**
  - Küçük görsel, adı ve sanatçısı.
  - Kendi **Boyut** ve **Çerçeve** seçicileri (örn. A4 / 30×40, çerçevesiz).
  - Sağ üstte etiket ("%30 indirim" ya da "Bedava poster") ve eski / yeni fiyat.
  - Sol üstte slottan çıkarma (×) butonu.
- **Bedava slotlar:** Ayrı renkte zeminle vurgulu.
- **Panel üstü:** Toplam eski fiyat, indirimli toplam ve kazanç ("X tasarruf et").
- **Alt buton:** Set dolunca "Sepete ekle — eski fiyat / yeni fiyat" oluyor.
- **Duyuru bandı:** Sitenin en üstünde "Build your bundle" yazan bir duyuru bandı sayfaya bağlanıyor.

### Bizde nasıl olabilir

- **Sipariş akışı:** Site şu an istek üzerine çalışıyor. Set, ödeme yerine mevcut "Sipariş için iletişime geç" akışıyla gönderilmeli (WhatsApp / e-posta). Seçilen posterler, boyut, çerçeve ve set büyüklüğü mesaja otomatik yazılsın.
- **Sayfa:** Ayrı bir sayfa, örneğin `/set-olustur`. Ana sayfa, Posterler sayfası ve ürün sayfalarından bağlantı verilebilir.
- **Ürün sayfası:** "Sete ekle" butonu da eklenebilir.
- **Mevcut parçalar kullanılsın:**
  - Poster ızgarası ve filtreler /posters sayfasında hazır.
  - Seçimler `useWall` store'una ya da ayrı bir küçük store'a yazılabilir.
- **Duvar tasarlayıcı:** Seçilen set tek tıkla duvar tasarlayıcıya aktarılıp duvarda denenebilir. Bu, referansta olmayan ve bizi ayıran bir özellik olur.
- **Telefon:** Sağ panel, altta açılıp kapanan bir çekmeceye dönüşsün. Kapalıyken "3/5 poster seçildi" gibi bir özet çubuğu görünsün.

### Karar verilmesi gerekenler

- Set büyüklükleri ve her birinin avantajı (indirim oranı mı, bedava poster mi, ikisi birden mi). Rakamlar bizim fiyatlarımıza göre belirlenmeli; referanstaki oranlar örnek amaçlı.
- Sette tüm posterler aynı boyutta mı olmalı, yoksa her poster için ayrı boyut seçilebilmeli mi?
- Çerçeve set geneli için mi seçilecek, poster başına mı?
- Dijital, baskı ve çerçeveli türlerinden hangileri sete girebilecek?
- Referanstaki puan ve yorum sayısı gibi ifadeler bizde yalnızca gerçek verilerle (Google yorumları) kullanılmalı.
