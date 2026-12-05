---
name: s3-keyframes
description: Tạo đầy đủ bộ ảnh Keyframe 9:16 Hi-Bit Pixel Art đồng bộ nhân vật & tuân thủ chính sách YouTube (dựa trên storyboard.md và ảnh khóa trong channel/refs/) bằng image-generator, rồi xuất file vids-prompts.md ghép cặp từng file ảnh với thời lượng chính xác (chỉ 3s hoặc 4s, tối đa 4s) và prompt Image-to-Video chuẩn chỉnh cho Google Vids. Agent KHÔNG tự tạo video AI.
---
# S3 — Keyframes & Google Vids Prompt Pack

Tạo bộ ảnh keyframe `9:16` sắc nét, nhất quán nhân vật & tông màu kênh cho từng cảnh trong `storyboard.md`, đồng thời đóng gói sẵn file `vids-prompts.md` để người dùng thả từng frame lên **Google Vids** (chọn đúng số giây **chỉ `3s` hoặc `4s`, tối đa `4s`** + dán prompt) tạo ra clip nhịp nhanh, mượt mà, không đơ.

## Luật cứng của giai đoạn này
1. **Không tự tạo video AI:** Agent chỉ tạo ảnh khóa + keyframe và viết prompt I2V. Người dùng là người tự tạo clip chuyển động trên Google Vids.
2. **Luôn khóa đồng bộ TẤT CẢ nhân vật (Chính + Phụ) & màu sắc từng tập:**
   - Nhân vật chính cố định: `channel/refs/main-char-ref.png` (`[REN]`).
   - Bối cảnh riêng của tập: `episodes/ep-XX-<slug>/world-style-ref.png` (`[BG]`).
   - **Nhân vật phụ chính của tập (xuất hiện từ 2 cảnh trở lên):** BẮT BUỘC tạo ảnh khóa tạo hình riêng `episodes/ep-XX-<slug>/char-sub-1-ref.png` (`[SUB1]`), và `char-sub-2-ref.png` (`[SUB2]`) nếu có thêm nhân vật phụ quan trọng thứ hai — để đảm bảo gương mặt, kiểu tóc, trang phục nhân vật phụ đồng nhất 100% xuyên suốt cả tập.
3. **Không vẽ pixel thô bằng code (PIL/Python):** Toàn bộ ảnh khóa & keyframe bắt buộc tạo bằng `image-generator` theo phong cách Hi-Bit Pixel Art (16-bit/32-bit).
4. **Khung hình sạch 100% & Tuân thủ Chính sách YouTube (Advertiser-Friendly):** Cấm HUD, cấm hộp thoại RPG, cấm chữ viết đè lên hình; **TUYỆT ĐỐI KHÔNG** mô tả máu me, vết thương, xác chết, tự hại, vũ khí chĩa vào người/trẻ em, hình ảnh kinh dị phản cảm, gợi dục hay logo/nhân vật có bản quyền trong cả Keyframe Prompt lẫn I2V Prompt.
5. **Mỗi frame BẮT BUỘC chỉ chọn `3s` hoặc `4s` (MAX `4s`, CẤM `5s`):** Phải ghi thật rõ thời lượng `[Chọn trên Vids: 3s]` hoặc `[Chọn trên Vids: 4s]` ngay cạnh tên file ảnh và prompt để giữ nhịp cắt nhanh, dứt khoát, không bị đơ ở cuối clip.

## Quy trình thực hiện

### Bước 1: Đọc Hồ Sơ Tập, Ảnh Khóa & Đo Timing Voice (Voice-First)
- Đọc `episodes/ep-XX-<slug>/storyboard.md` và `channel/world-bible.md`.
- Xác nhận tồn tại ảnh reference trong `channel/refs/` (`main-char-ref.png`, `world-style-ref.png`).
- **Voice-First Timing (nếu đã có `episodes/ep-XX-<slug>/audio/voice.wav` hoặc các file audio tách cảnh):**
  - Dùng FFmpeg (`ffprobe` / `silencedetect`) đo chính xác độ dài thực tế của từng câu đọc trong `voice.wav`.
  - Cập nhật lại con số **`[Chọn trên Vids: 3s]`** hoặc **`[Chọn trên Vids: 4s]`** (TỐI ĐA `4s`, TUYỆT ĐỐI KHÔNG dùng `5s`!) cho từng cảnh khớp tuyệt đối với giọng đọc thật (nếu câu nào dài hơn `4s`, BẮT BUỘC tách thành 2 cảnh `3s + 3s` hoặc `3s + 4s` trước khi vẽ keyframe!).

