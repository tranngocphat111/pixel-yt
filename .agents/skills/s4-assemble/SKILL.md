---
name: s4-assemble
description: Dựng hậu kỳ hoàn chỉnh video 9:16 (1080x1920, 30fps) bằng FFmpeg từ các clip chuyển động người dùng đã render (trong episodes/ep-XX/clips/) cùng voiceover, BGM và SFX: tuân thủ luật khung hình sạch (không HUD/RPG box), phụ đề 1 dòng đa sắc căn chuẩn mili-giây (`gemini-3.5-transcribe`), mix âm thanh rõ giọng nói, tự động thiết kế bộ Thumbnail High-CTR chuẩn poster phim (`thumb-poster.jpg` & `thumb-clean.jpg` không dính sub/logo), kiểm tra trực quan bằng frame trích xuất và cập nhật channel/episodes-log.md. Dùng ở bước cuối cùng sau khi đã có clip và audio.
---
# S4 — Final FFmpeg Cinema Assembly

Ghép các clip chuyển động thật do người dùng cung cấp thành **phim ngắn 9:16 (`1080x1920`) chuẩn đăng YouTube Shorts / TikTok / Reels** bằng FFmpeg — sạch khung hình, mượt nhịp cắt, phụ đề tối giản 1 dòng, âm thanh rõ nét.

## Luật cứng chất lượng (Bắt buộc tuân thủ 100%)
1. **Animation Gate — Cấm tuyệt đối slideshow ảnh tĩnh:**
   - Chỉ chạy dựng bản final khi thư mục `episodes/ep-XX-<slug>/clips/` đã có **video chuyển động thật** — hỗ trợ cả **2 định dạng đầu vào**:
     - **Chế độ 1 file gộp (nhanh nhất từ Google Vids):** `clips/raw.mp4` (hoặc 1 file `.mp4` duy nhất người dùng đã xếp sẵn các cảnh đúng thứ tự trên timeline Google Vids và export 1 lần).
     - **Chế độ nhiều file lẻ:** `01.mp4`, `02.mp4`...
   - **KHÔNG BAO GIỜ** tự ý lấy ảnh trong `keyframes/` rồi chạy FFmpeg `zoompan` / Ken Burns để thay thế clip bị thiếu. Nếu thiếu clip nào, dừng lại và báo rõ cho người dùng biết.
2. **Khung hình sạch hoàn toàn (Clean Cinema Frame):**
   - **KHÔNG** thêm thanh HUD góc màn hình (địa điểm, giờ, số tập dạng status bar).
   - **KHÔNG** thêm khung thoại RPG hay viền hộp che hình.
3. **Phụ đề 1 dòng tối giản không khung (Minimal Frameless 1-Line Subtitles):**
   - **Tối đa 1 dòng** cho mỗi câu phụ đề — **tuyệt đối không để rớt sang dòng 2** trên chiều ngang `1080px`.
   - **Ngắn & bắt nhịp nói:** `3–6 từ` mỗi cue (khoảng dưới 28–32 ký tự), chia nhịp cắt nhanh đồng bộ chặt với giọng đọc.
   - **Kiểu hiển thị ASS/SRT chuẩn:** `BorderStyle=1` (nền trong suốt — **KHÔNG hộp đen / không khung nền**), font sans-serif rõ nét hỗ trợ đầy đủ tiếng Việt (nếu kênh tiếng Việt, kiểm tra font trên Windows/trong `channel/assets/`), chữ màu trắng hoặc trắng ấm, viền tối mỏng (`Outline=2`), bóng đổ nhẹ (`Shadow=1`), căn giữa ở vùng an toàn phía dưới (`Alignment=2`, `MarginV=260`, nằm trong khoảng `240–300` để không bị che bởi UI YouTube Shorts).
4. **Cân bằng âm thanh (Audio Clarity):**
   - **Voiceover** là lớp âm thanh chính, rõ ràng và nổi bật nhất (chuẩn hóa loudness vừa tai điện thoại).
   - **BGM nền** đặt ở mức **`-18dB` đến `-22dB`** dưới giọng đọc (nhớ fade-in nhẹ đầu video và fade-out cuối video).
   - **SFX** đặt đúng mốc timestamp của từng cảnh theo `storyboard.md`, âm lượng hỗ trợ cảm xúc nhưng không át giọng đọc.

## Quy trình thực hiện

### Bước 1: Kiểm kê tài nguyên đầu vào (`episodes/ep-XX-<slug>/`)
1. Quét thư mục `clips/`: dùng `ffprobe` kiểm tra danh sách clip (`01.mp4`...), độ phân giải, fps, thời lượng thực tế của từng clip và đối chiếu với `storyboard.md`.
2. Quét thư mục `audio/` (và `channel/assets/` cho BGM/SFX/font dùng chung):
   - Tìm file **Voiceover** (`.wav` / `.mp3` / `.m4a`). Nếu thiếu Voiceover, hỏi người dùng họ muốn cung cấp file hay muốn tạo TTS (nếu trên máy có công cụ như `edge-tts`).
   - Tìm file **BGM** và **SFX** (nếu có).
