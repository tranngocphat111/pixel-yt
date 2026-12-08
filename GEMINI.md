# Channel Identity & Production Rules — ROBLOCK 3D Studio (`d:\pixel-yt`)

> **Status:** Đã chuyển hoàn toàn sang hệ thống dựng phim hoạt hình 3D khối vuông **ROBLOCK (`Three.js` + `Remotion 4` + RTX 3050 GPU ANGLE — 0 đồng credit AI Video)** với nhân vật thương hiệu **Bơ (Nhóc Mũ Ếch Xanh)** và giọng đọc khóa cứng **`vi-vn-concierge-2`**.

## 1. Bản Sắc Kênh & Nhân Vật Thương Hiệu
- **Tên kênh chính thức (ĐÃ KHÓA):** **Bơ Ếch Xanh** (`@BoEchXanh`)
- **Thị trường:** **Tiếng Việt** (`LANG = 'vi'`, khán giả YouTube Shorts / TikTok / Facebook Reels Việt Nam).
- **Nhân vật thương hiệu — Người Quan Sát (Observer / Witness — xuất hiện mọi tập nhưng KHÔNG phải nhân vật chính gánh truyện!):** **Bơ** (`who: 'bo'` trong `roblock/studio/src/engine/chars/blocky.tsx`):
  - Áo hoodie **xanh bơ tươi** có dây rút trắng đầu vàng, túi kangaroo, huy hiệu **lá sen tròn** trước ngực; **mũ len ếch xanh** có **2 mắt ếch 3D tròn xoe**.
  - **Vai trò ĐÃ KHÓA từ Tập 2 trở đi:** Mỗi tập Bơ hóa thân vào một cuộc đời/vai phụ nhỏ ở vùng đất mới (*cậu bé bán vé bến phà, phụ việc lò gốm, học sinh bàn cuối, người giao thư, khách xem lễ hội...*), **đóng vai người kể & người quan sát**, chỉ tham gia tương tác nhẹ 1–2 đoạn nhỏ trong câu chuyện rồi chứng kiến toàn bộ cú lật của **nhân vật chính riêng của tập đó**.
  - Xưng hô ngôi thứ nhất (ĐÃ KHÓA): **"tôi"**.
- **Luật Đổi Mới 100% Nhân Vật & Bối Cảnh Qua Từng Tập (ĐÃ KHÓA — CẤM LẶP LẠI!):**
  - **CẤM lặp lại bối cảnh cũ:** Tập 1 đã dùng khu phố ngoại ô & quảng trường → Từ Tập 2 trở đi, **mỗi tập bắt buộc dựng một thế giới/bối cảnh 3D mới hoàn toàn** (*hòn đảo nhiệt đới & cầu treo, bến tàu đêm sương mù, khu chợ làng gốm cổ, lớp học kỳ bí, rạp xiếc đèn màu, trạm hải đăng, thành phố trên mây, bảo tàng tượng sáp...*).
  - **CẤM lặp lại dàn nhân vật phụ cũ:** Không tái sử dụng `Bin, Na, Tí, Ông Nội` hay bộ quần áo giống tập trước! Mỗi tập phải tạo **nhân vật chính mới + dàn phụ mới hoàn toàn** (tên mới, ngoại hình & trang phục tùy biến riêng cho bối cảnh tập đó).
- **Câu mở đầu nhận diện thương hiệu (ĐÃ KHÓA — CẤM dùng "Ở thị trấn này..."):**
  - Mọi tập bắt buộc mở bằng **`"Ở vùng đất này,..."`** để mô tả thế giới & luật lạ trước (chưa nhắc tên Bơ ở câu mở đầu).
  - Sau khi thiết lập luật & thế giới, Bơ lướt qua giới thiệu vai quan sát nhỏ của mình (*"Ở đây tôi là Bơ, chỉ làm [vai nhỏ]..."*) rồi chuyển thẳng ống kính sang **Nhân Vật Chính của tập này** (*"Nhưng chuyện tôi sắp kể hôm nay là về [Tên nhân vật chính]..."*).
- **Giọng đọc cố định của kênh (ĐÃ KHÓA — Mẫu A Sài Gòn Storyteller):**
  - Model: `gemini-3.8-flash-tts` — Designed Voice ID: **`voice_8rt2k2cbjamh`** (*Bo Ech Xanh Saigon Storyteller A*, lưu tại `roblock/voice_audition_v2/optA_ro_saigon.json` — Nam Sài Gòn 26t ấm, hoạt ngôn, nhấn nhá cuốn hút sát style Rô Tới Chơi).
  - Mastering chuẩn kênh: `speed ×1.15`, `pitch ×1.03`, EQ sáng rõ + nén lực broadcast (`-14 LUFS`, `acompressor`), style: `Ultra-lively, punchy, expressive Vietnamese animated Shorts storyteller, snappy dramatic emphasis on twists and numbers, upbeat comedic energy, zero dead pauses.`
