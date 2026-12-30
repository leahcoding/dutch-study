"""Generate the optional expression groups with the existing Fenna voice."""
import asyncio
import json
import hashlib
import os
import re
from pathlib import Path
import subprocess
import edge_tts

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "dist" / "audio" / "expansions"

async def main():
    groups = json.loads(subprocess.check_output(
        ["node", "-e", "process.stdout.write(JSON.stringify(require('./dist/expansions.js').groups))"],
        cwd=ROOT, text=True,
    ))
    OUTPUT.mkdir(parents=True, exist_ok=True)
    limit = asyncio.Semaphore(2)

    verified = {}

    def words(text):
        return re.findall(r"[^\W_]+", text.casefold())

    async def generate(group_id, group):
        target = OUTPUT / (group_id + ".mp3")
        temporary = target.with_suffix(".part")
        text = " ".join(item[0] for item in group["items"])
        async with limit:
            for attempt in range(3):
                try:
                    spoken = []
                    with temporary.open("wb") as output:
                        async for chunk in edge_tts.Communicate(
                            text, voice="nl-NL-FennaNeural", boundary="WordBoundary"
                        ).stream():
                            if chunk["type"] == "audio":
                                output.write(chunk["data"])
                            elif chunk["type"] == "WordBoundary":
                                spoken.append(chunk["text"])
                    if words(" ".join(spoken)) != words(text):
                        raise ValueError("Incomplete speech: " + group_id)
                    verified[group_id] = {"voice": "nl-NL-FennaNeural", "text": text,
                                          "spoken": " ".join(spoken),
                                          "sha256": hashlib.sha256(temporary.read_bytes()).hexdigest()}
                    if temporary.stat().st_size <= 1000:
                        raise ValueError("Empty audio: " + group_id)
                    os.replace(temporary, target)
                    print(target.name + ": " + str(target.stat().st_size) + " bytes", flush=True)
                    return
                except Exception:
                    temporary.unlink(missing_ok=True)
                    if attempt == 2:
                        raise
                    await asyncio.sleep(2 * (attempt + 1))

    await asyncio.gather(*(generate(group_id, group) for group_id, group in groups.items()))
    (ROOT / "sources" / "expansion-audio-validation.json").write_text(
        json.dumps(verified, ensure_ascii=False, indent=2) + "\n"
    )

if __name__ == "__main__":
    asyncio.run(main())
