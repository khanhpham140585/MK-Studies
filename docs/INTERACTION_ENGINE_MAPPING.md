# INTERACTION_ENGINE_MAPPING.md

## 1. Mục đích

Tài liệu ánh xạ category/subcategory của ThinkGrow Kids sang các engine tương tác có thể tái sử dụng. PDF/ảnh là nội dung nền; engine cung cấp thao tác, trạng thái và cơ chế đánh giá.

## 2. Nguyên tắc kiến trúc

- Một engine phục vụ nhiều category.
- Một worksheet có thể khai báo nhiều interaction mode.
- Engine không được phụ thuộc vào tên folder vật lý.
- Nội dung và đáp án phải được cấu hình riêng trong worksheet metadata.
- Tách `rendering`, `interaction`, `validation`, `feedback` và `progress`.
- Không mặc định mọi worksheet đều có thể tự động chấm điểm.

## 3. Engine registry

| Engine code | Vai trò | Các thao tác chính | Dữ liệu cấu hình |
|---|---|---|---|
| `PDF_VIEWER` | Hiển thị tài liệu | Zoom, pan, page navigation | PDF path, page count |
| `DRAWING` | Vẽ/tô/khoanh | Pen, eraser, undo, redo | Stroke, color, width |
| `TAP` | Chạm chọn | Tap region, select option | Hit regions, choices |
| `MATCHING` | Ghép cặp | Drag-drop, tap-pair | Source/target items, pairs |
| `DRAG_DROP` | Kéo thả | Drag item to target | Items, targets, constraints |
| `DRAW_CONNECTION` | Vẽ đường nối | Connect A to B | Nodes, valid pairs, line style |
| `PATH` | Mê cung/đường đi | Draw path, drag avatar | Start, goal, walls/path geometry |
| `SEQUENCE` | Sắp xếp thứ tự | Reorder, next/previous | Ordered items, expected sequence |
| `COUNTING` | Đếm đối tượng | Tap objects, enter count | Objects, expected count |
| `MATH` | Bài toán số học | Select, compose, decompose | Expression, operands, answer |
| `PATTERN` | Hoàn thành quy luật | Choose/drag next item | Pattern sequence, accepted answer |
| `MEMORY` | Ghi nhớ | Reveal, hide, recall, pair | Cards, sequence, reveal duration |
| `LOGIC` | Tư duy logic | Select, sort, arrange | Rules, choices, solution |
| `SPATIAL` | Tư duy không gian | Rotate, assemble, top-view match | Shapes, orientations |
| `COLORING` | Tô màu | Fill region, free draw | Regions, palette, color rules |
| `FLASHCARD` | Thẻ học | Flip, reveal, next | Front/back, media |
| `AUDIO_PROMPT` | Hướng dẫn âm thanh | Play, repeat, listen-select | Audio asset, transcript |
| `READING` | Đọc hiểu | Read, tap word, answer | Text, questions, answer key |
| `MEDIA_PLAYER` | Phát audio/video | Play, pause, seek | Media source, captions |

## 4. Mapping theo category

