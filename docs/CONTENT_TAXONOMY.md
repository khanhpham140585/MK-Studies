# CONTENT_TAXONOMY.md

## 1. Mục đích

Chuẩn hóa taxonomy cho kho học liệu ThinkGrow Kids dựa trên inventory đường dẫn được cung cấp. Taxonomy dùng để phân loại nội dung, tìm kiếm, lập chương trình học và chọn Interaction Engine.

**Phạm vi bằng chứng:** phân loại hiện tại chỉ dựa trên tên folder và tên file. Chưa kiểm tra nội dung từng trang, đáp án, độ khó thực tế hoặc độ tuổi phù hợp. Các giá trị suy luận phải được Admin xác nhận trước khi publish.

## 2. Nguyên tắc thiết kế

1. `category` mô tả lĩnh vực/kỹ năng học tập.
2. `subcategory` mô tả dạng bài cụ thể.
3. `interaction.engines` mô tả cách trẻ tương tác; một category có thể dùng nhiều engine.
4. Một tài liệu tổng hợp có thể chứa nhiều activity; khi đó cần phân loại ở cấp trang/activity thay vì ép toàn bộ PDF vào một loại.
5. Giữ nguyên `source.path` để truy vết file gốc; không đổi tên file nguồn.
6. Không suy đoán answer key, độ tuổi, độ khó hoặc learning objective khi chưa kiểm tra nội dung.

## 3. Taxonomy cấp cao

| Category code | Tên hiển thị | Folder nguồn chính | Mô tả |
|---|---|---|---|
| `MAZE` | Mê cung & tìm đường | `4. Mê cung - BIP KIDS...` | Tìm đường, mê cung chữ/số, điều hướng |
| `VISUAL_SEARCH` | Tìm kiếm & quan sát | `timkiem`, file tìm điểm khác nhau ở root | Tìm vật thể, tìm điểm khác biệt, I Spy |
| `MATCHING` | Nối hình & ghép cặp | `noibong` | Ghép hai hình/đối tượng tương ứng |
| `SHADOW_MATCHING` | Nhận diện hình bóng | `shadowWho` | Ghép vật thể với bóng/đường viền |
| `LOGIC_IQ` | Tư duy & IQ | `iq` | Tư duy logic, hình học, không gian, câu hỏi IQ |
| `MEMORY` | Trí nhớ | `trinho` | Ghi nhớ hình, cặp ghép, trình tự, liên kết câu chuyện |
| `NUMERACY` | Làm quen số & toán | `number` | Nhận diện số, đếm, cộng, tô/viết số |
| `NUMBER_SEQUENCE` | Trình tự số & so sánh | `LienTruocSau` | Số trước/sau, dãy số, đếm ngược, so sánh lượng |
| `NUMBER_BONDS` | Tách gộp & cấu tạo số | `TachGop10` | Number bonds, make 10, tách/gộp số |
| `PATTERN` | Quy luật | `quyluat` | Nhận diện và hoàn thành quy luật |
| `LANGUAGE_ENGLISH` | Tiếng Anh | `english` | Từ vựng, đọc, alphabet, nghe, audio/video |
| `MIXED_WORKSHEETS` | Tài liệu tổng hợp | Root | Sách/bộ worksheet nhiều dạng; cần phân loại từng trang |
| `UNCLASSIFIED_*` | Chưa phân loại | Root/asset rời | Cần xem nội dung hoặc xác định vai trò asset |

## 4. Subcategory đề xuất

### MAZE
- `EASY_MAZE`
- `MEDIUM_MAZE`
- `ADVANCED_MAZE`
- `LETTER_MAZE`
- `NUMBER_MAZE`
- `ANIMAL_MAZE`
- `MAZE_GENERAL`

### VISUAL_SEARCH
- `SPOT_DIFFERENCE`
- `HIDDEN_OBJECT`
- `I_SPY_COUNTING`
- `COLOR_SEARCH`
- `ACTION_SEARCH`

