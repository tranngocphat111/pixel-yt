#!/usr/bin/env python3
r"""
Reusable Gemini 3.8 Flash TTS generator for 'Trước Khi Thế Giới Tắt' (Ren / Puck).
Reads GEMINI_API_KEY from d:\pixel-yt\.env (or environment), sends multi-turn
styled text segments to POST /v1beta/interactions, and saves a 24kHz WAV file.

Usage:
  python channel/scripts/make_voice.py <script.json> <output.wav> [--voice Puck]
"""

import argparse
import base64
import json
import os
import sys
import urllib.error
import urllib.request
import wave
from pathlib import Path


DEFAULT_MODEL = "gemini-3.8-flash-tts"
DEFAULT_VOICE = "vi-vn-training-6"
DEFAULT_STYLE = (
    "Engaging, expressive Vietnamese narrator, natural brisk pacing, "
    "clear vocal inflection."
)
ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/interactions"


def load_api_key(workspace_root: Path) -> str:
    env_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if env_key:
        return env_key

    env_file = workspace_root / ".env"
    if env_file.exists():
        for raw_line in env_file.read_text(encoding="utf-8").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            if k.strip() == "GEMINI_API_KEY":
                val = v.strip().strip('"').strip("'")
                if val:
                    return val
    raise RuntimeError(
        "Missing GEMINI_API_KEY. Please add GEMINI_API_KEY=... to .env or environment."
    )


def build_payload(turns: list[dict], voice: str, model: str) -> dict:
    content_items = []
    for t in turns:
        text = t["text"].strip()
        style = t.get("style", DEFAULT_STYLE).strip()
        if not text:
            continue
        content_items.append(
            {
                "type": "text",
                "text": text,
                "annotations": [
                    {
                        "type": "speech_metadata",
                        "style": style,
                    }
                ],
            }
        )

    return {
        "model": model,
        "input": [
            {
                "type": "user_input",
                "content": content_items,
            }
        ],
        "response_format": {
            "type": "audio",
        },
        "generation_config": {
            "speech_config": [
                {"voice": voice},
            ]
        },
    }


def extract_audio_b64(resp_json: dict) -> str:
    # Check standard Interactions API response: steps[] -> content[] -> audio
    for key in ("steps", "outputs"):
        items = resp_json.get(key)
        if not isinstance(items, list):
            continue
        audio_blocks = []
        for item in items:
            if not isinstance(item, dict):
                continue
            if item.get("type") == "audio" and item.get("data"):
                audio_blocks.append(item["data"])
            content = item.get("content")
            if isinstance(content, list):
                for part in content:
                    if isinstance(part, dict) and part.get("type") == "audio" and part.get("data"):
                        audio_blocks.append(part["data"])
        if audio_blocks:
            return audio_blocks[-1]

    # Direct convenience field fallback
    if isinstance(resp_json.get("output_audio"), dict) and resp_json["output_audio"].get("data"):
        return resp_json["output_audio"]["data"]

    raise RuntimeError(
        f"No audio block found in API response. Top-level keys: {list(resp_json.keys())}"
    )


def get_wav_duration(wav_path: Path) -> float:
    with wave.open(str(wav_path), "rb") as wf:
        frames = wf.getnframes()
        rate = wf.getframerate()
        return frames / float(rate) if rate else 0.0


def synthesize(script_path: Path, output_path: Path, voice: str, model: str) -> None:
    workspace_root = Path(__file__).resolve().parents[2]
    api_key = load_api_key(workspace_root)

    data = json.loads(script_path.read_text(encoding="utf-8"))
    if isinstance(data, dict):
        turns = data.get("turns", [])
        voice = voice or data.get("voice", DEFAULT_VOICE)
        model = model or data.get("model", DEFAULT_MODEL)
    elif isinstance(data, list):
        turns = data
    else:
        raise ValueError("Script JSON must be a list of turns or an object with a 'turns' list.")

    if not turns:
        raise ValueError("No turns found in script JSON.")

    payload = build_payload(turns, voice=voice, model=model)
    body = json.dumps(payload).encode("utf-8")

    req = urllib.request.Request(
        ENDPOINT,
        data=body,
        method="POST",
        headers={
            "x-goog-api-key": api_key,
            "Content-Type": "application/json",
        },
    )

    try:
        with urllib.request.urlopen(req, timeout=180) as resp:
            raw = resp.read().decode("utf-8")
    except urllib.error.HTTPError as e:
        err_body = e.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {e.code} from Gemini TTS API: {err_body}") from e

    resp_json = json.loads(raw)
    audio_b64 = extract_audio_b64(resp_json)
    audio_bytes = base64.b64decode(audio_b64)

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_bytes(audio_bytes)

    duration = get_wav_duration(output_path)
    print(f"OK: Saved {output_path} ({len(audio_bytes):,} bytes, {duration:.2f}s, voice={voice}, model={model})")


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate Vietnamese narration via Gemini 3.8 Flash TTS.")
    parser.add_argument("script_json", type=Path, help="Path to JSON file containing styled turns.")
    parser.add_argument("output_wav", type=Path, help="Destination WAV file path.")
    parser.add_argument("--voice", default=DEFAULT_VOICE, help="Voice ID (default: vi-vn-training-6)")
    parser.add_argument("--model", default=DEFAULT_MODEL, help="TTS model (default: gemini-3.8-flash-tts)")
    args = parser.parse_args()

    try:
        synthesize(args.script_json, args.output_wav, voice=args.voice, model=args.model)
        return 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
