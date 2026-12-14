"""Import the user-supplied 50 New HSK 1–2 stories into the HSK 2 shelf.

Usage: python3 scripts/import_new_hsk2_stories.py '/path/to/50 truyện ngắn New HSK 1–2.html'
The source's word readings, Vietnamese meanings, level labels, curated
12-word key lists and complete per-story vocabulary are preserved.
English glosses are added for the bilingual UI.
"""

import json
import re
import sys
from pathlib import Path

from import_new_hsk1_stories import write_json

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public/story"


def read_js_object(path):
    return json.loads(path.read_text(encoding="utf-8").split("export default ", 1)[1].strip().rstrip(";"))


def convert(source):
    html = source.read_text(encoding="utf-8")
    match = re.search(r"^const X=(.+);$", html, re.MULTILINE)
    if not match:
        raise ValueError("Could not find story data in the supplied HTML")
    data = json.loads(match.group(1))
    if len(data["s"]) != 50:
        raise ValueError("Expected exactly 50 stories")

    hsk1_dictionary = json.loads((OUTPUT / "hsk1/dictionary.json").read_text(encoding="utf-8"))
    worksheet = read_js_object(ROOT / "src/data/hsk1WorksheetMeanings.js")
    exercise = read_js_object(ROOT / "src/data/hsk1ExerciseGlosses.js")
    extra = json.loads((ROOT / "src/data/hsk2StoryEnglishGlosses.json").read_text(encoding="utf-8"))
    dictionary = {}
    for word, (pinyin, vietnamese, level) in data["d"].items():
        english = (hsk1_dictionary.get(word, {}).get("meaning", {}).get("en")
                   or worksheet.get(word, {}).get("en")
                   or exercise.get(word)
                   or extra.get(word))
        if not english or level not in (0, 1, 2):
            raise ValueError(f"Missing English gloss or invalid level: {word}")
        dictionary[word] = {
            "pinyin": pinyin,
            "level": level or None,
            "meaning": {"vi": vietnamese, "en": english},
        }
    write_json(OUTPUT / "hsk2/dictionary.json", dictionary)

    catalog = json.loads((OUTPUT / "index.json").read_text(encoding="utf-8"))
    catalog = [entry for entry in catalog if entry["level"] != 2]
    for number, story in enumerate(data["s"], 1):
        story_id = f"story-{number:02d}"
        title = "".join(token if isinstance(token, str) else token[0] for token in story["t"])
        content = {
            "paragraphs": [tokens for tokens, _ in story["p"]],
            "translations": {"vi": [translated for _, translated in story["p"]]},
            "wordlist": story["k"],
            "vocabulary": story["v"],
        }
        write_json(OUTPUT / f"hsk2/{story_id}.json", content)
        catalog.append({
            "level": 2, "id": story_id, "title": title,
            "subtitle": {"vi": story["vt"]},
            "file": f"hsk2/{story_id}.json", "dictionary": "hsk2/dictionary.json",
        })
    write_json(OUTPUT / "index.json", catalog)
    print(f"Imported 50 HSK 2 stories with {len(dictionary)} annotated words")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python3 scripts/import_new_hsk2_stories.py path/to/source.html")
    convert(Path(sys.argv[1]))
