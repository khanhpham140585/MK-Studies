# ThinkGrow Kids - Proposed Content Taxonomy

Version đề xuất: `2.0-draft`  
Trạng thái: đề xuất để review; không thay thế `CONTENT_TAXONOMY.md` cho đến khi được duyệt.

## 1. Thiết kế

Taxonomy dùng nhiều facet độc lập. Một asset/activity có thể liên kết nhiều domain, activity type, skill và objective. Folder vật lý chỉ lưu provenance, không phải taxonomy.

| Facet | Trả lời câu hỏi | Cardinality |
|---|---|---|
| `learningDomains` | Nội dung thuộc lĩnh vực học nào? | 0..n |
| `activityTypes` | Trẻ làm dạng bài gì? | 0..n |
| `worksheetType` | Nội dung được đóng gói như thế nào? | 1 |
| `assetRole` / `mediaType` / `format` | File này là tài nguyên/định dạng gì? | 1 mỗi trường |
| `skills` | Kỹ năng rộng nào được luyện? | 0..n |
| `learningObjectives` | Kết quả học cụ thể nào được xác nhận? | 0..n |
| `interaction.engines` | Runtime tương tác bằng cách nào? | 0..n theo activity |

`ageRange`, `difficulty`, `answerKey` và objective không suy từ filename; cho phép unknown/null đến khi có evidence.

## 2. Learning Domains

Domain là lĩnh vực học, không phải thao tác trên trang. Codes uppercase snake case; nhãn UI được dịch riêng.

| Code | Tên | Phạm vi | Ghi chú |
|---|---|---|---|
| `LANGUAGE` | Ngôn ngữ | Nói, đọc, viết; dùng thêm `languageCodes` như `en`, `vi`, `ja` | Thay `LANGUAGE_ENGLISH`; không gộp media format. |
| `MATHEMATICS` | Toán | Số, phép tính, lượng, cấu tạo số | Thay `NUMERACY`, `NUMBER_SEQUENCE`, `NUMBER_BONDS` làm domain code. |
| `COGNITIVE_REASONING` | Tư duy | Logic, trí nhớ, giải quyết vấn đề | Không dùng “IQ” làm domain mặc định. |
| `VISUAL_PERCEPTION` | Nhận thức thị giác | Quan sát, phân biệt, quan hệ hình ảnh | Activity ghi riêng, ví dụ `SPOT_DIFFERENCE`. |
| `SCIENCE_NATURE` | Khoa học và tự nhiên | Sinh vật, cơ thể, hệ Mặt Trời, thiên nhiên | Có bằng chứng mẫu; cần review trước khi gán rộng. |
| `WORLD_KNOWLEDGE` | Kiến thức thế giới | Chủ đề đời sống/xã hội chưa thuộc domain khác | Chỉ dùng khi nội dung xác nhận. |
| `UNKNOWN` | Chưa xác định | Chưa đủ evidence | Dùng trong trạng thái review; không thay bằng folder mặc định. |

Có thể mở rộng domain sau governance review. Không tạo domain cho từng chủ đề từ vựng; dùng tags.

## 3. Activity Types

Activity type mô tả nhiệm vụ nhìn thấy trên worksheet. Không mã hóa độ khó, độ tuổi hay môn học vào code.

