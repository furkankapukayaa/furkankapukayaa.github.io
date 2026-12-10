# Kapukaya.dev — 10 Aralık 2026 güncellemesi

## Tasarım ve içerik
- Blog ve uygulama rehberleri ana sayfasında masaüstü için üç sütun: solda kategori ve yazı sayısı, ortada arama ve kartlar, sağda yeni rehberler, konu merkezleri, okuma yolları ve RSS. Tablet ve mobilde sütunlar azaltılır; kategori menüsü mobilde açılır/kapanır. Mevcut koyu tema korunmuştur.
- 2.489 önceki yazı + önceki 500 uygulama rehberi + 1.000 yeni uygulama rehberi = 3.989 katalog kaydı. 167 genel arşiv sayfası, 63 uygulama rehberi arşiv sayfası. Önceki makale URL'leri korunmuştur. Yeni içerikler 100 teknik konu × 10 temsili iş akışı üzerinden şablon destekli hazırlanmıştır; 446–502 kelime aralığında olup bağımsız uzman incelemesinden geçmemiştir. Bağlantı verilen dış dokümantasyonun her sayfası ayrı ayrı doğrulanmamıştır. Gerçek müşteri vakası, gerçek test sonucu veya güncel haber olarak sunulmamaktadır. Benzer içeriklerin birleştirilmesi ve gerçek örneklerle zenginleştirilmesi önerilir.
- Editoryal bilgi kartı 3.989 makalede yeniden düzenlenmiştir. Yapay zekâ desteği ve bağımsız inceleme durumu şeffaf biçimde belirtilmektedir.
- Ana sayfadaki otomatik referans şeridi ve Hakkımda sayfasındaki HACCP sertifikası korunmuştur.

## SEO, GEO ve Google
- Kullanıcının isteği doğrultusunda yeni ve önceki uygulama rehberlerinin robots meta değeri `index, follow` yapılmış, canonical URL'ler ve BlogPosting JSON-LD eklenmiştir. 404, teşekkür vb. noindex sayfalar dizine zorlanmamıştır.
- `sitemap.xml` 4.345 benzersiz URL içerir. RSS, llms.txt, site araması, kategori araması, arşiv ve IndexNow bildirim listesi güncellenmiştir. llms.txt deneysel kaynak keşfi dosyasıdır; Google sıralama veya AI görünürlük garantisi vermez. Google Analytics mevcut G-N2JTL8F60Q ayarı ve çerez onay sistemi korunmuştur.
- Google Search Console mülkü, doğrulama kaydı, Analytics hesabı veya yayın sunucusu üzerinde işlem yapılmamıştır. Gerçek dizine ekleme Google'ın kararıdır. Google Indexing API normal blog sayfaları için uygun değildir. IndexNow listesi dosyaya hazırlanmış, dış servise gönderilmemiştir.
- Google, kullanıcıya yeterli özgün değer sağlamayan toplu içerikleri scaled content abuse olarak değerlendirebilir. 1.500 şablon destekli rehberin tek seferde dizine açılması SEO riski taşır. Yayın öncesi konu uzmanı incelemesi ve benzer içeriklerin birleştirilmesi tavsiye edilir. Bu ZIP kullanıcının istediği indexlenebilir yapıdadır; dizine girmek, sıralama veya trafik artışı garanti değildir.

### Search Console uygulama sırası
1. Önce mevcut GitHub deposunun yedeğini alın. ZIP içindeki `furkankapukayaa.github.io` klasörünün içeriğini depo köküne kopyalayın; mevcut `.git` klasörünü silmeyin. `.nojekyll`, CNAME, IndexNow anahtar dosyası ve doğrulama dosyalarınızı koruyun. GitHub Pages dağıtımının başarıyla tamamlandığını doğrulayın.
2. https://search.google.com/search-console adresinde mevcut `kapukaya.dev` mülkünü seçin. Mülk yoksa Google'ın verdiği DNS TXT kaydı ile alan adı doğrulaması yapın; doğrulama kodu uydurmayın.
3. Site Haritaları menüsünde `https://kapukaya.dev/sitemap.xml` gönderin veya mevcut kaydın tekrar okunmasını takip edin. Yayın sunucusunda robots.txt ve sitemap.xml 200 dönmelidir.
4. URL Denetleme ile ana sayfa, blog ana sayfası, kategori ve örnek yeni makaleleri test edin. Uygun öncelikli sayfalar için dizine ekleme isteyin. Toplu Google Indexing API kullanmayın.
5. Sayfalar raporunda taranan fakat dizine alınmayan, kopya ve canonical hatalarını inceleyin. Performans raporunda sorgu, sayfa, gösterim, tıklama, CTR ve dönüşüm takibi yapın. Hesapta sunuluyorsa üretken AI görünürlük ayarlarını ve raporlarını kontrol edin.
6. Gerektiğinde düşük değerli makalelerde `noindex, follow` kullanıp sitemap ve IndexNow yayın listesinden çıkarın. Benzersiz, uygulamada doğrulanmış teknik içeriklere öncelik verin.

Kaynaklar:
- https://developers.google.com/search/docs/essentials/spam-policies
- https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
- https://developers.google.com/search/apis/indexing-api/v3/quickstart

## Kontrol kapsamı
- Katalogdaki 3.989 makalenin dosya varlığı, canonical adresi, index meta ayarı ve sitemap üyeliği doğrulanmıştır.
- Yeni ve önceki uygulama rehberleri, arşivler ve kategori dosyalarındaki yerel bağlantılar ve JSON-LD sözdizimi denetlenmiştir; hata bulunmamıştır. Arşiv JS ve site JS sözdizimi denetlenmiştir.
- Chromium yerel görsel önizlemesi ortamda zaman aşımına uğradı; canlı görsel görünüm ve gerçek tarayıcı arama davranışı yayın öncesi kontrol edilmelidir.
