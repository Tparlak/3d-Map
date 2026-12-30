# Asset & Veri Lisans Kaydı (`public/assets/LICENSES.md`)

Bu dosyada Aşama 2 ve Aşama 3 prototipi kapsamında eklenen tüm PBR dokuları ve dış veri kaynaklarının lisansları belgelenmiştir.

## 1. CC0 PBR Dokuları (`public/assets/pbr/`)

Tüm PBR dokuları **Poly Haven** üzerinden indirilmiş olup **CC0 1.0 Universal (Public Domain)** lisansı ile ticari ve açık kaynak kullanıma, değiştirmeye ve dağıtmaya tamamen uygundur.

| Malzeme | Poly Haven ID | Kaynak URL | Yazar(lar) | Lisans | Boyut | Dosyalar |
|---|---|---|---|---|---|---|
| `asphalt` | `asphalt_02` | https://polyhaven.com/a/asphalt_02 | Rob Tuytel | CC0 1.0 Universal | 886 KB | `asphalt_albedo.jpg` (1024px), `asphalt_normal.jpg` (1024px), `asphalt_rough.jpg` (1024px) |
| `sidewalk` | `concrete_pavement_02` | https://polyhaven.com/a/concrete_pavement_02 | Charlotte Baglioni | CC0 1.0 Universal | 654 KB | `sidewalk_albedo.jpg` (1024px), `sidewalk_normal.jpg` (1024px), `sidewalk_rough.jpg` (1024px) |
| `concrete` | `brushed_concrete` | https://polyhaven.com/a/brushed_concrete | Dario Barresi, Dimitrios Savva | CC0 1.0 Universal | 96 KB | `concrete_albedo.jpg` (512px), `concrete_normal.jpg` (512px), `concrete_rough.jpg` (512px) |
| `plaster` | `painted_plaster_wall` | https://polyhaven.com/a/painted_plaster_wall | Amal Kumar | CC0 1.0 Universal | 43 KB | `plaster_albedo.jpg` (512px), `plaster_normal.jpg` (512px), `plaster_rough.jpg` (512px) |
| `brick` | `red_brick` | https://polyhaven.com/a/red_brick | Rob Tuytel | CC0 1.0 Universal | 103 KB | `brick_albedo.jpg` (512px), `brick_normal.jpg` (512px), `brick_rough.jpg` (512px) |
| `marble` | `marble_01` | https://polyhaven.com/a/marble_01 | Rob Tuytel | CC0 1.0 Universal | 39 KB | `marble_albedo.jpg` (512px), `marble_normal.jpg` (512px), `marble_rough.jpg` (512px) |
| `roof_tile` | `clay_roof_tiles` | https://polyhaven.com/a/clay_roof_tiles | Amal Kumar | CC0 1.0 Universal | 151 KB | `roof_tile_albedo.jpg` (512px), `roof_tile_normal.jpg` (512px), `roof_tile_rough.jpg` (512px) |
| `grass` | `leafy_grass` | https://polyhaven.com/a/leafy_grass | Charlotte Baglioni | CC0 1.0 Universal | 179 KB | `grass_albedo.jpg` (512px), `grass_normal.jpg` (512px), `grass_rough.jpg` (512px) |

**Toplam `public/assets/pbr/` boyutu:** **2.10 MB** (hedef: ≤ 5 MB).

## 2. Format Notu (KTX2 / Basis vs JPEG)

- Çalışma ortamında `toktx` / Basis Universal CLI aracı kurulu olmadığından PBR haritaları web uyumlu ve düşük boyutlu optimize JPEG (512–1024 px) formatında paketlenmiştir.
- CI/CD veya yerel geliştirme ortamında `toktx` eklendiğinde `public/assets/pbr/*.jpg` dosyaları KTX2/UASTC/ETC1S formatına dönüştürülüp `KTX2Loader` ile yüklenebilir.

## 3. Coğrafi ve Fotoğraf Veri Kaynakları (`public/data/`)

| Veri Seti | Dosya | Kaynak | Lisans / Atıf |
|---|---|---|---|
| Harita Vektörleri | `haci-osman.osm`, `boundary.json` | OpenStreetMap | ODbL 1.0 — © OpenStreetMap katkıcıları |
| Gerçek Bina Cepheleri | `facades_atlas_0.jpg`, `facades_manifest.json` | Panoramax (`api.panoramax.xyz`) | CC-BY-SA-4.0 — Fotoğraflar © Panoramax katkıcıları |
| Arazi Yükseklik (DEM) | `terrain_heightmap.bin`, `terrain_meta.json` | Copernicus DEM GLO-30 (TanDEM-X COG) | Free & Open — © DLR e.V. 2010–2014 & © Airbus DS GmbH 2014–2018 (COPERNICUS / EU / ESA) |
| Bina Yükseklik Eşleştirme | `building_heights_ext.json` | Overture Maps Buildings (`2026-12-16.0`) + OSM + Panoramax | ODbL 1.0 (eşleşen 1.945 yapının tümü OSM kaynaklı) |
| Bölgesel Doğrulama | (Yalnızca rapor referansı) | EU-DEM 25m (`opentopodata.org`), GHSL R2023A | Copernicus Open License |

## 4. Kullanılmayan Kaynaklar

- **Google Photorealistic 3D Tiles**: Kocaeli/Türkiye kapsaması bulunmaması ve kullanım koşullarının (önbellekleme, çarpışma çıkarımı, EEA kısıtı) uygun olmaması nedeniyle **eklenmemiştir**.
- **Lisanssız/belirsiz 3D modeller**: Eklenmemiştir. Park halindeki araçlar, ağaçlar (çınar/selvi), çalılar, banklar, çöp kutuları, trafik levhaları, rögar kapakları ve sokak mobilyaları prosedürel PBR geometri ile üretilmiştir.
