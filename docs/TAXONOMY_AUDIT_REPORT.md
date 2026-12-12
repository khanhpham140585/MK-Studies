# ThinkGrow Kids - Taxonomy Audit Report

Ngày audit: 2026-12-12  
Phạm vi: `docs/CONTENT_TAXONOMY.md`, `docs/INTERACTION_ENGINE_MAPPING.md`, `docs/worksheet-catalog.json`, toàn bộ `data/pdfs/` và kiểm tra trực quan PDF đại diện.

## 1. Executive Summary

Taxonomy hiện tại hữu ích như bản phân loại sơ bộ theo folder/filename, nhưng chưa sẵn sàng cho production. Category đang trộn lĩnh vực học, dạng hoạt động và loại tài liệu; catalog có bản ghi thư mục như file, confidence quá lạc quan, chưa có dữ liệu trang/hoạt động và có engine code không khớp registry.

Inventory thực tế có **352 file, 22 thư mục, 130 PDF với 4.954 trang**. Mọi PDF đều nhiều trang; file lớn nhất có 1.481 trang. SHA-256 tìm được **6 nhóm trùng byte hoàn toàn**. Một nhóm trùng PDF bị phân loại khác nhau theo folder dù trang đã xem ghi “Mathematical Maze”.

`Preschool Worksheets PDF Book.pdf` có 1.481 trang. Trang mục lục và các trang đã xem thể hiện nhiều chủ đề; trang 150 là trang mở đầu phần màu sắc, trang 151 là ghép đồ vật với màu, trang 700 gắn nhãn bộ phận chim, trang 1.470 trace từ vựng hệ Mặt Trời. Đây là bằng chứng trực tiếp rằng một file có thể chứa nhiều learning domain và activity type. Kết luận chỉ áp dụng cho trang đã xem, không đại diện toàn bộ sách.

**Khuyến nghị:** thay category đơn bằng các facet độc lập; giữ một asset nguồn và liên kết nhiều activity/page records; dùng `NEEDS_REVIEW` cho nội dung chưa xác minh; chuẩn hóa inventory trước khi phát triển tính năng phân loại.

## 2. Current Taxonomy Assessment

### 2.1 Điểm phù hợp

- Tài liệu hiện tại phân biệt taxonomy với interaction engine, giữ `source.path`, có ý tưởng `pageActivities` và ghi rõ hạn chế chưa kiểm tra nội dung.
- Không tự suy đoán đáp án, độ tuổi, độ khó và objective là nguyên tắc đúng.
- Engine registry bao phủ nhiều thao tác có trong file mẫu: path, matching, tap, counting, math, sequence, pattern, memory, coloring, flashcard, reading và media player.
- Đối chiếu path cho thấy tất cả file thật đều có record tương ứng trong catalog.

### 2.2 Bằng chứng PDF đã kiểm tra

Đã render trực quan các trang sau, thay vì chỉ dựa trên tên file:

| Nguồn | Trang | Quan sát xác nhận |
|---|---:|---|
| `Preschool Worksheets PDF Book.pdf` | 2, 150, 151, 700, 1470 | Mục lục nhiều chủ đề; trang mở đầu phần màu sắc, ghép đồ vật với màu; gắn nhãn bộ phận chim; trace từ về hệ Mặt Trời. |
| `iq/542 câu tư duy cực hay cho trẻ...pdf` | 2, 100, 500 | Câu đố hình khối, quy luật hình và reasoning không gian. Chỉ xác nhận các trang mẫu. |
| `.../2-3-4 Years my book of Easy Mazes.pdf` | 3 | Mê cung có đường đi và đích; `PATH` phù hợp. |
| `timkiem/Tìm kiếm và đếm  28 I Spy Counting.pdf` | 1 | Bìa xác nhận chủ đề I Spy Counting; chưa xác nhận các trang bài tập. |
| `Tìm điểm khác nhau.pdf` | 1 | So sánh hai hình tìm điểm khác biệt; chưa cấu hình vùng đáp án. |
| `noibong/Nối hình tương ứng...pdf` | 1 | Nối vật thể với hình tương ứng. |
| `shadowWho/Tìm bóng.pdf` | 1 | Ghép hình với bóng tương ứng. |
| `trinho/Linking story...pdf` | 1 | Trang hoạt động liên kết hình/câu chuyện; quy tắc và phần còn lại cần review. |
| `number/34 phép cộng...pdf` | 4 | Đếm vật thể, lập phép cộng và điền kết quả. |
| `LienTruocSau/Điền số liền Trước...pdf` | 1 | Điền số trước/giữa/sau. |
| `TachGop10/make 10.pdf` | 1 | Tạo 10 bằng các cặp số và điền chỗ trống. |
| `quyluat/Pattern AAB-ABB.pdf` | 2 | Nhận dạng AAB và cắt/dán hình tiếp theo. |
| `english/Read and circle...pdf` | 1 | Đọc câu rồi chọn hình. |
| `english/1. ANIMALS .pdf` | 1 | Ghép con vật với cách di chuyển; kết hợp từ vựng và matching. |
| `.../Peach Minimalist Page Border A3 Portrait.pdf.pdf` | 1 | Trang “Mathematical Maze”, giúp xử lý xung đột với tên/folder. |

Các file khác chỉ được rà metadata, catalog, đường dẫn và tên; chưa được xem trực quan. Tất cả file trong appendix đều giữ `NEEDS_REVIEW` cho đến khi nội dung đủ được xác minh.

## 3. Structural Problems

### T-01 - Category trộn nhiều trục

- **Mô tả:** `MAZE`, `VISUAL_SEARCH`, `MATCHING` là activity; `LANGUAGE_ENGLISH`, `NUMERACY` gần learning domain; `MIXED_WORKSHEETS` là loại tài liệu; `LOGIC_IQ` trộn năng lực và nhãn IQ.
- **Bằng chứng:** taxonomy hiện tại và các trang đa chủ đề trong PDF tổng hợp.
- **Tác động:** tìm kiếm, thống kê, gợi ý engine và phân loại đa môn thiếu nhất quán.
- **Mức độ:** Critical.
- **Giải pháp:** tách `learningDomains`, `activityTypes`, `worksheetType`, `interaction`, `skills` và `learningObjectives`; cho phép nhiều giá trị.

### T-02 - Directory paths bị ghi như file

- **Mô tả:** catalog có 359 phần tử trong `files`, trong đó 7 đường dẫn là thư mục. Filesystem có 352 file và 22 thư mục; summary ghi 15 `directoryEntries`, còn 7 thư mục bị đếm trong `files`.
- **Bằng chứng:** kiểm tra từng `source.path`; 7 path mê cung kết thúc tại directory. Category counts cộng thành 359.
- **Tác động:** số file, category và assetType bị thổi phồng; consumer có thể cố mở folder như worksheet.
- **Mức độ:** Critical.
- **Giải pháp:** chỉ giữ file trong `files`; folder ở manifest riêng hoặc bỏ khỏi runtime catalog; tái tính summary từ filesystem.

### T-03 - Confidence/status không phản ánh bằng chứng

- **Mô tả:** 348/359 bản ghi có confidence `HIGH`, 11 `MEDIUM`; toàn bộ 359 là `AUTO_CLASSIFIED`, dù `classificationBasis` chỉ dùng folder/filename.
- **Bằng chứng:** thống kê catalog; phần `limitations` tự xác nhận chưa kiểm tra các trang.
- **Tác động:** suy luận có thể bị hiểu nhầm là nội dung đã review, gây sai hiển thị/chấm điểm.
- **Mức độ:** Critical.
- **Giải pháp:** tách confidence suy luận khỏi review status. Folder/filename chỉ tạo candidate; `HIGH` cần content evidence đủ và không xung đột.

### T-04 - Không biểu diễn activity đa trang/đa domain

- **Mô tả:** tài liệu nhắc `pageActivities` nhưng trường này không có trong record schema; mỗi file chỉ có một category/subcategory.
- **Bằng chứng:** PDF tổng hợp 1.481 trang; mẫu trang 150/700/1470 cho thấy hoạt động màu sắc, anatomy và trace hệ Mặt Trời. Cả 130 PDF đều nhiều trang, tổng 4.954 trang.
- **Tác động:** phân loại cấp PDF làm mất thông tin theo trang. Nhiều trang không tự động đồng nghĩa nhiều activity.
- **Mức độ:** Critical.
- **Giải pháp:** thêm `pageCount` và `activities[]` có page range; chỉ tách logical activity khi review xác nhận; không nhân bản source.

### T-05 - Subcategory không đồng nhất

- **Mô tả:** subcategory trộn mục tiêu (`COUNTING`, `SPATIAL_REASONING`), worksheet format (`NUMBER_FLASHCARD`), domain/topic (`ANIMAL_VOCABULARY`) và độ khó (`EASY_MAZE`).
- **Bằng chứng:** bảng subcategory hiện tại và file mẫu đã render.
- **Tác động:** khó mở rộng, so sánh và thống kê; tạo overlap giữa category/skill/activity.
- **Mức độ:** High.
- **Giải pháp:** code activity chỉ mô tả nhiệm vụ; domain, skill, difficulty và worksheet type là facet riêng.

### T-06 - Thiếu metadata vận hành và provenance

- **Mô tả:** record chỉ có `id`, `title`, `source`, `assetType`, category, interaction, classification, assessment và notes.
- **Bằng chứng:** các record hiện không có `language`, `pageCount`, `activities`, `learningObjectives`, `skills`, `worksheetType`, `reviewStatus`, `evidence`, `sha256`, attribution hay validation method.
- **Tác động:** không thể truy nguyên label, activity theo trang, phát hiện duplicate hoặc quản trị review.
- **Mức độ:** High.
- **Giải pháp:** thêm các trường có ích cho runtime/governance; giữ age/difficulty/answer key nullable đến khi review.

### T-07 - Asset type không chuẩn hóa

- **Mô tả:** filesystem có PDF, JPG, PNG, JFIF, MP3, MP4, DOCX và một file không có extension được nhận diện. Catalog dùng tên folder làm assetType cho 7 directory records và chuỗi sai cho `english/2. FC Mẹ Học Tiếng Anh Vì Con`.
- **Bằng chứng:** inventory extension/signature; folder English có media và ảnh, folder IQ có DOCX.
- **Tác động:** file có thể không được mở/render đúng; asset supporting bị lẫn với activity.
- **Mức độ:** High.
- **Giải pháp:** tách `mediaType`, `format`, `assetRole`; format không rõ là `UNKNOWN` và cần review.

### T-08 - Thiếu learning domain khoa học/kiến thức thế giới

- **Mô tả:** taxonomy chưa có science/world knowledge.
- **Bằng chứng:** trang 1470 trace tên hành tinh; trang 700 gắn nhãn bộ phận chim. Chỉ là mẫu đã xem.
- **Tác động:** nội dung science có thể bị ép vào English hoặc `MIXED_WORKSHEETS`.
- **Mức độ:** Medium.
- **Giải pháp:** đề xuất `SCIENCE_NATURE` và `WORLD_KNOWLEDGE`, áp dụng sau khi review thêm inventory.

### T-09 - Folder không luôn tương đương nội dung

- **Mô tả:** folder `iq` chứa tư duy hình, toán, nối bóng và top-view; folder không đủ để xác định activity. Có cùng file ở nhiều folder.
- **Bằng chứng:** 15 file trong `iq`; `iq/Nối bóng 1.pdf` và `noibong/Nối bóng 1.pdf` trùng SHA-256.
- **Tác động:** folder-first rule có thể phân loại sai hoặc tạo duplicate catalog entry.
- **Mức độ:** High.
- **Giải pháp:** nội dung > filename > folder; hash phát hiện duplicate nhưng không tự xóa/di chuyển nguồn.

### T-10 - Đường dẫn đầu vào và nguồn catalog chưa chuẩn

- **Mô tả:** path trong task `docs\wdocs\orksheet-catalog.json` không tồn tại; file thật là `docs/worksheet-catalog.json`. Catalog ghi `sourceInventory=Pasted text(2).txt`.
- **Bằng chứng:** filesystem và field JSON.
- **Tác động:** audit/generation có thể đọc nhầm nguồn; khó tái lập catalog.
- **Mức độ:** Medium.
- **Giải pháp:** chuẩn hóa path và ghi generator version/inventory timestamp.

## 4. Missing Categories and Facets

Không biến mọi đề mục thành top-level category; chọn facet theo nghĩa:

