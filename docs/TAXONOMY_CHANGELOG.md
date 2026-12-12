# ThinkGrow Kids - Taxonomy Changelog

Trạng thái: thay đổi đề xuất từ taxonomy hiện tại sang facet model `2.0-draft`.  
Source file paths không đổi; catalog hiện tại chưa migrate.

## 1. Kiến trúc

| ID | Định nghĩa cũ | Định nghĩa mới | Lý do | Migration impact |
|---|---|---|---|---|
| C-01 | Một `category`/`subcategory` làm trục chính | Nhiều `learningDomains`, `activityTypes`, `skills`, `learningObjectives` | Category trộn môn, activity và objective | Map từng record; không tự động chuyển hết nếu thiếu content review. |
| C-02 | `interaction.engines` ở file/category level | Engine/mode/config ở activity level | PDF có nhiều dạng tương tác | Chuyển interaction xuống activity; giữ legacy field tạm thời. |
| C-03 | `assetType` chứa format hoặc bị hiểu nhầm thành folder name | `mediaType`, `format`, `assetRole` tách riêng | Hỗ trợ PDF/image/audio/video/DOCX/unknown | Nhận diện format; lưu suffix cũ trong evidence nếu cần. |
| C-04 | `MIXED_WORKSHEETS` là category | `worksheetType=MULTI_ACTIVITY_BOOK` | Loại đóng gói không phải domain/activity | Chuyển parent record; tạo activities theo trang sau review. |
| C-05 | `pageActivities` được nhắc nhưng chưa có schema | `activities[]` với stable ID/page range/facets/engine/review | Cần phân loại PDF đa dạng | Thêm collection mới; chỉ sinh range đã xác nhận. |
| C-06 | Confidence/status có thể sinh từ folder/filename | Evidence provenance + confidence + reviewStatus độc lập | Catalog hiện `HIGH/AUTO` dù mới dựa tên | Đánh giá lại; không giữ HIGH nếu thiếu content evidence. |
| C-07 | Không lưu checksum trong record | Lưu `sha256` và duplicate group relation | Inventory có 6 nhóm duplicate byte | Bổ sung hashes, không xóa source. |

## 2. Mapping category hiện tại

| Category cũ | Ý nghĩa cũ | Candidate taxonomy mới | Tác động |
|---|---|---|---|
| `MAZE` | Mê cung/tìm đường | `activityTypes=[MAZE_PATH]` | `EASY/MEDIUM/ADVANCED_MAZE` rời activity code; difficulty chỉ set khi review. |
| `VISUAL_SEARCH` | Tìm kiếm/quan sát | `SPOT_DIFFERENCE`, `HIDDEN_OBJECT_SEARCH`, `VISUAL_SEARCH`, `COUNT_OBJECTS` | Review từng file/trang; không map một-một. |
| `MATCHING` | Nối hình/ghép cặp | `MATCH_PAIRS` hoặc `VOCABULARY_MATCH` | Chọn theo task thực tế. |
| `SHADOW_MATCHING` | Ghép vật với bóng | `SHADOW_MATCH` | Có thể thêm skill visual discrimination. |
| `LOGIC_IQ` | Tư duy/IQ | `LOGIC_PUZZLE`, `LABEL_DIAGRAM`, `MATCH_PAIRS`, `ARITHMETIC`... | Manual review; retire IQ như domain mặc định. |
| `MEMORY` | Trí nhớ | `MEMORY_RECALL` và activity phụ nếu có | Tách story association, sequence, memory matching theo nội dung. |
| `NUMERACY` | Làm quen số/toán | `learningDomains=[MATHEMATICS]` + activity type | Tách counting, addition, tracing/coloring. |
| `NUMBER_SEQUENCE` | Số trước/sau, so sánh | Mathematics + `NUMBER_SEQUENCE` | Quantity comparison/activity riêng. |
| `NUMBER_BONDS` | Tách gộp số | Mathematics + `NUMBER_BONDS` | Giữ answer key unknown nếu chưa xác minh. |
| `PATTERN` | Quy luật | `PATTERN_COMPLETION` | `PATTERN_RECOGNITION` là skill; topic là tag. |
| `LANGUAGE_ENGLISH` | Tiếng Anh | `LANGUAGE`; `languageCodes=[en]` khi xác nhận | Animal/weather vocabulary thành tags; reading/matching là activity. |
| `MIXED_WORKSHEETS` | Tài liệu nhiều dạng | `worksheetType=MULTI_ACTIVITY_BOOK` | Domain/activity gắn theo page ranges đã review. |
| `UNCLASSIFIED_*` | Chưa xác định | `UNKNOWN` facets + `NEEDS_REVIEW` | Không ép thành code suy đoán. |

## 3. Subcategory và naming

- Chuyển code dạng nhiệm vụ sang `activityTypes`: `SPOT_DIFFERENCE` giữ nguyên; `PICTURE_MATCHING` thành `MATCH_PAIRS`; `OBJECT_TO_SILHOUETTE` thành `SHADOW_MATCH`; `VISUAL_PATTERN` thành `PATTERN_COMPLETION`.
- `EASY_MAZE`, `MEDIUM_MAZE`, `ADVANCED_MAZE` không còn activity types; chỉ chuyển difficulty khi được review.
- `LETTER_MAZE`, `NUMBER_MAZE` trở thành `MAZE_PATH` cộng domain/skill/topic phù hợp, sau content review.
- `ANIMAL_*`, `WEATHER_*` là tags/subject descriptors, không phải domain/activity.
- Code mới uppercase snake case; UI labels/locale riêng.

## 4. Interaction code changes

| Catalog code hiện tại | Đề xuất | Lý do/migration |
|---|---|---|
| `REGION_ANNOTATION` | `TAP` mode/region config | Không cần engine riêng; hit regions ở activity config. |
| `CLASSIFY_PER_PAGE` | Bỏ khỏi engine; giữ trong metadata workflow | Phân loại trang không phải tương tác của trẻ. |
| `QUIZ` | `TAP`/`MATH`/`READING`/`FILL_IN` cùng validation | Chưa có engine contract trong registry. |
| `AUDIO_PROMPT`, `MEDIA_PLAYER` | Tách player runtime khỏi prompt role/config | Tránh overlap; cần media-activity link. |
| Fill-in/tracing chưa có | Đề xuất `FILL_IN`/`TEXT_INPUT`; tracing là `DRAWING` mode `TRACE` | Cần UX, coordinate và validation contract trước code. |

## 5. Data correctness cần migration

- Tách 7 directory records khỏi `files`; summary dựa trên 352 file và 22 directory.
- Không mang nguyên `HIGH/AUTO_CLASSIFIED` khi thiếu evidence; mọi record answer key hiện là UNKNOWN.
- Thêm 6 duplicate SHA groups để review, không xóa source. Duplicate “Mathematical Maze” xung đột `MEDIUM_MAZE`/`NUMBER_MAZE`; duplicate `Nối bóng 1.pdf` ở `iq`/`noibong`.
- File `english/2. FC Mẹ Học Tiếng Anh Vì Con` không có format được nhận diện; không suy từ dấu chấm sau tiền tố số.

## 6. Compatibility và rollout

1. Giữ schema 1.0 read-only; tạo catalog/schema v2 draft riêng.
2. Migration mapping phải log source path, evidence, status và field unknown.
3. Giữ nguyên path; không gộp duplicate trước khi owner xác nhận canonical source/rights.
4. Chạy validator đối chiếu catalog mới với filesystem và engine registry.
5. Chuyển consumers theo version; retire field/category cũ khi không còn consumer và taxonomy được phê duyệt.
