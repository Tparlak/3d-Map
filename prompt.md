
Aşağıdaki adımları eksiksiz yerine getirerek Kocaeli, Körfez, Hacı Osman Mahallesi'nin tamamını gerçek OpenStreetMap verisinden etkileşimli, sürülebilir ve gün batımı atmosferli bir 3D şehre dönüştür:

1. OpenStreetMap Verisini Çekme
- openstreetmap.org sitesine git ve Hacı Osman Mahallesi, Körfez, Kocaeli (~40.7757, 29.7463) bölgesini bul.
- openstreetmap.org > Dışa Aktar (Export) yolunu kullanarak mahallenin tamamını kapsayan .osm verisini indir.
- Tek bir Dışa Aktar alanı OpenStreetMap'in düğüm (node) veya sınır limitine takılırsa, tüm Hacı Osman Mahallesi sınırlarını boşluk bırakmadan kapsayacak şekilde alanı bitişik kutulara (bbox) bölerek indir ve tek bir veri dosyasında birleştir (Dışa Aktar limitleri nedeniyle tamamlanamayan bölge olursa yalnızca o kısmı Overpass API ile tamamla).
- Mahalle sınırlarının dışına taşan yol ve binaların kopuk görünmemesi için küçük bir çevre tamponu (buffer) bırak.

2. 3D Sahne Mimarisi ve Harita Çizimi
- Modern ve tarayıcıda doğrudan çalışan bir 3D web uygulaması kur (tercihen Vite + Three.js).
- .osm XML dosyasını ayrıştırıp enlem/boylam (lat/lon) koordinatlarını merkez noktaya göre doğru metre ölçeğinde yerel 3D koordinatlara dönüştür (enlem projeksiyon düzeltmesini uygula).
- Tüm harita katmanlarını sahneye doğru yükseklik sırasıyla (z-fighting olmadan) çiz:
  - Geniş zemin düzlemi ve mahalle sınırı dışı ufuk geçişi.
  - highway verilerinden yol tipine göre değişen genişlikte asfalt yollar (primary, secondary, residential, service, footway vb.), düzgün kavşak birleşimleri ve yol şeritleri.
  - landuse, leisure, natural etiketlerinden parklar, yeşil alanlar, okullar, meydanlar, otoparklar ve varsa su yüzeyleri.
  - Yol kenarlarında yükseltilmiş kaldırımlar ve bordür taşları.

3. Binaları Yükseltme
- building etiketli tüm çokgenleri (multipolygon / outer-inner ilişkileri dahil) 3D olarak yükselt.
- Yükseklik hesabında sırasıyla:
  1) height etiketi varsa doğrudan onu kullan.
  2) building:levels etiketi varsa kat başına ~3.2 m (+ zemin/çatı payı) olarak hesapla.
  3) İkisi de yoksa bina tipine (apartments, house, commercial, school, mosque vb.) ve taban alanına göre gerçekçi rastgele ama tutarlı yükseklikler ata (Körfez yerleşimine uygun çoğunlukla 2-6 katlı apartmanlar, dükkanlar ve müstakil yapılar; amenity=place_of_worship / cami gibi yapılar için ayırt edici kubbe ve minare detayları).

4. Bina Cephelerini ve Çatıları Giydirme
- Binaları düz tek renkli kutular halinde bırakma. Prosedürel CanvasTexture (albedo, roughness ve emissive/ışık haritaları) kullanarak gerçekçi cephe dokuları üret ve UV ölçeklemesini metre cinsinden bina genişliği ve yüksekliğine göre düzgün ayarla.
- Farklı bina stilleri oluştur: krem/bej/somon/açık gri/tuğla tonlarında sıvalar, kat ayırıcı silmeler, düzenli pencere ızgaraları, panjur/pervaz detayları, çıkma balkonlar, zemin katlarda dükkan vitrinleri/tenteler ve kepenkler.
- Gün batımına uygun olarak pencerelerin bir kısmında sıcak sarı iç mekan ışıkları yansın (emissiveMap).
- Çatılara çeşitlilik kat: kiremit eğimli çatılar, parapetli düz teras çatılar ve basit çatı üstü detayları (güneş enerjisi paneli, klima/havalandırma ünitesi, asansör kulesi).