- **Phong cách phụ đề:** Font `Be Vietnam Pro 900`, cụm `2–4 từ`, viền đen dày, từ đang đọc **phóng to nảy lên màu vàng rực `#FFE033`** (hoặc đỏ `#FF5252` cho từ nhấn mạnh).

## 2. Luật Cứng Đạo Diễn & Diễn Xuất (Bắt Buộc Mọi Tập)
1. **4 Luật Viral Kịch Bản (`R1_STORY.md` — Đa dạng mô-típ, CẤM rập khuôn!):**
   - Luật gói trong **1 câu ≤ 12 chữ**, nói xong trong 3–5 giây đầu; cái giá biết rõ trước giây 10.
   - **CẤM lặp mô-típ cũ ("bị xem thường / chê cười → lật kèo")!** Đa dạng thể loại: hài tình huống lách luật, chuỗi leo thang bất ngờ, giải đố thông minh, phiêu lưu kỳ thú, ấm áp vui nhộn. Không bắt buộc gò bó đúng 1 nhân vật chính — có thể là nhiều nhân vật cùng tương tác với luật lạ, miễn câu chuyện hay & bất ngờ!
   - **Bơ chỉ là Người Quan Sát / Nhân Chứng** tham gia thoáng qua 1–2 tương tác nhỏ.
   - **Đa dạng ánh sáng & không khí:** Hạn chế làm cảnh đêm tối liên tục! Ưu tiên nhiều tập **ban ngày rực rỡ, nắng vàng, hoàng hôn, không gian màu sắc tươi sáng** xen kẽ với tập bí ẩn.
   - **Cú lật cho THẤY bằng 1 hình ảnh đắt giá**, không kể dài dòng; câu cuối gọi lại luật.
   - Thời lượng mục tiêu: **`2:00 – 2:45`** (`120s – 165s`), **0 tên thương hiệu / nền tảng game / tên thật**.
