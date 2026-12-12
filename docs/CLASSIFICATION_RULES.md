# ThinkGrow Kids - Classification Rules

Version đề xuất: `1.0-draft`  
Các quy tắc tạo candidate classification, không cấu hình đáp án và chưa áp dụng trong runtime.

## 1. Nguyên tắc

1. Phân loại asset, domain, activity, objective và engine là các việc riêng.
2. Folder/filename tạo candidate; trang/media là evidence nội dung mạnh nhất.
3. Không tạo age, difficulty, answer key, objective hoặc copyright status nếu không có evidence.
4. Một asset có thể có nhiều domain/activity; source file không bị nhân bản.
5. Mỗi classification lưu evidence cùng taxonomy/rule version.

## 2. Inventory và identity

1. Quét file thật trong `data/pdfs/`; không tạo content record cho directory.
2. Giữ nguyên relative `source.path`; tạo stable asset ID, không dùng title làm ID.
3. Tính SHA-256, byte size và format; không đổi tên hoặc xóa source.
4. SHA-256 trùng => cùng duplicate group; không tự chọn canonical path/xóa.
5. Đếm trang PDF; đọc duration cho audio/video nếu có thể.
6. Extension không nhận dạng được (kể cả dấu chấm nằm trong tên) => `format=UNKNOWN`, `mediaType=UNKNOWN`, `NEEDS_REVIEW`.

## 3. Asset type

| Evidence | `mediaType` | `format` |
|---|---|---|
| PDF signature và parser đọc được | `DOCUMENT` | `PDF` |
| JPEG/JFIF/PNG signature | `IMAGE` | Format tương ứng |
| MP3/container signature hoặc MIME xác nhận | `AUDIO`/`VIDEO` | Format tương ứng |
| DOCX package nhận diện | `DOCUMENT` | `DOCX` |
| Suffix và signature mâu thuẫn | `UNKNOWN` + review | Giữ observed suffix trong evidence |

Format không quyết định learning domain/activity.

## 4. Sinh taxonomy candidate

### Thứ tự ưu tiên evidence

1. Nội dung trực tiếp của trang/media, kèm page/time range.
2. Heading, instruction hoặc text trong asset.
3. Filename keyword rõ nghĩa.
4. Folder path.
5. Không đủ evidence => `UNKNOWN`.

Nội dung thắng filename/folder khi có mâu thuẫn. Folder là provenance, không phải taxonomy.

### Candidate từ folder

- `timkiem` gợi ý visual search; xác định spot difference, hidden object, count, color search hay action search từ trang.
- `noibong` gợi ý matching; nếu có bóng thì `SHADOW_MATCH`.
- `shadowWho` gợi ý shadow match, vẫn cần xác nhận trang.
- `trinho` gợi ý memory activity/skill; không gán mọi file cùng activity type.
- `number`, `LienTruocSau`, `TachGop10` gợi ý Mathematics; chọn activity theo nội dung.
- `english` gợi ý tiếng Anh nhưng phải xác nhận ngôn ngữ; folder có supporting assets/media.
- `iq` không gán thẳng `LOGIC_IQ`; xác định logic, spatial, math, matching hoặc task khác.
- Folder mê cung gợi ý `MAZE_PATH`; tên mức độ không tự chứng minh difficulty.
- Root/folder tổng hợp gợi ý activity collection; xác nhận bằng mục lục/trang.

### Candidate từ filename

- Keyword “mê cung/maze”, “spot difference/tìm điểm khác nhau”, “shadow/bóng”, “count/đếm”, “make 10/tách gộp”, “pattern/quy luật”, “read/đọc” tạo candidate activity.
- Keyword chỉ dùng nếu không mâu thuẫn content. `2-3-4 Years` không tự ghi age; `easy/khó` không tự ghi difficulty.
- Tên author/source không quyết định category hoặc rights status.
- Prefix số, dấu chấm, `(1)` và version suffix không phải file format nếu suffix không thuộc định dạng được nhận diện.

## 5. Cấu trúc tài liệu và page activities