| Khái niệm | Facet phù hợp | Evidence hiện có | Ghi chú |
|---|---|---|---|
| Science/nature, world knowledge | Learning domain | Trang hệ Mặt Trời, bộ phận chim trong PDF tổng hợp | Cần review trước khi gán rộng. |
| Tracing, handwriting, coloring | Activity type | Trang trace hệ Mặt Trời; `free_Look-_-Find-Coloring-Pages.pdf` chỉ có bằng chứng từ filename, cần mở trang để xác minh | `COLORING` engine đã có; tracing có thể là mode `DRAWING`. |
| Counting, addition, number bonds | Activity type; skill/objective riêng | Count & Add, Make Ten, I Spy Counting | Không duplicate taxonomy giữa task và objective. |
| Reading, vocabulary, matching | Activity type; domain/language riêng | Read and Circle, animal movement, fruit matching | Một activity có thể có nhiều skill. |
| Visual discrimination, memory, logic/spatial reasoning | Skill/objective | Spot difference, shadow, memory và IQ samples | Không cần domain riêng cho mỗi skill. |
| Fine motor | Skill/objective | Tracing/coloring sample | Không mặc định là top-level domain. |
| Sequencing, pattern recognition, problem solving | Skill/objective; sequence/pattern là activity type | Number-before/between/after, AAB worksheet | Tách nội dung học khỏi thao tác. |

## 5. Category Overlap and Conflicts

- PDF 1.481 trang là một source asset; domain/activity phải gắn theo các page range đã review.
- `LOGIC_IQ` nên tách thành task/skill; câu đố logic, spatial, màu sắc và matching không nên chung category chỉ vì folder IQ.
- Language là facet; MP3/MP4 là format. Video “Count And Move” ở `english/mp4` được catalog gán `NUMERACY`, minh họa giao thoa cần tách domain khỏi asset format.
- Hai PDF `.../2. Mê cung Trung bình/Peach Minimalist Page Border A3 Portrait.pdf.pdf` và `.../5. Mê cung số/1.Mê cung số.pdf` cùng SHA-256. Trang đã xem ghi “Mathematical Maze”; catalog lần lượt là `MEDIUM_MAZE` và `NUMBER_MAZE`.
- `iq/Nối bóng 1.pdf` và `noibong/Nối bóng 1.pdf` cùng hash; không nên coi là hai nội dung riêng nếu xác nhận cùng source/rights.
- 4 nhóm ảnh trùng SHA trong maze/English; danh sách nằm trong appendix inventory.
- Spot-difference, matching, shadow có thể dùng nhiều interaction mode; mode không phải category khác.

## 6. Classification Errors and Data Quality

| ID | Mô tả | Evidence | Tác động | Severity | Solution |
|---|---|---|---|---|---|
| D-01 | 7 directory paths trong `files` | Filesystem xác nhận folder; category count=359 | File/category counts sai | Critical | Loại directory khỏi files, tái tính summary. |
| D-02 | HIGH/AUTO cho mọi bản ghi dù chỉ dùng tên | 348 HIGH, 359 AUTO; basis folder/filename | Độ chắc chắn bị thổi phồng | Critical | Chuyển sang provisional/NEEDS_REVIEW khi chưa content-review. |
| D-03 | Sáu duplicate SHA chưa được thể hiện | Full SHA-256 trên 352 file | Nội dung/thống kê bị lặp | High | Gắn duplicate group và rà rights/category; không xóa nguồn. |
| D-04 | Duplicate Mathematical Maze khác subcategory | Cùng hash, trang 1 đã xem; `MEDIUM_MAZE` vs `NUMBER_MAZE` | Folder áp đảo nội dung | High | Review rồi thống nhất activity tag; giữ path nguồn. |
| D-05 | Không phân biệt worksheet, book, asset hỗ trợ | 130/130 PDF multi-page; media/ảnh ở folder chủ đề | Không biết mở độc lập hay liên kết | High | Thêm worksheetType/assetRole/pageCount/page activities. |
| D-06 | File English không có format chuẩn | `2. FC Mẹ Học Tiếng Anh Vì Con` bị suffix sau dấu chấm hiểu nhầm | Loader/metadata không ổn định | Medium | `format=UNKNOWN`; xác minh signature. |
| D-07 | Engine code ngoài registry | `QUIZ`, `REGION_ANNOTATION`, `CLASSIFY_PER_PAGE` | Runtime không resolve được | High | Chuẩn hóa hoặc định nghĩa contract mới. |
| D-08 | PDF tổng hợp chỉ có một classification | TOC và ba trang nội bộ cho thấy domains/tasks khác nhau | Mất thông tin page-level | Critical | Parent asset + child activities/page ranges. |

Không phát hiện catalog path trỏ tới file không tồn tại. Exact SHA cho thấy 6 duplicate groups; tên giống nhau riêng lẻ không đủ kết luận duplicate.

## 7. Metadata Schema Gaps

Thiếu: `mediaType`, `format`, `assetRole`, `sha256`, `pageCount`, duration, `languageCodes`, attribution/rights, `learningDomains[]`, `activityTypes[]`, `skills[]`, `learningObjectives[]`, `activities[]` với page range, evidence, `reviewStatus`, `taxonomyVersion`, `ruleVersion`, `validationMethod`.

Tất cả 359 catalog records hiện có `answerKeyStatus=UNKNOWN`; giữ trạng thái này. `estimatedDuration`, prerequisites, supportedDevices và thumbnail chỉ thêm khi sản phẩm cần, không bắt buộc cho MVP. Không gán tuổi, difficulty, answer key hoặc copyright status trong audit.

## 8. Interaction Engine Gaps

- `REGION_ANNOTATION` nên là mode/region config của `TAP`, không phải engine riêng.
- `CLASSIFY_PER_PAGE` là workflow phân loại metadata, không phải tương tác trẻ sử dụng.
- `QUIZ` chưa có contract trong registry. Dùng `TAP`/`MATH`/`READING` cùng validation; chỉ thêm engine nếu có runtime behavior riêng.
- Worksheet Count & Add/Make Ten có ô trống: cần xác định `FILL_IN`/`TEXT_INPUT` mode/engine và UX.
- Tracing có thể là mode `TRACE` của `DRAWING`; chưa cần engine riêng nếu dùng chung stroke/coordinates.
- `DRAG_DROP` có thể số hóa cut/paste, nhưng không tự tạo hit regions từ PDF.
- `AUDIO_PROMPT` và `MEDIA_PLAYER` cần ranh giới: player xử lý media; prompt là role/config của activity. Chỉ có 1 MP3 và 10 MP4 trong inventory.
- Không bật validation nếu thiếu verified answer key, regions, target mapping hoặc solution path.

Không thấy cần engine riêng cho fine motor, visual discrimination, counting hay memory; đó là domain/skill/activity hoặc dùng engine hiện có.

## 9. Recommended Architecture

1. **Asset:** một record/file nguồn, path bất biến, mediaType/format, size, SHA-256, pageCount/duration, attribution status.
2. **Facets:** nhiều learning domains, activity types, skills và objectives.
3. **Worksheet type/role:** single activity, activity collection, multi-activity book, flashcard set, media resource, supporting asset, unknown.
4. **Activities:** child records có stable ID, page/time range, facets và review evidence.
5. **Interaction config:** mỗi activity có một/nhiều `{engine, mode, configStatus}`, độc lập folder/category.
6. **Provenance:** evidence, review status, taxonomy/rule version; answer key/validation tách khỏi classification.

## 10. Prioritized Improvement Plan and Final Recommendation

1. **P0:** sửa inventory: tách 7 directory records khỏi files, chuẩn hóa unknown format, tính lại 352 files/22 dirs, lưu SHA/pageCount.
2. **P0:** hạ trạng thái taxonomy-only; giữ answer keys UNKNOWN.
3. **P1:** duyệt facet taxonomy và registry; resolve engine codes không hợp lệ.
4. **P1:** review sáu duplicate groups, đặc biệt Mathematical Maze và Nối bóng; không xóa source.
5. **P1:** page-level audit cho PDF lớn/đa dạng, bắt đầu với 1.481-page book và 542-page IQ book.
6. **P2:** review các file còn lại về activity, language, asset role, attribution/answer key khi cần publish.
7. **P2:** rehearsal migration catalog v2 và validator trước production.

**Production readiness:** chưa sẵn sàng. P0 phải hoàn thành trước tính năng phụ thuộc taxonomy; review P2 có thể theo từng đợt trước khi publish từng asset.

**Có cần migration `worksheet-catalog.json` không?** Có. Tạo catalog/schema v2 riêng sau khi duyệt; migration cần log, không ghi đè im lặng. Báo cáo này không sửa catalog.

**Next task cho coding agent:** sau khi owner duyệt enum/schema, xây dựng lệnh inventory/validator chỉ đọc, tạo candidate catalog v2 và diff với filesystem/engine registry; chưa bật auto-grading.

## Appendix A - Inventory theo từng file

Inventory được dựng từ filesystem, đối chiếu với catalog, tính SHA-256 và page count. `Existing tag` là nhãn catalog hiện tại, không phải nhãn đã xác minh. Tất cả file giữ `NEEDS_REVIEW`; xem vài trang không xác nhận cả PDF.

### A.1 Summary kiểm kê

- Actual files: **352**; directories: **22**. Catalog paths missing: **0**.
- PDF: **130**, **4.954 pages**, tất cả multi-page; max **1.481 pages**.
- SHA-256: **{len(inv["duplicates"])} exact duplicate groups**. Files giữ nguyên path; không có xóa/merge.
- Detected formats: `DOCX` 1, `JFIF` 1, `JPG` 167, `MP3` 1, `MP4` 10, `PDF` 130, `PNG` 41, `UNKNOWN` 1.
- File-level tags sau khi bỏ directory records (nhãn hiện tại, chưa xác minh): `LANGUAGE_ENGLISH` 58, `LOGIC_IQ` 13, `MATCHING` 15, `MAZE` 217, `MEMORY` 4, `MIXED_WORKSHEETS` 1, `NUMBER_BONDS` 5, `NUMBER_SEQUENCE` 6, `NUMERACY` 14, `PATTERN` 1, `SHADOW_MATCHING` 4, `VISUAL_SEARCH` 14.

**Directory paths trong filesystem:**

- `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)`
- `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/1. Mê cung Dễ bắt đầu`
- `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình`
- `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó`
- `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)`
- `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/4. Mê cung chữ`
- `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/5. Mê cung số`
- `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp`
- `data/pdfs/english`
- `data/pdfs/english/Animals LV1 +  LV2`
- `data/pdfs/english/Animals LV1 +  LV2/LV 1 + Tương Tác`
- `data/pdfs/english/mp4`
- `data/pdfs/english/Weather`
- `data/pdfs/iq`
- `data/pdfs/LienTruocSau`
- `data/pdfs/noibong`
- `data/pdfs/number`
- `data/pdfs/quyluat`
- `data/pdfs/shadowWho`
- `data/pdfs/TachGop10`
- `data/pdfs/timkiem`
- `data/pdfs/trinho`

### A.2 Exact SHA-256 duplicate groups

Các path trong cùng nhóm có byte giống hệt nhau. SHA đầy đủ ở ledger. Không xóa source; review canonical source/rights/classification trước khi dùng chung một asset ID.

**DUP-001**
- `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/Peach Minimalist Page Border A3 Portrait.pdf.pdf`
- `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/5. Mê cung số/1.Mê cung số.pdf`

**DUP-002**
- `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/5 (2).jpg`
- `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/5.jpg`

**DUP-003**
- `data/pdfs/english/Animals LV1 +  LV2/1 (5).png`
- `data/pdfs/english/Animals LV1 +  LV2/1.png`

**DUP-004**
- `data/pdfs/english/Animals LV1 +  LV2/1 (6).png`
- `data/pdfs/english/Animals LV1 +  LV2/1(2).png`

**DUP-005**
- `data/pdfs/english/Animals LV1 +  LV2/Fish.png`
- `data/pdfs/english/Animals LV1 +  LV2/TT (6).png`

**DUP-006**
- `data/pdfs/iq/Nối bóng 1.pdf`
- `data/pdfs/noibong/Nối bóng 1.pdf`

### A.3 File-level audit ledger

`Existing tag` được copy từ catalog hiện tại; nội dung chỉ là candidate. `PDF pages/role` báo page count thật nhưng không kết luận single/multi-activity. Tất cả trạng thái audit là `NEEDS_REVIEW` trừ việc ghi rõ các trang sample đã xem; phần chưa xem vẫn cần review.

