"""Generate the speaking cards' fixed Dutch audio with Edge's Fenna voice."""

import asyncio
import argparse
import json
import os
from pathlib import Path
import subprocess

import edge_tts


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "dist" / "audio" / "speaking"
VOICE = "nl-NL-FennaNeural"


async def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--from-id", type=int, default=1)
    parser.add_argument("--to-id", type=int)
    parser.add_argument("--kind", choices=("question", "answer", "both"), default="both")
    args = parser.parse_args()
    cards = json.loads(subprocess.check_output(
        ["node", "-e", "process.stdout.write(JSON.stringify(require('./dist/speaking.js').cards))"],
        cwd=ROOT,
        text=True,
    ))
    OUTPUT.mkdir(parents=True, exist_ok=True)
    limit = asyncio.Semaphore(2)

    async def generate(number, kind, text):
        target = OUTPUT / f"{number:02d}-{kind}.mp3"
        temporary = target.with_suffix(".part")
        async with limit:
            for attempt in range(3):
                try:
                    await edge_tts.Communicate(text, voice=VOICE).save(str(temporary))
                    if temporary.stat().st_size <= 1000:
                        raise ValueError(f"Audio too small: {target.name}")
                    os.replace(temporary, target)
                    print(f"{target.name}: {target.stat().st_size} bytes", flush=True)
                    return
                except Exception:
                    temporary.unlink(missing_ok=True)
                    if attempt == 2:
                        raise
                    await asyncio.sleep(2 * (attempt + 1))

    await asyncio.gather(*(
        generate(index, kind, card[kind])
        for index, card in enumerate(cards, 1)
        if index >= args.from_id and (args.to_id is None or index <= args.to_id)
        for kind in (("question", "answer") if args.kind == "both" else (args.kind,))
    ))


if __name__ == "__main__":
    asyncio.run(main())
