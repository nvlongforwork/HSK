"""Import the supplied 50-part New HSK 1–4B series into the HSK 4下 shelf.

Usage: python3 scripts/import_new_hsk4b_stories.py '/path/to/series.html'
Keeps the source order, paragraph translations, contextual pinyin, five key
words and complete per-episode vocabulary. A trailing # in a dictionary key
distinguishes a second reading of a Hanzi and is hidden in the reader.
"""

import json
import re
import sys
from pathlib import Path

from import_new_hsk1_stories import write_json
from import_new_hsk2_stories import read_js_object

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public/story"


def convert(source):
    html = source.read_text(encoding="utf-8")
    match = re.search(r"^const X=(.+);$", html, re.MULTILINE)
    if not match:
        raise ValueError("Could not find story data in the supplied HTML")
    data = json.loads(match.group(1))
    if len(data["s"]) != 50:
        raise ValueError("Expected exactly 50 episodes")

    hsk1 = json.loads((OUTPUT / "hsk1/dictionary.json").read_text(encoding="utf-8"))
    hsk2 = json.loads((OUTPUT / "hsk2/dictionary.json").read_text(encoding="utf-8"))
    hsk3 = json.loads((OUTPUT / "hsk3/dictionary.json").read_text(encoding="utf-8"))
    hsk4a = json.loads((OUTPUT / "hsk4a/dictionary.json").read_text(encoding="utf-8"))
    worksheet = read_js_object(ROOT / "src/data/hsk1WorksheetMeanings.js")
    exercise = read_js_object(ROOT / "src/data/hsk1ExerciseGlosses.js")
    hsk2_extra = json.loads((ROOT / "src/data/hsk2StoryEnglishGlosses.json").read_text(encoding="utf-8"))
    hsk3_extra = json.loads((ROOT / "src/data/hsk3StoryEnglishGlosses.json").read_text(encoding="utf-8"))
    hsk4a_extra = json.loads((ROOT / "src/data/hsk4aStoryEnglishGlosses.json").read_text(encoding="utf-8"))
    hsk4b_extra = json.loads((ROOT / "src/data/hsk4bStoryEnglishGlosses.json").read_text(encoding="utf-8"))
    dictionary = {}
    for word, (pinyin, vietnamese, level) in data["d"].items():
        english = (hsk4a.get(word, {}).get("meaning", {}).get("en")
                   or hsk3.get(word, {}).get("meaning", {}).get("en")
                   or hsk2.get(word, {}).get("meaning", {}).get("en")
                   or hsk1.get(word, {}).get("meaning", {}).get("en")
                   or worksheet.get(word, {}).get("en")
                   or exercise.get(word)
                   or hsk2_extra.get(word)
                   or hsk3_extra.get(word)
                   or hsk4a_extra.get(word)
                   or hsk4b_extra.get(word))
        # In this source 4 means HSK 4A and 5 means HSK 4B.
        if not english or level not in (0, 1, 2, 3, 4, 5):
            raise ValueError(f"Missing English gloss or invalid level: {word}")
        dictionary[word] = {
            "pinyin": pinyin,
            "level": level or None,
            "meaning": {"vi": vietnamese, "en": english},
        }
    write_json(OUTPUT / "hsk4b/dictionary.json", dictionary)

    catalog = json.loads((OUTPUT / "index.json").read_text(encoding="utf-8"))
    catalog = [entry for entry in catalog if not (entry["level"] == 4 and entry.get("part") == "b")]
    for number, episode in enumerate(data["s"], 1):
        story_id = f"story-{number:02d}"
        title = "".join((token if isinstance(token, str) else token[0]).removesuffix("#") for token in episode["t"])
        content = {
            "paragraphs": [tokens for tokens, _ in episode["p"]],
            "translations": {"vi": [translated for _, translated in episode["p"]]},
            "wordlist": episode["k"],
            "vocabulary": episode["v"],
        }
        write_json(OUTPUT / f"hsk4b/{story_id}.json", content)
        catalog.append({
            "level": 4, "part": "b", "id": story_id, "title": title,
            "subtitle": {"vi": episode["vt"]},
            "file": f"hsk4b/{story_id}.json", "dictionary": "hsk4b/dictionary.json",
        })
    write_json(OUTPUT / "index.json", catalog)
    print(f"Imported 50 HSK 4下 episodes with {len(dictionary)} annotated words")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python3 scripts/import_new_hsk4b_stories.py path/to/source.html")
    convert(Path(sys.argv[1]))
