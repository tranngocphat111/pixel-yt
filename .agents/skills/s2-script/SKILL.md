---
name: s2-script
description: Lên ý tưởng tập mới (hoặc phát triển từ kịch bản người dùng đưa vào) bám sát vũ trụ kênh trong GEMINI.md và channel/world-bible.md, tránh trùng lặp theo channel/episodes-log.md, rồi xuất file voice-script.txt (chuẩn Gemini TTS) và bảng Storyboard chi tiết 28-40 cảnh (90-120s) kèm thời lượng chính xác bằng giây (chỉ 3s hoặc 4s/cảnh, tối đa 4s), prompt tạo keyframe và prompt Image-to-Video chuẩn chính sách YouTube cho Google Vids. Dùng cho bước đầu của mỗi tập mới.
---
# S2 — Episode Ideation, Script & Storyboard

Xây dựng nội dung từng tập (mặc định **90–120 giây**, khoảng **28–40 cảnh**, mỗi cảnh **chỉ `3s` hoặc `4s`, tối đa `4s`** để nhịp chuyển cảnh nhanh, không bị đơ) mang đậm bản sắc kênh **Ren Độc Hành — Trước Khi Thế Giới Tắt**, sẵn sàng sang bước tạo Voice (Gemini TTS), vẽ keyframe (`@s3`) và tạo clip trên Google Vids.

## Bắt buộc làm trước tiên
1. Đọc `channel/world-bible.md` để lấy chính xác quy tắc thế giới, visual anchor của nhân vật chính, art style lock, ngôn ngữ và giọng kể.
2. Đọc `channel/episodes-log.md` để biết các tập đã làm — **tuyệt đối không lặp lại mô-típ/bối cảnh cũ**, đồng thời gợi ý cách cài cắm chi tiết nhỏ kết nối lore giữa các tập.
3. Nếu `channel/world-bible.md` chưa được khởi tạo, nhắc người dùng chạy `@s1` (`s1-channel`) trước (hoặc hỏi nhanh thông tin nền nếu họ muốn làm thử ngay).

## Quy trình thực hiện

### Bước 1: Chốt Ý Tưởng Tập (2 Chế Độ)
- **DNA Bắt Buộc Của Mọi Kịch Bản (`Đa Thể Loại — Sắc Sảo Chuẩn Tập 01 — Cấm Sến`):**
  - **Đa dạng thể loại toàn diện (KHÔNG lặp mãi màu kỳ ảo/rùng rợn):** Xoay vòng đủ mọi thể loại giữa các tập: **Đời thường chữa lành**, **Hài hước châm biếm / Dở khóc dở cười**, **Tình cảm gia đình / Lãng mạn**, **Trinh thám / Đấu trí**, **Hành động / Hào hùng**, **Khoa học viễn tưởng**, **Kỳ ảo**, **Bí ẩn rợn nhẹ**.
  1. **Nghịch lý / Tình huống mở đầu (`0:00–0:15`):** Bắt buộc mở bằng *"Thế giới này chỉ còn đúng năm phút nữa là biến mất."* kèm một tình huống ngược lẽ thường đúng thể loại tập đó.
  2. **Chi tiết lật ngửa sắc sảo (`Smart Twist`):** Ren phát hiện **1 chi tiết/vật chứng cụ thể** đảo ngược hoàn toàn điều người xem vừa đoán — tùy thể loại có thể gây **bật cười chua xót**, **vỡ òa ấm áp**, **ngỡ ngàng thán phục**, hoặc **nổi da gà** (cấm mô-típ sến, dễ đoán).
  3. **Cú chuyển cảm xúc đúng gu thể loại:** Tạo độ tương phản cảm xúc rõ rệt (hài → thấm, đời thường → xúc động, căng thẳng → vỡ òa, lạ lùng → nhân văn...).
  4. **Hạt Nhân Ý Nghĩa (Core Human Truth — Chạm chứ không giảng đạo):** Mọi tập đều phải để lại **1 chân lý đời người thật sự đọng lại**, rút ra tự nhiên từ lựa chọn của cư dân; Ren chỉ chốt đúng 1 câu chiêm nghiệm trầm tĩnh khi kẹp tấm ảnh vào cuốn sổ.
- **Chế độ A — Người dùng muốn gợi ý ý tưởng:**
  - Đề xuất **4 ý tưởng tập mới** khác hoàn toàn bối cảnh, bảng màu và thể loại với các tập trước, đạt đủ **4 tầng DNA** trên.
  - Mỗi ý tưởng nêu rõ: **Tên tập**, **Thể loại & Tông màu**, **Mở đầu đúng công thức**, **Vật chứng lật twist**, và **Hạt nhân ý nghĩa đọng lại**.
  - Chờ người dùng chọn 1 ý tưởng (hoặc ghép/chỉnh theo ý họ).
