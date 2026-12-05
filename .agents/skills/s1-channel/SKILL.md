---
name: s1-channel
description: Khởi tạo hoặc cập nhật bản sắc kênh YouTube Shorts Hi-Bit Pixel Art (9:16): đề xuất chủ đề lớn (series premise có thể đẻ nhiều tập), thiết kế nhân vật chính cố định, tạo ảnh reference khóa tạo hình, và tự động ghi vào GEMINI.md + channel/world-bible.md. Dùng khi bắt đầu lập kênh mới hoặc muốn thay đổi/bổ sung thế giới và nhân vật chính của kênh.
---
# S1 — Channel Identity & World Setup

Khởi tạo "xương sống" cho kênh YouTube Shorts 9:16 Hi-Bit Pixel Art để mọi tập sau đều có **độ nhận diện riêng** (cùng 1 vũ trụ lớn, cùng nhân vật chính, cùng phong cách hình ảnh và nhịp kể).

## Khi nào dùng
- Mới bắt đầu xây kênh và cần chốt **1 chủ đề lớn (Series Premise)** có thể triển khai hàng chục/hàng trăm tập (ví dụ: *Toa Tàu Vô Tận*, *Tòa Tháp 100 Tầng*, *Tiệm Cầm Đồ Ký Ức*...).
- Đã có ý tưởng chủ đề lớn và muốn định hình nhân vật chính, bảng màu, quy tắc thế giới, ảnh reference khóa nét vẽ.
- Muốn cập nhật hoặc mở rộng lore trong `GEMINI.md` và `channel/world-bible.md`.

## Quy trình thực hiện

### Bước 1: Chốt Chủ Đề Lớn (Series Concept)
- Nếu người dùng **chưa chốt chủ đề lớn**, đề xuất **4–6 ý tưởng vũ trụ** có cấu trúc episodic mạnh (mỗi tập là 1 địa điểm/quy tắc/câu chuyện riêng nhưng đều thuộc chung 1 hành trình lớn).
- Với mỗi ý tưởng, trình bày rõ:
  1. **Tên Series & Tiền đề thế giới (World Premise)**
  2. **Cơ chế đẻ tập vô hạn** (ví dụ: mỗi toa tàu = 1 quy tắc sinh tồn + 1 câu chuyện)
  3. **Bí ẩn lớn xuyên suốt kênh** (giữ người xem đăng ký theo dõi dài hạn)
  4. **Phong cách Pixel Art & Ánh sáng đặc trưng**
  5. **Ví dụ 2 tập mẫu** (kèm Hook 2 giây đầu)
- Nếu người dùng **đã có sẵn chủ đề lớn**, phân tích & nâng cấp thành cấu trúc series có quy tắc nền rõ ràng và cơ chế liên kết giữa các tập.

### Bước 2: Chốt Hồ Sơ Nhân Vật Chính & Phong Cách Kênh
Hỏi và thống nhất với người dùng:
1. **Nhân vật chính cố định:** giới tính, độ tuổi, ngoại hình, trang phục + **2–3 chi tiết nhận diện cực rõ** (ví dụ: áo khoác vàng mù tạt, chiếc đèn lồng xanh, khăn choàng đỏ rách mép, chiếc ba lô đồng...) để giữ nhất quán trong mọi prompt ảnh & video.
2. **Ngôn ngữ chính của kênh:** Tiếng Việt hay Tiếng Anh (để chuẩn hóa kịch bản, giọng đọc, font và độ dài phụ đề 1 dòng).
3. **Phong cách giọng kể (Voiceover Vibe) & cách tạo audio:** 1 người kể (ngôi thứ nhất / ngôi thứ ba) hay đối thoại; người dùng tự cung cấp file voiceover hay muốn hỗ trợ tạo TTS.
4. **Tông màu & cảm xúc chủ đạo:** ấm áp hoài niệm, bí ẩn rùng rợn nhẹ, phiêu lưu kỳ ảo, cyberpunk mưa đêm...

### Bước 3: Khóa Ảnh Reference (Character & World Lock)
- Dùng subagent `image-generator` tạo **2 ảnh `9:16` chuẩn Hi-Bit Pixel Art** và lưu vào:
  - `channel/refs/main-char-ref.png` — Chân dung toàn thân / 3/4 của nhân vật chính, thấy rõ mặt, trang phục, phụ kiện nhận diện, đứng trong bối cảnh đặc trưng của kênh.
  - `channel/refs/world-style-ref.png` — Khung cảnh thiết lập (Establishing shot) thể hiện rõ kiến trúc, bảng màu, ánh sáng đặc trưng của vũ trụ kênh.
- Luôn khóa style trong prompt tạo ảnh:
  `32-bit hi-bit pixel art anime style like Eastward and Sea of Stars, crisp hard pixel edges, rich atmospheric lighting, expressive detailed pixel character, cinematic 9:16 vertical framing, no blur, no 3D render, no UI or text`
- Đưa ảnh cho người dùng duyệt (dùng `read_file` kiểm tra trước). Nếu người dùng muốn sửa chi tiết ngoại hình/màu sắc, tạo lại đến khi chốt 100%.

### Bước 4: Ghi Bản Sắc Kênh Vào Hệ Thống
Sau khi người dùng chốt, cập nhật đầy đủ vào:
1. `GEMINI.md` — Tóm tắt gọn (chủ đề lớn, mô tả visual anchor của nhân vật chính, đường dẫn `channel/refs/`, ngôn ngữ, art style lock, giọng kể, style phụ đề) để Antigravity tự nạp ở mọi cuộc trò chuyện sau.
2. `channel/world-bible.md` — Ghi đầy đủ lore, quy tắc thế giới, hồ sơ nhân vật chính, bảng màu, prompt style lock, âm thanh đặc trưng.
3. Đảm bảo `channel/episodes-log.md` đã tồn tại và sẵn sàng ghi nhận tập 1.

## Kết thúc giai đoạn
Tóm tắt ngắn gọn bản sắc kênh đã khóa và gợi ý bước tiếp theo: gọi `@s2` (`s2-script`) để lên ý tưởng và kịch bản **Tập 01**.