| Source path (giữ nguyên) | Format/type; cấu trúc | Existing tag (provisional) | Content evidence | SHA-256 | Duplicate | Audit status |
|---|---|---|---|---|---|---|
| `data/pdfs/Preschool Worksheets PDF Book.pdf` | PDF/DOCUMENT; 1481 trang; activity count chưa xác minh | `MIXED_WORKSHEETS/MULTI_ACTIVITY_BOOK` | PARTIAL: pages 2, 150, 151, 700, 1470 | `a489fe65b6cfd148919ef3c47d662cba746d6971b3bb595fadc9979412c49ea6` | — | `NEEDS_REVIEW` |
| `data/pdfs/Tìm điểm khác nhau giữa 2 bức tranh-BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 25 trang; activity count chưa xác minh | `VISUAL_SEARCH/SPOT_DIFFERENCE` | NOT_VISUALLY_REVIEWED | `f6570fe4e7fcea8cf86f0d8fdc1c9018dcb33f2b03feed2c326309b97833e4ba` | — | `NEEDS_REVIEW` |
| `data/pdfs/Tìm điểm khác nhau- Picture Hunt_Password.pdf` | PDF/DOCUMENT; 15 trang; activity count chưa xác minh | `VISUAL_SEARCH/SPOT_DIFFERENCE` | NOT_VISUALLY_REVIEWED | `4d73d0f7b31c7ced53cb24325c4b9d97ce6b61cc2669b104f793ce9f20fcb248` | — | `NEEDS_REVIEW` |
| `data/pdfs/Tìm điểm khác nhau.pdf` | PDF/DOCUMENT; 15 trang; activity count chưa xác minh | `VISUAL_SEARCH/SPOT_DIFFERENCE` | PARTIAL: page 1 | `07cced94e5b3742bcd71a4f117214585522498fceb61613e60a0b6aa99c41c76` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/1. Mê cung Dễ bắt đầu/2-3-4 Years my book of Easy Mazes.pdf` | PDF/DOCUMENT; 80 trang; activity count chưa xác minh | `MAZE/EASY_MAZE` | PARTIAL: page 3 | `837b7401b9caedaad7554ee2b11ca75390c69236b619a6ec23b71407c240bb44` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/1. Mê cung Dễ bắt đầu/Mê cung bắt đầu làm quen - BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 11 trang; activity count chưa xác minh | `MAZE/EASY_MAZE` | NOT_VISUALLY_REVIEWED | `0c25f3efcd3f1e4ebc49463f3a776dc3d10b67fa8edc0c966a5f0bc30fdb6110` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/1. Mê cung Dễ bắt đầu/Mê cung cho bé bắt đầu - P1.pdf` | PDF/DOCUMENT; 12 trang; activity count chưa xác minh | `MAZE/EASY_MAZE` | NOT_VISUALLY_REVIEWED | `781b32a4df6207760a003d36ac71cfb7a4527fc9cb17968543ea23a82c1a52b3` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/1. Mê cung Dễ bắt đầu/Mê cung đơn giản bắt đầu.pdf` | PDF/DOCUMENT; 9 trang; activity count chưa xác minh | `MAZE/EASY_MAZE` | NOT_VISUALLY_REVIEWED | `a7ce83f66de43494e41126f2db228093dcc16065d87c1fa1ed2ff974cb7fc85a` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/3-4-5_Years_My_First_Book_of_Mazes.pdf` | PDF/DOCUMENT; 81 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `e49460e3975d35d68ec8d61778dfc79318801df882c8f270142e6726af1b6c12` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/4-5-6 Amazing Mazes.pdf` | PDF/DOCUMENT; 83 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `92680c130c38601f27b23b9638d2c291aaeb3046b6298990154c14847c72b1fa` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/5-6-7 My Book of Mazes Animals.pdf` | PDF/DOCUMENT; 80 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `b84e92b4fa5216020dc12b606533b7eef515a63d7627daf970dfe0487f0ddb02` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/694561998-35-Mazes-for-Kids-A4.pdf` | PDF/DOCUMENT; 46 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `915520d6d51071bcb7ade5ed6695ad9944035727817d7177c7fdd42336a97230` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/781094399-Doodle-Maze-for-Kids-3.pdf` | PDF/DOCUMENT; 64 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `7e7c6fa375a24d68f31bc13f22baf00575f2eb716f160b06404f11e09b628b20` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/Labirinti-Animali-2.pdf` | PDF/DOCUMENT; 25 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `b9adda10a2e481ef52c282cf2733f107ed3098d6da3a25053c4773a2b20fbd1b` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/Labirinti-Bambini-5-Anni.pdf` | PDF/DOCUMENT; 15 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `8c450a37b455351efd66adc74e532915f6bc8386aa403cfe33d43586e397a84c` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/Labirinti-Bambini-6-Anni.pdf` | PDF/DOCUMENT; 24 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `815cad3c0f2231380e950adea61ec44f6d8219117cd2419d6567bd9e509d8586` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/Labirinti-Facili-Bambini.pdf` | PDF/DOCUMENT; 9 trang; activity count chưa xác minh | `MAZE/EASY_MAZE` | NOT_VISUALLY_REVIEWED | `5b041a6c3735890931fe1a0f0e68460b27996c184e02b537722d33f3f20bb772` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/Labirinti-Facili.pdf` | PDF/DOCUMENT; 33 trang; activity count chưa xác minh | `MAZE/EASY_MAZE` | NOT_VISUALLY_REVIEWED | `92bca0a3eac145b29b563eeb89bb2dd6f0b66828354b0a0f6ccb683983196b99` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/Labirinti-Fiabe-2.pdf` | PDF/DOCUMENT; 9 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `52b3c513c4e55cbbad27dc26ccde9fc47a6b09b34371b31769a01c9d63c23266` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/Labirinti-Natale-2.pdf` | PDF/DOCUMENT; 9 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `f92e59d438529efd1597ca2ee5fc32110aed7d7156c7ebf049771082191bfecf` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/Labirinti-Veicoli-2.pdf` | PDF/DOCUMENT; 9 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `7229d2c6351b246f57b5120bd07ddb15049d9264740e6ae4cc59ad5463daf3ff` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/me cung.pdf` | PDF/DOCUMENT; 80 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `6c52af27f59a3ff4ab9299ece50d02fcfa8dc0ca77b16ac8cde16d8fbef3ee1f` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/Mê cung - Lã Thu Hà ( mẹ Bíp )- BIP KIDS.pdf` | PDF/DOCUMENT; 8 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `02a63d602f80fc158dee2ebb0f7626c9d39e52859adc2200d823caf3d6b53ff3` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/Mê Cung 1.pdf` | PDF/DOCUMENT; 44 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `097e5618999ae98cbc22f1b11116b0aa2f03264628fd24933d5f915e87cf0ddc` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/Mê cung 50 Mazes.pdf` | PDF/DOCUMENT; 51 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `0db44f8419168a414d2e088f66305c610e78f2102c0eb75b05669ea8d6771596` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/Mê cung cho bé - Lã Thu Hà( Mẹ Bíp)- BIP KIDS.pdf` | PDF/DOCUMENT; 20 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `826f7831c24050e7e020dc153ad207760c48dbef8fc6f0a36fb7087b4af029e8` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/Mê cung cho bé- Lã Thu Hà ( Mẹ Bíp)- BIP KIDS.pdf` | PDF/DOCUMENT; 10 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `e4e4934546cca2392325eefc553186e21b83d4dd859b138598efa561a780a750` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/Mê cung Trái đất - BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 5 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `382893c543e528f0324f2f452ab640b7fc63cd937ddb7e2915412f88a78e9b88` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/Peach Minimalist Page Border A3 Portrait.pdf.pdf` | PDF/DOCUMENT; 25 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `3eed119f7d3ae6cf98609bb85c6acf022c4d101d569dc9467cce49867d94fd0d` | DUP-001 | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/2. Mê cung Trung bình/TT Huong Duong-me cung 1.pdf` | PDF/DOCUMENT; 124 trang; activity count chưa xác minh | `MAZE/MEDIUM_MAZE` | NOT_VISUALLY_REVIEWED | `34e646742b7a46ff75627e2cfcffcd39555f8c090d5abab77dc57e66269299dd` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Labirinti-Circolari-Estate.pdf` | PDF/DOCUMENT; 15 trang; activity count chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `361fc8eb428ec059b43f73598bbd2cce80e60c6f07b5ac8df1b773bd7d3afbe0` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Labirinti-Difficili-Bambini.pdf` | PDF/DOCUMENT; 15 trang; activity count chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `874506d8480d243e1c7f9dde447813ffbf22f4bdf5e7377293a2d5840c9fda8d` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Labirinti-Difficilissimi-Bambini.pdf` | PDF/DOCUMENT; 15 trang; activity count chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `53fc4e3c787b6df4aad1a7f5d12f17be551ba32f5f28f9c0892f81d361735537` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Labirinti-Estate.pdf` | PDF/DOCUMENT; 9 trang; activity count chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `938d5e0b5b44f586f5cbc6b483cdba04901c3332fd54b0e2f4b820298fde7e13` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Labirinti-Fiabe.pdf` | PDF/DOCUMENT; 8 trang; activity count chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `625d858b9531622d5841232d99cc9b8ab3e5c230c4d60b4d0f789effa63c449c` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Labirinti-Natale.pdf` | PDF/DOCUMENT; 21 trang; activity count chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `21e56c30849f0a5cc373be489f5fb1998c9e706f61b0f5532eafd38e70585ff3` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Labirinti-Pasqua-Difficili.pdf` | PDF/DOCUMENT; 6 trang; activity count chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `9cafbdd21de3cb064fb015baa08e34ed15e37aad9d56f9d4f19c9e32df39f25c` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Labirinti-Pasqua-Facili.pdf` | PDF/DOCUMENT; 6 trang; activity count chưa xác minh | `MAZE/EASY_MAZE` | NOT_VISUALLY_REVIEWED | `6b1e5f4dad9754ff27fdeb23c14fc71cc4eeb1fa3d1e6a75a9acd8e38315b7b4` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Labirinti-Pasqua-Medi.pdf` | PDF/DOCUMENT; 9 trang; activity count chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `7edabcb8a29f1eb689e76429c798915822e073407bef2dd3eeb6596b4c2e5e22` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Labirinti-Veicoli.pdf` | PDF/DOCUMENT; 17 trang; activity count chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `5abd38c9c02583f94c0221b295ea34aea8614c01629e9e4f6a260d20276c8168` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê Cung - Lã Thu Hà( Mẹ Bíp)- BIP KIDS.pdf` | PDF/DOCUMENT; 18 trang; activity count chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `e038555005595e14a27cbec542fbea9f1a422fc2b60cb4cb43eb578b5f60cfa4` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó.pdf` | PDF/DOCUMENT; 55 trang; activity count chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `359ae86b6dc6e719ed82a4bcaf3cba588e5a8229f8fe43f9813d4f4e20c5fc14` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung động vật( khó) - Lã Thu Hà( Mẹ Bíp)- BIP KIDS.pdf` | PDF/DOCUMENT; 20 trang; activity count chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `df6d3641b83e1cf0423aec21a97ad02879a0a79e5dd242c0b3fd62cd81616575` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/07dd5b96064940db9ef3c93d579033f6.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `cc9761212fe13718555437ff8fabca852ee5775e521f1d610ea96c4b4294436b` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/08c1142c3dc75104109c3a197afc0ad3.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `3217ba7fac0f65cc0dac5d87f31689b97ef6a670f7b773ebe4e3dd748429ca05` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/1 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `075b38f2c707a802cccd7285b01368f969beefb18c6387a7b40d66149b337c0b` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/1 (2).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `ba5ce1fbd33073e9cbe4e87d29d77e99047698240e583ece5610126951ee44fe` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/1.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `4548879032d9666fbc340bd8ed2bb89411b5998bdbd39e0ee8018146326f4463` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/1.ok.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `c1a0a2f072619d77e922cb26418fc48222e0dfe23dc5e847ea68646c964432c0` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/10 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `abb2845dc6ea7825e9eadbf694c2029792bff3e0cae4574d7a05f54ca2a75b97` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/10.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `c39267e06488dd63c8d7e6ba430f4a2b3f3c0c7fb08ce2b79eb15c58ad5f4c6a` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/10.ok.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `ff1f48865ddd2a05c7554ab339c5008b07c5e9ebce0f949f167a6f32e898dcfa` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/11.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `3019cba6a8299c009bb57918a207482856e38f68a25ceca91bbff99a98641e24` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/12 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `15db1b7d8e901a223bed4bd46acea394ea9407f7426977ad7b922ebc40beba7e` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/12.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `5e0197080cae1b32a145a46d997cee8041b8dad0c310420d0fcce49144d05fd9` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/12.ok.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `3deb805a764f09d538a9abf1a53f09b512cf863f0088a7464079ae6de09a468a` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/13 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `49685fca1e42ce64e23429ae167b2aa4eb3007848d310cad4bfa9bd4d2d3e6c6` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/13.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `2509b09541e5aede166333dc051a3d089fd70e407c02647690b10e759ad5db77` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/13.ok.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `5be20a9229bc149917e6c3f0c5419116a74fd926c40741c3f92d1b04b4cce273` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/14 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `426b6ce73406610609a00e1f5f60a98ead5c6e33c1e4da63c24cb00ca2eb01c3` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/14 (2).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `67a1b81b3808bdef6aadb5c965d3a35b49d2a35fe336028a1945bb6ecabf29fe` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/14.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `8f0664a3f336bce1a59516f7713a7b20f8a9d971f1bf15036023afe774cb98e7` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/144d5a0607e9618a84eb20bf98a01848.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `8ee3e61c892bec22d9fa8094e61b41b0b2bd6517398edde909ec3b99b1315f3d` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/15 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `0dcf9f3a5be21f6ee906a21e142d76bac8c0b7660ad2f1bab033366bce0101b8` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/15.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `3bab5bdde819336de179a6414f682fd876ae46b510f001efb3b66837f0b06f42` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/16 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `466d3943500b8e05540429f3329afeae8901ff3ea14549323e161357cdc7a577` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/16.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `7e60385925503a4d1ff5419698594b77b044c6474dde82e38077ce2288e2aa45` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/17 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `e9ca989df3c766571ec525565a8150029167291e08702bc95208e413a2a0c6d6` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/17.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `62652fbdbbc755d022468f63db51f0ba1981249d45751044396af595e2cc9ede` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/18 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `db8d0e3ea390e7af1bcb8d23379e9c52d79b78cb38b9981308e32398439daedf` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/18.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `6bbc97471df0706749a41a7c6611231810d88e4d8bb5cd62ac4c214fb338fe9d` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/19 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `cff854bb39ff7a8d417cca9b250f736f515280ad34926b8429fa66c6a78eda42` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/19.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `28fa51987887482357e5f274a3a72861ee96ba1b516684d0c93893ad7b990209` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/1ca41ee2aebcf110d838874a3e5e768c.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `dd76d43c55e03cc33b19f47ca685a364b161ee0e6fa182d2c25890cd97705d67` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/1d6e536a0c1bed16a2127fe6f105ec83.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `ea8f059b929b2ac16626d8e00bee6aa174168eb85c2d1f6e197b9c8b253ddbf5` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/1e0b86ccfa153fbfe3af33850b16074e.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `2cf4c8f078f8c44ef115f328b1688130c802abf56911543a409e0995824c3115` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/2 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `94d094541ca26682adcb2d586d39e4b30327b0d64365b25e1dc0b1dca6bc2659` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/2 (2).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `7bf650a92886d00996afc4c5324b673690bd2ab4421b3d07bfab0ab98ec2ba66` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/2.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `a5385f07d42250de2ba986c2d66cd024abec09c7e66c03eedece9cce76cf8276` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/2.ok.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `86772e36cffd4acaf9038bc0ab9488fef13dd12d493b18a4e80105d37898d706` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/20 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `3a53e100361e4f69e4dbbe24897157b948248e94fa2a65cae66293eaf6adf70c` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/20.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `cf11fd2ddde04c19735f52e248f1c1c5e0fcd03b8602154068c57d464fffb2c5` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/21.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `db0a99427230e51eab86182834c845c8bd0e7da2b7013bacdb9b918a38de0e5d` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/22.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `bb9eb73dc7f65b488813e6f3c8c310e810b3456ddcd6ac25b4e92aba8e0f8fe2` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/220d10ae47061e4e1f57e1fef60d4f2c.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `d5534ae9ac4a82a4258071d16ff5c212f4a3b9ecc698e70a259074fc1dec0b38` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/23.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `084030ef9d879422c371f218671d127f6f34af738114ea09d3971ceea101612e` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/24.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `1557706a56c8e2f18b5d0335251fbe16c1c1b1908603ae1562343e1e23e3206c` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/25.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `9d58835b6dc59da46e05266deec402f43f5a79648bd30a3c2db6e03aef14ce4f` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/26.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `48d473f9009bf540ca3013dfdffbf447caac61fed6630f073cb5d212a9e7cc8c` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/27.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `a8b098e104a00c6125e07b5709c0ca63bb49a3786f75fc1f3d8068dc0e115763` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/299b06b6edc232878902eba994f65c0b.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `0f1af5bf7acd443eacb8428cbbec93eeb62a1d9366c26a3a3edb021469025676` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/2c4e0b7be0b8611b1b6a0a5ddab314e6.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `eb240ba7f5922ef63f11affe1ef4007f6b8cc1005ebffaa16a218815053e09f7` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/2c839bb749ce57acca33436742c4f31e.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `49e179392a38039eee9059333daa21950ce757fa00f5bb6fd3c5b6c25bb038b0` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/3 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `141cf748a502e4e95de2f6dd1679198a7e5d191ec74fe30c25fe6cb85cf812e6` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/3 (2).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `2f550724aae1db837c42f2e430d35627c1ff0fd364ca8c1348e3370cdbed4970` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/3.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `a896ee847642c78f4e4b241b5d2d84b44b03ded62216959df1d4bd93af7a70b8` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/3.ok.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `2748bb4d5f9d52003fecb1a6fdc00b0f825ad4f9baf6249bb7631c47dccc9b5a` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/32af864b73249a278ff48a23cee0881b.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `6204dc8f2df35a1baa2855e02369f09bb6eee3921cbb0d75f7c7e9762b2330c8` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/347fb0029b47a95f235a47d5e60efaec.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `e88b906e17ba017edc3fdd362f32d859b9ed5fe331fcd7f93c7c90e41159803a` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/3827ab2aa9ee18985ed86bdd8d84231e.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `f50900f64df2729761cc2fe40a73a3d6a05fdc2c4056e7e0372d1b784e39c0cf` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/4 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `8ae519b9a25c9db15489ca3e0fdfe7124d57857a4120b8f80057fe108e2fe260` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/4 (2).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `112ab9e62d9b8a080b50b39f4ab15afef8b8fd1f8d9437524343e54f0b8fe35d` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/4.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `dfd66a38cbe75defd1a96c3d46eca197f414d18838e04035e1660f6443598054` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/4.ok.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `8fedb65137eb9c8ce932ca91935309e6367a526f12a5056b0d9d9cf7a2a51255` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/4023c5bcfd1cec2083c4aadfa4275931.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `9e88de416df6f4f28c4e4cf29a7f20aeebca065e3336599acf1901181352fe33` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/413c23696eead44d8bb230644e588a77.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `2032560c59e4fb21a1a0d1d3122c82af5a44bee2d09caf292b8e0ac9bb2b7d2e` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/41d300be4c3879b295fa6681ad6c9ade.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `d1b1b58d40ca915bfcdabfeb636d6ad0406b2d7a84894a7433d266d66a394820` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/5 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `e4e3b311ca0e69eb80877bb575092387b460c77331a869930b6cb840ace289a4` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/5 (2).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `8d0a8b5897d504693fcf4436fbeae08b3c1dfab673db2d25759c94ed49c281e7` | DUP-002 | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/5.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `8d0a8b5897d504693fcf4436fbeae08b3c1dfab673db2d25759c94ed49c281e7` | DUP-002 | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/5.ok.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `030db24f6f54ee459d5713df4a023faa3fff073f962388fa478b78574dfe834c` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/56ef82eefdd8758f1efe5289fb7e114f.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `85d8f1d0ce57838b05a5bf05ce9ff9b7567fb7dcb932f351f54479eba5726155` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/6 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `f3b229e52c1e48a1b0c0ac35720da08d242383e670b7b27e7ab0b85900298fac` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/3. Mê cung Khó/Mê cung khó( file ảnh)/Labirinti-Animali.pdf` | PDF/DOCUMENT; 31 trang; activity count chưa xác minh | `MAZE/ADVANCED_MAZE` | NOT_VISUALLY_REVIEWED | `852a89237c56d33bb2e63103f2ed9c16841b1689a47386088e911f23250711ba` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/4. Mê cung chữ/Labirinti-Lettere-Alfabeto.pdf` | PDF/DOCUMENT; 26 trang; activity count chưa xác minh | `MAZE/LETTER_MAZE` | NOT_VISUALLY_REVIEWED | `c7f4baa5db40c5d33f361af5d4f995393a20c0a8f258842ad445985c06832175` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/4. Mê cung chữ/Labirinti-Lettere-Maiuscole.pdf` | PDF/DOCUMENT; 21 trang; activity count chưa xác minh | `MAZE/LETTER_MAZE` | NOT_VISUALLY_REVIEWED | `59c05890c10eb7425a92bc750363da528b104417f6566e5236f6817172601a83` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/4. Mê cung chữ/Labirinti-Lettere-Minuscole.pdf` | PDF/DOCUMENT; 21 trang; activity count chưa xác minh | `MAZE/LETTER_MAZE` | NOT_VISUALLY_REVIEWED | `8db5cd372caf258c64a5c4599c83d8db0e9939bf1bbca3652d5dc9f8128b4d45` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/4. Mê cung chữ/Mê cung A-Z .pdf` | PDF/DOCUMENT; 26 trang; activity count chưa xác minh | `MAZE/LETTER_MAZE` | NOT_VISUALLY_REVIEWED | `fa67c75cffdb4bbcf62afa53b31a576d10948e54293936ff6188b464715291a5` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/4. Mê cung chữ/Mê cung bảng chữ cái- BIP KIDS - Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 10 trang; activity count chưa xác minh | `MAZE/LETTER_MAZE` | NOT_VISUALLY_REVIEWED | `c6705dec21281728f34fe5e26bac933d4163868b68221a42ce74e4d8dec5de53` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/4. Mê cung chữ/Mê cung chữ.pdf` | PDF/DOCUMENT; 27 trang; activity count chưa xác minh | `MAZE/LETTER_MAZE` | NOT_VISUALLY_REVIEWED | `2ff84bdc5ea773491d661c78c80f69d9b5b94be1321fab1c72e6c6b2d529732c` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/5. Mê cung số/1.Mê cung số.pdf` | PDF/DOCUMENT; 25 trang; activity count chưa xác minh | `MAZE/NUMBER_MAZE` | NOT_VISUALLY_REVIEWED | `3eed119f7d3ae6cf98609bb85c6acf022c4d101d569dc9467cce49867d94fd0d` | DUP-001 | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/5. Mê cung số/Mê cung 2026- BIP KIDS- Lã Thu Hà( Mẹ Bíp).jfif` | JFIF/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/NUMBER_MAZE` | NOT_VISUALLY_REVIEWED | `c106895bca149ed85847f47235d41bb6238ba83b7c6a1cafc5970bb68c216b81` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/5. Mê cung số/Mê cung năm mới 2026- BIP KIDS- Lã Thu Hà ( Mẹ Bíp).png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/NUMBER_MAZE` | NOT_VISUALLY_REVIEWED | `096108dd815767c5521d812be82518a7a91e693861e5a9e2e5c4b886e2156eed` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/5. Mê cung số/Mê cung số đẹp - BIP KIDS- Lã Thu Hà( Mẹ Bíp).pdf` | PDF/DOCUMENT; 11 trang; activity count chưa xác minh | `MAZE/NUMBER_MAZE` | NOT_VISUALLY_REVIEWED | `4e5adbd8923edb10e324df71118b80301d324d4ea46eabb6cffa5b46cd72d3ca` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/5. Mê cung số/Mê cung số- BIP KIDS- Lã Thu Hà ( mẹ Bíp).pdf` | PDF/DOCUMENT; 11 trang; activity count chưa xác minh | `MAZE/NUMBER_MAZE` | NOT_VISUALLY_REVIEWED | `da6e0afe12a3812f3bc403b2903c1f5daf2cd74a4ba0d19e8ee11da0edee7b63` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/1.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `f0e1704f580230dcb15e77d3fab628ba76667453dd707d1e3ab5fadacd31cdbd` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/10 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `27374291f6fe33e35aeef45c36a816ba69e299feb88a17a2bd388660b8fc93c2` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/10.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `33e423113419e6f7044c06097604f8aff4241923f4d4247d6ecf8249565952e4` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/11 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `ac11dc3439d933c41ee9eb988bfc7d683438b259187bb0848314b6f1e10b9114` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/11.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `02da4e08c45b499276e834c30f648e8f7d367eeb9ab7eea79c9364ec75cd756c` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/12 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `99c6c3ed8b6985eabf658912effbc2effa39c6dad06c70678846ee078448b6d3` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/12.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `3b801ee6b6b173f2b48055f3162ee9d6898b0432480d3460846e23e8a3f9a77f` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/13 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `162ff90090f3eb2f2b5e802084cd04c39a005520f3581f96b2ced8583362ff35` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/13.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `ae3f3cba2ef093710ef68e6195bbb8ea63670feabcee77134976db036524acb0` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/14 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `ddcc40312a6ffc50b5d539036305facaf2a46176b1fc0e40b7a3c706fe376c62` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/14.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `76537f451e5d0a95e18b92f89aa7445c3637ad781d2f0203108289d38cd83786` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/15 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `d21015905be1af7798eb65018f93c76c322f0692f0719fc4e44d8faaa119b0c6` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/15.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `6023e146a6f2a9939c58cc3d11dcc146a31530353300fa3a0779d0d5e85f9e21` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/16 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `90e8e6b9ecaa3aadbcf7fb86ec125f1c37b62565938790e9de0e2ea3bb399169` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/16.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `0a5ec796a2ff6dc2812d586809d4bcff96b2fb1330fa7c80ef2282eaccc0cab6` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/17 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `6939e1b4b79a4b2dffec98a7ccf213f6a366afda239c662792f4d36cd02d7eb8` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/17.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `2248c535fa1161a7851a95424f29beb0de02a14ef74e6a3687b714dd3013dbaf` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/18 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `06ef1f0ca9f19eb89c471db53537539d5ee777ec47d89987991336bd5191a8be` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/18.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `c528473b515ae212090c0b328f5d0b73dc4611830500dc060c742baca3c97628` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/19.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `e0aaef2bbd1d83a7877f76844b84621a1c69c17b319fcf10ae4deab366b52754` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/2 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `d7d09f0f773488d595f63602de16f783c5977effbb8f15dd092a0bc22edc1b91` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/2.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `131c279bbbc714e3082d6ee71ef7286c95c2c4952dd21dc0f81fe87158a80501` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/20 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `fb68378e9469adf39e7cb1b297049eadff758e601ba3bb853c03267a17c25303` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/20.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `246ce31e40ab3b7f1216db0965a383908b3ef0de2590b7b4bb81ea4c4a6b02e0` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/21 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `cdbbd86c8bcf4f08d4cc9c8af20458c9efd913499e6f3bfc9e27da73f225abc8` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/21.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `dedd0ecdf6cc5e9e181546c27b1f04c3c1c3acb1cd5efed512236ae00a914a61` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/22 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `368906db20edf4215c54902dbd6ed14109284e4f21ff458f91e76f459cbd1bb4` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/22.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `fc697cfd1cc4e2f3f6b9415a443b23f9a075b3dc23f498da755fbe1a30e1ba82` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/23 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `7e5af363664e799abefc106203fbc6e7cd5dba45913c2fb76799ec3a52b8f4c3` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/23.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `2e496151f00244436304f2bd782963c72802c20fff505f9efea6a147c9f378c1` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/24 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `7d24ab03903939c27a95e9c70f82cb9ac769e0bd218698c884dea743d86607b1` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/24.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `7d53a45730f65f6fb4eafee685d40fd6ca1bef036e55c7d5bb87c0d3bf3aed20` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/25 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `512bd1292a2f786745046fa292ba3ec343c65bf5d4e0d113496be08b5a7efae4` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/25.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `d281a2607053ecbbe78de97c721369fd1cff1ff7d790ba1300e231be18a4a521` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/26 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `31b25c8967d04bb44f2d6a3aa9a24489a2a00551771f66d92a6a73aa33caa452` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/26.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `7a1dca1600462b32bec4365e4336f04024e1acebe0bf96821803a6716693e073` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/27 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `05df3d536fd19a786834c80546bf76933bb08cbb0f2aa2df26e838465df49353` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/27.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `53e7bc4ab97d5cedb713076cf125cf9aa0191995c48caed05d7191ca942e0b2f` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/28 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `d18a520cfb17f4190b777bb3499e2a369875e056d48398985ace8dd77648d506` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/28.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `8e1b11f0d36d43592f9a523d877e495adbeb63d9fabda072c0b88434d1c5ecf5` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/29 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `80ba915fec94f05248967884d10e507d63bf65d1703032ee52a0eb5d46fbb239` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/29.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `b9f128e861b52ede0590f4d976fe743dd445ef8377ac353f08593833650ecc23` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/3 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `d7fd4f594ff5543b5389923c041754410551ab3d464e0e87bcfa2d172c8c0341` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/3.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `139ef4d6fee022e7c37652d8a04734145b8ae6ebefdcc5b982a209eee90d77be` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/30 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `1e6fce9d254bab834da88af77c34c23024930b330f8d7cd5630811076ecb0cb0` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/30.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `6adaaa5c164107fc1129eb082e27d3cd14ba9c51bb424d5eb6a754bea7c133ed` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/31 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `2a981f991cdb0cb15c9e5e6b28c8cf5fee2b3c73bff6d5c21ac914600f7a3b58` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/31.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `c72ca714b5316e54d93cff1e3e493dcea3ed7d757111e0ff1d6ffbbb5ae31ca4` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/32 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `f4550a293acbf32a78e10f5c903475674c40b7c2d0635faf2d9de7262021af23` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/32.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `ef59abe301cbaaec0450f10a9c29ca19dc281b510712505218f38735dbb7297b` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/33 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `07ad740a028915bda5382ca13656e8c1c4d2013365451beac06a9590902b2576` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/33.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `7d8d3ce1f6fa7d84ea1aeef7948861c7c62f8dc3b178bc1eb97636700be4cb08` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/34 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `221de2fa318b0824a0449685bd1e5b6b9885c0e263728499ba2f40b1e7069974` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/34.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `5072f8f9258ff82cc351a9ebabf37ea6cbf5b3cd799a929cd0301b2ec211da6c` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/35 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `3ce31d172a4242f97da35a4d520c3c0529a92c511a00bcaa0f4aaae01faca066` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/35.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `e205030365b8115a78e259f3abba61aeef60ee437817afbff9150d2b73effa3a` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/36 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `5e4ac1e07f721bf8153938124377ed9571994c4125fd403b3424a9216ea852a5` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/36.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `0cdcc4d580037f66c9c090bc7e8ed76d94f83a8a07d351c69f1c6619dced16ca` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/37 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `43e592969b9520385d35c633ac0689c45d0ef7b42c9d02d19fe6164c5a3ca367` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/37.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `e947efeaef37b2d87504f47ee6fb1baa10d96f7bf558274f5b01505642b03c64` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/38.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `06dba1039735f64624f12d78a44a5e8a5eea48bc6c299313740811aca5aeb00d` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/39.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `ec8da27807658942b459fd23b609a5dab8f152445e53148db15613e5d57f0e89` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/4 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `727d528c0173f7d0f5b2cf6095e88647d068917c209825618a13e8a393695491` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/4.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `9d9e86a6cf7c7a337b1c4e877b1465f202c13ebd1b09ce443973e8737bc97d9d` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/40.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `97472993739e477f8cc6ff4af4374d20bcbdcf6e4439dc4cbec99d92db4821c8` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/41.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `ba4b8ad9b528bf4c4bdb8d9a595bc881dc5620db0e584ef53cc4ab327b744101` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/42.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `5476576d1a21f79906a171d5dc1021fb295a78d9e57b1da3ee697b2930608c3a` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/43.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `b58a3b1b71aa4fb6d6822e2477d1d39b11b7ea0a7aa8d01f2924624c78d1e36e` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/44.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `53a67ee09daf22846bdc0021a7387048456e3c75be421fb458aabc2d2c61d6fa` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/45.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `13b89cf2e6f5b58020908cab5c81b120b9f524732a0f5afbb8d2dd8632cab74b` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/46.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `d9f9d57ec1a60ee00d44eddf5aeb1f3759acb41b2503c8d91ca24beef9c7101f` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/4695101.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `56adce86380ec0fd8d3a975ae498f1f6899ad6ce53ccd1a27a4e7e173a88350e` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/4695105.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `dd93d966136002a596bb57cc1d0eeeef3d93269235e54dc19a327bc0a1a446b8` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/47.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `04a073e011f391ab9e68add16dd7065f6767c2140b2eda6148b3cdc223397134` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/4705607.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `407aeb2491e0f871aef6d39a5a532c1bb45daa37b107fb9eda8f9eac07a7d955` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/4727941.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `8b797b49a39d7fa4adbfa70ecaa8cbb1a641aee89a52673d64ee0aa5dd8040c4` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/4728798.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `8bb44aed594b397705ae927908640a20d077a3c4a7e8ba258b90e100b69128f5` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/4730975.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `8acd05fd8a23c0206674bea443b69c9125d592a0490447a737ce3c6a4091c544` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/4780161.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `f6746aa0464beb1d21f13b357e35b14a7718e98da038206f30f73a9f3ab0f0df` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/4781271.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `6a61393fc2cf48459c51636f96964c91d8ea5acdc1f02b39726c2fb2236e7c34` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/4796060.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `f9c4ed774a625b1a4415a47c65c9678862929074e6f408d53f8f239b3fdc04cc` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/48.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `c9c7d960885c0417df1b4820b6ddc35e79eb38438229cb2f257b8bb174d9e760` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/4827401.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `ac8726aeafef0d8ccbc1d435b99b6be0e409bb5b517ef620db1eec65027fb686` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/49.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `f9f97f05d61435c6357a8255a853b44061c40fd174e608ab006cb5f5e943a1e4` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/4907222.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `dbece55b28e5eaea34a56a81d7c0a340ad4c19d89222d5b427f9b178d70bbab4` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/5 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `92d94d30f1f9e911d990bbbeaf271382e6149548c70aa828e294d1a526c6a776` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/5.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `f918e0bbdca84f9a97bd76cb7768616057b6fbc6f320c475b1dc694412f6d0a5` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/50.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `6e0b99f3bf6d79353b59c60f115e39e240d68d12a20ebfc5860d15da6e535644` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/6 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `d00b383aaf0504e4414188f925f3338cbff2a3edf0d4ee3901b9cfaca4666d76` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/6.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `6f6f59667e4b3e6b73f4fd51dbe85a87e2cdf2b70c11b5194d9176a3a757308d` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/7 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `4faeef6f418d2e32bbb3ab1122cc4f8eff8fb83c3bd87b23e7721e0d263f6d70` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/7.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `69e74426c1b96a71069eef101afbab11263e116124b867b06133ac0a146e4fed` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/8 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `d0b8a490c818bd21527a6bdbfa6f1d87a2ae41f4113738fe1df05294fc09addc` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/8.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `f516096cfbaa1906296e2f4de44a8cf89f6d367284f29e35c5ed031626602448` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/9 (1).jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `ab9783bf357cda93e7a18a0bc6ffc2c2070996548aa8321b0c7acb3b0d7c5c76` | — | `NEEDS_REVIEW` |
| `data/pdfs/4. Mê cung - BIP KIDS - Lã Thu Hà ( Mẹ Bíp)/6. Mê cung file ảnh tổng hợp/9.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `MAZE/MAZE_GENERAL` | NOT_VISUALLY_REVIEWED | `a41b46990297532fc44ff0d0d2e731b6985f558f32bfebc743313b1b3842abb7` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/1. ANIMALS .pdf` | PDF/DOCUMENT; 26 trang; activity count chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | PARTIAL: page 1 | `97452413e1541518f38feebaeee5abe02332d86370a04643eaf3fc6e2b04333f` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/2. FC Mẹ Học Tiếng Anh Vì Con` | UNKNOWN/UNKNOWN; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ENGLISH_LEARNING` | NOT_VISUALLY_REVIEWED | `499c0d0f1dcbab9d9807485b154e673fc64ee519d3692e65ee02302ddf00a07a` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/2. MP3 FC Mẹ Học Tiếng Anh Vì Con oki.mp3` | MP3/AUDIO; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/AUDIO_VIDEO_LEARNING` | NOT_VISUALLY_REVIEWED | `ac711d22528ba8f17c1ebb5b0e5228d18b7493dd3f08e953dcf62a9a8f605bc0` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Flashcard cho ABK 3,4 tuổi (1).pdf` | PDF/DOCUMENT; 138 trang; activity count chưa xác minh | `LANGUAGE_ENGLISH/ENGLISH_LEARNING` | NOT_VISUALLY_REVIEWED | `0b2e0f80a3dd4b2bcca10488cb2f3f8e15465e1eb5cc0499e7f59e4e181b0135` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Full PDF tập đọc TA - Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 96 trang; activity count chưa xác minh | `LANGUAGE_ENGLISH/READING` | NOT_VISUALLY_REVIEWED | `9152a3f2a36570f0af53f0575fe662b95f379867373bab8880b9c34cb6490b97` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/mẫu câu hỏi- trả lời alphabet.pdf` | PDF/DOCUMENT; 26 trang; activity count chưa xác minh | `LANGUAGE_ENGLISH/ENGLISH_LEARNING` | NOT_VISUALLY_REVIEWED | `4d729a930c2dd79f314d27c26ae3cfe51f928a84fe05deb7a0585814bb85de4b` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Read and circle - FB Mẹ DỪA.pdf` | PDF/DOCUMENT; 5 trang; activity count chưa xác minh | `LANGUAGE_ENGLISH/READING` | PARTIAL: page 1 | `8a4fe161ca19e6543c6b3b9888e218a93e5b9d0f34f3fb5b15384c340e7fd927` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Tiếng Anh -Đọc chọn đơn giản- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 34 trang; activity count chưa xác minh | `LANGUAGE_ENGLISH/READING` | NOT_VISUALLY_REVIEWED | `ea494a61ca4a3cc245d3a5ea65c59514c23fa84846f494597ff5a877ce49b0a1` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/1 (1).png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `dcd774e30bdc08010ed42a075d3d11fa65fe18aac6fe146addf942f7134c8e00` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/1 (2).png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `c8ac8d4e15a13db8f9b1c7b91ce07104ba09f0c940cdc5f9063fdc82c8f47f60` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/1 (3).png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `ed1376f133441b956ef8d11efddcde2acb47880e3ca15ffbae1422c2b0fa70ab` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/1 (4).png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `27a52a175515e3f2dc5afcfa18359047538eeccccbfab2190b69e4f1f53d73e2` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/1 (5).png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `d36cca9b751d85dc44ffc1ddc1b7c703f21d2d878f3992a278fe91ab98aae83c` | DUP-003 | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/1 (6).png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `9f7d7a5ce5110bc18868f0c846c0f7655da64ce44840b25c647178d0fe01cd1f` | DUP-004 | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/1(1).png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `af74b301fbe2a92e6d9094d7484a5348643691bdbe123b2075e4fe4f0b8397ae` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/1(2).png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `9f7d7a5ce5110bc18868f0c846c0f7655da64ce44840b25c647178d0fe01cd1f` | DUP-004 | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/1.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `d36cca9b751d85dc44ffc1ddc1b7c703f21d2d878f3992a278fe91ab98aae83c` | DUP-003 | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/Bird.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `ee18bf6698f542793ee87534088a3df86cd9259ec0cafe1bbb8b0425cb457e82` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/Cat.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `16c175dd42933af622a325831cd6ae902f46d632cc1979bc0cbd9d6b03a355e6` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/Cow.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `23c715e8d232834dc47b231c16247aec863926e6afe356871bbb6259693ef634` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/Dog_.jpg` | JPG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `6025bd7e45a54adc40af97e1533aacf022b29d1318305f8a0044782371e176e7` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/Duck.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `aeca9b772a54983624e3fc1e121e3dc9cffefa706a2e6efb4e3872bbe179ac68` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/Elephant.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `b31755317e86f0de3c981eebc969c6c4091237de1364ddc2cd64582dd02b980a` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/Fish.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `d1f390b30875f014232e7e7e35d2a5d37513fa47cd6b0b6406b85045c09d0258` | DUP-005 | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/Lion.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `b29686d8afc9f0c8eaa3258ad426e0b882adf96df7c0bb383898c1ac339dc6d0` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/Mouse.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `a245fdb26dfeedc1f23d42fd413fa9574973e4ce41c281cea3f931d1f6e49421` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/Pig.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `ac8d20c9f07c75e9ae00e885cb04bfec2ef349c2f025f53b864c05b233844901` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/The bee.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `f9960808fbe2ed9f6fd6c12c0170e20074d3b75a664ec5238709fda19eb9d6ef` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/Tiger.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `46944a8d9dcfd18f83b63b8142f9956017b2c89466621ba551e49e6fc5cff90b` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/TT (1).png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `d05b67bbef6c439612f13688efd5dfabda2c95b66d6bc583d606d8f9e80966cf` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/TT (2).png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `dd7dac82771a1279cacf3e6c58bf444fdc4c53822479829cb9a05f61ac1c34c6` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/TT (3).png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `8284ab8dd397cf06b7ad13038af86446cfc0abf1a2e47c0b58360615083750de` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/TT (4).png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `15d018e52ba6f1b2ba20cc45f7ec5b9fd0730659e3a293068b883dde7b47608b` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/TT (5).png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `fc20af5ef73d1c0597fc20c700ae1fa9c86addf0c5bedeb4d89503a58570032a` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/TT (6).png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `d1f390b30875f014232e7e7e35d2a5d37513fa47cd6b0b6406b85045c09d0258` | DUP-005 | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/LV 1 + Tương Tác/Bear_.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `6fa7732362c6577e91e9d9276f61241653fc4ad7b80431696b7a4c5d0b76524d` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/LV 1 + Tương Tác/Bird.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `6d5b296d9d1670d93549fcc50f6c433d223a1d95a9b0096d62d31c80b0ef9c5f` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/LV 1 + Tương Tác/dog .png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `74a1d93b8538cb7fd251a0807260f86af206e669909dab20d8cb2f1c26638059` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/LV 1 + Tương Tác/Duck_.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `25b8abd0f5d653814659f14147b226a3566157aefac8753467f147c3b54e2b84` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/LV 1 + Tương Tác/elephant.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `de176058bd42a5e1193c479c0100af9b7436595d6a0f87a4d88e508d77a28dac` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/LV 1 + Tương Tác/mouse .png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `0ad70903664f4d05dbded4befac992eabd8d73422cf232330293378d73b4ccff` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Animals LV1 +  LV2/LV 1 + Tương Tác/Tiger .png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/ANIMAL_VOCABULARY` | NOT_VISUALLY_REVIEWED | `77649412a202f6d4cec51eed76a44f6d5a814b744c72ba290598f364ba4f1174` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/mp4/10 Little Airplanes - Kids Songs - Count To Ten - Super Simple Songs.mp4` | MP4/VIDEO; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/AUDIO_VIDEO_LEARNING` | NOT_VISUALLY_REVIEWED | `cfce9d595d0d86dee2246c6079fb178db709fbe9b06dfefa27c5e56cfc58c50d` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/mp4/10 Little Fishies - Featuring Baby Shark! - Kids Songs - Super Simple Songs.mp4` | MP4/VIDEO; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/AUDIO_VIDEO_LEARNING` | NOT_VISUALLY_REVIEWED | `21a68f9950fae5c19204a3e6b08372d4b4d6ed0ae0cada92de02347e2a241f41` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/mp4/After A While, Crocodile - Super Simple Songs.mp4` | MP4/VIDEO; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/AUDIO_VIDEO_LEARNING` | NOT_VISUALLY_REVIEWED | `331147c4dcf75d450b477109fe1e3b8569fbe37eeb22e101e5fc4dcc3d130e91` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/mp4/Baby Shark - Kids Songs - Super Simple Songs.mp4` | MP4/VIDEO; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/AUDIO_VIDEO_LEARNING` | NOT_VISUALLY_REVIEWED | `6764cde1982615abcf1b9b3a031448a996f6f959740059989cd9632176b8cbe1` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/mp4/BINGO - Super Simple Songs.mp4` | MP4/VIDEO; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/AUDIO_VIDEO_LEARNING` | NOT_VISUALLY_REVIEWED | `c860709383f9f5c0854b90f1c49463ab61ddd08d99689becc8c93e21a47f24da` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/mp4/Bye Bye Goodbye - Goodbye Song for Kids - Super Simple Songs.mp4` | MP4/VIDEO; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/AUDIO_VIDEO_LEARNING` | NOT_VISUALLY_REVIEWED | `08804332c7fa1d190516a8224fcc837dda770e8d7b6d00312c4ca33c7b90fd39` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/mp4/Clean Up Song - Kids Song for Tidying Up - Super Simple Songs.mp4` | MP4/VIDEO; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/AUDIO_VIDEO_LEARNING` | NOT_VISUALLY_REVIEWED | `a5e35f05f9b0252f2e19fc83b61f4733ae71946fc0c05c10710b3e0d75f0a64e` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/mp4/Count And Move (HD) - Super Simple Songs.mp4` | MP4/VIDEO; vai trò standalone/support chưa xác minh | `NUMERACY/COUNTING` | NOT_VISUALLY_REVIEWED | `227de6d2b661415cc5f719c9ad35a865dc8f33f754c6562a94a6181235ce0ab7` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/mp4/Count Down From 20 to 1 - Super Simple Songs.mp4` | MP4/VIDEO; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/AUDIO_VIDEO_LEARNING` | NOT_VISUALLY_REVIEWED | `b8d4615b5cb54b2570d9e8839efa99a91df9f4c8c1b61f92e7da5809602e3d00` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/mp4/Do You Like Broccoli Ice Cream- - Super Simple Songs.mp4` | MP4/VIDEO; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/AUDIO_VIDEO_LEARNING` | NOT_VISUALLY_REVIEWED | `da7ac53aad0fc3556348da625f4791e05d1f743887c7391068f8652ed0f92115` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Weather/Sky.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/WEATHER_VOCABULARY` | NOT_VISUALLY_REVIEWED | `44253f41d8a489c7d3aac5d182430e1c7078fcb4a3bbb5202550a98933776e7c` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Weather/The earth.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/WEATHER_VOCABULARY` | NOT_VISUALLY_REVIEWED | `b1cb674123330def3eacf714524beea827678a0e867f5ef51a5161bd036fe422` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Weather/The moon.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/WEATHER_VOCABULARY` | NOT_VISUALLY_REVIEWED | `cbefb4c00368502032f60592878a05862b5ce49eca79fc297c38cd22ebad5dd1` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Weather/The rain_.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/WEATHER_VOCABULARY` | NOT_VISUALLY_REVIEWED | `60a20a74625be6a930ee56a5c9cf589cb2230d10a7bf3bea45efd83664ca0720` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Weather/The Rainbow.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/WEATHER_VOCABULARY` | NOT_VISUALLY_REVIEWED | `fe927daa2d1c03d2a0898fd9b5a5e564ba6389de1f48bf5bc288443da1d5d602` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Weather/The snow.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/WEATHER_VOCABULARY` | NOT_VISUALLY_REVIEWED | `bec54be43c82a0c2e218de249e2a9b0ffa1e0f4135ddb33228bb79221056105a` | — | `NEEDS_REVIEW` |
| `data/pdfs/english/Weather/THe sun_.png` | PNG/IMAGE; vai trò standalone/support chưa xác minh | `LANGUAGE_ENGLISH/WEATHER_VOCABULARY` | NOT_VISUALLY_REVIEWED | `83677abc026f8388f0e8c4d546b0c1371d9cb5a2ed27b48856712ee52507d15f` | — | `NEEDS_REVIEW` |
| `data/pdfs/iq/542 câu tư duy cực hay cho trẻ. học liệu montesosri (nhà Cà Chua).pdf` | PDF/DOCUMENT; 542 trang; activity count chưa xác minh | `LOGIC_IQ/LOGIC_IQ` | PARTIAL: pages 2, 100, 500 | `3ef4fae1b888c82a91f38b881959ea6b2a43cc5ffb1fb949072311e491c3dc2c` | — | `NEEDS_REVIEW` |
| `data/pdfs/iq/Bài tập test IQ (1).pdf` | PDF/DOCUMENT; 16 trang; activity count chưa xác minh | `LOGIC_IQ/LOGIC_IQ` | NOT_VISUALLY_REVIEWED | `819dbe63d29cfecb4193608bf332f0049e6a1fc8d1c4ae34cdbcae5a94e4be08` | — | `NEEDS_REVIEW` |
| `data/pdfs/iq/Bài tập tư duy tổng hợp các dạng.docx` | DOCX/WORD_PROCESSING; vai trò standalone/support chưa xác minh | `LOGIC_IQ/LOGIC_IQ` | NOT_VISUALLY_REVIEWED | `f85a57920525ea2d72293a02d02fa2e2e8b93396cb63e5bc409bfdf98133962a` | — | `NEEDS_REVIEW` |
| `data/pdfs/iq/Bóc dán lồng ghép tư duy.pdf` | PDF/DOCUMENT; 17 trang; activity count chưa xác minh | `LOGIC_IQ/LOGIC_IQ` | NOT_VISUALLY_REVIEWED | `4c560df7e87310ef9e8e206199fe69440587b3fa993d52323a3ccb01951ec045` | — | `NEEDS_REVIEW` |
| `data/pdfs/iq/Các câu tư duy ( có đáp án)  - BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 20 trang; activity count chưa xác minh | `LOGIC_IQ/LOGIC_IQ` | NOT_VISUALLY_REVIEWED | `81f6dd952e900aae4d28760342ab544c3724d3ff18936190f7257645411d55a5` | — | `NEEDS_REVIEW` |
| `data/pdfs/iq/Cộng trừ tư duy không gian - Lã Thu Hà ( mẹ Bíp )- BIP KIDS.pdf` | PDF/DOCUMENT; 4 trang; activity count chưa xác minh | `LOGIC_IQ/SPATIAL_REASONING` | NOT_VISUALLY_REVIEWED | `4aadb76aa44134168f28397236eaaa1d2a83ddf2282231fb569fb93f6bdf8953` | — | `NEEDS_REVIEW` |
| `data/pdfs/iq/Cộng tư duy hình học - Lã Thu Hà ( mẹ Bíp )- BIP KIDS.pdf` | PDF/DOCUMENT; 3 trang; activity count chưa xác minh | `LOGIC_IQ/GEOMETRY_REASONING` | NOT_VISUALLY_REVIEWED | `2951f7394ba83a4999ab3dfb39d38862a112dbb06210bce1895a3acbfe5cc214` | — | `NEEDS_REVIEW` |
| `data/pdfs/iq/Học liệu tư duy màu sắc - Lã Thu Hà ( mẹ Bíp )- BIP KIDS.pdf` | PDF/DOCUMENT; 5 trang; activity count chưa xác minh | `LOGIC_IQ/COLOR_LOGIC` | NOT_VISUALLY_REVIEWED | `b56f38298dae4acdd72d6d2ff0ffa95c1053ee99a2d520db4cae23a8e3752f52` | — | `NEEDS_REVIEW` |
| `data/pdfs/iq/IQ test for kids.pdf` | PDF/DOCUMENT; 17 trang; activity count chưa xác minh | `LOGIC_IQ/LOGIC_IQ` | NOT_VISUALLY_REVIEWED | `d2a4b2127d48c8450198bf5c2bad8bc0c7d98c24adca1878de872a63ec6fa6c3` | — | `NEEDS_REVIEW` |
| `data/pdfs/iq/logo-5.pdf` | PDF/DOCUMENT; 30 trang; activity count chưa xác minh | `LOGIC_IQ/LOGIC_IQ` | NOT_VISUALLY_REVIEWED | `f9bc64b8616492cfebe4d25ab391f426d05ccbf3e7c02aee12227a4955269cba` | — | `NEEDS_REVIEW` |
| `data/pdfs/iq/Nối bóng 1.pdf` | PDF/DOCUMENT; 15 trang; activity count chưa xác minh | `MATCHING/PICTURE_MATCHING` | NOT_VISUALLY_REVIEWED | `45a403c9bf6f062226d962f94e77b7d016d40c6378fefe04f7621ce24735a74e` | DUP-006 | `NEEDS_REVIEW` |
| `data/pdfs/iq/Nối tư duy hình giống nhau - Lã Thu Hà ( mẹ Bíp )- BIP KIDS.pdf` | PDF/DOCUMENT; 4 trang; activity count chưa xác minh | `LOGIC_IQ/LOGIC_MATCHING` | NOT_VISUALLY_REVIEWED | `aa06b07b7b6aaa9d8e83e4221b655e3b7a0dfa10e050f47dbc4fdc197ca4bc58` | — | `NEEDS_REVIEW` |
| `data/pdfs/iq/Nối tư duy logic toán học - Lã Thu Hà ( mẹ Bíp )- BIP KIDS.pdf` | PDF/DOCUMENT; 5 trang; activity count chưa xác minh | `NUMERACY/NUMBER_LEARNING` | NOT_VISUALLY_REVIEWED | `78528bae8c62137f43d26a0ce888a6c14f6e95bbeb1005d335429dcead7fe08f` | — | `NEEDS_REVIEW` |
| `data/pdfs/iq/Nối tư duy màu sắc 1 - Lã Thu Hà ( mẹ Bíp )- BIP KIDS.pdf` | PDF/DOCUMENT; 4 trang; activity count chưa xác minh | `LOGIC_IQ/COLOR_LOGIC` | NOT_VISUALLY_REVIEWED | `0fb56103a9d40515d31198d33f9ad9db6676aa8cdc092415bd14e7c69f3afebb` | — | `NEEDS_REVIEW` |
| `data/pdfs/iq/Top view worksheet.pdf` | PDF/DOCUMENT; 32 trang; activity count chưa xác minh | `LOGIC_IQ/SPATIAL_REASONING` | NOT_VISUALLY_REVIEWED | `5f15a6582f5e40d4bb0acc6ea48e1ecec1d9074021fdeda11df1fdd216cd7f99` | — | `NEEDS_REVIEW` |
| `data/pdfs/LienTruocSau/mamaloveprint_math_sequence 30_book1.pdf` | PDF/DOCUMENT; 12 trang; activity count chưa xác minh | `NUMBER_SEQUENCE/NUMBER_SEQUENCE` | NOT_VISUALLY_REVIEWED | `1707c561887a4733fd3221b9c5d52c2b953a95a36d77c77dfef787d90205b0dd` | — | `NEEDS_REVIEW` |
| `data/pdfs/LienTruocSau/mamaloveprint_math_sequence 30_book2.pdf` | PDF/DOCUMENT; 12 trang; activity count chưa xác minh | `NUMBER_SEQUENCE/NUMBER_SEQUENCE` | NOT_VISUALLY_REVIEWED | `bf842ffded86d450f325704091bddbb0c71d0e949ab82b7d5ae6adc0727349fc` | — | `NEEDS_REVIEW` |
| `data/pdfs/LienTruocSau/mamaloveprint_number1-20_train_book3.pdf` | PDF/DOCUMENT; 10 trang; activity count chưa xác minh | `NUMBER_SEQUENCE/NUMBER_SEQUENCE` | NOT_VISUALLY_REVIEWED | `2f84d2a58a3a16de1a2993e4103bcbdc26e8cb5a6e4b2a0beefd97c7d81eaba4` | — | `NEEDS_REVIEW` |
| `data/pdfs/LienTruocSau/So sánh lượng _ Lã Thu Hà ( Mẹ Bíp)- BIP KIDS.pdf` | PDF/DOCUMENT; 21 trang; activity count chưa xác minh | `NUMBER_SEQUENCE/QUANTITY_COMPARISON` | NOT_VISUALLY_REVIEWED | `e61a5362f1e312d2280e240963e63d8ac014f76ae6506ef2a83fa6dca9538e6b` | — | `NEEDS_REVIEW` |
| `data/pdfs/LienTruocSau/Điền số liền Trước, giữa, sau- BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 25 trang; activity count chưa xác minh | `NUMBER_SEQUENCE/NUMBER_SEQUENCE` | PARTIAL: page 1 | `77903fc3846a34f4aecc5508dee13fb52558dd7a399dfb8194c96c3d702a6ab2` | — | `NEEDS_REVIEW` |
| `data/pdfs/LienTruocSau/ĐẾM NGƯỢC(PV 10).pdf` | PDF/DOCUMENT; 7 trang; activity count chưa xác minh | `NUMBER_SEQUENCE/COUNTDOWN` | NOT_VISUALLY_REVIEWED | `c61f991b131cf457de154361d4b3c641d32794e29de73e2c50a5d54dcb78ce8f` | — | `NEEDS_REVIEW` |
| `data/pdfs/noibong/Bóng động vật - BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 7 trang; activity count chưa xác minh | `MATCHING/ANIMAL_MATCHING` | NOT_VISUALLY_REVIEWED | `f3d83c02c5e3bc61abe6139259831c9b2ff6c27470e50544bab105709ea383d6` | — | `NEEDS_REVIEW` |
| `data/pdfs/noibong/Nối bóng 1 - BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 4 trang; activity count chưa xác minh | `MATCHING/PICTURE_MATCHING` | NOT_VISUALLY_REVIEWED | `fcb9fe02b0becf1948c0d0592fe7e4244e618450fc0b78318ebc6438f4176802` | — | `NEEDS_REVIEW` |
| `data/pdfs/noibong/Nối bóng 1.pdf` | PDF/DOCUMENT; 15 trang; activity count chưa xác minh | `MATCHING/PICTURE_MATCHING` | NOT_VISUALLY_REVIEWED | `45a403c9bf6f062226d962f94e77b7d016d40c6378fefe04f7621ce24735a74e` | DUP-006 | `NEEDS_REVIEW` |
| `data/pdfs/noibong/Nối Bóng 2.pdf` | PDF/DOCUMENT; 7 trang; activity count chưa xác minh | `MATCHING/PICTURE_MATCHING` | NOT_VISUALLY_REVIEWED | `5b51eea4139ca8bd3035170d6067ff53d602d4f865ee771103a8e4700b87d3bc` | — | `NEEDS_REVIEW` |
| `data/pdfs/noibong/Nối bóng 3.pdf` | PDF/DOCUMENT; 37 trang; activity count chưa xác minh | `MATCHING/PICTURE_MATCHING` | NOT_VISUALLY_REVIEWED | `b2f7c9707c8889aa80e80d58d740e9803d5a59968ec255a8d4a549ff23be180a` | — | `NEEDS_REVIEW` |
| `data/pdfs/noibong/Nối bóng 4.pdf` | PDF/DOCUMENT; 26 trang; activity count chưa xác minh | `MATCHING/PICTURE_MATCHING` | NOT_VISUALLY_REVIEWED | `489d03e5141cdc9dbfc7fe2d91147e879f797b80b3a532e2ba758965f253c27d` | — | `NEEDS_REVIEW` |
| `data/pdfs/noibong/Nối bóng 5.pdf` | PDF/DOCUMENT; 20 trang; activity count chưa xác minh | `MATCHING/PICTURE_MATCHING` | NOT_VISUALLY_REVIEWED | `a153065c1b1ee7abe723ce13234b8c29df156fb30f2698a6783250ad72a8d2bd` | — | `NEEDS_REVIEW` |
| `data/pdfs/noibong/Nối bóng 6.pdf` | PDF/DOCUMENT; 17 trang; activity count chưa xác minh | `MATCHING/PICTURE_MATCHING` | NOT_VISUALLY_REVIEWED | `ee2c2573be324808f8a813a126be1f6403030df957880a0bc74aee7f795956b7` | — | `NEEDS_REVIEW` |
| `data/pdfs/noibong/Nối bóng 7.pdf` | PDF/DOCUMENT; 8 trang; activity count chưa xác minh | `MATCHING/PICTURE_MATCHING` | NOT_VISUALLY_REVIEWED | `389a4ce4a5fdcc10df314c4f8c7fab6730fe9e19851cb21abfa962bb7ef087bc` | — | `NEEDS_REVIEW` |
| `data/pdfs/noibong/Nối bóng 8.pdf` | PDF/DOCUMENT; 14 trang; activity count chưa xác minh | `MATCHING/PICTURE_MATCHING` | NOT_VISUALLY_REVIEWED | `d02e5f9f7a95ac0b872cc6101bdcbe30544147f91aaac7ddb65055ac00ec2491` | — | `NEEDS_REVIEW` |
| `data/pdfs/noibong/Nối bóng côn trùng - BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 4 trang; activity count chưa xác minh | `MATCHING/INSECT_MATCHING` | NOT_VISUALLY_REVIEWED | `fd5680b6ef1d6f9ee2e706cc73fecd422ec0c295a03f08b678abd1519aa2de24` | — | `NEEDS_REVIEW` |
| `data/pdfs/noibong/Nối bóng đơn giản- BIP KIDS.pdf` | PDF/DOCUMENT; 10 trang; activity count chưa xác minh | `MATCHING/PICTURE_MATCHING` | NOT_VISUALLY_REVIEWED | `a79b7ef8ee218b79950ee169720809be0aeeeba22f27fb52f3e1d853280f297b` | — | `NEEDS_REVIEW` |
| `data/pdfs/noibong/Nối hình tương ứng- BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 6 trang; activity count chưa xác minh | `MATCHING/PICTURE_MATCHING` | PARTIAL: page 1 | `a33a8f32650e88fefc2a95dc230ff87421775f0c4523fdb90e4782204300a860` | — | `NEEDS_REVIEW` |
| `data/pdfs/noibong/Nối tìm quả tương ứng- BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 6 trang; activity count chưa xác minh | `MATCHING/PICTURE_MATCHING` | NOT_VISUALLY_REVIEWED | `30564fe4cc1b51b7f0b510f654ca5b2219164d8d1e855b0116513d7f3c07b1a6` | — | `NEEDS_REVIEW` |
| `data/pdfs/number/03. Học số Youtube Lets Learn English Now.pdf` | PDF/DOCUMENT; 16 trang; activity count chưa xác minh | `NUMERACY/NUMBER_LEARNING` | NOT_VISUALLY_REVIEWED | `8e9deba15595742ce7c6acff4c2288ffee16d4d1f555a78f5679494911afd1c5` | — | `NEEDS_REVIEW` |
| `data/pdfs/number/34 phép cộng Youtube Lets Learn English Now.pdf` | PDF/DOCUMENT; 66 trang; activity count chưa xác minh | `NUMERACY/ADDITION` | PARTIAL: page 4 | `0c16f8ed6731d68e56d538211015755dfc524d59c68c3f33153d546259847fb1` | — | `NEEDS_REVIEW` |
| `data/pdfs/number/BÀI-TẬP-TOÁN-DÀNH-CHO-HỌC-SINH-CHUẨN-BỊ-VÀO-1 Youtube Lets Learn English Now.pdf` | PDF/DOCUMENT; 5 trang; activity count chưa xác minh | `NUMERACY/NUMBER_LEARNING` | NOT_VISUALLY_REVIEWED | `c9adaaf22cb566f1c097405578695657baa1b2772a88c289e0219fdce38e572f` | — | `NEEDS_REVIEW` |
| `data/pdfs/number/Bảng đếm 1-100 Tiếng Anh.pdf` | PDF/DOCUMENT; 18 trang; activity count chưa xác minh | `NUMERACY/COUNTING` | NOT_VISUALLY_REVIEWED | `ae1c33abe5a4cca7f9187d0ea4703d6bfbe510bb2f34ed6bbab5b0c375a77b4f` | — | `NEEDS_REVIEW` |
| `data/pdfs/number/count and circle. free hl montessoridn youtube Lets Learn English Now.pdf` | PDF/DOCUMENT; 34 trang; activity count chưa xác minh | `NUMERACY/COUNTING` | NOT_VISUALLY_REVIEWED | `53247c32770500f531dbbd445e2ca1c8b1ef52e5b6c48a6ab80ad38b86ce15c6` | — | `NEEDS_REVIEW` |
| `data/pdfs/number/count and write. free hl montessoridn youtube Lets Learn English Now.pdf` | PDF/DOCUMENT; 10 trang; activity count chưa xác minh | `NUMERACY/COUNTING` | NOT_VISUALLY_REVIEWED | `1543e2f0a18211ffcf69a2ee3e0a6fdc723e4ada412b3fcc9b9888bd75f8a7f0` | — | `NEEDS_REVIEW` |
| `data/pdfs/number/file TOÁN LÀM QUEN SỐ 1-10 TTH Youtube Lets Learn English Now.pdf` | PDF/DOCUMENT; 20 trang; activity count chưa xác minh | `NUMERACY/NUMBER_LEARNING` | NOT_VISUALLY_REVIEWED | `e314a040c5518b9be433d81744d5b03f70846a29551d4b341c9314c082fcdbcd` | — | `NEEDS_REVIEW` |
| `data/pdfs/number/Flashcard 1-10 phương tiện giao thông.pdf` | PDF/DOCUMENT; 10 trang; activity count chưa xác minh | `NUMERACY/NUMBER_FLASHCARD` | NOT_VISUALLY_REVIEWED | `e6dd88c1aad8308aa4a3646faade578bb68fcb3597aebd150022ef0406eed9d6` | — | `NEEDS_REVIEW` |
| `data/pdfs/number/Flashcard Số-  -  BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 21 trang; activity count chưa xác minh | `NUMERACY/NUMBER_FLASHCARD` | NOT_VISUALLY_REVIEWED | `e5f8eab734926d6e579761dced2c73323e7f5548c2a569204b50064230669acf` | — | `NEEDS_REVIEW` |
| `data/pdfs/number/TOAN TIỀN TIỂU HỌC P2 Youtube Lets Learn English Now.pdf` | PDF/DOCUMENT; 19 trang; activity count chưa xác minh | `NUMERACY/NUMBER_LEARNING` | NOT_VISUALLY_REVIEWED | `8a04697a1743e24e4d9dd91f14c39c7adef408708d6d7f41a3f81c976148848a` | — | `NEEDS_REVIEW` |
| `data/pdfs/number/Tìm số 0-10 - BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 11 trang; activity count chưa xác minh | `NUMERACY/NUMBER_LEARNING` | NOT_VISUALLY_REVIEWED | `7f4c96069e89a12b9ff876e29c6490894b73ebc53b73e5a250d29e8163468f3e` | — | `NEEDS_REVIEW` |
| `data/pdfs/number/tập tô tô màu số 0-9. VN. học liệu Youtube Lets Learn English Now.pdf` | PDF/DOCUMENT; 5 trang; activity count chưa xác minh | `NUMERACY/NUMBER_TRACING_COLORING` | NOT_VISUALLY_REVIEWED | `6123b3c26d20af3b121540efc8900849fd1247d6754caf69f760c3a1d368a4d5` | — | `NEEDS_REVIEW` |
| `data/pdfs/quyluat/Pattern AAB-ABB.pdf` | PDF/DOCUMENT; 21 trang; activity count chưa xác minh | `PATTERN/VISUAL_PATTERN` | PARTIAL: page 2 | `5ebaf9924929a254de183b0cad2684bf348e327fe923b67a398c5c187978ffaa` | — | `NEEDS_REVIEW` |
| `data/pdfs/shadowWho/shadowmatchinggameanimals-1.pdf` | PDF/DOCUMENT; 19 trang; activity count chưa xác minh | `SHADOW_MATCHING/OBJECT_TO_SILHOUETTE` | NOT_VISUALLY_REVIEWED | `ad3542b4ede5e67c0e9b89cafe16053ffdcf8b350b43c4459d899085d1b0dbb0` | — | `NEEDS_REVIEW` |
| `data/pdfs/shadowWho/Tìm bóng 2.pdf` | PDF/DOCUMENT; 35 trang; activity count chưa xác minh | `SHADOW_MATCHING/OBJECT_TO_SILHOUETTE` | NOT_VISUALLY_REVIEWED | `522d2443e2f8f8bb8a45e9fb9579096fda77dd9be7371a51fe0c41c6e49dc142` | — | `NEEDS_REVIEW` |
| `data/pdfs/shadowWho/Tìm bóng.pdf` | PDF/DOCUMENT; 10 trang; activity count chưa xác minh | `SHADOW_MATCHING/OBJECT_TO_SILHOUETTE` | PARTIAL: page 1 | `7b407a601cdb521e88f97bce8a887b46d4e18a624180606ba25e9e37f6d4db14` | — | `NEEDS_REVIEW` |
| `data/pdfs/shadowWho/Tìm nối bóng con vật - BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 4 trang; activity count chưa xác minh | `SHADOW_MATCHING/OBJECT_TO_SILHOUETTE` | NOT_VISUALLY_REVIEWED | `3d906d1758fb0a04d0e23a1654a734aa7ccc8a7178f7f420d1ca4259bccf826a` | — | `NEEDS_REVIEW` |
| `data/pdfs/TachGop10/make 10.pdf` | PDF/DOCUMENT; 26 trang; activity count chưa xác minh | `NUMBER_BONDS/NUMBER_DECOMPOSITION` | PARTIAL: page 1 | `ff1ae21e997873d8e4d48e5edf5d4511d27261d2d7a2c86450cc7841b9ce2aac` | — | `NEEDS_REVIEW` |
| `data/pdfs/TachGop10/number_bonds_2_book.pdf` | PDF/DOCUMENT; 12 trang; activity count chưa xác minh | `NUMBER_BONDS/NUMBER_DECOMPOSITION` | NOT_VISUALLY_REVIEWED | `3181588caa5ebfabf0aa459bd9cc97e1a74b4a1c4e24894c73a2a8bfd4d7d3c5` | — | `NEEDS_REVIEW` |
| `data/pdfs/TachGop10/number_bonds_book1_domino.pdf` | PDF/DOCUMENT; 9 trang; activity count chưa xác minh | `NUMBER_BONDS/NUMBER_DECOMPOSITION` | NOT_VISUALLY_REVIEWED | `4aef22abc1e07972a3a0ba40ef84271c38f51da09695a3babce642aaec463a74` | — | `NEEDS_REVIEW` |
| `data/pdfs/TachGop10/tách gộp 10.pdf` | PDF/DOCUMENT; 14 trang; activity count chưa xác minh | `NUMBER_BONDS/NUMBER_DECOMPOSITION` | NOT_VISUALLY_REVIEWED | `f361acebf73cc4397bfd95171afa01899c66e32aed86f77ff3e77090340a5616` | — | `NEEDS_REVIEW` |
| `data/pdfs/TachGop10/tách gộp.pdf` | PDF/DOCUMENT; 58 trang; activity count chưa xác minh | `NUMBER_BONDS/NUMBER_DECOMPOSITION` | NOT_VISUALLY_REVIEWED | `2f3166ba815146142ec31c35c6272b1faf5ad02dbfd706197566a404ce857dc0` | — | `NEEDS_REVIEW` |
| `data/pdfs/timkiem/1. File mới Trò chơi tìm kiếm 1 - BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 15 trang; activity count chưa xác minh | `VISUAL_SEARCH/HIDDEN_OBJECT` | NOT_VISUALLY_REVIEWED | `f98feea6addce5d9788b4881652b3ce8fb9f64c2a836dea0de0a62df1845c34b` | — | `NEEDS_REVIEW` |
| `data/pdfs/timkiem/1. Tìm hình ẩn giấu new- Lã Thu Hà (Mẹ Bíp) - BIP KIDS.pdf` | PDF/DOCUMENT; 14 trang; activity count chưa xác minh | `VISUAL_SEARCH/HIDDEN_OBJECT` | NOT_VISUALLY_REVIEWED | `b506c75241f42d74ca04dbee60928bf27fdbcb72aad118d880f5823bd24a95f1` | — | `NEEDS_REVIEW` |
| `data/pdfs/timkiem/2. Trò chơi tìm kiếm 2 ( đen trắng) -  Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 28 trang; activity count chưa xác minh | `VISUAL_SEARCH/HIDDEN_OBJECT` | NOT_VISUALLY_REVIEWED | `d298985c89289c693b2135ebfa5f8f20fe1e8caf9100dfdd8d5a9b278989afb6` | — | `NEEDS_REVIEW` |
| `data/pdfs/timkiem/free_Look-_-Find-Coloring-Pages.pdf` | PDF/DOCUMENT; 5 trang; activity count chưa xác minh | `VISUAL_SEARCH/COLOR_SEARCH` | NOT_VISUALLY_REVIEWED | `d05cfe801a716ea71cb502f795bb08c2e89c1a9f9458846990a5354a9ba9c19b` | — | `NEEDS_REVIEW` |
| `data/pdfs/timkiem/Trò chơi tìm kiếm 3- Lã Thu Hà ( Mẹ Bíp) - BIP KIDS.pdf` | PDF/DOCUMENT; 9 trang; activity count chưa xác minh | `VISUAL_SEARCH/HIDDEN_OBJECT` | NOT_VISUALLY_REVIEWED | `b8ab026b734a2be6a7001f98e66114153cacf1851d8efddfa392373f9a711d5e` | — | `NEEDS_REVIEW` |
| `data/pdfs/timkiem/Tìm kiếm và đếm  28 I Spy Counting.pdf` | PDF/DOCUMENT; 32 trang; activity count chưa xác minh | `VISUAL_SEARCH/I_SPY_COUNTING` | PARTIAL: page 1 (cover) | `06f0bf18e50df4b0f31cc499a809e117bdd7f7c218d6e1559559bad43c9e92bc` | — | `NEEDS_REVIEW` |
| `data/pdfs/timkiem/Tìm kiếm và đếm - Lã Thu Hà ( Mẹ Bíp) - BIP KIDS.pdf` | PDF/DOCUMENT; 16 trang; activity count chưa xác minh | `VISUAL_SEARCH/I_SPY_COUNTING` | NOT_VISUALLY_REVIEWED | `d6c70b6c453fe2fa0a51d401079c722ace3c3149a6cd995e383ba3c6e04e8968` | — | `NEEDS_REVIEW` |
| `data/pdfs/timkiem/Tìm kiếm và đếm.pdf` | PDF/DOCUMENT; 31 trang; activity count chưa xác minh | `VISUAL_SEARCH/I_SPY_COUNTING` | NOT_VISUALLY_REVIEWED | `94058d49ba50ec39d565ea02f55d7cd9b51e36d6d145b8458cc40d8172d32d70` | — | `NEEDS_REVIEW` |
| `data/pdfs/timkiem/Tìm kiếm động tác - BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 20 trang; activity count chưa xác minh | `VISUAL_SEARCH/ACTION_SEARCH` | NOT_VISUALLY_REVIEWED | `6467c9cd19470c9eb2410af80b8ea4dfbc8dba2c82e161e021ae4e2e414b06a4` | — | `NEEDS_REVIEW` |
| `data/pdfs/timkiem/Tìm màu sắc tương ứng- BIP KIDS - Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 3 trang; activity count chưa xác minh | `VISUAL_SEARCH/COLOR_SEARCH` | NOT_VISUALLY_REVIEWED | `4b30d6e95aea1d44117d597dd64a2b8cb8eb300b8b229e7b53fa3136ebcdf6ad` | — | `NEEDS_REVIEW` |
| `data/pdfs/timkiem/tìm-hình-cho-bé-2tfb-Hong-Anh.pdf` | PDF/DOCUMENT; 35 trang; activity count chưa xác minh | `VISUAL_SEARCH/HIDDEN_OBJECT` | NOT_VISUALLY_REVIEWED | `5141b9905d45dbf12b07cc6aed539efac3f87b2f6d0d81527da8b33c64cfe2ff` | — | `NEEDS_REVIEW` |
| `data/pdfs/trinho/Linking story - BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 14 trang; activity count chưa xác minh | `MEMORY/STORY_ASSOCIATION` | PARTIAL: page 1 | `4d9f99e9f5bfec7c9106e6a12c2f16e2fd72605b5eac75bce24af350f12b2b54` | — | `NEEDS_REVIEW` |
| `data/pdfs/trinho/Luyện trực giác- ghi nhớ tức thời - BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 22 trang; activity count chưa xác minh | `MEMORY/VISUAL_MEMORY` | NOT_VISUALLY_REVIEWED | `1be851ae0705df0d5e3aaff77b14e6b33d843586cc22833a1ba86c44cdf252e9` | — | `NEEDS_REVIEW` |
| `data/pdfs/trinho/Rèn luyện trí nhớ Nối các cặp ghép- BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 25 trang; activity count chưa xác minh | `MEMORY/MEMORY_MATCHING` | NOT_VISUALLY_REVIEWED | `cdcd14c1550424b8e42b13afe73201a72e7cd90c119eae7bc7f0912a1a8e7a0d` | — | `NEEDS_REVIEW` |
| `data/pdfs/trinho/Trò chơi rèn luyện trí nhớ - BIP KIDS- Lã Thu Hà ( Mẹ Bíp).pdf` | PDF/DOCUMENT; 10 trang; activity count chưa xác minh | `MEMORY/VISUAL_MEMORY` | NOT_VISUALLY_REVIEWED | `7e59827df493af81cb12b85fea4275173f2d821ca9c754593f664f30fff08fe7` | — | `NEEDS_REVIEW` |

