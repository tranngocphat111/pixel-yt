# Google Vids Render Pack — Thế Giới #001: Ngôi Làng Không Ai Khóc

- **Audio Voice đã khóa:** `episodes/ep-01-ngoi-lang-khong-ai-khoc/audio/voice.wav` (**`119.96s`**, giọng **`vi-vn-training-6`**, `gemini-3.8-flash-tts`)
- **Bản đồ timing chính xác tới `0.01s`:** `episodes/ep-01-ngoi-lang-khong-ai-khoc/timing-map.json`
- **Ảnh Reference khóa nhân vật & phong cách:**
  - Nhân vật chính **Ren**: `channel/refs/main-char-ref.png`
  - Phong cách thế giới: `channel/refs/world-style-ref.png`
- **Thư mục lưu ảnh Keyframe:** `episodes/ep-01-ngoi-lang-khong-ai-khoc/keyframes/` (`01.png` → `33.png`)
- **Thư mục lưu clip render từ Google Vids:** `episodes/ep-01-ngoi-lang-khong-ai-khoc/clips/` (`01.mp4` → `33.mp4`)
- **Tổng số cảnh:** **`33 cảnh`** (`3s` / `4s` / `5s` — mọi cảnh đều đã tính dư `0.1s–0.9s` so với câu đọc thật để sang `@s4` FFmpeg tự cắt khít từng `0.1s` khớp hoàn hảo với `voice.wav`!)

> **Quy tắc khi tạo ảnh Keyframe (nếu tạo ngoài bằng Gemini Web / Whisk / Flow):**
> - Luôn chọn tỷ lệ dọc **`9:16`**.
> - Các cảnh có ghi **`[Đính kèm: main-char-ref.png]`** thì đính kèm ảnh `channel/refs/main-char-ref.png` để khóa đúng mặt, tóc đen, áo choàng xanh than, khăn cam, máy ảnh phim cổ và sổ da phát sáng của **Ren**.
> - Các cảnh có cô bé (`05`, `06`, `07`, `08`, `25`, `26`) nên đính kèm thêm ảnh `05.png` hoặc `07.png` sau khi tạo xong để giữ đồng bộ tạo hình cô bé!

---