- **Chế độ B — Người dùng đưa sẵn kịch bản / câu chuyện:**
  - Tối ưu lại nhịp kể cho chuẩn mini-film YouTube Shorts (`90–120s`), tăng độ hút cho **2 giây đầu tiên** (hook đếm ngược), giữ 4 nhịp cảm xúc (Hook → Khám phá thế giới → Cao trào/Twist → Kết đọng + Ren chụp 1 tấm ảnh & ghi sổ), điều chỉnh chi tiết cho khớp **Ren** & luật thế giới trong `channel/world-bible.md`.
  - Xác nhận lại bản kịch bản đã tinh gọn với người dùng trước khi chia cảnh.

### Bước 2: Viết Kịch Bản Voiceover & Chia Nhịp Thời Lượng
- Viết toàn văn lời đọc Voiceover (đúng ngôn ngữ kênh) theo nhịp nói tự nhiên, giàu hình ảnh, có khoảng lặng kịch tính.
- Chia kịch bản thành **28–40 cảnh (shots)** (hoặc đúng theo yêu cầu riêng của người dùng), mỗi cảnh có **thời lượng chính xác bằng giây: CHỈ `3s` hoặc `4s` (TỐI ĐA `4s`, CẤM `5s`!)** — tổng thời lượng **`90–120s`**, giúp chuyển cảnh nhanh, dứt khoát, không bao giờ bị cảm giác đơ màn hình. Câu nào dài quá `4s` BẮT BUỘC tách đôi góc máy thành `3s + 3s` hoặc `3s + 4s`.
- **Xuất riêng file `episodes/ep-XX-<slug>/voice-script.txt` và `voice-script.json`** chuẩn **Gemini 3.8 Flash TTS** (dùng Voice thuần Việt cố định **`vi-vn-training-6`** đã khóa trong `channel/world-bible.md`, dự phòng `vi-vn-csagent-1`):
  1. Ghi rõ cấu hình: `Model: gemini-3.8-flash-tts`, `Voice: vi-vn-training-6`.
  2. **100% góc nhìn ngôi thứ nhất của Ren** (không trích thoại trực tiếp/giả giọng nhân vật khác) và đặt toàn bộ lời kể trong **1 Turn duy nhất với đúng 1 Style cố định** (`Engaging, expressive Vietnamese narrator, natural brisk pacing, clear vocal inflection.`), không chèn `<breath>`, `<sigh>`, `<short pause>`, chữ IN HOA hay dấu `!` gắt để người dùng chạy thẳng `python channel/scripts/make_voice.py` tạo `audio/voice.wav` **trước khi chạy `@s3`** (Voice-First Timing).
- **Nguyên tắc thiết kế hành động theo đúng số giây (nhịp nhanh `3s–4s`, không đơ):**
  - Clip **`3s`** *(ưu tiên dùng nhiều nhất)*: **1 động tác dứt khoát, rõ nét** + 1 chuyển động camera linh hoạt (ví dụ: mắt mở to, tay siết chặt vật chứng, cửa trượt mở hé, bước chân dừng khựng).
  - Clip **`4s`** *(tối đa — chỉ dùng cho cảnh reveal hoặc hành động có 2 nhịp)*: **1 hành động chính rõ ràng** + 1 phản ứng/biểu cảm + chuyển động môi trường sống động (ví dụ: bước qua ngưỡng cửa rồi ngước nhìn toàn cảnh đang thay đổi).
  - **TUYỆT ĐỐI KHÔNG dùng `5s`** (clip AI dài 5s rất dễ bị chững/đơ ở 1.5s cuối).

### Bước 3: Xuất File Storyboard Chuẩn (`episodes/ep-XX-<slug>/storyboard.md`)
Tạo thư mục tập `episodes/ep-XX-<slug>/` (và các thư mục con trống `keyframes/`, `clips/`, `audio/` nếu tiện) và ghi file `storyboard.md` gồm:
1. **Thông tin tập:** Số tập, tên tập, tổng thời lượng dự kiến (`Xs`), số cảnh, lời đọc Voiceover đầy đủ (chia rõ câu để tiện thu/TTS).
2. **Bảng Storyboard chi tiết từng cảnh:**
   - **Shot #** (`01` → `12`)
   - **Thời lượng (`Duration`)**: ghi rõ số giây chính xác (**chỉ `3s` hoặc `4s`, tối đa `4s`**) + mốc timestamp (`00:00–00:03`)
   - **Lời Voiceover** khớp đúng số giây của cảnh đó
   - **Góc máy & Chuyển động Camera** (bắt buộc đổi góc máy giữa các cảnh liên tiếp: Extreme Close-Up, Over-the-Shoulder, Low-Angle Hero, Tracking/Dolly, Slow Pan, Dutch Angle, Wide Establishing Reveal)
   - **Hành động nhân vật & Môi trường** (cụ thể, gọn, giàu chuyển động trong `3s`/`4s`)
   - **Cue SFX & BGM mood** (`footsteps`, `train rattle`, `whoosh`, `door slide`, `heartbeat`, `ambience`...)
