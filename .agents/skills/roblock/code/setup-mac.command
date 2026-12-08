#!/bin/bash
# roblock: first-time setup on Mac (Homebrew). Safe to run again.  ./setup-mac.command [--check]
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
miss=0
for c in node ffmpeg python3; do command -v $c >/dev/null && echo "$c: ok" || { echo "$c: MISSING"; miss=1; }; done
python3 -c "import numpy, PIL, whisper, edge_tts" 2>/dev/null && echo "python libs: ok" || { echo "python libs: MISSING"; miss=1; }
[ -d node_modules/remotion ] && echo "npm packages: ok" || { echo "npm packages: MISSING"; miss=1; }
if [ "$1" = "--check" ]; then [ $miss = 0 ] && echo "RESULT: READY" || echo "RESULT: NOT READY"; exit $miss; fi
command -v brew >/dev/null || /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
command -v node >/dev/null || brew install node
command -v ffmpeg >/dev/null || brew install ffmpeg
command -v python3 >/dev/null || brew install python
python3 -m pip install --user numpy pillow openai-whisper edge-tts || python3 -m pip install --user --break-system-packages numpy pillow openai-whisper edge-tts
[ -d node_modules/remotion ] || npm install --no-audit --no-fund
"$0" --check
