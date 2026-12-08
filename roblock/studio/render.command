#!/bin/bash
cd "$(dirname "$0")"
export PATH="/usr/local/bin:/opt/homebrew/bin:$PATH"
node render.mjs "$@"
read -p "Done. Press Enter to close."