## Shot 01 — `[Chọn trên Vids: 3s]`
- **Mốc Voice thật:** `00:00.00 – 00:02.78` (`2.78s`)
- **Lời thoại (VO):** *"Thế giới này chỉ còn đúng năm phút nữa là bị xóa sổ."*
- **Frame đầu vào:** `keyframes/01.png` → **Lưu clip ra:** `clips/01.mp4`
- **Ảnh Reference:** `world-style-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Wide low-angle 9:16 vertical establishing shot of an ancient misty East Asian village nestled in deep indigo night fog, dozens of warm red and amber paper lanterns glowing along wooden tiled rooftops, while overhead a colossal pale moon fractured straight down the middle rains delicate golden stardust embers downward. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, cinematic 9:16 framing, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`3s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (3 seconds), colossal cracked moon glowing overhead as fine golden stardust drifts steadily down over lantern-lit village rooftops, paper lanterns swaying in the night mist, slow dramatic downward camera tilt, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 02 — `[Chọn trên Vids: 4s]`
- **Mốc Voice thật:** `00:02.78 – 00:06.02` (`3.24s`)
- **Lời thoại (VO):** *"Nhưng bước vào ngôi làng sương mù này, tôi chẳng thấy một ai khóc."*
- **Frame đầu vào:** `keyframes/02.png` → **Lưu clip ra:** `clips/02.mp4`
- **Ảnh Reference:** `main-char-ref.png`, `world-style-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Rear three-quarter tracking shot 9:16 of Ren (young male traveler in early 20s, messy dark black hair, long dark slate-navy trench coat, billowing warm amber-orange knit scarf, vintage silver-and-black film camera strap across shoulder) stepping through an ancient mossy wooden village gate into swirling blue-indigo night mist, warm red-gold lantern glow shining from the lively street ahead. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`4s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (4 seconds), Ren walks steadily forward through the mossy wooden village gate into swirling indigo night mist, dark coat and amber-orange scarf billowing gently, smooth forward tracking camera following behind him toward warm glowing lanterns, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 03 — `[Chọn trên Vids: 4s]`
- **Mốc Voice thật:** `00:06.02 – 00:09.80` (`3.78s`)
- **Lời thoại (VO):** *"Cả con phố đang rực rỡ đèn lồng, mọi người vẫn nâng chén mở tiệc,"*
- **Frame đầu vào:** `keyframes/03.png` → **Lưu clip ra:** `clips/03.mp4`
- **Ảnh Reference:** `world-style-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Medium wide 9:16 view of a cobblestone village street glowing warmly with rows of hanging red and gold paper lanterns, outdoor rustic wooden banquet tables where cheerful villagers in humble traditional garments smile warmly, laugh, and raise ceramic teacups together while faint golden stardust embers drift gently through cool blue mist. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`4s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (4 seconds), smiling villagers laugh warmly and raise teacups around candlelit wooden banquet tables, red and gold paper lanterns bobbing gently in the breeze as golden embers drift down, smooth steady horizontal panning camera across the festive street, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 04 — `[Chọn trên Vids: 4s]`
- **Mốc Voice thật:** `00:09.80 – 00:13.10` (`3.30s`)
- **Lời thoại (VO):** *"cười nói bình thản ngay dưới vầng trăng khổng lồ đã nứt làm đôi."*
- **Frame đầu vào:** `keyframes/04.png` → **Lưu clip ra:** `clips/04.mp4`
- **Ảnh Reference:** `main-char-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Extreme close-up 9:16 portrait of Ren's face in three-quarter view looking slightly upward toward the fractured night sky, messy dark charcoal-black hair, calm deep eyes slightly narrowed in quiet disbelief reflecting falling golden moon-dust, warm amber lantern light illuminating one cheek against cool indigo shadows, vibrant warm amber-orange knit scarf wrapped around his neck. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`4s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (4 seconds), Ren gazes upward blinking slowly with quiet disbelief as glowing golden moon-dust drifts across the frame and reflects in his eyes, dark hair strands and orange scarf edge ruffling softly in the night breeze, subtle slow push-in camera, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 05 — `[Chọn trên Vids: 5s]`
- **Mốc Voice thật:** `00:13.10 – 00:17.82` (`4.72s`)
- **Lời thoại (VO):** *"Tôi dừng lại trước hiên một căn nhà nhỏ, nơi một cô bé đang ngồi một mình vẽ bằng than củi."*
- **Frame đầu vào:** `keyframes/05.png` → **Lưu clip ra:** `clips/05.mp4`
- **Ảnh Reference:** `main-char-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Over-the-shoulder 9:16 shot framed past Ren's dark navy coat shoulder and billowing warm amber-orange scarf in foreground, looking across a quiet misty stone courtyard toward wooden porch steps near an old mossy stone well where a small East Asian village girl (~8 years old, short dark bobbed hair, simple faded indigo cotton tunic) sits alone sketching intently on worn yellow paper with a small charcoal stick by warm hanging lantern light. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`5s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (5 seconds), Ren's foreground amber-orange scarf flutters softly in the breeze while the little girl on the wooden porch steps moves her hand sketching intently with charcoal on yellow paper, warm lantern light flickering gently through drifting indigo mist, slow steady dolly-in camera toward the girl, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 06 — `[Chọn trên Vids: 4s]`
- **Mốc Voice thật:** `00:17.82 – 00:21.00` (`3.18s`)
- **Lời thoại (VO):** *"Tôi bước tới hỏi vì sao bầu trời sắp sập mà chẳng ai sợ hãi."*
- **Frame đầu vào:** `keyframes/06.png` → **Lưu clip ra:** `clips/06.mp4`
- **Ảnh Reference:** `main-char-ref.png`, `keyframes/05.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Low-angle medium two-shot 9:16 of Ren kneeling gently down to eye level beside the small village girl on the wooden porch steps, Ren's dark slate-navy coat, warm amber-orange knit scarf, and vintage silver-and-black chest film camera clearly visible, warm amber lantern rim-lighting glowing softly behind them against misty indigo night. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`4s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (4 seconds), Ren leans slightly closer speaking gently to the little girl while his amber-orange scarf sways lightly, the girl pauses her charcoal sketching and slowly turns her head toward him, warm lantern glow flickering behind them, subtle steady camera drift, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 07 — `[Chọn trên Vids: 3s]`
- **Mốc Voice thật:** `00:21.00 – 00:23.98` (`2.98s`)
- **Lời thoại (VO):** *"Cô bé không nói gì, em chỉ mỉm cười thật hiền,"*
- **Frame đầu vào:** `keyframes/07.png` → **Lưu clip ra:** `clips/07.mp4`
- **Ảnh Reference:** `keyframes/05.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Close-up 9:16 portrait of the small East Asian village girl (short dark bobbed hair, simple faded indigo cotton tunic) looking softly toward the viewer with wide serene innocent eyes and a warm peaceful smile, golden amber lantern glow illuminating her face with delicate golden stardust embers falling gently behind her in deep blue mist. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`3s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (3 seconds), the little girl blinks gently and widens her warm serene peaceful smile, dark hair gently stirring in the night breeze while soft golden stardust drifts down behind her, delicate slow push-in camera, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 08 — `[Chọn trên Vids: 3s]`
- **Mốc Voice thật:** `00:23.98 – 00:26.42` (`2.44s`)
- **Lời thoại (VO):** *"rồi khẽ chỉ tay lên vầng trăng đang vỡ."*
- **Frame đầu vào:** `keyframes/08.png` → **Lưu clip ra:** `clips/08.mp4`
- **Ảnh Reference:** `keyframes/01.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Dramatic low-angle upward-tilted 9:16 shot showing the little girl's small hand and faded indigo sleeve in the lower foreground pointing straight upward toward the colossal glowing pale fractured moon hanging high in the starry indigo sky above dark village tiled eaves and swaying red lanterns. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`3s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (3 seconds), the little girl's small hand lifts steadily pointing upward toward the colossal cracked glowing moon shedding golden dust across dark village eaves, smooth cinematic upward tilt camera following her pointing finger, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 09 — `[Chọn trên Vids: 5s]`
- **Mốc Voice thật:** `00:26.42 – 00:31.05` (`4.63s`)
- **Lời thoại (VO):** *"Rồi tôi nhìn xuống tờ tranh trên đùi em, và sống lưng tôi chợt lạnh đi."*
- **Frame đầu vào:** `keyframes/09.png` → **Lưu clip ra:** `clips/09.mp4`
- **Ảnh Reference:** `world-style-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Top-down close-up 9:16 view of the little girl's small hands holding a worn yellow paper sketchbook resting on her indigo lap, displaying a simple childlike charcoal drawing of the lantern village beneath a cracked moon, with rows of tiny hand-drawn charcoal tally marks beginning along the top edge, lit by warm flickering candlelight in dark mist. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or readable text.
```
- **Prompt Google Vids (`5s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (5 seconds), flickering amber candlelight dances uneasily across the worn yellow charcoal sketchbook held in the little girl's hands, the paper edge trembling slightly in the night breeze, slow tense downward camera drift toward the charcoal drawing and tally strokes, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 10 — `[Chọn trên Vids: 5s]`
- **Mốc Voice thật:** `00:31.05 – 00:35.75` (`4.70s`)
- **Lời thoại (VO):** *"Góc giấy chi chít hàng ngàn vạch gạch đếm ngày, trải dài hơn một trăm năm."*
- **Frame đầu vào:** `keyframes/10.png` → **Lưu clip ra:** `clips/10.mp4`
- **Ảnh Reference:** `keyframes/09.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Macro extreme close-up 9:16 shot of the upper corner of the worn yellow sketchbook paper densely covered wall-to-wall with endless neat rows of hundreds of five-stroke charcoal tally marks (crossed bundles of five lines, pure tally strokes with zero numbers or letters) under dramatic flickering warm amber candlelight casting tense shadows across the paper grain. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`5s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (5 seconds), flickering warm candlelight pulses sharply across endless dense rows of charcoal tally marks filling the worn yellow paper, tense slow dramatic camera push-in emphasizing the overwhelming count of days, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 11 — `[Chọn trên Vids: 5s]`
- **Mốc Voice thật:** `00:35.75 – 00:39.75` (`4.00s`)
- **Lời thoại (VO):** *"Ngay khoảnh khắc đó, không khí xung quanh bỗng chớp nháy như một thước phim cũ bị xước."*
- **Frame đầu vào:** `keyframes/11.png` → **Lưu clip ra:** `clips/11.mp4`
- **Ảnh Reference:** `main-char-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Subtle Dutch-angle close-up 9:16 shot of Ren's startled face as realization hits, eyes widening sharply, messy dark charcoal-black hair and warm amber-orange knit scarf lit by unstable flickering amber lantern light, with thin delicate vertical and horizontal luminous pixel dust streaks shimmering like an old scratched film strip across the dark misty night air around him. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`5s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (5 seconds), Ren's eyes widen sharply as he glances swiftly around the street, ambient lantern light flickers erratically like a scratched vintage film reel while thin shimmering luminous dust streaks flash subtly through the mist, uneasy Dutch-angle camera drift, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 12 — `[Chọn trên Vids: 5s]`
- **Mốc Voice thật:** `00:39.75 – 00:44.70` (`4.95s`)
- **Lời thoại (VO):** *"Thân ảnh những người dân ngoài quảng trường mờ đi thành làn sương sáng trong tích tắc rồi lại hiện rõ."*
- **Frame đầu vào:** `keyframes/12.png` → **Lưu clip ra:** `clips/12.mp4`
- **Ảnh Reference:** `keyframes/03.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Medium wide 9:16 shot of the lantern-lit village square where several smiling villagers gathered around a wooden banquet table appear half-translucent like glowing pale-gold and cyan spirit mist with faint trailing starlight pixels, while warm red paper lanterns hang steadily overhead in the blue night fog. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`5s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (5 seconds), the smiling villagers briefly shimmer into translucent glowing spirit mist outlines with drifting starlight pixels and seamlessly solidify back while raising their teacups, eerie slow dolly-back camera across the lantern square, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 13 — `[Chọn trên Vids: 5s]`
- **Mốc Voice thật:** `00:44.70 – 00:49.58` (`4.88s`)
- **Lời thoại (VO):** *"Chiếc đồng hồ đá giữa làng rung lên bần bật nhưng kẹt cứng mãi ở mốc mười một giờ năm mươi lăm."*
- **Frame đầu vào:** `keyframes/13.png` → **Lưu clip ra:** `clips/13.mp4`
- **Ảnh Reference:** `world-style-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Close-up 9:16 shot of an ancient moss-covered carved stone clocktower face standing in the misty village square, antique wrought-iron clock hands frozen right at 11:55 (five minutes before midnight), glowing golden stardust particles rising upward in reverse around the weathered stone clock face under deep indigo fog. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`5s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (5 seconds), the antique iron minute hand shudders forward slightly then snaps sharply back to its stuck 11:55 position in an eerie loop while glowing golden stardust floats upward in reverse through blue mist, tight slow push-in camera on the stone clock face, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 14 — `[Chọn trên Vids: 5s]`
- **Mốc Voice thật:** `00:49.58 – 00:53.60` (`4.02s`)
- **Lời thoại (VO):** *"Tôi chợt hiểu ra sự thật: ngôi làng này thực ra đã tắt từ một trăm năm trước."*
- **Frame đầu vào:** `keyframes/14.png` → **Lưu clip ra:** `clips/14.mp4`
- **Ảnh Reference:** `main-char-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Medium front 9:16 shot of Ren standing still in the middle of the misty lantern-lit stone street, dark slate-navy trench coat, billowing warm amber-orange scarf, vintage silver-and-black film camera resting on his chest, solemn deeply moved expression as faint ghostly lantern glows and floating golden embers swirl quietly behind him. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`5s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (5 seconds), Ren stands motionless in solemn realization as his dark coat and amber-orange scarf billow softly in the night breeze, golden embers and misty light drifting slowly past behind him, smooth cinematic slow pull-back camera, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 15 — `[Chọn trên Vids: 3s]`
- **Mốc Voice thật:** `00:53.60 – 00:56.55` (`2.95s`)
- **Lời thoại (VO):** *"Thứ tôi đang đứng bên trong không phải một thế giới còn sống,"*
- **Frame đầu vào:** `keyframes/15.png` → **Lưu clip ra:** `clips/15.mp4`
- **Ảnh Reference:** `world-style-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
High-angle wide 9:16 bird's-eye establishing view looking down over the entire glowing East Asian lantern village suspended like a fragile luminous mirage surrounded by an endless abyss of deep indigo fog, faint ghostly golden outlines flickering along the outer rooftops. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`3s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (3 seconds), ethereal mist swirls slowly around the glowing mirage-like lantern village while outer rooftop edges shimmer faintly like fading starlight, slow elevated crane pull-back camera, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 16 — `[Chọn trên Vids: 4s]`
- **Mốc Voice thật:** `00:56.55 – 00:59.72` (`3.17s`)
- **Lời thoại (VO):** *"mà là năm phút cuối cùng bị kẹt mãi trong vòng lặp thời gian."*
- **Frame đầu vào:** `keyframes/16.png` → **Lưu clip ra:** `clips/16.mp4`
- **Ảnh Reference:** `world-style-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Wide cinematic 9:16 shot of the ancient stone village clocktower and tiled rooftops encircled by luminous golden-white ribbons of stardust curving backwards in a giant circular time-loop halo through the deep indigo sky beneath the cracked moon. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`4s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (4 seconds), glowing golden stardust ribbons spiral smoothly in a slow reverse circular loop around the ancient stone clocktower and village rooftops under the cracked moon, majestic slow arcing camera movement, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 17 — `[Chọn trên Vids: 3s]`
- **Mốc Voice thật:** `00:59.72 – 01:02.45` (`2.73s`)
- **Lời thoại (VO):** *"Đêm trăng vỡ năm đó, chẳng ai kịp chạy thoát."*
- **Frame đầu vào:** `keyframes/17.png` → **Lưu clip ra:** `clips/17.mp4`
- **Ảnh Reference:** `world-style-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Dramatic low-angle wide 9:16 flashback shot looking up through violent swirling storm fog at the colossal crimson-gold moon splitting open over dark silhouettes of village roofs, dozens of torn glowing red paper lanterns swept wildly upward into the fractured sky. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`3s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (3 seconds), fierce night gusts sweep dozens of glowing red lanterns wildly upward across dark rooftops beneath the splitting crimson-gold moon shedding glowing debris, dramatic rapid upward camera tilt with subtle wind tremor, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 18 — `[Chọn trên Vids: 4s]`
- **Mốc Voice thật:** `01:02.45 – 01:06.28` (`3.83s`)
- **Lời thoại (VO):** *"Đêm đầu tiên vòng lặp bắt đầu, cả làng gào khóc trong hoảng loạn."*
- **Frame đầu vào:** `keyframes/18.png` → **Lưu clip ra:** `clips/18.mp4`
- **Ảnh Reference:** `world-style-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Emotional medium wide 9:16 flashback shot in heavy crimson-indigo lighting showing dark silhouettes of panicked villagers clinging to each other and shielding their faces on the wind-swept cobblestone street as overturned lanterns scatter glowing sparks across the mist. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`4s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (4 seconds), silhouettes of frightened villagers huddle tightly together in fierce wind as glowing sparks and drifting ash whip across the crimson-lit street, tense handheld-feel slow dolly camera, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 19 — `[Chọn trên Vids: 3s]`
- **Mốc Voice thật:** `01:06.28 – 01:08.62` (`2.34s`)
- **Lời thoại (VO):** *"Rồi đêm thứ mười, đêm thứ một trăm,"*
- **Frame đầu vào:** `keyframes/19.png` → **Lưu clip ra:** `clips/19.mp4`
- **Ảnh Reference:** `keyframes/03.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Intimate extreme close-up 9:16 shot of an elderly couple's weathered hands clasping each other tightly across a rustic wooden table beside two steaming ceramic teacups, bathed in gentle golden candlelight with soft floating warm dust motes. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`3s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (3 seconds), the elderly weathered hands gently squeeze tighter together in quiet comfort beside steaming warm teacups as tiny golden embers float serenely past, very soft slow push-in camera, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 20 — `[Chọn trên Vids: 4s]`
- **Mốc Voice thật:** `01:08.62 – 01:11.68` (`3.06s`)
- **Lời thoại (VO):** *"cho đến khi họ nhận ra mình không thể đổi được kết cục."*
- **Frame đầu vào:** `keyframes/20.png` → **Lưu clip ra:** `clips/20.mp4`
- **Ảnh Reference:** `keyframes/03.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Warm close-up 9:16 shot of the elderly villager couple sitting side by side at the lantern-lit wooden table looking into each other's eyes with calm peaceful acceptance and gentle affectionate smiles, warm amber lantern glow softening their wrinkles against deep blue night mist. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`4s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (4 seconds), the elderly couple exchange a calm tender nod and peaceful smile under warm glowing lantern light as delicate wisps of tea steam and golden light motes rise softly between them, gentle slow lateral camera drift, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 21 — `[Chọn trên Vids: 5s]`
- **Mốc Voice thật:** `01:11.68 – 01:15.80` (`4.12s`)
- **Lời thoại (VO):** *"Vậy nên họ đã chọn một cách khác: nếu mãi mãi chỉ còn năm phút cuối đời,"*
- **Frame đầu vào:** `keyframes/21.png` → **Lưu clip ra:** `clips/21.mp4`
- **Ảnh Reference:** `keyframes/03.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Heartwarming medium tracking shot 9:16 on the golden lantern-lit cobblestone lane showing a young mother kneeling and smiling warmly as she gently ties a red ribbon in her little daughter's hair in foreground, while warm glowing paper lanterns line the cozy wooden eaves behind them. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`5s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (5 seconds), the smiling mother finishes gently tying her little daughter's red hair ribbon and hugs her softly while warm golden lanterns sway along the wooden eaves behind them, smooth heartfelt slow dolly-in camera, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 22 — `[Chọn trên Vids: 3s]`
- **Mốc Voice thật:** `01:15.80 – 01:18.58` (`2.78s`)
- **Lời thoại (VO):** *"họ sẽ dùng nó để thắp đèn và mỉm cười bên nhau."*
- **Frame đầu vào:** `keyframes/22.png` → **Lưu clip ra:** `clips/22.mp4`
- **Ảnh Reference:** `keyframes/03.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Joyful low-angle 9:16 medium wide shot of smiling villagers along the festive street lifting glowing handmade red-and-gold paper carp lanterns high overhead together, flooding the entire misty lane with radiant amber warmth and sparkling golden light. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`3s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (3 seconds), joyful smiling villagers lift glowing red-and-gold paper carp lanterns high into the warm starry mist together as golden radiance blooms across the street, uplifting slow upward camera tilt, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 23 — `[Chọn trên Vids: 3s]`
- **Mốc Voice thật:** `01:18.58 – 01:20.40` (`1.82s`)
- **Lời thoại (VO):** *"Đồng hồ điểm phút cuối cùng."*
- **Frame đầu vào:** `keyframes/23.png` → **Lưu clip ra:** `clips/23.mp4`
- **Ảnh Reference:** `keyframes/13.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Dramatic extreme close-up 9:16 shot of the ancient carved stone clocktower face right as both iron clock hands align straight up at midnight (12:00), a blindingly radiant white-gold light pulse bursting outward from the clock face cracks into the night fog. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`3s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (3 seconds), the clock hand clicks squarely onto midnight twelve as a crisp radiant pulse of golden-white light erupts outward from the stone clock face sending bright starlight sparks flying, sharp dramatic impact push-in camera, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 24 — `[Chọn trên Vids: 4s]`
- **Mốc Voice thật:** `01:20.40 – 01:24.02` (`3.62s`)
- **Lời thoại (VO):** *"Bầu trời vỡ tan thành một cơn mưa ánh sáng đổ xuống mái ngói."*
- **Frame đầu vào:** `keyframes/24.png` → **Lưu clip ra:** `clips/24.mp4`
- **Ảnh Reference:** `keyframes/01.png`, `world-style-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Epic low-angle extreme wide 9:16 shot of the colossal fractured moon high above the village shattering gracefully into thousands of radiant golden-white light shards cascading downward like a breathtaking slow-motion waterfall of starlight across dark tiled rooftops. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`4s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (4 seconds), the fractured moon softly shatters into an awe-inspiring slow-motion waterfall of luminous golden-white starlight rain pouring gently over the village tiled roofs, epic sweeping downward crane camera, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 25 — `[Chọn trên Vids: 4s]`
- **Mốc Voice thật:** `01:24.02 – 01:27.82` (`3.80s`)
- **Lời thoại (VO):** *"Cả ngôi làng dần tan vào không trung, còn cô bé chỉ đứng dậy ôm tờ tranh,"*
- **Frame đầu vào:** `keyframes/25.png` → **Lưu clip ra:** `clips/25.mp4`
- **Ảnh Reference:** `keyframes/03.png`, `world-style-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Poetic wide 9:16 shot down the glowing village street as wooden eaves, hanging paper lanterns, and smiling silhouettes gracefully dissolve upward into thousands of glowing golden pixel light particles floating into the starry night sky. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`4s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (4 seconds), the wooden lantern-lit rooftops and hanging paper lanterns gently dissolve upward into streams of glowing golden pixel embers drifting smoothly toward the starry sky, slow poetic pull-back camera, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 26 — `[Chọn trên Vids: 4s]`
- **Mốc Voice thật:** `01:27.82 – 01:31.52` (`3.70s`)
- **Lời thoại (VO):** *"vẫy tay chào tôi mà không rơi một giọt nước mắt nào."*
- **Frame đầu vào:** `keyframes/26.png` → **Lưu clip ra:** `clips/26.mp4`
- **Ảnh Reference:** `keyframes/07.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Moving medium 9:16 shot of the small village girl standing on the wooden porch clutching her worn yellow charcoal sketch tightly to her chest with one arm while waving goodbye brightly with a pure tear-free radiant smile, the edges of her faded indigo sleeves, dark hair, and the lantern behind her gently dissolving into shimmering golden pixel embers floating upward. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`4s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (4 seconds), the little girl waves goodbye brightly with a pure warm smile clutching her drawing to her chest as shimmering golden pixel embers drift gently off her sleeves and hair into the starry sky, tender slow pull-back camera, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 27 — `[Chọn trên Vids: 4s]`
- **Mốc Voice thật:** `01:31.52 – 01:35.25` (`3.73s`)
- **Lời thoại (VO):** *"Tôi không thể cứu họ. Tôi thậm chí còn đến muộn cả một trăm năm."*
- **Frame đầu vào:** `keyframes/27.png` → **Lưu clip ra:** `clips/27.mp4`
- **Ảnh Reference:** `main-char-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Close-up 9:16 shot of Ren raising his vintage silver-and-black film camera up to his eye with both hands, dark slate-navy coat sleeve and billowing warm amber-orange knit scarf visible, radiant golden light from the dissolving lantern village reflecting vividly in the round glass camera lens. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`4s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (4 seconds), Ren steadies his vintage film camera at eye level and rests his index finger delicately on the shutter button, glowing golden starlight shimmering inside the glass lens reflection as his dark hair and orange scarf flutter gently, steady slow push-in camera, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 28 — `[Chọn trên Vids: 4s]`
- **Mốc Voice thật:** `01:35.25 – 01:38.62` (`3.37s`)
- **Lời thoại (VO):** *"Tôi chỉ kịp giơ máy ảnh lên, bấm lại đúng một tấm hình duy nhất"*
- **Frame đầu vào:** `keyframes/28.png` → **Lưu clip ra:** `clips/28.mp4`
- **Ảnh Reference:** `main-char-ref.png`, `keyframes/27.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Extreme close-up 9:16 shot of the vintage silver-and-black film camera lens and Ren's finger pressing the silver shutter button, a bright luminous warm white-gold flash burst blooming cleanly from the camera lens amidst floating golden embers. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`4s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (4 seconds), Ren's finger presses down crisply on the vintage camera shutter button triggering a radiant warm white-gold camera flash bloom across the lens that smoothly subsides into drifting golden sparks, tight steady impact framing, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 29 — `[Chọn trên Vids: 5s]`
- **Mốc Voice thật:** `01:38.62 – 01:42.85` (`4.23s`)
- **Lời thoại (VO):** *"trước khi ánh sáng tắt hẳn và cả con phố biến mất không còn dấu vết."*
- **Frame đầu vào:** `keyframes/29.png` → **Lưu clip ra:** `clips/29.mp4`
- **Ảnh Reference:** `world-style-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
High-angle wide 9:16 establishing shot of the exact village clearing now completely empty and silent — only a quiet mossy stone footpath and a weathered empty stone well remain amidst cool deep blue-indigo night mist, with the last few fading golden embers drifting lazily up into a quiet starry sky. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`5s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (5 seconds), cool indigo night mist drifts silently across the empty mossy stone clearing and old stone well where the village once stood, the last faint golden embers float gently upward and wink out beneath the starry sky, solemn slow pull-back wide camera, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 30 — `[Chọn trên Vids: 5s]`
- **Mốc Voice thật:** `01:42.85 – 01:46.85` (`4.00s`)
- **Lời thoại (VO):** *"Tôi kẹp tấm ảnh vào cuốn sổ cũ và ghi lại điều họ đã dạy tôi:"*
- **Frame đầu vào:** `keyframes/30.png` → **Lưu clip ra:** `clips/30.mp4`
- **Ảnh Reference:** `main-char-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Close-up 9:16 shot of Ren's hands holding open his old worn leather-bound chronicle notebook emitting a soft warm golden-amber glow, gently placing a fresh vintage square film photo print (showing the glowing smiling lantern village) onto the open glowing page against dark misty night. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`5s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (5 seconds), Ren's fingers gently tuck the glowing vintage film photograph cleanly onto the open chronicle notebook page as warm golden-amber light pulses softly across the paper and tiny luminous motes drift upward, gentle slow camera drift, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 31 — `[Chọn trên Vids: 5s]`
- **Mốc Voice thật:** `01:46.85 – 01:51.55` (`4.70s`)
- **Lời thoại (VO):** *"có những kết thúc không thể thay đổi, nhưng ta luôn được quyền chọn cách mình đối diện với nó."*
- **Frame đầu vào:** `keyframes/31.png` → **Lưu clip ra:** `clips/31.mp4`
- **Ảnh Reference:** `main-char-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Over-the-shoulder close-up 9:16 of Ren writing calmly in his softly glowing open leather notebook with a vintage fountain pen, warm golden light from the pages illuminating his serene profile, messy dark hair, and warm amber-orange knit scarf against the quiet cool indigo mist. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`5s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (5 seconds), Ren's hand moves steadily writing across the softly glowing chronicle page while tiny golden light sparkles lift gently from the paper, warm light flickering softly across his calm profile and billowing orange scarf, intimate slow camera drift, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 32 — `[Chọn trên Vids: 5s]`
- **Mốc Voice thật:** `01:51.55 – 01:55.58` (`4.03s`)
- **Lời thoại (VO):** *"Đêm mai, họ sẽ lại mỉm cười thêm một lần nữa. Còn tôi,"*
- **Frame đầu vào:** `keyframes/32.png` → **Lưu clip ra:** `clips/32.mp4`
- **Ảnh Reference:** `main-char-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Medium side-profile 9:16 shot of Ren standing in the misty starry clearing gently closing his worn leather-bound chronicle notebook as its last golden glow fades smoothly between the covers, vintage film camera hanging on his chest, vibrant amber-orange scarf billowing softly in the cool indigo night breeze. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`5s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (5 seconds), Ren gently closes his glowing leather chronicle notebook with a quiet peaceful look and turns his gaze toward the distant misty horizon, dark trench coat and amber-orange scarf billowing in the wind, slow graceful lateral camera pan, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```

---

## Shot 33 — `[Chọn trên Vids: 5s]`
- **Mốc Voice thật:** `01:55.58 – 01:59.96` (`4.38s`)
- **Lời thoại (VO):** *"người ghi chép những phút cuối, lại tiếp tục bước sang thế giới sắp tắt tiếp theo."*
- **Frame đầu vào:** `keyframes/33.png` → **Lưu clip ra:** `clips/33.mp4`
- **Ảnh Reference:** `main-char-ref.png`, `world-style-ref.png`
- **Prompt tạo Keyframe (`9:16`):**
```text
Wide rear 9:16 signature channel outro shot of Ren walking steadily away down the empty mossy misty stone path, dark slate-navy coat and vibrant warm amber-orange scarf billowing prominently in the night wind, vintage camera strap across his shoulder, heading toward a distant vertical sliver of glowing golden portal light shimmering on the dark misty horizon under a vast starry sky. 32-bit hi-bit pixel art anime style inspired by Eastward, Sea of Stars, Katana ZERO, and Ghibli Pixel Art, crisp hard pixel edges, rich atmospheric lighting, no blur, no 3D render, no UI or text.
```
- **Prompt Google Vids (`5s`):**
```text
Smooth fluid hand-animated 32-bit pixel art film shot (5 seconds), Ren walks steadily away down the misty stone path toward the shimmering distant golden portal rift on the horizon, dark trench coat and bright amber-orange scarf billowing cinematically in the wind as blue mist drifts across the foreground, sweeping slow pull-back farewell camera, crisp hard pixel edges preserved throughout, no 3D render, no blurry morphing, no text or UI.
```
