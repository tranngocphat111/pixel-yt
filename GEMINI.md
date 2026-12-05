# Channel Identity & Production Rules (`d:\pixel-yt`)

> **Status:** Đã khóa hoàn tất bản sắc kênh (`@s1` xong 100%: Chủ đề lớn, Nhân vật **Ren**, Ảnh Reference, Thời lượng `90–120s`, và Voice thuần Việt cố định **`vi-vn-training-6`** trên `Gemini 3.8 Flash TTS`, dự phòng **`vi-vn-csagent-1`**). Sẵn sàng sản xuất!

## 1. Bản Sắc Kênh (Channel Identity)
- **Tên kênh YouTube:** **Ren Độc Hành** (`@RenDocHanh`)
- **Tên Series chính:** **Trước Khi Thế Giới Tắt** *(The Last Chronicler)*
- **Chủ đề lớn (World Premise):** Trong đa vũ trụ có những thế giới chỉ còn những phút cuối cùng trước khi biến mất vĩnh viễn. Nhân vật chính **Ren** đi đến từng thế giới sắp tắt — không thể cứu họ, chỉ chứng kiến, chụp lại một tấm ảnh phim và ghi vào cuốn sổ điều cuối cùng cư dân ở đó lựa chọn làm. Mỗi tập mở ra **1 thế giới mới & 1 cung bậc cảm xúc khác nhau** (bi tráng, bí ẩn rợn nhẹ, chữa lành, sâu lắng đời thường), mở đầu bằng hook đếm ngược thời gian và kết bằng câu chuyện ý nghĩa đọng lại.
- **Đánh số tập:** `Thế Giới #001`, `Thế Giới #002`, `Thế Giới #003`...
- **Ngôn ngữ chính:** **Tiếng Việt** (lời kể & phụ đề tiếng Việt chuẩn dấu).
- **Nhân vật chính cố định — Ren:**
  - Chàng trai trẻ đầu 20 tuổi, tóc đen hơi rối bay nhẹ, ánh mắt sâu lắng trầm tĩnh.
  - Trang phục cố định: áo choàng dài xanh than tối màu cũ sờn nhẹ, áo len tối bên trong, quần tối màu, bốt da nâu.
  - **Điểm nhận diện thương hiệu (Visual Anchors):** Chiếc **khăn choàng len màu cam-vàng ấm** bay nhẹ + **máy ảnh phim cổ màu bạc-đen** đeo dây da nâu trước ngực + **cuốn sổ da cũ** phát ánh sáng vàng ấm nhẹ.
  - Xưng hô trong lời kể: **"Tôi"** (ngôi thứ nhất; tên thật **Ren**). **Công thức mở đầu CỐ ĐỊNH MỌI TẬP (Signature Dual-Hook):**
    1. **Câu mở đầu cố định (`0:00–0:03`):** Mọi tập BẮT BUỘC mở đầu bằng đúng câu thương hiệu: **"Thế giới này chỉ còn đúng năm phút nữa là biến mất."** *(hoặc "Thế giới này chỉ còn năm phút nữa sẽ biến mất.")* — luôn là **thế giới** và luôn là **5 phút**, tuyệt đối không tự đổi thành "thành phố này / đoàn tàu này / 10 phút / 3 phút".
    2. **Giới thiệu sự kỳ lạ của thế giới mới (`0:03–0:12`):** Ngay sau câu mở đầu là hiện tượng kỳ lạ / nghịch lý của thế giới tập đó (xoay vòng đủ mọi thể loại: chữa lành, bí ẩn rợn nhẹ, viễn tưởng, trinh thám, bi tráng, châm biếm sâu cay, kỳ ảo...).
    3. **Câu giới thiệu Ren (`0:12–0:16`):** Ngay sau khi giới thiệu xong bối cảnh thế giới mới, mở mạch nhân vật bằng câu thương hiệu: **"Tôi là Ren, một nhà lữ hành đi qua những thế giới chỉ còn vài phút cuối đời."**
- **Ảnh Reference đã khóa:**
  - Nhân vật chính: `channel/refs/main-char-ref.png`
  - Phong cách thế giới: `channel/refs/world-style-ref.png`
- **Phong cách hình ảnh (Art Style Lock):**
  - `32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, cinematic 9:16 vertical framing, no blur, no 3D render, no UI or text`