3. **Bộ Prompt từng cảnh (sẵn sàng cho `@s3` và Google Vids — 100% AN TOÀN CHÍNH SÁCH YOUTUBE):**
   - **LUẬT AN TOÀN CHÍNH SÁCH YOUTUBE & AI SAFETY (BẮT BUỘC CHO MỌI KEYFRAME & I2V PROMPT):**
     - Tuyệt đối **KHÔNG** viết chi tiết máu me, vết thương hở, xác chết (`blood`, `gore`, `bleeding`, `corpse`), tự hại/tự sát, bạo lực trực diện, vũ khí chĩa vào người/trẻ em, hình ảnh kinh dị rợn quá mức, gợi dục hay thương hiệu/nhân vật có bản quyền.
     - Mọi cảnh kịch tính/mất mát/tận thế phải diễn tả bằng ẩn dụ thị giác nghệ thuật (bụi sao tan biến, vết nứt ánh sáng, sương mù, bóng đổ, đồng hồ dừng, giấy bay) để **100% xanh tiền YouTube (Advertiser-Friendly)** và không bao giờ bị Google Flow/Vids chặn tạo ảnh/video.
   - **Keyframe Prompt (`9:16`):** khóa đúng Visual Anchor của nhân vật chính + Art Style Lock của kênh + đúng góc máy của cảnh, an toàn chính sách YouTube, không UI/text.
   - **Vids I2V Prompt (kèm nhãn `[Duration: Xs]`):**
     - **LUẬT CẤM THOẠI & CẤM NHẠC NỀN (BẮT BUỘC CHO GOOGLE FLOW VEO / VIDS):** Tuyệt đối KHÔNG dùng động từ gợi mở lời nói (`speaking`, `talking`, `asking`, `whispering`, `chatting`, `saying`, `laughing loudly`) và luôn cấm nhạc nền tự sinh vì Veo 3.1 sẽ tự chèn nhạc lộn xộn đè lên BGM kênh. Luôn mô tả diễn xuất câm (`silent gaze`, `gentle closed-mouth smile`, `quiet nod`, `pointing silently`).
     - Theo mẫu: `Smooth fluid hand-animated 32-bit pixel art film shot (<Xs> seconds), <exact single-beat silent character acting paced for Xs>, <cinematic camera movement>, <dynamic environment lighting and atmospheric particles>, crisp hard pixel edges preserved throughout, hand-animated 32-bit pixel art, no music, no background music, no soundtrack, no dialogue, no speech, no voices, no talking, closed mouths, subtle natural ambient foley only, no 3D render, no photorealism, no blurry morphing, no text, no UI.`

## Kiểm tra chất lượng trước khi bàn giao
- **Khử giọng AI bằng `viet-nhu-nguoi` (BẮT BUỘC):** Đọc áp dụng `.agents/skills/viet-nhu-nguoi/references/spoken.md` & `edit.md`, rồi chạy `python -I .agents/skills/viet-nhu-nguoi/scripts/scan.py episodes/ep-XX-<slug>/voice-script.txt`. Bỏ sạch câu đối lập giả (`không phải X, mà là Y`), văn dịch (`nơi một...`), từ đệm kịch tính kiểu AI (`sống lưng chợt lạnh`, `tôi chợt hiểu ra sự thật`), và câu chốt triết lý sáo rỗng; đọc nhẩm lại phải giống người Việt thật đang kể chuyện.
- **Công thức mở đầu CỐ ĐỊNH MỌI TẬP (BẮT BUỘC):**
  1. **Câu đầu tiên (`0:00–0:03`):** BẮT BUỘC mở bằng đúng câu thương hiệu **"Thế giới này chỉ còn đúng năm phút nữa là biến mất."** *(luôn là "thế giới này" + "năm phút", không tự ý đổi sang thành phố/đoàn tàu hay số phút khác)*.
  2. **Đoạn 2 (`0:03–0:12`):** Vào thẳng nghịch lý/hiện tượng kỳ lạ của thế giới mới (đa dạng mọi thể loại: chữa lành, bí ẩn rợn nhẹ, viễn tưởng, châm biếm, bi tráng, kỳ ảo...).
  3. **Đoạn 3 (`0:12–0:16`):** Ngay sau khi giới thiệu xong thế giới đó, mở mạch nhân vật bằng câu thương hiệu **"Tôi là Ren, một nhà lữ hành đi qua những thế giới chỉ còn vài phút cuối đời."**
- Không có 2 cảnh liên tiếp trùng góc máy tĩnh giống nhau.
- Mọi cảnh đều có **thời lượng rõ ràng CHỈ nằm trong `3s` hoặc `4s` (TỐI ĐA `4s`, KHÔNG có cảnh `5s`)**, khớp với số lượng từ của lời Voiceover trong cảnh đó.
- **100% Keyframe Prompt & I2V Prompt sạch chính sách YouTube** (không máu me, bạo lực, tự hại, kinh dị quá đà, vũ khí chĩa vào người, hay yếu tố bản quyền).
- Không có bất kỳ chi tiết HUD, thanh trạng thái, hay hộp thoại RPG nào trong mô tả hình ảnh.

## Kết thúc giai đoạn
Trình bày tóm tắt Storyboard (kèm link [storyboard.md]) để người dùng duyệt. Sau khi duyệt, nhắc bước tiếp theo: gọi `@s3` (`s3-keyframes`) để vẽ đủ bộ ảnh keyframe và xuất bộ thẻ prompt copy-paste cho Google Vids.