| Category | Subcategory | Primary engine | Secondary engine |
|---|---|---|---|
| `MAZE` | `EASY_MAZE` | `PATH` | `DRAWING` |
| `MAZE` | `MEDIUM_MAZE` | `PATH` | `DRAWING` |
| `MAZE` | `ADVANCED_MAZE` | `PATH` | `DRAWING`, `LOGIC` |
| `MAZE` | `LETTER_MAZE` | `PATH` | `SEQUENCE`, `AUDIO_PROMPT` |
| `MAZE` | `NUMBER_MAZE` | `PATH` | `SEQUENCE`, `MATH` |
| `VISUAL_SEARCH` | `SPOT_DIFFERENCE` | `TAP` | `DRAWING` |
| `VISUAL_SEARCH` | `HIDDEN_OBJECT` | `TAP` | `COUNTING` |
| `VISUAL_SEARCH` | `I_SPY_COUNTING` | `COUNTING` | `TAP`, `MATH` |
| `VISUAL_SEARCH` | `COLOR_SEARCH` | `TAP` | `MATCHING` |
| `MATCHING` | `PICTURE_MATCHING` | `MATCHING` | `DRAG_DROP`, `DRAW_CONNECTION` |
| `MATCHING` | `ANIMAL_MATCHING` | `MATCHING` | `DRAG_DROP`, `AUDIO_PROMPT` |
| `MATCHING` | `INSECT_MATCHING` | `MATCHING` | `DRAG_DROP` |
| `SHADOW_MATCHING` | `OBJECT_TO_SILHOUETTE` | `MATCHING` | `TAP`, `DRAG_DROP` |
| `LOGIC_IQ` | `LOGIC_IQ` | `LOGIC` | `TAP`, `SEQUENCE` |
| `LOGIC_IQ` | `GEOMETRY_REASONING` | `SPATIAL` | `LOGIC`, `DRAG_DROP` |
| `LOGIC_IQ` | `SPATIAL_REASONING` | `SPATIAL` | `LOGIC`, `TAP` |
| `MEMORY` | `VISUAL_MEMORY` | `MEMORY` | `TAP` |
| `MEMORY` | `MEMORY_MATCHING` | `MEMORY` | `MATCHING` |
| `MEMORY` | `STORY_ASSOCIATION` | `MEMORY` | `SEQUENCE`, `AUDIO_PROMPT` |
| `NUMERACY` | `COUNTING` | `COUNTING` | `TAP`, `MATH` |
| `NUMERACY` | `ADDITION` | `MATH` | `DRAG_DROP`, `TAP` |
| `NUMERACY` | `NUMBER_TRACING_COLORING` | `DRAWING` | `COLORING` |
| `NUMBER_SEQUENCE` | `NUMBER_SEQUENCE` | `SEQUENCE` | `MATH`, `DRAG_DROP` |
| `NUMBER_SEQUENCE` | `QUANTITY_COMPARISON` | `MATH` | `TAP`, `DRAG_DROP` |
| `NUMBER_SEQUENCE` | `COUNTDOWN` | `SEQUENCE` | `AUDIO_PROMPT` |
| `NUMBER_BONDS` | `NUMBER_DECOMPOSITION` | `MATH` | `DRAG_DROP`, `COUNTING` |
| `PATTERN` | `VISUAL_PATTERN` | `PATTERN` | `DRAG_DROP`, `TAP` |
| `LANGUAGE_ENGLISH` | `ANIMAL_VOCABULARY` | `FLASHCARD` | `AUDIO_PROMPT`, `MATCHING` |
| `LANGUAGE_ENGLISH` | `WEATHER_VOCABULARY` | `FLASHCARD` | `AUDIO_PROMPT`, `MATCHING` |
| `LANGUAGE_ENGLISH` | `READING` | `READING` | `TAP`, `AUDIO_PROMPT` |
| `LANGUAGE_ENGLISH` | `AUDIO_VIDEO_LEARNING` | `MEDIA_PLAYER` | `AUDIO_PROMPT` |
| `MIXED_WORKSHEETS` | `MULTI_ACTIVITY_BOOK` | `PDF_VIEWER` | Per-page engine mapping |

## 5. Validation strategy

### Validation levels

- `NONE`: chỉ hiển thị và cho phép vẽ; không đánh giá.
- `MANUAL`: phụ huynh/giáo viên xác nhận.
- `REGION_BASED`: kiểm tra điểm chạm có nằm trong vùng đáp án.
- `PAIR_BASED`: kiểm tra cặp ghép.
- `SEQUENCE_BASED`: kiểm tra thứ tự.
- `PATH_BASED`: kiểm tra đường đi theo graph hoặc corridor đã cấu hình.
- `EXPRESSION_BASED`: kiểm tra kết quả toán học.
- `AI_ASSISTED`: AI đề xuất/đánh giá có kiểm soát; cần human review với nội dung không chắc chắn.