- **Thời lượng mục tiêu mặc định:** `90–120s` (`1 phút 30 – 2 phút`, khoảng `28–40 cảnh`, mỗi cảnh **chỉ `3s` hoặc `4s`, tối đa `4s`** — nhịp cắt nhanh, dứt khoát; YouTube Shorts hỗ trợ tới 3 phút).
- **Phong cách kể chuyện & Voiceover (ĐÃ KHÓA):**
  - **Model & Voice (Thuần Việt cố định 100%, không nhảy vùng miền):** `gemini-3.8-flash-tts` — Voice chính **`vi-vn-training-6`** (giọng Nam sáng, nhanh gọn, có lực nhấn; giọng dự phòng đã lưu: **`vi-vn-csagent-1`**).
  - **Luật cứng Voiceover & Văn Phong Tự Nhiên (`viet-nhu-nguoi`):**
    1. **100% góc nhìn của Ren (ngôi thứ nhất thuật lại):** KHÔNG trích lời thoại trực tiếp hay giả giọng nhân vật khác.
    2. **1 Style duy nhất liền mạch từ đầu tới cuối (Single Turn):** KHÔNG tách nhiều Turn đổi Style qua lại (gây hẫng/nhảy giọng giữa chừng). Để toàn bộ kịch bản trong **1 Turn duy nhất** với đúng 1 Style cố định bên dưới.
    3. **KHÔNG thêm từ khóa ép vùng miền hay phủ định thừa vào Style:** Dùng đúng Voice thuần Việt cố định **`vi-vn-training-6`** + Style ngắn gọn gốc; KHÔNG chèn `<breath>`, `<sigh>`, `<short pause>`, chữ IN HOA hay `!` gắt trong văn bản.
    4. **Bắt buộc khử giọng AI theo skill `viet-nhu-nguoi` (`.agents/skills/viet-nhu-nguoi/`) + giữ đúng khí chất Nhà Lữ Hành (Ren):**
       - **Khí chất Ren:** Trầm tĩnh, từng trải, giàu vốn sống và quan sát sắc sảo — dùng ngôn từ chuẩn mực, giàu hình ảnh, câu ngắn-dài tự nhiên như người đi nhiều nơi đang ghi chép lại ký ức.
       - **CẤM 2 thái cực:** (a) **CẤM văn AI sách vở** (`không phải X, mà là Y`, `nơi một...`, `sống lưng chợt lạnh`, `thân ảnh`, `trong tích tắc`, triết lý dạy đời sáo rỗng); (b) **CẤM văn quá dân dã/suồng sã** (`tỉnh bơ`, `hết cứu`, `sạch trơn`, `hết vậy`). Bắt buộc chạy `python -I .agents/skills/viet-nhu-nguoi/scripts/scan.py` đạt sạch trước khi thu voice.
  - **Style cố định duy nhất của kênh (KHÔNG sửa đổi):** `Engaging, expressive Vietnamese narrator, natural brisk pacing, clear vocal inflection.`
- **Font & màu phụ đề chuẩn kênh:** Font sans-serif sạch hỗ trợ đầy đủ tiếng Việt, chữ trắng / trắng ấm, viền đen mỏng `Outline=2`, bóng nhẹ `Shadow=1`, không nền hộp (`BorderStyle=1`), đặt ở vùng an toàn dưới (`MarginV=240–300`).

## 2. Cấu Trúc Thư Mục Chuẩn
- `channel/world-bible.md` — Lore chi tiết, quy tắc thế giới, hồ sơ nhân vật **Ren**, Voice Profile.
- `channel/episodes-log.md` — Nhật ký các tập đã làm (bắt buộc đọc trước khi lên ý tưởng tập mới để không trùng và móc nối lore).
- `channel/refs/` — Ảnh khóa nhân vật (`main-char-ref.png`) và phong cách thế giới (`world-style-ref.png`).
- `channel/assets/` — Nhạc nền (BGM), SFX dùng chung, font chữ.
- `episodes/ep-XX-<slug>/` — Thư mục từng tập gồm: `storyboard.md`, `voice-script.txt`, `vids-prompts.md`, `keyframes/`, `clips/`, `audio/`, `final.mp4`.

