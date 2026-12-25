"""Convert the supplied '20 truyện ngắn New HSK 1.html' to story JSON.

Usage: python3 scripts/import_new_hsk1_stories.py '/path/to/20 truyện ngắn New HSK 1.html'
The original author-curated key words and contextual readings are preserved.
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public/story"

# Extra English glosses for the supplied New HSK 1 word bank. Existing HSK 1
# entries come from src/data/hsk1WorksheetMeanings.js.
ENGLISH_EXTRA = {
    "一下": "a little; briefly", "一些": "some; a few", "一雪": "Yixue (given name)",
    "一飞": "Yifei (given name)", "上海": "Shanghai", "上班": "go to work",
    "上课": "attend class", "下班": "get off work", "下课": "finish class",
    "不要": "don't; do not want", "两": "two", "中文": "Chinese language",
    "乐乐": "Lele (a boy's name)", "也": "also", "书店": "bookshop",
    "事": "matter; thing", "今年": "this year", "他们": "they; them",
    "们": "plural suffix", "件": "piece; measure word for clothes",
    "休息": "rest", "你好": "hello", "便宜": "inexpensive",
    "做饭": "cook a meal", "公司": "company", "再": "again",
    "刘医生": "Dr. Liu", "刘小明": "Liu Xiaoming", "刘小雪": "Liu Xiaoxue",
    "刘明": "Liu Ming (a doctor)", "前": "before; in front",
    "前边": "in front", "加拿大": "Canada", "包子": "steamed bun",
    "午饭": "lunch", "卖": "sell", "口": "mouth; measure word for family members",
    "只": "only", "可以": "can; may", "同乐": "Tongle (given name)",
    "后": "after; behind", "吧": "suggestion particle", "听见": "hear",
    "哥哥": "older brother", "哪个": "which one", "国": "country",
    "外边": "outside", "大兴机场": "Daxing Airport",
    "大大": "Dada (a dog's name)", "大学": "university",
    "大学生": "university student", "大家": "everyone",
    "天": "day; sky", "天中": "Tianzhong (given name)",
    "女": "female; woman", "女士": "Ms.; lady", "她们": "they (women)",
    "好玩儿": "fun", "好看": "good-looking; enjoyable to watch",
    "姐姐": "older sister", "学": "study; learn", "孩子": "child",
    "它": "it (animal or object)", "它们": "they (animals or objects)",
    "安妮": "Annie (from Canada)", "家人": "family member",
    "家月": "Jiayue (given name)", "对": "right; toward",
    "小学生": "primary school student", "小山": "Xiaoshan (nickname)",
    "小时": "hour", "小明": "Xiaoming (given name)",
    "小朋友": "child; little friend", "小雪": "Xiaoxue (given name)",
    "开车": "drive", "忙": "busy", "房间": "room",
    "手机": "mobile phone", "找": "look for", "新": "new",
    "早": "early", "早上": "morning", "早饭": "breakfast",
    "时间": "time", "明年": "next year", "星期天": "Sunday",
    "晚": "late", "晚上": "evening", "晚饭": "dinner",
    "有点儿": "a little; somewhat", "有的": "some; certain ones",
    "李女士": "Ms. Li", "李文": "Li Wen", "李老师": "Teacher Li",
    "杨先生": "Mr. Yang", "杨同乐": "Yang Tongle",
    "杯": "cup; measure word for drinks", "正在": "in the process of",
    "没事": "it's okay", "法国": "France", "泰国": "Thailand",
    "牛奶": "milk", "王一雪": "Wang Yixue", "王一飞": "Wang Yifei (teacher)",
    "王老师": "Teacher Wang", "玩": "play", "生病": "fall ill",
    "电影院": "cinema", "男": "male; man", "病": "illness",
    "白家月": "Bai Jiayue (from France)", "百": "hundred",
    "看病": "see a doctor", "真": "really", "睡": "sleep",
    "知道": "know", "穿": "wear", "第": "ordinal prefix",
    "给": "give; for", "胡医生": "Dr. Hu", "西安": "Xi'an",
    "西安饭店": "Xi'an Restaurant", "要": "want; need; will",
    "见": "meet; see", "觉得": "feel; think", "请问": "may I ask",
    "读书": "read; study", "课": "class; lesson", "贵": "expensive",
    "起床": "get up", "超市": "supermarket", "越南": "Vietnam",
    "边": "side", "还": "still; also", "这个": "this one",
    "这些": "these", "这边": "this side", "这里": "here",
    "那个": "that one", "那边": "that side", "那里": "there",
    "问题": "question; problem", "阮同学": "classmate Ruan",
    "阮文山": "Ruan Wenshan", "陈天中": "Chen Tianzhong (from Thailand)",
    "雨": "rain", "雪": "snow", "非常": "very; extremely",
    "面包": "bread", "面条儿": "noodles", "饺子": "dumplings",
    "马丁": "Martin (from France)", "鸡蛋": "egg",
}

ENGLISH_TITLES = [
    "Teacher Wang's new students", "A day in Bai Jiayue's life",
    "Xiaoming wants a puppy", "Shopping at the supermarket", "It's raining",
    "Li Wen is sick", "Annie buys clothes", "Chen Tianzhong misses home",
    "A day in a doctor's life", "Going to the movies on Sunday",
    "Xiaoshan invites friends to try Vietnamese food", "Where is the phone?",
    "It's snowing", "Taking the train to Xi'an", "A cup of tea",
    "Going to Beijing with Teacher Wang", "Learning to write Chinese characters",
    "A phone call", "Dad cooks dinner", "Goodbye, Teacher Wang!",
]


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def convert(source):
    html = source.read_text(encoding="utf-8")
    match = re.search(r"^const X=(.+);$", html, re.MULTILINE)
    if not match:
        raise ValueError("Could not find story data in the supplied HTML file")
    data = json.loads(match.group(1))
    stories = data["s"]
    if len(stories) != len(ENGLISH_TITLES):
        raise ValueError("Expected exactly 20 stories")
    existing_file = ROOT / "src/data/hsk1WorksheetMeanings.js"
    existing = json.loads(existing_file.read_text(encoding="utf-8").split("export default ", 1)[1].strip().rstrip(";"))
    official_level_one = set(json.loads((ROOT / "src/data/newHsk2025Level1Words.json").read_text(encoding="utf-8")))
    missing = sorted(set(data["d"]) - (set(existing) | set(ENGLISH_EXTRA)))
    if missing:
        raise ValueError(f"Missing English meanings: {missing}")
    dictionary = {
        word: {"pinyin": reading, "level": 1 if word in official_level_one else None,
               "meaning": {"vi": vietnamese,
                "en": existing.get(word, {}).get("en") or ENGLISH_EXTRA[word]}}
        for word, (reading, vietnamese) in data["d"].items()
    }
    write_json(OUTPUT / "hsk1/dictionary.json", dictionary)
    index = []
    for number, story in enumerate(stories, 1):
        story_id = f"story-{number:02d}"
        title = "".join(token if isinstance(token, str) else token[0] for token in story["t"])
        content = {
            "paragraphs": [tokens for tokens, _ in story["p"]],
            "translations": {"vi": [translated for _, translated in story["p"]]},
            "wordlist": story["k"],
        }
        write_json(OUTPUT / f"hsk1/{story_id}.json", content)
        index.append({
            "level": 1, "id": story_id, "title": title,
            "subtitle": {"vi": story["vt"], "en": ENGLISH_TITLES[number - 1]},
            "file": f"hsk1/{story_id}.json", "dictionary": "hsk1/dictionary.json",
        })
    write_json(OUTPUT / "index.json", index)
    print(f"Imported {len(index)} stories with {len(dictionary)} annotated words")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python3 scripts/import_new_hsk1_stories.py path/to/source.html")
    convert(Path(sys.argv[1]))
