#!/bin/bash
# Renderiza un video en segundo plano: ./renderiza.sh <carpeta> <nombre> [calidad]
cd "$(dirname "$0")/$1" && rm -f render.log && (./hf.sh render --quality ${3:-draft} --output "renders/$2.mp4" > render.log 2>&1; echo "fin $?" >> render.log) &