2. **Thế Giới 3D Rộng Nhiều Không Gian (4–5 Khu Vực Riêng Biệt / Tập), Tỉ Mỉ Chuẩn Hoạt Hình & Nhịp Cắt Siêu Nhanh:**
   - **CẤM nhồi cả tập vào 1 sân nhỏ duy nhất!** Mỗi tập BẮT BUỘC xây một bản đồ rộng (`50m – 90m`) gồm **4–5 không gian/khu vực khác hẳn nhau về màu sắc, kiến trúc và đạo cụ** (*VD: Quảng trường cổng vào → Đại sảnh mái vòm → Hành lang quán xá rượt đuổi → Sân ga đoàn tàu ngoài trời → Đường ray đồi nắng*), để nhân vật di chuyển liên tục qua từng hồi — **TUYỆT ĐỐI không bị lặp bối cảnh hình ảnh!**
   - **CẤM TUYỆT ĐỐI khối hộp 1 màu trơn lơ lửng trong khung hình (Luật Chi Tiết Mọi Vật Thể):** MỌI công trình, vách núi, mặt đường, cây cối, xe cộ và quầy hàng lọt vào ống kính BẮT BUỘC phải được dựng chi tiết nhiều lớp + có **procedural CanvasTexture** (*tòa nhà phải có mái ngói/mái vòm, cửa sổ lùi sâu có khung chia ô + cửa chớp + bậu hoa, mái hiên sọc, biển hiệu, cột phào chỉ, đèn đường; vách núi phải phân tầng địa chất đá xếp lớp, mỏm đá, cây xương rồng/thông, suối chảy; cây cối phải có tán lá nhiều tầng nhiều sắc độ xanh + gốc rễ; mặt đường có gạch lát/nhựa đường/vỉa hè có bó vỉa*).
   - **Nhịp cắt cứng điện ảnh chuẩn Pro (`K1sY-YhSjqg` Benchmark — CẤM zoom xa / xoay trái-phải đơ cứng!):**
     - **Nhịp cắt siêu sắc (`avg 1.5s–1.8s`, MAX `2.5s` / cú cắt!):** MỖI cú cắt bắt buộc là 1 `Take` riêng trong `TAKES[]` (`1` key/Take, `settle: [0, 0.01]` không nảy zoom), mục tiêu **`95–110` cú cắt cứng / tập `2:35–2:55`** — KHÔNG BAO GIỜ giữ 1 góc máy quá `2.5s`, KHÔNG gộp nhiều `K(...)` trượt ngang, và **CẤM TUYỆT ĐỐI `arc: ±20°`** xoay trái-phải máy móc (`arc: 0`).
     - **Chuyển động máy sạch chuẩn điện ảnh (4 kiểu thay cho xoay trái-phải):** (1) **Tĩnh sắc nét / Push-in nhẹ** (`push: 1.00–1.08`), (2) **Dolly-in mạnh** (`push: 1.12–1.18` hoặc `fov1`), (3) **Tilt/Crane dọc lên-xuống** (`crane` hoặc `sy -> sy1`), (4) **Slide/Truck ngang theo đường thẳng** (`sx -> sx1`).
     - **Tỷ lệ cỡ cảnh dọc 9:16 thoáng mắt chuẩn `K1sY-YhSjqg` (CẤM lạm dụng zoom cận quá mức!):**
       - **`~55%` Trung toàn / Toàn thân hành động (`b:who` cỡ `MS`/`FS`, `fov 40–46`):** Thấy rõ **toàn thân nhân vật + hành động tay chân + bối cảnh/đạo cụ xung quanh** để khán giả dễ theo dõi diễn biến, đổi góc liên tục (chính diện, 3/4, OTS, góc thấp Dutch, góc cao, Bird's-Eye).
       - **`~25%` Trung cận biểu cảm (`bmid:who` cỡ `MS`/`MCU`, `fov 38–42`):** Thấy từ thắt lưng lên đầu + động tác tay + nền cảnh — KHÔNG crop sát mặt bịt kín màn hình!
       - **`~12%` Cận cảnh điểm nhấn (`CU` / `bfeet:who` cỡ `MCU`, `fov 34–38`):** **CHỈ dùng ở đúng `10–14` khoảnh khắc đắt giá nhất tập** (hóa đá, gãy ván, đồng hồ đếm ngược, cú lật bất ngờ, biểu cảm sốc cao trào) — tuyệt đối không vượt quá `15%` tổng số cú cắt!
       - **`~8%` Góc rộng chuyển khu vực (`FS`/`WS`, `1.5s–2.0s`):** Mở không gian mới hoặc kết tập.
     - **Đa dạng góc máy cực đoan 360° qua từng cú cắt:** Kết hợp *Cận mặt đối thoại (Shot/Reverse-Shot)*, *Góc qua vai (OTS)*, *Góc chính diện lao thẳng ống kính*, *Góc thấp ngước lên (`el = -14°..-4°`) kèm nghiêng Dutch Angle (`roll = ±6°..±12°`)*, *Góc cao đè xuống (`el = +30°..+48°`)*, và *Góc Bird's-Eye nhìn thẳng từ trên đỉnh xuống (`el = +72°..+82°`)*.
3. **Diễn xuất tự do theo đúng nội dung (`Keyframe Acting v10`, CẤM lặp 1–2 pose cứng!):**
   - Luôn dùng hệ thống **`act` (Keyframe Acting)** trong `blocky.tsx` để biên đạo **hành động riêng khớp từng câu thoại** (khuấy nồi canh, xoa đầu, cúi nhìn giày, vấp ngã đập mặt rồi lồm cồm đứng dậy, ngó nghiêng sau hàng rào, đập cửa, kéo tay bạn, ôm mặt, chỉ trỏ...) kết hợp **Live Face v8** (chớp mắt, liếc mắt, lip-sync theo cảm xúc, giọt lệ/mồ hôi) và **3D Pop Icons** (`!`, `?`).
4. **Âm thanh dày đặc (Nhạc Thương Hiệu + Phối Động + 60+ SFX nổi rõ):**
   - **Nhạc Thương Hiệu Mở Đầu (ĐÃ KHÓA mọi tập):** **`Sneaky Snitch`** (`roblock/assets/bgm_v2/bgm1_sneaky_quirky.mp3`, CC-BY Kevin MacLeod) cho Hồi 1–3 mở đầu *"Ở vùng đất này..."* để tạo nhận diện tức thì.
   - **Nhạc Hồi giữa & cuối (Freestyle theo nội dung từng tập):** Chuyển mượt theo cao trào (ấm áp `bgm8_the_builder_bright.mp3`, kịch tính quái vật `bgm7_hitman_tension.mp3` / `bgm3_epic_chase_action.mp3`, bùng nổ chiến thắng `bgm5_call_to_adventure_epic.mp3`).
   - Luôn lồng **60+ SFX sắc nét, âm lượng nổi rõ** vào `bed.wav` (*whoosh chuyển cảnh, pop hiện thẻ, boing, sét đánh, đóng băng, bước chân khổng lồ, bonk hài hước, còi báo động, nổ cổng, whip-snap, fanfare*) dưới giọng đọc `-14 LUFS`.
5. **Render 0 đồng trên GPU RTX 3050 & Chống Che Tường 100% (`SOLIDS` Bắt Buộc):**
   - **BẮT BUỘC đăng ký toàn bộ hộp va chạm (`[x0, x1, y0, y1, z0, z1, name]`)** của mọi tòa nhà, cửa tiệm, bục, máy quét và vòng nhà nền (`skyline` cách tâm `≥ 28m`) vào `solids.ts` khi dựng thế giới 3D mới — **CẤM để `SOLIDS = []`**!
   - Luôn chạy `node render.mjs --gates` đạt **`GATES: PASS hard=0`** (kiểm tra ray-cast 100% khung hình không xuyên/che tường) trước khi render Full HD `1080x1920` trong `roblock/studio/` (`remotion.config.ts` đã bật `angle` GPU) và soi **100% các cú cắt (all-cuts audit)** bằng `read_file` trước khi bàn giao.