### Bước 2: Tạo Bộ Ảnh Khóa Riêng Cho Tập (`world-style-ref.png` + `char-sub-X-ref.png`) & Keyframe `9:16`
- **BẮT BUỘC tạo trước bộ ảnh khóa riêng của tập (tỷ lệ `9:16` hoặc `3:4`, không chữ, không logo):**
  1. **`episodes/ep-XX-<slug>/world-style-ref.png` (`[BG]`):** Ảnh bối cảnh không nhân vật để nạp vào **Ô Bối cảnh** trên **`PIXEL BATCH 9:16`**, khóa chặt bảng màu và ánh sáng riêng của thế giới tập đó.
  2. **`episodes/ep-XX-<slug>/char-sub-1-ref.png` (`[SUB1]`)** *(và `char-sub-2-ref.png` `[SUB2]` nếu có nhân vật phụ thứ 2 xuất hiện ≥ 2 cảnh)*: Ảnh chân dung/bán thân nhân vật phụ rõ mặt, rõ tóc, rõ trang phục & phụ kiện đặc trưng trên nền trung tính cùng bảng màu tập, để nạp vào **Ô Nhân vật phụ** trên **`PIXEL BATCH 9:16`**.
- **Định dạng thẻ định tuyến ảnh thông minh trong `batch-keyframe-prompts.txt`:**
  - Mỗi dòng trong `batch-keyframe-prompts.txt` **BẮT BUỘC** bắt đầu bằng thẻ `[REF:...]` chỉ định chính xác những ảnh tham chiếu nào được phép gửi cho cảnh đó (tránh AI tự ghép nhầm mặt Ren vào cảnh chỉ có nhân vật phụ, hoặc vẽ thừa người vào cảnh đồ vật!):
    - `[REF:BG]` — cảnh chỉ có phong cảnh / đồ vật / macro không có nhân vật.
    - `[REF:REN,BG]` — cảnh chỉ có Ren.
    - `[REF:SUB1,BG]` — cảnh chỉ có Nhân vật phụ 1 (tuyệt đối không gửi ảnh Ren).
    - `[REF:REN,SUB1,BG]` — cảnh có cả Ren và Nhân vật phụ 1 đứng chung khung hình.
    - *(Nếu có nhân vật phụ 2 thì dùng thêm `SUB2`, ví dụ `[REF:SUB2,BG]`, `[REF:REN,SUB2,BG]`.)*
- **Tạo bộ Keyframe `9:16` (`episodes/ep-XX-<slug>/keyframes/`):**
  - Gọi subagent `image-generator` (hoặc bàn giao `batch-keyframe-prompts.txt` + các ảnh khóa cho người dùng chạy batch trên Google Flow `PIXEL BATCH 9:16`).
- Mỗi keyframe phải đảm bảo:
  - Tỷ lệ dọc **`9:16`**.
  - Đúng góc máy & bố cục của cảnh (Extreme Close-Up, Over-the-Shoulder, Low-Angle, Wide Reveal...), **không lặp lại cùng 1 góc máy** giữa các cảnh kề nhau.
  - Giữ đúng khuôn mặt, tóc, trang phục, phụ kiện nhận diện từ `channel/refs/main-char-ref.png`.
  - Bố cục ở trạng thái **"khởi đầu chuyển động" (start-frame)** phù hợp nhất để Google Vids animate tiếp trong `3s–4s` (ví dụ: nếu cảnh là nhân vật quay đầu lại, keyframe cho thấy nhân vật đang quay lưng/nghiêng chuẩn bị xoay đầu; nếu là mở cửa, tay đang đặt trên tay nắm cửa).
  - **100% an toàn chính sách YouTube & Google Flow:** Không máu me, bạo lực, tự hại, vũ khí nguy hiểm, yếu tố nhạy cảm với trẻ em hay thương hiệu có bản quyền.
- Kiểm tra nhanh các ảnh đã tạo (hoặc khi người dùng muốn xem/sửa cảnh nào, chỉ tạo lại đúng ảnh số đó).

### Bước 3: Làm Sạch Logo Góc Ảnh (Khi Tạo Ảnh Qua Google Flow / Whisk / Web)
- Nếu người dùng tạo hàng loạt ảnh trên Google Flow (`PIXEL BATCH 9:16`) / Whisk / Gemini Web và ảnh có biểu tượng nhỏ ở góc dưới bên phải:
  1. Kiểm tra 1 ảnh mẫu trong `keyframes/` bằng `read_file` để đo đúng tọa độ vùng góc dưới phải (nếu cần tinh chỉnh `--box-px` hoặc `--box-pct`).
  2. Chạy script tự động vá liền mạch (inpaint) **giữ nguyên 100% khung hình `9:16` không cắt xén** (tự sao lưu bản gốc vào `keyframes/_raw_backup/`):
     ```powershell
     python channel/scripts/clean_keyframes.py episodes/ep-XX-<slug>/keyframes --preview episodes/ep-XX-<slug>/qc_corner.png
     ```
  3. Xem nhanh `qc_corner.png` bằng `read_file` để xác nhận góc dưới phải đã sạch hoàn toàn trước khi người dùng đưa ảnh lên Google Vids (tránh logo bị animate chồng chéo trong clip).