- `pageCount` là thuộc tính kỹ thuật. PDF nhiều trang không tự động là workbook hay multi-activity.
- `SINGLE_ACTIVITY`: chỉ sau khi xác nhận các trang thuộc cùng task hoặc tài liệu là một worksheet.
- `ACTIVITY_COLLECTION`: nhiều trang cùng activity family.
- `MULTI_ACTIVITY_BOOK`: có evidence các section/activity/domain khác nhau, như TOC và trang nội bộ.
- `SUPPORTING_ASSET`: ảnh/audio/video hỗ trợ activity khác; cần link/evidence.
- Chưa đủ bằng chứng => `UNKNOWN`.
- Nhiều activity: tạo child activity records có page range; không nhân source PDF. Nếu chỉ xem mẫu, các page range chưa xem vẫn `NEEDS_REVIEW`.

## 6. Domains, activities, skills và objectives

- `learningDomains[]`: môn/lĩnh vực học.
- `activityTypes[]`: nhiệm vụ quan sát được.
- `skills[]`: năng lực rộng.
- `learningObjectives[]`: kết quả cụ thể chỉ khi nội dung đủ rõ.
- Cho phép nhiều giá trị trong mỗi facet; không ép activity đa mục tiêu thành một category.
- Mỗi value nên lưu `evidence[]`: source path, page/time range và mô tả/đoạn nội dung.

## 7. Confidence và review status

### Score đề xuất

- Nội dung trực tiếp phù hợp: `+0.60`.
- Filename đặc trưng, khớp evidence: `+0.25`.
- Folder cụ thể, không mâu thuẫn: `+0.15`.
- Không có content evidence thì không thể đạt `HIGH`.
- Evidence mâu thuẫn: giới hạn `LOW`, `NEEDS_REVIEW`; không cộng điểm để vượt conflict.

| Score | Confidence | Status mặc định |
|---:|---|---|
| `0.85-1.00` | `HIGH` | `AUTO_CLASSIFIED` chỉ khi asset/page review đủ và không conflict |
| `0.55-0.84` | `MEDIUM` | `NEEDS_REVIEW` |
| `<0.55` | `LOW` | `NEEDS_REVIEW` |

`reviewStatus` độc lập với confidence. Xem một vài trang của PDF dài không làm cả PDF `AUTO_CLASSIFIED`; ghi partial sample và review các range còn lại.

## 8. Conflict resolution

1. Nội dung > explicit filename > folder > inherited parent.
2. Nếu page ranges khác activity/domain, giữ parent asset và tạo child activities.
3. Nếu asset khớp nhiều domain/activity, ghi nhiều facets; không nhân bản source.
4. Folder-content conflict => lưu cả evidence, `classification.conflict=true`, status `NEEDS_REVIEW`.
5. Exact SHA duplicate => duplicate group, rà rights/source/classification; không xóa/merge tự động.
6. Cùng tên nhưng hash khác không tự động là duplicate.
7. Engine mismatch xử lý ở interaction layer, không thay taxonomy.

## 9. Interaction engine assignment

- Gán engine ở activity level, không theo folder/category.
- `REGION_ANNOTATION` là mode/region config của `TAP`; `CLASSIFY_PER_PAGE` là metadata workflow; `QUIZ` chưa hợp lệ nếu thiếu registry contract.
- Engine là khả năng thực thi; validation chỉ bật nếu answer key/regions/target map/path/solution được xác minh.
- Tracing có thể là `DRAWING` mode `TRACE`; fill-in có thể cần `FILL_IN`/`TEXT_INPUT`. Thêm code sau khi UX/config/validation contract được định nghĩa.
- `AUDIO_PROMPT` cần media reference/activity relation; `MEDIA_PLAYER` điều khiển playback.
- Cut-and-paste giấy có thể cần `MANUAL` hoặc `NONE`; không tự coi là digital drag-drop.

## 10. Bắt buộc review thủ công

- Không đọc được file, format chưa rõ, extension và MIME không khớp.
- Tên/file/folder mơ hồ hoặc nội dung xung đột.
- PDF lớn, PDF tổng hợp, file có page ranges khác nhau.
- Duplicate SHA, tên trùng khác folder hoặc attribution/rights chưa rõ trước publish.
- Gán answer key, tuổi, difficulty, objective cụ thể hoặc bật auto-validation.
- Sử dụng engine chưa có trong registry đã duyệt.

## 11. Publish gate

1. Source tồn tại và path không đổi; format rõ hoặc unknown được xử lý có chủ đích.
2. Classification có evidence và review state hợp lệ.
3. Page ranges nằm trong page count; activity overlap được giải thích.
4. Engine/mode nằm trong registry, config hợp lệ.
5. Validation tắt khi answer key chưa xác minh.
6. Attribution/rights được review theo quy trình publish.
