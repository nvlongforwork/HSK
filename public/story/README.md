# HSK story content

Stories are stored in `hsk1/` through `hsk6/`. No stories have been supplied yet.
Add one UTF-8 JSON file per story and register it in `index.json`:

```json
[
  { "level": 1, "id": "example-story", "title": "故事标题", "file": "hsk1/example-story.json" }
]
```

The file `hsk1/example-story.json` would contain:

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
  ]
}
```

Each paragraph is an array of words in reading order; punctuation and whitespace
may be plain strings. Every word needs pinyin and meanings in both languages so
the hover tip and the show-all controls can display accurate annotations.
The reader speaks the Chinese text with the browser's Mandarin speech voice;
its availability and sound depend on the device. These example entries explain
the format and are not published as real stories.