3. Nếu thiếu clip bắt buộc hoặc sai thứ tự rõ rệt, báo người dùng bổ sung trước khi dựng.

### Bước 2: Làm Sạch Logo Video (Nếu Có) & Chuẩn Hóa Video (`1080x1920`, `30fps`)
- **Làm sạch logo ngôi sao bán trong suốt ở góc dưới phải video (tự động, giữ nguyên 100% khung hình):**
  - Trước khi ghép/burn phụ đề, kiểm tra nhanh xem clip từ Google Vids/Flow có ngôi sao bán trong suốt cố định ở góc dưới phải không. Nếu có, chạy script:
    ```powershell
    python channel/scripts/clean_video_logo.py episodes/ep-XX-<slug>/clips/raw.mp4 episodes/ep-XX-<slug>/clips/raw_clean.mp4 --preview episodes/ep-XX-<slug>/qc_vid_corner.png
    ```
  - Script dùng **Reverse Alpha-Blending** trên toàn bộ frame video (khôi phục 100% pixel gốc dưới logo, không mờ, không cắt xén khung hình) rồi dùng `raw_clean.mp4` làm nguồn dựng tiếp.
- **Nếu đầu vào là 1 file gộp `clips/raw.mp4` từ Google Vids:**
  - Kiểm tra tổng thời lượng file `raw.mp4` so với `audio/voice.wav` và `timing-map.json`:
    - Nếu người dùng đã chỉnh từng cảnh trên timeline Vids đúng độ dài lẻ khớp `voice.wav` (chênh lệch tổng `< 1s`): giữ nguyên timeline mượt đó, chỉ chuẩn hóa `1080x1920`, `30fps`, `yuv420p` và tắt tiếng gốc của video (`-an`).
    - Nếu người dùng để mỗi cảnh theo đúng số giây tròn (`3s` / `4s` / `5s`) trong `vids-prompts.md` xếp liền nhau không crossfade: tự động cắt tỉa phần đuôi thừa từng phân đoạn trong `raw.mp4` theo đúng `timing-map.json` để khớp chính xác tới `0.1s` với `voice.wav`!
- **Nếu đầu vào là nhiều file lẻ (`01.mp4`, `02.mp4`...):**
  - Chuẩn hóa từng clip về đúng `1080x1920` (scale + crop giữ đúng tỷ lệ `9:16`, không kéo méo hình), `30fps`, `yuv420p`, căn chỉnh độ dài từng cảnh khớp nhịp `timing-map.json` / `storyboard.md` và nhịp Voiceover (`3–5s` mỗi cú cắt).
- Dùng cú cắt phim sạch (clean cuts); chỉ thêm rung camera nhẹ có chủ đích (motivated shake) ở các nhịp impact mạnh nếu phù hợp cảnh.
- Encode chất lượng cao: `-c:v libx264 -pix_fmt yuv420p -crf 18 -preset medium -movflags +faststart`.

### Bước 3: Tạo Phụ Đề 1 Dòng & Mix Âm Thanh
1. **Phụ đề (`.ass`):**
   - Tạo file `episodes/ep-XX-<slug>/subtitles.ass` đồng bộ thời gian với Voiceover thực tế (dùng timestamp theo lời thoại + đo nhịp audio nếu cần, hoặc khớp theo bản transcript).
   - Kiểm tra từng dòng thoại để chắc chắn mỗi cue chỉ **`3–6 từ`** và **không vượt quá ~30 ký tự** để không bao giờ bị tự xuống 2 dòng.
   - Đảm bảo `PlayResX: 1080`, `PlayResY: 1920`, `BorderStyle: 1`, `Outline: 2`, `Shadow: 1`, `MarginV: 260`, không hộp nền.
2. **Voice Mastering & Mix Audio:**
   - **Voice Mastering cố định theo chuẩn kênh** (giữ chất giọng trầm ấm, dày, sang như phòng thu): lọc ù nền nhẹ (`highpass=f=70`), làm ấm/rõ nhẹ bằng EQ, nén nhẹ cho đều âm lượng (`acompressor`), chuẩn hóa loudness YouTube (`loudnorm=I=-14:TP=-1.5:LRA=11`).
   - **Auto-Ducking BGM:** Ghép Voiceover + BGM (`-18dB` tới `-22dB`, có `sidechaincompress` nhẹ để nhạc nền tự hạ êm khi Ren cất giọng và nhích lên ở khoảng lặng) + SFX theo đúng mốc cảnh (`adelay` / `volume` / `afade`), xuất AAC `192k` (`48kHz`).
   - **Cắt khớp hình theo giọng (Audio-Driven Trim):** Cắt tỉa (`trim`) từng clip Vids chính xác tới `0.1s` sao cho điểm chuyển cảnh khớp hoàn hảo với điểm ngắt câu của `voice.wav`.
3. Burn phụ đề và mux video + audio thành `episodes/ep-XX-<slug>/final.mp4`.

