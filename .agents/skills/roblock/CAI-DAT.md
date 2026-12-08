# Cài skill roblock (5 phút)

## Cần có
- Máy tính Windows 10/11 hoặc Mac, ổ trống ~5 GB, có mạng.
- Ứng dụng **Claude** cho máy tính (claude.ai/download), tài khoản trả phí (Pro trở lên), dùng **tab Code**.
  Bản web/điện thoại chỉ viết kịch bản được, không dựng video được.

## Cài skill
1. Mở ứng dụng Claude → tab **Code** → chọn (hoặc tạo) một thư mục cho kênh của bạn.
2. Kéo file `roblock.zip` vào ô chat và gõ: **"Cài skill này cho tôi"**. Claude sẽ giải nén vào thư mục skill
   (Windows: `C:\Users\<tên bạn>\.claude\skills\roblock\`, Mac: `~/.claude/skills/roblock/`).
   Tự làm tay cũng được: giải nén sao cho có file `...\.claude\skills\roblock\SKILL.md`.
3. Mở **phiên mới** (để Claude nhận skill), ném file giọng + file kịch bản vào, gõ "làm video".

## Chưa có kịch bản?
Dùng file riêng `MASTER_PROMPT.txt` (không nằm trong skill): copy toàn bộ, dán vào một cuộc trò chuyện Claude bất kỳ (web cũng được): nó cùng bạn tìm chủ đề hoặc phát triển ý của bạn, viết kịch bản, xuất 2 file (kịch bản + lời đọc làm giọng).

## Lần đầu dùng
Claude tự kiểm tra máy. Thiếu gì (Node.js, ffmpeg, Python, thư viện) nó sẽ hỏi bạn một câu rồi tự cài, khoảng 5–15 phút, ~3–4 GB.
- Windows hiện bảng "Bạn có cho phép ứng dụng này thay đổi máy?" → bấm **Yes**.
- Cài xong mà Claude báo vẫn thiếu: đóng hẳn ứng dụng Claude, mở lại, bảo "kiểm tra lại máy".
- Tự cài cũng được: bấm đúp `studio\setup.bat` (Windows) hoặc `studio/setup-mac.command` (Mac) trong thư mục kênh.

## Render video
Claude tự chạy. Muốn tự bấm: `studio\render.bat` (Windows) / `studio/render.command` (Mac) → chọn video → Preview hoặc Full HD → file nằm trong `studio\out\`.

## Dùng nhanh
Ném file giọng đọc (mp3/wav) + file kịch bản (txt/docx) vào phiên Code, gõ **"làm video"**.
Claude tự kiểm tra máy (thiếu gì thì hỏi rồi cài), đổi giọng trẻ con nếu cần, làm phụ đề, lên danh sách cảnh, dựng 10 giây đầu cho bạn xem, rồi dựng cả video.
Nếu bạn đang ở phần chat thường (không phải tab Code), Claude sẽ nói thiếu gì và hướng dẫn cài ứng dụng.