5. Sokağı Doldurma (Çevre Detayları)
- Performansı yüksek tutmak için (InstancedMesh kullanarak) sokakları yaşamla doldur:
  - Asfalt dokusu, şerit çizgileri, yaya geçitleri.
  - Kaldırımlar boyunca düzenli aralıklı sokak lambaları (ışıklı başlık + gün batımında sıcak glow efekti).
  - Yol kenarlarına, parklara ve bahçelere farklı boy ve tonlarda ağaçlar ve çalılar.
  - Yol kenarlarına uygun açıyla yerleştirilmiş, bina veya araçlarla çakışmayan farklı renklerde park halindeki arabalar.
  - Park ve kaldırım çevrelerinde banklar, çöp kutuları, trafik levhaları/kavşak işaretleri ve direkler.

6. Klavyeyle Sürülebilen Araba
- Mahallenin merkezindeki geniş ve açık bir ana yolun üzerine tekerlekleri, camları, aynaları, farları ve stop lambaları belirgin, detaylı bir 3D araba yerleştir (spawn noktası bina veya ağaç içinde olmasın).
- Kontroller:
  - W / Yukarı Ok: Gaz (ileri)
  - S / Aşağı Ok: Fren / geri
  - A / D veya Sol / Sağ Ok: Direksiyon (sol/sağ)
  - Space: El freni / sert fren
  - C: Kamera modu değiştirme (yumuşak takip kamerası, yakın/tampon kamerası, yüksek kuşbakışı takip, serbest kamera)
  - R: Arabayı en yakın yola güvenli şekilde sıfırlama
- Akıcı sürüş fiziği uygula: ivmelenme, sürtünme, hıza bağlı dönüş hassasiyeti, ön tekerleklerin sağa-sola dönmesi, tüm tekerleklerin hızla orantılı yuvarlanması, gövde salınımı ve fren yaparken yanan kırmızı stop lambaları.
- Binalar ve büyük engellerle 2D çarpışma algılama/kayma (sliding collision) ekle ki araba binaların içinden geçmesin.
- Ekranda sade ve şık bir arayüz göster: hız göstergesi (km/s), kısa tuş bilgisi, yakın çevredeki cadde/sokak adı (OSM name etiketinden) ve opsiyonel küçük bir mini harita.

7. Gün Batımı Atmosferi ve Işıklandırma
- Tüm sahneyi sinematik bir altın saat / gün batımı atmosferine çevir:
  - Özel shader veya yüksek kaliteli gradyan gökyüzü kubbesi (ufukta sıcak turuncu-altın-mercan tonları, üstte mor-lacivert geçiş ve ufka yakın parlayan batan güneş diski).
  - Alçak açılı sıcak turuncu-sarı DirectionalLight (yumuşak ve uzun gölgeler için iyi ayarlanmış shadow map + arabanın konumunu takip eden gölge kamerası).
  - Gökyüzü (mor/mavi-pembe) ve zemin (sıcak koyu kahve) kontrastlı HemisphereLight.
  - Derinlik katan sıcak ufuk rengiyle uyumlu FogExp2 atmosferik sis.
  - ACESFilmicToneMapping, dengeli pozlama (toneMappingExposure) ve hafif bloom/parıltı etkisi (güneş, araba farları, stop lambaları, sokak lambaları ve yanan pencereler için).
  - Araba farlarını aktif hale getir ve önündeki yolu sıcak beyaz/sarı ışıkla aydınlatmasını sağla.

8. Performans, Kalite Kontrol ve Teslim
- Bellek ve draw-call optimizasyonu yap (aynı materyalli binaları birleştirme veya instancing, gereksiz gölge oluşturan küçük nesneleri kapatma, akıcı FPS).
- Projeyi derle ve yerel geliştirme sunucusunda çalıştır.
- Tarayıcıda açarak konsol hatası olmadığını, Hacı Osman Mahallesi'nin tamamının .osm dosyasından eksiksiz çizildiğini, binaların cepheli ve yükseltilmiş olduğunu, sokakların dolu olduğunu, gün batımı ışığının ve araba sürüşü + çarpışma sisteminin sorunsuz çalıştığını doğrula.
- İşlem bittiğinde uygulamayı nasıl çalıştıracağımı ve indirilen .osm dosyasının konumunu kısaca bildir. İş yükünü Ajanlara bölerek işi hızlandır.