### Bước 4: Kiểm Tra Trực Quan (Visual QC) — Bắt Buộc
- Trước khi bàn giao, dùng FFmpeg trích **4–6 ảnh frame đại diện** (đầu, giữa các cảnh chuyển, đoạn có phụ đề dài nhất, đoạn kết) vào một thư mục tạm (ví dụ `episodes/ep-XX-<slug>/qc_frames/`).
- Dùng `read_file` tự xem các frame đó để kiểm tra:
  - Hình ảnh sắc nét, đúng khung dọc `1080x1920`, không viền đen thừa, không bị méo.
  - Không có HUD hay hộp thoại RPG.
  - Phụ đề hiển thị đúng font (không lỗi dấu tiếng Việt nếu dùng tiếng Việt), **nghiêm ngặt 1 dòng duy nhất**, không có khung nền đen, nằm đúng vùng an toàn phía dưới.
- Nếu phát hiện phụ đề tràn 2 dòng, lỗi font hoặc cắt lệch nhịp → sửa và render lại ngay cho đến khi đạt 100%. Xóa thư mục `qc_frames/` tạm sau khi kiểm tra xong (hoặc giữ gọn theo ý người dùng).

### Bước 5: Tạo Bộ 3 Phương Án Thumbnail High-CTR Chuẩn Poster Phim (Bắt Buộc — Đẩy Đề Xuất YT/TikTok/FB)
Sau khi `final.mp4` hoàn tất, **BẮT BUỘC** tạo sẵn **3 phương án ảnh bìa dọc `1080x1920`** (`thumb-opt1.jpg`, `thumb-opt2.jpg`, `thumb-opt3.jpg` + `thumb-clean.jpg`, tất cả `< 2 MB`, tuyệt đối **KHÔNG dính phụ đề, KHÔNG dính logo góc**) để người dùng chọn tùy ý:
1. **Chọn 3 khung hình đắt giá & đa dạng góc nhìn (Hero Frame Selection):**
   - Trích **3 khung hình đẹp nhất, khác góc nhau** (ví dụ: 1 cảnh đối mặt cảm xúc/nhân vật chính + bối cảnh biểu tượng; 1 cảnh Ren bước vào thế giới mới mang dấu ấn khăn cam & máy ảnh; 1 cảnh toàn cảnh nghịch lý/cao trào) từ nguồn **sạch không phụ đề** (`clips/FULL_clean.mp4` hoặc `clips/raw_clean.mp4`, TUYỆT ĐỐI không trích từ `final.mp4`).
   - Dùng `read_file` tự soi cả 3 khung để chọn đúng vùng đặt chữ sạch nhất cho từng tấm (`--pos mid` vùng tầm mắt trên-giữa hoặc `--pos top` trên đỉnh — ưu tiên né sạch 20% đáy dưới nơi YouTube Shorts/TikTok phủ tiêu đề & lượt xem).
2. **Thiết kế đủ 3 Option Poster bằng `channel/scripts/make_thumbnail.py`:**
   - Script tự động kéo màu/tương phản nhẹ, phủ dải tối mượt chỉ ở vùng chữ, dùng font `Be Vietnam Pro Black` (nhãn đỏ san hô `5 PHÚT CUỐI CÙNG` + tựa đề 2 tầng trắng/vàng ánh kim + chữ ký nhỏ `REN ĐỘC HÀNH` trên đỉnh).
   - Chạy tạo đủ 3 file `--out thumb-opt1.jpg`, `--out thumb-opt2.jpg`, `--out thumb-opt3.jpg`:
     ```powershell
     python channel/scripts/make_thumbnail.py episodes/ep-XX-<slug> --ts <giây_1> --badge "5 PHÚT CUỐI CÙNG" --line1 "<DÒNG 1>" --line2 "<DÒNG 2>" --pos mid --out thumb-opt1.jpg
     ```
3. **Soi duyệt cả 3 Option bằng `read_file` & trình bày Carousel:**
   - Kiểm tra cả 3 tấm không che mặt nhân vật/vật thể chính, không lỗi dấu tiếng Việt, dung lượng `< 2 MB`, rồi tạo artifact Carousel so sánh 3 Option + nhận xét ngắn gọn để người dùng lấy bất kỳ tấm nào mình thích.

### Bước 6: Ghi Nhật Ký Kênh & Bàn Giao
1. Cập nhật `channel/episodes-log.md` thêm 1 dòng cho tập vừa hoàn thành (Ep #, tên tập, bối cảnh/quy tắc chính, chi tiết lore đã cài cắm, tổng thời lượng thực tế, trạng thái `Done`).
2. Báo cáo ngắn gọn thông số file `episodes/ep-XX-<slug>/final.mp4` (độ phân giải, thời lượng, dung lượng) kèm link mở trực tiếp **`final.mp4`** và **3 phương án Thumbnail (`thumb-opt1.jpg`, `thumb-opt2.jpg`, `thumb-opt3.jpg`)**.
