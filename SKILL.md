---
name: edit-pixel-animation
description: End-to-end 9:16 vertical Cinematic Hi-Bit Pixel Art (16-bit/32-bit) animated film pipeline. Produces studio-grade pixel art stories with locked character references (image_gen), real movie-smooth character and camera animation (image-to-video via video_generation or external Veo/Kling/Flow prompts — never static image slideshows), natural voiceover (text_to_speech), and clean full-frame FFmpeg assembly with synced SFX, atmospheric BGM, and minimal frameless single-line subtitles (no HUD or RPG dialogue boxes).
---
# Edit-pixel-animation

Direct and produce **cinematic, movie-smooth 9:16 vertical (`1080x1920`) Hi-Bit Pixel Art animated short films**—combining studio-grade 16-bit/32-bit indie-anime aesthetics (*Eastward*, *Sea of Stars*, *Katana ZERO*, *Ghibli Pixel Art*), fluid character acting, true film cinematography, and gripping **voiceover storytelling**.

## When to Use

- The user wants to create high-retention vertical (`9:16`) pixel art animated short films, world-building series, or cinematic pixel stories.
- The user wants original pixel world concepts, voiceover scripts, locked character/scene keyframes, fluid animated pixel video clips, or final FFmpeg assembly with voiceover, SFX, BGM, and clean subtitles.

## Core Quality Standards (True Animated Film — Never a Slideshow)

1. **HARD RULE — No Static Slideshows or Ken Burns Fallbacks**: NEVER assemble a final video by stitching static `image_gen` images with FFmpeg `zoompan` / pan-zoom effects. Every shot in the final video MUST be a **real animated video clip** with genuine character movement and cinematic camera motion. Only render a static animatic if the user explicitly asks for a storyboard preview.
2. **Never Default to Crude Code-Drawn Sprites**: Do NOT render characters or worlds with raw Python/PIL pixel grids unless the user explicitly asks for a procedural 8-bit prototype. Always generate studio-grade **Hi-Bit Pixel Art** keyframes (`image_gen:generate_image`) and animate them via image-to-video (`video_generation:generate_video_from_inputs` or external Veo/Kling/Flow).
3. **True Film Cinematography & Character Acting**:
   - **Varied Camera Angles & Movement**: Change framing every `3–5 seconds` using real film language—Extreme Close-Up (eyes, hands, lantern), Over-the-Shoulder, Low-Angle Hero Shot, Tracking/Dolly Shot, Slow Pan, Dutch Angle for tension, Wide Establishing Reveal. Never hold the same static medium shot across multiple beats.
   - **Concrete Character & Environment Motion**: Every shot must include visible acting (walking, turning head, blinking, breathing, grabbing curtains/objects, hair and coat billowing) plus environmental motion (swaying train, flickering light, drifting fog, parallax scenery).
4. **Clean Full-Frame Presentation (NO HUD / NO RPG Boxes)**:
   - **NO HUD overlays** (no top-left location, time, or status bars).
   - **NO RPG dialogue boxes or bordered frames** covering the artwork.
   - Keep the entire `9:16` frame clean and cinematic like a real animated film.
5. **Minimal Frameless Single-Line Subtitles**:
   - **1 line maximum** per subtitle cue.
   - **Short & punchy**: `3–6 words` per cue, broken into quick natural beats synced to voiceover—never display long multi-line paragraphs.
   - **No box / no frame / no background rectangle**: Clean, readable font (white or soft warm white) with a subtle thin dark outline (`Outline=2`) and soft drop shadow in the lower safe zone.
6. **Character & World Consistency**: Always lock the main character and world palette with a reference image first, and pass that reference in `image_references` when generating every scene keyframe.

## Workflow (4 Stages)

### Stage 1: World-Building & Series Concept Pitch

When starting a new series or episode:

1. Pitch **4–6 distinct Pixel Art World Concepts** (high-concept world-building with built-in curiosity and episodic potential).
2. For each concept, outline: **World Premise**, **Signature Pixel Aesthetic / Lighting**, **2-Second Episode Hook**, and **Voiceover Vibe**.
3. Ask the user to pick a concept, confirm voiceover style (solo narrator vs. 2-speaker dialogue vs. silent), and choose the animation production path:
   - **Path A (Full In-Chat Multi-Turn Animation)**: Lock character/scene keyframes (`image_gen`) → animate **each shot into real video** turn-by-turn via `video_generation:generate_video_from_inputs` (1 clip per turn due to tool rate limit) → synthesize voiceover (`text_to_speech`) → assemble clean film MP4 via FFmpeg.
   - **Path B (Hybrid External Video Rendering — Faster for 8–12 Shot Films)**: Generate all locked keyframes (with varied cinematic angles) + tailored Image-to-Video camera/motion prompts (for Veo / Kling / Google Flow) + voiceover WAV; once the user uploads the rendered animated clips, assemble the final `1080x1920` MP4 via FFmpeg.

