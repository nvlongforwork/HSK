# HSK story content

Stories are stored in `hsk1/` through `hsk6/`. HSK 1 contains 20 stories
converted from the user-supplied `20 truyện ngắn New HSK 1.html` with
`scripts/import_new_hsk1_stories.py`. Its original paragraph order, Vietnamese
translations, contextual pinyin and curated key-word lists are preserved.
The 312 source words are annotated in `hsk1/dictionary.json` with source
Vietnamese meanings and English glosses. Their `level` is matched to the
[official New HSK syllabus published November 2025](https://download.chinesetest.cn/newhsk-site/Syllabus/H_DG_1110.pdf):
`1` for an exact match in the 300 HSK 1 headwords, otherwise `null` until a
verified level can be assigned. The HSK 1 headwords are kept in
`src/data/newHsk2025Level1Words.json`; two key words (`前边`, `杯`) are not exact
HSK 1 headwords and are marked unclassified.

HSK 2 contains 50 stories imported from the user-supplied
`50 truyện ngắn New HSK 1–2.html` with `scripts/import_new_hsk2_stories.py`.
All paragraph tokens, contextual readings, Vietnamese paragraph translations,
the source's twelve curated key words and complete per-story vocabulary list
are preserved. The full vocabulary appears below the story with HSK 1/2 filters,
while the twelve key words remain above the text. Its shared
dictionary has 573 words, with English glosses from the existing app vocabulary
and `src/data/hsk2StoryEnglishGlosses.json`. HSK 1/2 levels in this set follow
the supplied HTML vocabulary labels; proper names and places labelled 0 are
shown as unclassified. They are not independently verified against the 2025
official syllabus.

HSK 3 contains the 50-part series `Chiếc va li nhầm · Series 50 tập New HSK
1–3.html`, imported with `scripts/import_new_hsk3_stories.py`. Its 773-word
dictionary preserves the source's contextual pinyin, Vietnamese meanings and
HSK 1/2/3 labels; English glosses are supplied from existing vocabulary and
`src/data/hsk3StoryEnglishGlosses.json`. Each episode keeps its original
paragraph order, Vietnamese translations, five key words and complete
vocabulary list. The HSK 1/2/3 labels follow the supplied HTML and are not
independently verified against the official 2025 syllabus. Five alternate
readings use a trailing `#` in the internal dictionary key; the reader hides
that marker in displayed Hanzi and speech.

HSK 4 is divided into HSK 4上 (`/story/4a`) and HSK 4下 (`/story/4b`). HSK 4上
contains the 50-part series `Bưu kiện từ năm sau · Series 50 tập New HSK
1–4A.html`, imported with `scripts/import_new_hsk4a_stories.py`. Its 989-word
dictionary preserves contextual pinyin, Vietnamese meanings and source HSK
1–4 labels, with English glosses completed from earlier story dictionaries
and `src/data/hsk4aStoryEnglishGlosses.json`. Episodes retain the original
paragraph order, Vietnamese translations, key words and complete vocabulary.
The labels reflect the supplied HTML, not independent verification against
the official syllabus.

HSK 4下 contains `Cảnh thứ năm mươi · Series 50 tập New HSK 1–4B.html`,
imported with `scripts/import_new_hsk4b_stories.py`. Its 1,056-word dictionary
retains the source pinyin and Vietnamese meanings. English glosses are completed
from earlier stories and `src/data/hsk4bStoryEnglishGlosses.json`. Each episode
keeps all paragraphs, translations, five key words and the source vocabulary.
In this source, numeric label `4` means HSK 4A and `5` means HSK 4B; the
reader displays these as HSK 4上 and HSK 4下, never HSK 5. HSK 5 and HSK 6
await story material.
Opening a populated level selects its first story automatically.

Add one UTF-8 JSON file per new story and register it in `index.json`:

```json
[
  { "level": 2, "id": "example-story", "title": "故事标题", "file": "hsk2/example-story.json" }
]
```

The file `hsk2/example-story.json` would contain:

```json
{
  "paragraphs": [
    [
      { "text": "你好", "pinyin": "nǐ hǎo", "meaning": { "vi": "xin chào", "en": "hello" } },
      "！",
      { "text": "我", "pinyin": "wǒ", "meaning": { "vi": "tôi", "en": "I" } },
      { "text": "是", "pinyin": "shì", "meaning": { "vi": "là", "en": "am" } },
      { "text": "学生", "pinyin": "xué sheng", "meaning": { "vi": "học sinh", "en": "student" } },
      "。"
    ]
  ],
  "wordlist": []
}
```

Each paragraph is an array of words in reading order; punctuation and whitespace
may be plain strings. Every annotated word needs pinyin and meanings in both
languages. When using a shared dictionary, add `"dictionary": "hsk2/dictionary.json"`
to the index entry and use its word keys as paragraph tokens and in `wordlist`.
Context-specific readings may be written as `["word", "pinyin", "Vietnamese meaning"]`.
Only key words actually appearing in the story belong in `wordlist`; they appear
under the story with a pronunciation button. `translations.vi`, when supplied,
must have one Vietnamese string per paragraph.
The reader speaks the Chinese text with the browser's Mandarin speech voice;
its availability and sound depend on the device. The example explains the format
and is not published as a real story.