| Code | Mô tả | Engine gợi ý (không cam kết runtime) |
|---|---|---|
| `MAZE_PATH` | Tìm/đi theo đường từ đầu đến đích | `PATH`; `DRAWING` là mode nhập liệu |
| `SPOT_DIFFERENCE` | Tìm điểm khác nhau giữa hình | `TAP`; tùy chọn `DRAWING` để khoanh |
| `HIDDEN_OBJECT_SEARCH` | Tìm vật thể ẩn | `TAP`, có thể `COUNTING` |
| `VISUAL_SEARCH` | Tìm đối tượng theo tiêu chí | `TAP`, tùy task có thể `COUNTING` |
| `MATCH_PAIRS` | Ghép cặp/tương ứng | `MATCHING`, `DRAG_DROP`, `DRAW_CONNECTION` |
| `SHADOW_MATCH` | Ghép vật thể với bóng/outline | `MATCHING` hoặc `TAP` |
| `COUNT_OBJECTS` | Đếm một tập đối tượng | `COUNTING`, `TAP` |
| `ARITHMETIC` | Tính cộng/trừ hoặc biểu thức | `MATH`, có thể `FILL_IN` |
| `NUMBER_BONDS` | Tạo/tách số thành thành phần | `MATH`, `DRAG_DROP`, `FILL_IN` |
| `NUMBER_SEQUENCE` | Điền/sắp xếp/tiếp tục dãy số | `SEQUENCE`, `MATH`, `FILL_IN` |
| `PATTERN_COMPLETION` | Nhận dạng/tiếp tục quy luật | `PATTERN`, `DRAG_DROP`, `TAP` |
| `MEMORY_RECALL` | Ghi nhớ và hồi tưởng hình/trình tự/liên hệ | `MEMORY`, `TAP`, có thể `SEQUENCE` |
| `LOGIC_PUZZLE` | Suy luận theo quy tắc | `LOGIC`, `TAP`, `SPATIAL` |
| `READ_AND_SELECT` | Đọc rồi chọn/circle đáp án | `READING`, `TAP` |
| `VOCABULARY_MATCH` | Ghép từ, hình hoặc âm thanh | `MATCHING`, `FLASHCARD`, `AUDIO_PROMPT` |
| `LABEL_DIAGRAM` | Gắn nhãn bộ phận trong sơ đồ | `DRAG_DROP`, `FILL_IN`, `DRAW_CONNECTION` |
| `TRACE_OR_WRITE` | Tô nét hoặc viết ký tự/từ/số | `DRAWING` mode `TRACE`; có thể chấm thủ công |
| `COLOR_REGION` | Tô vùng theo chỉ dẫn | `COLORING` hoặc `DRAWING` |
| `CUT_AND_PLACE` | Cắt/dán thủ công hoặc đặt mảnh trên màn hình | `DRAG_DROP` cho bản số; giấy dùng manual feedback |
| `MEDIA_LISTEN_WATCH` | Nghe/xem media theo hướng dẫn | `MEDIA_PLAYER`; prompt là config/role |
| `UNCLASSIFIED` | Chưa xác định dạng nhiệm vụ | Không chọn engine tự động |

Thêm activity code khi khác biệt nhiệm vụ có ý nghĩa cho tìm kiếm/sản phẩm; không tạo code theo từng chủ đề.

## 4. Worksheet Type và Asset Type

### `worksheetType`

- `SINGLE_ACTIVITY`: một activity được xác nhận.
- `ACTIVITY_COLLECTION`: nhiều worksheet cùng dạng/bộ.
- `MULTI_ACTIVITY_BOOK`: nhiều dạng activity hoặc domain trong một tài liệu.
- `FLASHCARD_SET`: bộ thẻ học.
- `MEDIA_LESSON`: audio/video có mục tiêu học.
- `REFERENCE_RESOURCE`: tài liệu hướng dẫn/tham khảo.
- `UNKNOWN`: chưa xem đủ nội dung.

Số trang > 1 chỉ xác nhận `pageCount`; không đủ để gọi là workbook hoặc multi-activity.

### `assetRole`, `mediaType`, `format`

- `assetRole`: `PRIMARY_WORKSHEET`, `ACTIVITY_BOOK`, `SUPPORTING_ASSET`, `MEDIA_RESOURCE`, `REFERENCE`, `UNKNOWN`.
- `mediaType`: `DOCUMENT`, `IMAGE`, `AUDIO`, `VIDEO`, `UNKNOWN`.
- `format`: format được phát hiện, ví dụ `PDF`, `JPG`, `PNG`, `JFIF`, `MP3`, `MP4`, `DOCX`; `UNKNOWN` nếu không xác định.

Không dùng `assetType` làm nơi chứa folder name. File `english/2. FC Mẹ Học Tiếng Anh Vì Con` để `format=UNKNOWN` cho đến khi xác minh.

## 5. Skills và Learning Objectives

Skills tái sử dụng: `COUNTING`, `NUMBER_SENSE`, `ADDITION`, `VISUAL_DISCRIMINATION`, `MEMORY`, `SPATIAL_REASONING`, `PATTERN_RECOGNITION`, `READING_COMPREHENSION`, `VOCABULARY`, `FINE_MOTOR`, `HANDWRITING`, `PROBLEM_SOLVING`, `SEQUENCING`, `LISTENING`.

Learning objective là kết quả cụ thể có evidence, ví dụ “Đếm số vật thể trong mỗi nhóm và viết tổng.” Không sinh objective từ category. Một activity có thể liên kết nhiều skill/objective.

- `activityTypes`: dạng nhiệm vụ quan sát được.
- `skills`: năng lực rộng được luyện.
- `learningObjectives`: kết quả cụ thể, có thể đánh giá.

## 6. Naming và hierarchy rules

