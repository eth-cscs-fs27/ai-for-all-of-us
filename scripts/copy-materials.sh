#!/bin/bash
# Copies what is ready to review from the private repository ai-for-all-of-us-lecture-material, whose clone lies beside
# this one, into public/ of this site. What is committed there is copied, byte for byte; uncommitted work stays out.
#
#   bash scripts/copy-materials.sh copy <name>    the lines of the table that contain <name>: your own piece
#   bash scripts/copy-materials.sh live [<name>]  compares what is online with the committed originals
#   bash scripts/copy-materials.sh copy           every line
#
# A line of the table: file in the private repository, file in public/ here. An address stays the same when a page is
# renamed or a sketch becomes the finished page, so it is named after the topic.
set -euo pipefail
SITE=https://eth-cscs-fs27.github.io/ai-for-all-of-us
FROM=ai-for-all-of-us-lecture-material
TABLE='
block1-how-ai-works/gradient-descent/sketch.html              viz/gradient-descent/index.html
block1-how-ai-works/language-model/page/index.html            viz/language-model/index.html
block2-how-llms-work/page/index.html                          viz/how-llms-work/index.html
block4-build-your-own/sketching-loop/sketch.html              viz/sketching-loop/index.html
block5-future-of-ai/researchers-deck/future-of-ai-slides.pdf  slides/future-of-ai.pdf
'

cd "$(dirname "$0")/.."
from=../$FROM
mode=${1:-}
only=${2:-}
wrong=0
lines=0
case $mode in copy | live) ;; *) echo "copy or live, then a name if wanted" >&2; exit 1 ;; esac
[ -e "$from/.git" ] || { echo "no clone of $FROM beside this repository" >&2; exit 1; }

while read -r path target; do
  [ -n "$path" ] || continue
  [[ "$path $target" == *"$only"* ]] || continue
  lines=$((lines + 1))
  git -C "$from" cat-file -e "HEAD:$path" 2>/dev/null || { echo "$FROM holds no committed $path" >&2; exit 1; }
  [ -z "$(git -C "$from" status --porcelain -- "$path")" ] || echo "$path: uncommitted changes stay out" >&2
  if [ "$mode" = live ]; then
    if curl -fsSL "$SITE/$target" 2>/dev/null | cmp -s - <(git -C "$from" show "HEAD:$path"); then
      echo "equal      $SITE/$target"
    else
      echo "DIFFERENT  $SITE/$target"
      wrong=1
    fi
  else
    mkdir -p "$(dirname "public/$target")"
    git -C "$from" show "HEAD:$path" > "public/$target"
    echo "$(git -C "$from" log -1 --format=%h -- "$path")  public/$target"
  fi
done <<< "$TABLE"
[ "$lines" -gt 0 ] || { echo "no line of the table contains $only" >&2; exit 1; }
[ "$mode" = live ] || git status --short -- public
exit $wrong