### Stage 2: Character Lock & Cinematic Shot-by-Shot Storyboard

Once the user picks a concept:

1. **Lock Character & World Style**: Generate 1–2 `9:16` reference plates via `image_gen:generate_image` using explicit Hi-Bit Pixel Art locks: `32-bit hi-bit pixel art anime style like Eastward and Sea of Stars, crisp hard pixel edges, rich atmospheric lighting, expressive detailed pixel character, cinematic 9:16 framing, no blur, no 3D render, no UI or text`.
2. **Draft Shot-by-Shot Storyboard (45–60s, 8–12 tight cinematic shots)**: Present in a clean table covering for each `3–5s` shot:
   - **Timestamp & Shot #**
   - **Voiceover Line** (natural spoken rhythm, strong 2s hook)
   - **Shot Type & Camera Movement** (e.g., *Over-the-shoulder slow dolly-in*, *Extreme close-up on widening eyes*, *Low-angle tracking shot down corridor*)
   - **Character & Environment Action** (specific physical movement, expression shift, lighting/weather motion)
   - **SFX Cue** (`footsteps`, `train rattle`, `whoosh`, `door slide`, `boom`, `ambience`)
   - **Image-to-Video Prompt** locked to consistent Hi-Bit pixel style, character acting, and cinematic camera work.

### Stage 3: Keyframe Generation & Mandatory Real Video Animation (Animation Gate)

1. **Cinematic Scene Keyframes**: Call `image_gen:generate_image` (`aspect_ratio="9:16"`) for each shot with distinct camera angles (never reuse the same framing), always passing the locked character/world reference in `image_references`.
2. **Animation Gate (Mandatory Real Motion)**:
   - **Path A**: Animate each keyframe using `video_generation:generate_video_from_inputs` with `image_references=[<keyframe_filename>]` (**1 call per turn**). After each clip completes, track progress (e.g., *Clip 3/8 complete*) and prompt the user to continue until **all** shots are animated. Never skip ahead to FFmpeg using still images.
   - **Path B**: Deliver all numbered keyframes with copy-paste Image-to-Video prompts for external rendering and wait for the user to upload the animated clips before Stage 4.
   - **Video Prompt Template**: `Smooth fluid hand-animated 32-bit pixel art film shot, <exact character acting and body/face motion>, <cinematic camera movement and framing>, <dynamic environment lighting and atmospheric particles>, crisp pixel edges preserved throughout, no photorealism, no blurry morphing, no text or UI.`
3. **Voiceover Audio**: Call `text_to_speech:generate_speech` to generate crisp WAV narration or dialogue matching the script language and tone.

### Stage 4: Final FFmpeg Assembly (Clean Cinema Look, SFX & 1-Line Subtitles)

Only run Stage 4 once **real animated video clips** and voiceover audio are ready:

1. Normalize and stitch animated clips to `1080x1920`, `30fps` (`-c:v libx264 -pix_fmt yuv420p -crf 18`) with tight editorial pacing (`3–5s` per cut) and clean film cuts (or subtle motivated camera shake on impact beats).
2. **Clean Frame — Zero UI Clutter**: Do **NOT** add any top HUD bars, status overlays, or RPG dialogue boxes.
3. **Minimal Frameless 1-Line Subtitles**:
   - Split the transcript into short, fast-paced cues of **3–6 words max** that strictly fit on **1 single line** (never wrap to 2+ lines).
   - Style with ASS/SRT (`BorderStyle=1`, transparent background—NO opaque box/border frame, crisp sans-serif or clean cinematic font, white text, subtle dark outline `Outline=2` + soft shadow `Shadow=1`, centered in the lower safe zone around `MarginV=240–300`).
4. Mix **Voiceover** (clear lead) + **atmospheric BGM** (`-18dB` to `-22dB` bed) + **synced cinematic SFX**.
5. Visually verify sampled frames (`view_file`) to confirm real motion, clean framing (no HUD/RPG box), and 1-line frameless subtitles before delivering the finished MP4 via `google:show_file`.

## Gotchas

- **Rate Limit Temptation (Slideshow Trap)**: Because `video_generation:generate_video_from_inputs` can only be called **once per turn**, never cut corners by animating still images with FFmpeg `zoompan`. Always animate clips turn-by-turn (Path A) or let the user batch-render externally (Path B).
- **Pixel Style Drift in AI Video**: Always anchor AI video clips with a Hi-Bit Pixel Art keyframe in `image_references` and specify `"crisp pixel edges preserved, hand-animated pixel art, no 3D render, no UI"`.
- **Subtitle Overflow**: Keep each subtitle cue to `3–6 words` (under ~28–32 characters) so it never wraps onto a second line on a `1080px`-wide vertical screen.
- **Voiceover Clarity**: Keep BGM at `-18dB` to `-22dB` beneath voiceover so speech stays crystal clear on phone speakers.
