# R0: choose the market (Vietnamese or English)
Ask once per channel, write the answer in the channel's notes, never mix two markets in one channel.

| | ① Vietnamese (VI) | ② English (EN) |
|---|---|---|
| Audience | Vietnamese kids/teens and parents, YouTube Shorts + TikTok + Facebook Reels | US/UK/CA/AU kids/teens, YouTube Shorts first |
| Money | lower RPM; wins on views and reach, brand deals later | much higher RPM; harder competition |
| Opening line | "Ở thị trấn này, …" / "Ở thế giới này, …" | "In this town, …" / "In this world, …" |
| Narrator | a kid of 11-13, first person ("tớ"/"mình", calls the little brother "em Bin") | a kid of 11-13, first person ("me?", "my little brother") |
| Names in the story | short Vietnamese nicknames: Bin, Na, Tí, Su, Bống; "mẹ", "bố", "ông", "bà Năm" | short English names: Max, Lily, Ben, Zoe; Mom, Dad, Grandpa |
| Kid-sized fears / wishes | things VN kids grew up with: ông Ba Bị, the voice calling your name at dusk, the last kid picked, the lamest power, the empty school at night | a monster, something that sounds exactly like Mom, the weakest kid in school, the lamest power |
| Words per second while speaking | 4.0-5.0 syllables/s (Vietnamese is one syllable per word) | 3.4-4.0 words/s |
| Voice base | own voice, or a free Vietnamese TTS (e.g. edge-tts `vi-VN-HoaiMyNeural`, `vi-VN-NamMinhNeural`), then the voice trick (R6) | own voice, or any free/paid TTS, then the voice trick (R6) |
| Whisper | `--language vi` | `--language en` |
| Captions | `export const LANG = 'vi'` in the story's `timeline.ts` (font with Vietnamese diacritics); `NAMES = ['bin', 'na', ...]` stay capitalised | `LANG = 'en'` (default); `NAMES = ['max', 'mom', ...]` |
| Text inside the world (signs, notes, tickets) | Vietnamese, short, no diacritic-heavy long words on small signs | English, short |
| Titles / hashtags | Vietnamese, curiosity + the rule: "Ở thị trấn này, ai bị chọn cuối cùng sẽ biến mất…" #shorts | English, the rule in the title: "In this town, the last kid picked disappears…" #shorts |

## Rules for both markets
- The story rules in R1 do not change: one rule in one sentence by 3-5 s, the price by 10 s, a weak hero who wins because of the weakness, the twist shown in one picture.
- The town looks like a generic toy town. In VI the story can still happen there (kids accept the toy world); do not add Vietnamese flags, real places or real brands.
- Check that nobody already posted the same rule + twist in that market before writing (search the rule in that language on YouTube/TikTok).
- Keep one market per channel. A second market = a second channel with its own stories (translate the idea, not the video).