1. Code ổn định, uppercase snake case, tiếng Anh không dấu; nhãn UI/locale độc lập.
2. Activity code không chứa mức độ (`EASY`, `MEDIUM`) hoặc nhóm tuổi.
3. Age/difficulty là metadata riêng, review-based.
4. `languageCodes` dùng BCP 47 khi nội dung xác nhận; không suy từ folder.
5. Folder giữ trong `source.path` để provenance, không dùng làm hierarchy taxonomy.
6. Không nhân bản source file cho nhiều domain; liên kết nhiều classification/activity records.

## 7. Schema đề xuất

Đây là target draft; chưa ghi vào catalog hiện tại.

```json
{
  "schemaVersion": "2.0.0-draft",
  "id": "stable-asset-id",
  "title": "Review-confirmed display title",
  "source": {
    "path": "data/pdfs/original-name.pdf",
    "sha256": "computed-content-hash",
    "attribution": {"name": null, "rightsStatus": "UNKNOWN"}
  },
  "asset": {
    "mediaType": "DOCUMENT",
    "format": "PDF",
    "assetRole": "ACTIVITY_BOOK",
    "pageCount": 1481
  },
  "languageCodes": [],
  "worksheetType": "MULTI_ACTIVITY_BOOK",
  "classification": {
    "learningDomains": [],
    "activityTypes": [],
    "skills": [],
    "learningObjectives": [],
    "confidence": "LOW",
    "status": "NEEDS_REVIEW",
    "evidence": [],
    "taxonomyVersion": "2.0.0-draft"
  },
  "activities": [
    {
      "id": "stable-activity-id",
      "pageStart": 1,
      "pageEnd": 1,
      "learningDomains": [],
      "activityTypes": [],
      "classificationStatus": "NEEDS_REVIEW",
      "interaction": {"engines": [], "configStatus": "NOT_CONFIGURED"},
      "assessment": {"answerKeyStatus": "UNKNOWN", "validationMethod": "NONE", "enabled": false}
    }
  ],
  "review": {"status": "NEEDS_REVIEW", "reviewedAt": null, "reviewedBy": null}
}
```

Array rỗng/unknown được chấp nhận. Chỉ tạo `activities` khi đã xác định page range; không sinh một activity giả cho mọi trang.

## 8. Migration map từ category hiện tại

| Category cũ | Candidate mới | Điều kiện |
|---|---|---|
| `MAZE` | `activityTypes=[MAZE_PATH]` | Domain/skill chỉ gán khi evidence xác nhận. |
| `VISUAL_SEARCH` | `SPOT_DIFFERENCE`, `HIDDEN_OBJECT_SEARCH`, `COUNT_OBJECTS`, `VISUAL_SEARCH` | Review từng file/trang; không map một-một. |
| `MATCHING` | `MATCH_PAIRS` hoặc `VOCABULARY_MATCH` | Chọn từ nội dung. |
| `SHADOW_MATCHING` | `SHADOW_MATCH` | Skill visual discrimination tùy evidence. |
| `LOGIC_IQ` | `LOGIC_PUZZLE`, `LABEL_DIAGRAM`, `MATCH_PAIRS`, `ARITHMETIC`... | Manual review; không giữ IQ như domain mặc định. |
| `MEMORY` | `MEMORY_RECALL` và activity phụ nếu có | Review task thực tế. |
| `NUMERACY` | `learningDomains=[MATHEMATICS]` + activity cụ thể | Tách counting/addition/tracing. |
| `NUMBER_SEQUENCE` | Mathematics + `NUMBER_SEQUENCE` | Quantity comparison/activity riêng. |
| `NUMBER_BONDS` | Mathematics + `NUMBER_BONDS` | Answer key vẫn unknown cho đến khi xác minh. |
| `PATTERN` | `PATTERN_COMPLETION` | Domain/skill thêm theo nội dung. |
| `LANGUAGE_ENGLISH` | `LANGUAGE`; `languageCodes=[en]` nếu xác minh | Topic là tags; reading/matching là activity. |
| `MIXED_WORKSHEETS` | `worksheetType=MULTI_ACTIVITY_BOOK` | Activities theo trang sau review. |
| `UNCLASSIFIED_*` | `UNKNOWN` + `NEEDS_REVIEW` | Không ép thành domain suy đoán. |

## 9. Governance

- Taxonomy code mới cần mô tả, ví dụ phân biệt, owner và ngày hiệu lực.
- Không đổi asset ID khi sửa title/classification; activity có ID ổn định riêng.
- Duplicate SHA-256 là bằng chứng duplicate byte, không phải quyền xóa. Giữ mọi path đến khi owner quyết định canonical source.
- Publish gate xác nhận file, format, review state, engine config và validation; validation tắt nếu answer key chưa xác minh.