## 3. Luật Cứng Sản Xuất (Áp Dụng Mọi Tập)
1. **Không tự tạo video AI & không làm slideshow ảnh tĩnh:** Agent chỉ tạo kịch bản, storyboard, ảnh keyframe, và prompt I2V. Người dùng tự tạo clip chuyển động (`3s` hoặc `4s`, tối đa `4s`) từ keyframe trên Google Vids rồi bỏ vào `episodes/ep-XX/clips/` — hỗ trợ cả **1 file ghép liền tải 1 lần (`clips/raw.mp4`)** lẫn nhiều file lẻ (`01.mp4`, `02.mp4`...). Tuyệt đối không dùng FFmpeg `zoompan` trên ảnh tĩnh làm bản final.
2. **Mỗi cảnh BẮT BUỘC chỉ `3s` hoặc `4s` (MAX `4s`, CẤM `5s`):** Trong `storyboard.md` và `vids-prompts.md`, luôn ghi rõ thời lượng chính xác bằng giây (`3s` hoặc `4s`) đi kèm từng keyframe để giữ nhịp chuyển cảnh nhanh, cuốn mắt, không bị đơ khung hình (Google Vids tối thiểu `3s`, tuyệt đối không chọn `5s`). Nếu câu voice dài hơn `4s`, tách thành 2 cảnh `3s + 3s` hoặc `3s + 4s`.
3. **Quay phim thật, đổi góc máy liên tục:** Thay đổi framing mỗi `3–4s` (Extreme Close-Up, Over-the-Shoulder, Low-Angle, Tracking/Dolly, Slow Pan, Dutch Angle, Wide Reveal).
4. **Khung hình sạch 100% & AN TOÀN CHÍNH SÁCH YOUTUBE (Advertiser-Friendly):**
   - Không HUD góc màn hình, không hộp thoại RPG.
   - **Tuân thủ tuyệt đối Chính sách Cộng đồng & Kiếm tiền YouTube + Safety Google Flow/Vids:** Mọi prompt tạo keyframe và prompt I2V tuyệt đối **KHÔNG** chứa máu me/vết thương hở (`blood`, `gore`, `bleeding`, `corpse`), bạo lực/vũ khí chĩa vào người hoặc trẻ em, tự hại/tự sát, kinh dị ghê rợn quá mức, nội dung gợi dục, hay logo/nhân vật có bản quyền. Luôn thể hiện bi kịch/tận thế bằng ngôn ngữ hình ảnh nghệ thuật an toàn (ánh sáng vỡ, bụi sao tan biến, sương mù, bóng đổ, đồng hồ dừng, giấy bay).
5. **Phụ đề 1 dòng tối giản không khung + tô màu từ khóa đa sắc:** Tối đa 1 dòng (`3–6 từ`), không hộp nền đen, đặt ở vùng an toàn dưới (`MarginV=240–300`); tự động nhấn màu ngữ nghĩa (Đỏ san hô / Vàng hổ phách / Xanh cyan / Xanh ngọc — tối đa 1 cụm từ/dòng).
6. **Âm thanh rõ giọng nói & CẤM THOẠI TIẾNG ANH TỪ GOOGLE VIDS:**
   - BGM nền & SFX giữ hài hòa dưới giọng kể Ren (chuẩn YouTube `-14 LUFS`, tự động nén sidechain nhẹ khi Ren cất giọng).
   - **Luật cứng Prompt I2V (Google Flow Veo 3.1 / Google Vids):** Tuyệt đối **KHÔNG** dùng động từ gợi mở lời nói (`speaking`, `talking`, `asking`, `whispering`, `chatting`, `saying`, `laughing out loud`) khiến AI tự đẻ ra thoại tiếng Anh đè lên giọng Ren, và **CẤM nhạc nền tự sinh** (để tránh Veo tự chèn nhạc lộn xộn đè lên BGM kênh). Mọi prompt I2V **BẮT BUỘC** dùng diễn xuất câm (`silent gaze`, `gentle closed-mouth smile`, `soft nod`, `quietly pointing`) và chốt đuôi bằng: **`no music, no background music, no soundtrack, no dialogue, no speech, no voices, no talking, closed mouths, subtle natural ambient foley only`**.

## 4. Quy Trình 4 Skill Nhanh (Gõ `@s1` → `@s4`)
- `@s1` (`s1-channel`): Lập/cập nhật chủ đề lớn, nhân vật chính, ảnh reference, Voice Profile và ghi bản sắc kênh.
- `@s2` (`s2-script`): Gợi ý ý tưởng tập mới (hoặc nhận kịch bản người dùng đưa) → xuất `storyboard.md` + `voice-script.txt` kèm thời lượng từng cảnh (`3s` hoặc `4s`, tối đa `4s`) và prompt ảnh + prompt I2V chuẩn chính sách YouTube.
- `@s3` (`s3-keyframes`): Đo nhịp voice (`audio/voice.wav`), tạo bộ ảnh khóa riêng của tập (`world-style-ref.png` + `char-sub-1-ref.png` cho nhân vật phụ để 100% đồng nhất trang phục/gương mặt) + xuất `batch-keyframe-prompts.txt` gắn thẻ định tuyến `[REF:...]` cho `PIXEL BATCH 9:16` và `vids-prompts.md` (mỗi frame kèm đúng `3s`/`4s` và prompt I2V câm thoại cho Google Vids).
- `@s4` (`s4-assemble`): Ghép các clip trong `clips/` + audio trong `audio/` bằng FFmpeg (căn sub mili-giây bằng `gemini-3.5-transcribe`, xóa logo pixel-exact) → xuất `final.mp4` chuẩn `1080x1920`, tự động thiết kế bộ **Thumbnail High-CTR** (`thumb-poster.jpg` & `thumb-clean.jpg` không dính sub) và cập nhật `channel/episodes-log.md`.