### Mapping validation khuyến nghị

| Engine | Validation có thể dùng | Điều kiện |
|---|---|---|
| `DRAWING` | `MANUAL` | Không có đáp án hình học |
| `TAP` | `REGION_BASED` | Có answer regions/choices |
| `MATCHING` | `PAIR_BASED` | Có danh sách cặp đúng |
| `DRAG_DROP` | `PAIR_BASED` | Có target mapping |
| `DRAW_CONNECTION` | `PAIR_BASED` | Có nodes và valid edges |
| `PATH` | `PATH_BASED` | Có maze geometry/solution path |
| `SEQUENCE` | `SEQUENCE_BASED` | Có thứ tự chuẩn |
| `COUNTING` | `EXPRESSION_BASED` | Đối tượng và expected count đã xác minh |
| `MATH` | `EXPRESSION_BASED` | Có đáp án hoặc quy tắc chấm |
| `PATTERN` | `SEQUENCE_BASED` | Có pattern và đáp án chấp nhận |
| `MEMORY` | `PAIR_BASED` / `SEQUENCE_BASED` | Có cấu hình card/sequence |
| `LOGIC` | `REGION_BASED` / `PAIR_BASED` | Có lời giải được xác minh |
| `SPATIAL` | `PAIR_BASED` | Có orientation/shape solution |
| `COLORING` | `MANUAL` | Trừ khi có color-region answer key |
| `FLASHCARD` | `NONE` | Học và tự luyện |
| `AUDIO_PROMPT` | Theo engine bài tập | Audio không tự tạo đáp án |
| `READING` | `MANUAL` / `REGION_BASED` | Tùy câu hỏi |
| `MEDIA_PLAYER` | `NONE` | Theo dõi hoàn thành phát media |

## 6. Interaction configuration contract

Ví dụ worksheet mê cung:

```json
{
  "engine": "PATH",
  "mode": "DRAW_PATH",
  "config": {
    "page": 1,
    "coordinateSystem": "NORMALIZED_0_1",
    "start": {"x": 0.08, "y": 0.12},
    "goal": {"x": 0.91, "y": 0.88},
    "geometryStatus": "NEEDS_REVIEW"
  },
  "validation": {
    "type": "NONE",
    "enabled": false
  }
}
```

Ví dụ nối bóng:

```json
{
  "engine": "MATCHING",
  "mode": "DRAG_DROP",
  "config": {
    "items": [],
    "targets": [],
    "pairs": [],
    "coordinateSystem": "NORMALIZED_0_1"
  },
  "validation": {
    "type": "PAIR_BASED",
    "enabled": false,
    "status": "NEEDS_ANSWER_KEY"
  }
}
```

## 7. Runtime flow

1. Load worksheet metadata.
2. Resolve source PDF/image/media.
3. Render page.
4. Load configured interaction engine.
5. Normalize pointer coordinates to page coordinate space.
6. Capture interaction events.
7. Validate only when answer key/configuration is verified.
8. Persist attempt, events summary, result and drawing overlay.
9. Show child-friendly feedback.
10. Update progress.

## 8. MVP implementation order

1. PDF Viewer + Drawing.
2. TAP engine.
3. MATCHING + DRAG_DROP.
4. PATH engine.
5. COUNTING + MATH.
6. SEQUENCE + PATTERN.
7. MEMORY + LOGIC.
8. LANGUAGE + AUDIO.
9. SPATIAL + advanced validation.

## 9. Definition of Done

- Engine độc lập với folder/file naming.
- Có thể cấu hình worksheet bằng JSON.
- Tọa độ hoạt động đúng trên tablet và desktop.
- Có undo/redo cho drawing.
- Có thể tắt validation nếu thiếu answer key.
- Lưu được tiến độ và lần làm bài.
- Không sửa file PDF gốc.