### MATCHING / SHADOW_MATCHING
- `PICTURE_MATCHING`
- `ANIMAL_MATCHING`
- `INSECT_MATCHING`
- `OBJECT_TO_SILHOUETTE`

### LOGIC_IQ
- `LOGIC_IQ`
- `LOGIC_MATCHING`
- `COLOR_LOGIC`
- `GEOMETRY_REASONING`
- `SPATIAL_REASONING`

### MEMORY
- `VISUAL_MEMORY`
- `MEMORY_MATCHING`
- `STORY_ASSOCIATION`

### NUMERACY / NUMBER_SEQUENCE / NUMBER_BONDS
- `NUMBER_LEARNING`
- `COUNTING`
- `ADDITION`
- `NUMBER_FLASHCARD`
- `NUMBER_TRACING_COLORING`
- `NUMBER_SEQUENCE`
- `QUANTITY_COMPARISON`
- `COUNTDOWN`
- `NUMBER_DECOMPOSITION`

### PATTERN
- `VISUAL_PATTERN`

### LANGUAGE_ENGLISH
- `ENGLISH_LEARNING`
- `ANIMAL_VOCABULARY`
- `WEATHER_VOCABULARY`
- `READING`
- `AUDIO_VIDEO_LEARNING`

## 5. Metadata bắt buộc và tùy chọn

| Field | Bắt buộc | Ý nghĩa |
|---|---:|---|
| `id` | Có | ID ổn định, duy nhất |
| `title` | Có | Tên hiển thị |
| `source.path` | Có | Đường dẫn tương đối từ data root |
| `assetType` | Có | PDF, PNG, JPG, MP3, MP4, DOCX... |
| `category` | Có | Taxonomy category |
| `subcategory` | Có | Dạng bài |
| `interaction.engines` | Có | Engine có thể phù hợp |
| `classification.confidence` | Có | HIGH / MEDIUM / LOW |
| `classification.status` | Có | AUTO_CLASSIFIED / NEEDS_REVIEW |
| `assessment.answerKeyStatus` | Có | UNKNOWN / PRESENT / ABSENT / VERIFIED |
| `ageRange` | Sau review | Không tự suy ra từ tên file |
| `difficulty` | Sau review | Không tự suy ra từ tên file |
| `learningObjectives` | Sau review | Kỹ năng học tập đã xác nhận |
| `pageActivities` | Khi cần | Phân loại từng trang trong PDF tổng hợp |

## 6. Quy tắc phân loại

- Ưu tiên folder có tên rõ ràng hơn từ khóa chung trong filename.
- Dùng filename để xác định subcategory khi có từ khóa đặc trưng.
- Với file media trong folder English, phân loại thành audio/video learning.
- File ảnh trong thư mục asset của một worksheet không mặc nhiên là worksheet độc lập; cần phân biệt asset và activity.
- File tổng hợp (`Preschool Worksheets`, sách bài tập nhiều dạng) phải được phân tích theo trang.
- Tên trùng không có nghĩa là nội dung trùng. Dùng checksum SHA-256 để xác định duplicate thực sự.
- Khi confidence LOW, giữ `UNCLASSIFIED` và yêu cầu review.

## 7. Quy trình quản trị nội dung

1. Scan folder và tạo inventory.
2. Áp dụng rule phân loại folder/filename.
3. Hiển thị category, subcategory, confidence và đường dẫn cho Admin.
4. Admin xác nhận hoặc sửa phân loại.
5. Phân tích PDF theo trang để tách activity nếu cần.
6. Cấu hình answer key/interaction regions.
7. Test trên thiết bị mục tiêu.
8. Publish worksheet.

## 8. Lưu ý

Taxonomy là hệ thống phân loại nội dung, không phải cấu hình đáp án. Không bật chấm điểm tự động chỉ vì file đã được gán category hoặc interaction engine.
