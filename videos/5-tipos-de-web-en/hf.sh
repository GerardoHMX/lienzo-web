#!/bin/bash
# HyperFrames con Node 24, sin cambiar la versión predeterminada
export PATH=$HOME/.nvm/versions/node/v24.22.3/bin:$PATH
cd "$(dirname "$0")" && exec node ~/.claude-personal/skills/hyperframes/scripts/plugin-cli.mjs "$@"
