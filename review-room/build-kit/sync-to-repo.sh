#!/bin/sh
# Copy the master folder into the repo's review-room/ WITHOUT screenshots or picture copies
# (no screenshots in the project; pictures live in art/). Use this, never a bare tar.
cd "$(dirname "$0")/.." && tar cf - --exclude=./pics --exclude=./shots --exclude='*/originals' --exclude='*/pics' --exclude='*/shots' --exclude='*.png' . | (cd "${1:-/home/user/tashbar-app/review-room}" && tar xf -)