### Bước 4: Xuất Bộ Thẻ Prompt Cho Google Vids & File Batch Cho Google Flow
Tạo đầy đủ 3 file tiện dụng trong `episodes/ep-XX-<slug>/`:
1. **`vids-prompts.md`**: trình bày dạng thẻ từng cảnh rõ ràng, tối ưu để người dùng **copy-paste nhanh khi làm trên Google Vids**:
2. **`batch-keyframe-prompts.txt`**: danh sách sạch mỗi dòng đúng 1 Prompt Keyframe `9:16` (không markdown, không tiêu đề) để nạp thẳng vào công cụ **`PIXEL BATCH 9:16`** trên Google Flow.
3. **`batch-vids-prompts.txt`**: danh sách mỗi dòng `STT | Xs | Prompt I2V` để tiện chạy batch video.

```markdown
# Google Vids Render Pack — Ep XX: <Tên Tập>

**Thư mục ảnh nguồn:** `episodes/ep-XX-<slug>/keyframes/`
**Thư mục lưu clip sau khi render:** `episodes/ep-XX-<slug>/clips/` (đặt tên khớp `01.mp4`, `02.mp4`, ...)
**Tổng thời lượng dự kiến:** `XXs` (`N` clips)

---

## Shot 01 — `[Chọn trên Vids: 4s]`
- **Frame đầu vào:** `keyframes/01.png`
- **Lưu clip ra:** `clips/01.mp4`
- **Ghi chú nhịp (VO):** "<câu voiceover tương ứng>"
- **Prompt Google Vids (copy nguyên khung dưới):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (4 seconds), ...
```
```

- Lặp lại đúng định dạng trên cho **100% số cảnh** (`Shot 01` → `Shot N`).
- Tinh chỉnh lại prompt I2V **dựa trên chính ảnh keyframe vừa tạo ra** (nếu ảnh thực tế có chi tiết ánh sáng, vị trí tay, vật thể cụ thể nào thì mô tả chuyển động bám đúng vị trí đó trong ảnh để Vids animate mượt, không bị biến dạng).
- Nhấn mạnh trong từng prompt:
  - Chuyển động vừa khít, giàu năng lượng với đúng thời lượng **`3s` hoặc `4s`** (tối đa `4s`, không dùng `5s`).
  - **An toàn Chính sách YouTube & Google Vids:** Tuyệt đối không dùng từ khóa bạo lực/máu me/tự hại/vũ khí/thương hiệu bản quyền; luôn giữ hình ảnh sạch, điện ảnh, xanh tiền.
  - **LUẬT CẤM THOẠI & CẤM NHẠC NỀN (BẮT BUỘC CHO GOOGLE FLOW VEO / VIDS):** Tuyệt đối KHÔNG viết `speaking`, `talking`, `asking`, `whispering`, `chatting`, `saying`, `laughing out loud` trong prompt I2V và luôn cấm nhạc nền tự sinh (tránh Veo 3.1 tự đẻ nhạc nền lộn xộn đè lên BGM kênh). Thay bằng diễn xuất câm (`silent gaze`, `closed-mouth smile`, `quiet nod`) và **luôn kết thúc mọi prompt I2V** bằng: `no music, no background music, no soundtrack, no dialogue, no speech, no voices, no talking, closed mouths, subtle natural ambient foley only`.
  - Giữ nguyên cạnh pixel sắc nét (`crisp hard pixel edges preserved throughout, hand-animated 32-bit pixel art, no 3D render, no photorealism, no blurry morphing, no text, no UI`).

## Kết thúc giai đoạn
1. Liệt kê danh sách các keyframe đã lưu và gắn link tới `vids-prompts.md`.
2. Nhắc người dùng checklist ngắn:
   - Mở `vids-prompts.md`, tải từng ảnh `keyframes/01.png ...` lên Google Vids, **chọn đúng số giây ghi ở tiêu đề mỗi Shot**, dán prompt và render.
   - **Cách lưu nhanh nhất (khuyên dùng):** Xếp liền các cảnh đúng thứ tự trên timeline Google Vids (cắt thẳng Cut, không chèn chữ/nhạc), rồi **Export 1 file duy nhất** lưu vào `episodes/ep-XX-<slug>/clips/raw.mp4` *(hoặc lưu lẻ `01.mp4`, `02.mp4`... đều được)*.
   - Đặt file voiceover (và BGM/SFX riêng nếu có) vào `episodes/ep-XX-<slug>/audio/`.
   - Khi đủ nguyên liệu, gọi `@s4` (`s4-assemble`) để mình ghép ra `final.mp4` hoàn chỉnh!
