#!/usr/bin/env bash
export MAKEFUN_OUTPUT_DIR="$PWD/.output"
mkdir -p "$MAKEFUN_OUTPUT_DIR"
node "$PWD/main.ts"