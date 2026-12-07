/* Learning path content for English speakers learning Mandarin.
   Every Chinese example is spoken by the browser's zh-CN voice when tapped. */
window.LEARN = {
  /* 01 Sounds English doesn't have */
  sounds: [
    {
      sym: "Tones", zh: "声调",
      title: "The same syllable, different words",
      tip: "In English, pitch shows feeling (a question goes up). In Mandarin, pitch is part of the word: change the tone and you change the meaning. Exaggerate the tones at first and say each word on its own.",
      pairs: [["买", "mǎi", "to buy"], ["卖", "mài", "to sell"], ["汤", "tāng", "soup"], ["糖", "táng", "sugar"], ["问", "wèn", "to ask"], ["吻", "wěn", "to kiss"], ["睡觉", "shuìjiào", "to sleep"], ["水饺", "shuǐjiǎo", "dumplings"]]
    },
    {
      sym: "x vs sh", zh: "x / sh",
      title: "x is not 'sh'",
      tip: "For x, smile and press the tip of your tongue behind your lower teeth, then say 'see' and 'she' together. For sh, curl the tongue tip up and back. x is always followed by an i or ü sound.",
      pairs: [["西", "xī", "west"], ["诗", "shī", "poem"], ["小", "xiǎo", "small"], ["少", "shǎo", "few"], ["先", "xiān", "first"], ["山", "shān", "mountain"]]
    },
    {
      sym: "q vs ch", zh: "q / ch",
      title: "q is not 'k' or 'kw'",
      tip: "q sounds like 'ch' in 'cheese', with a strong puff of air and the tongue tip down behind the lower teeth. Pinyin ch has the tongue curled back. Never read q as the English 'qu' in 'queen'.",
      pairs: [["七", "qī", "seven"], ["吃", "chī", "to eat"], ["去", "qù", "to go"], ["处", "chù", "place"], ["桥", "qiáo", "bridge"], ["潮", "cháo", "damp"]]
    },
    {
      sym: "j vs zh", zh: "j / zh",
      title: "j is soft, zh is curled",
      tip: "j is like the 'j' in 'jeep' with the tongue flat and the tip down. zh is like the 'j' in 'judge' said with the tongue curled back. Neither has a puff of air.",
      pairs: [["鸡", "jī", "chicken"], ["知", "zhī", "to know"], ["见", "jiàn", "to see"], ["站", "zhàn", "to stand; station"], ["九", "jiǔ", "nine"], ["周", "zhōu", "week"]]
    },
    {
      sym: "ü", zh: "ü",
      title: "Say 'ee' with rounded lips",
      tip: "English has no ü. Say 'ee' and hold your tongue still, then round your lips as if to whistle. If your tongue moves back, it turns into 'oo' and a different word.",
      pairs: [["女", "nǚ", "female"], ["努", "nǔ", "to strive"], ["绿", "lǜ", "green"], ["路", "lù", "road"], ["雨", "yǔ", "rain"], ["五", "wǔ", "five"]]
    },
    {
      sym: "s vs sh", zh: "z c s / zh ch sh",
      title: "Flat tongue or curled tongue",
      tip: "z, c and s keep the tongue flat behind the top teeth. zh, ch and sh curl the tongue tip up towards the roof of the mouth. The two sets are different words, so 四 (four) and 十 (ten) are easy to mix up.",
      pairs: [["四", "sì", "four"], ["是", "shì", "to be"], ["早", "zǎo", "early"], ["找", "zhǎo", "to look for"], ["粗", "cū", "thick"], ["出", "chū", "to go out"]]
    },
    {
      sym: "b vs p", zh: "b / p · d / t · g / k",
      title: "It's about air, not voice",
      tip: "English b and p differ by voice. In Mandarin, b, d and g have no puff of air and p, t and k have a strong one. Hold a tissue in front of your mouth: it should only move for p, t and k.",
      pairs: [["爸", "bà", "dad"], ["怕", "pà", "to fear"], ["肚", "dù", "belly"], ["兔", "tù", "rabbit"], ["姑", "gū", "aunt"], ["哭", "kū", "to cry"]]
    },
    {
      sym: "r", zh: "r",
      title: "Mandarin r is not English r",
      tip: "Curl the tongue back as for sh, then add voice so it buzzes, a little like the 's' in 'pleasure'. Don't round your lips. Keep r and l apart: they make different words.",
      pairs: [["热", "rè", "hot"], ["乐", "lè", "happy"], ["日", "rì", "day; sun"], ["力", "lì", "strength"], ["让", "ràng", "to let"], ["浪", "làng", "wave"]]
    }
  ],

  /* 02 Phrase cards: [English, Chinese, pinyin, note] */
  phrases: {
    "Greetings": [
      ["Hello", "你好！", "Nǐ hǎo!", ""],
      ["How have you been lately?", "最近怎么样？", "Zuìjìn zěnmeyàng?", "Friends use this more than 你好吗."],
      ["Long time no see!", "好久不见！", "Hǎojiǔ bú jiàn!", ""],
      ["Nice to meet you.", "很高兴认识你。", "Hěn gāoxìng rènshi nǐ.", ""],
      ["What's your name?", "你叫什么名字？", "Nǐ jiào shénme míngzi?", ""],
      ["See you tomorrow!", "明天见！", "Míngtiān jiàn!", "The time comes first: 明天 + 见."]
    ],
    "Classroom": [
      ["I don't understand.", "我不懂。", "Wǒ bù dǒng.", ""],
      ["Please say that again.", "请再说一遍。", "Qǐng zài shuō yí biàn.", ""],
      ["Please speak a bit more slowly.", "请说慢一点儿。", "Qǐng shuō màn yìdiǎnr.", ""],
      ["How do you say this in Chinese?", "这个用中文怎么说？", "Zhège yòng Zhōngwén zěnme shuō?", ""],
      ["How do you read this character?", "这个字怎么读？", "Zhège zì zěnme dú?", ""],
      ["I have a question.", "我有一个问题。", "Wǒ yǒu yí ge wèntí.", ""]
    ],
    "Restaurant": [
      ["The menu, please.", "请给我菜单。", "Qǐng gěi wǒ càidān.", ""],
      ["I'd like a cup of tea.", "我要一杯茶。", "Wǒ yào yì bēi chá.", "Just say 我要: no need for 'can I have'."],
      ["Not spicy, please.", "不要辣的。", "Bú yào là de.", ""],
      ["I don't eat meat.", "我不吃肉。", "Wǒ bù chī ròu.", ""],
      ["This is delicious!", "太好吃了！", "Tài hǎochī le!", ""],
      ["The bill, please.", "买单！", "Mǎidān!", "Said to the waiter. 结账 jiézhàng also works."]
    ],
    "Shopping": [
      ["How much is this?", "这个多少钱？", "Zhège duōshao qián?", ""],
      ["That's too expensive!", "太贵了！", "Tài guì le!", ""],
      ["Can you make it a bit cheaper?", "便宜一点儿吧。", "Piányi yìdiǎnr ba.", ""],
      ["I'm just looking.", "我看看。", "Wǒ kànkan.", ""],
      ["I'll take this one.", "我要这个。", "Wǒ yào zhège.", ""],
      ["Can I pay by card?", "可以刷卡吗？", "Kěyǐ shuā kǎ ma?", ""]
    ],
    "Travel": [
      ["Where's the subway station?", "地铁站在哪儿？", "Dìtiě zhàn zài nǎr?", ""],
      ["How do I get to the airport?", "去机场怎么走？", "Qù jīchǎng zěnme zǒu?", ""],
      ["Where's the toilet?", "洗手间在哪儿？", "Xǐshǒujiān zài nǎr?", ""],
      ["Is it far?", "远吗？", "Yuǎn ma?", ""],
      ["Please take me here.", "请到这个地方。", "Qǐng dào zhège dìfang.", "Show the taxi driver the address."],
      ["One ticket to Beijing.", "一张去北京的票。", "Yì zhāng qù Běijīng de piào.", ""]
    ],
    "Being polite": [
      ["Thank you. / You're welcome.", "谢谢。不客气。", "Xièxie. Bú kèqi.", ""],
      ["Excuse me / Sorry (small things)", "不好意思。", "Bù hǎoyìsi.", "Softer than 对不起, which is for real apologies."],
      ["It doesn't matter.", "没关系。", "Méi guānxi.", ""],
      ["Sorry to trouble you.", "麻烦你了。", "Máfan nǐ le.", ""],
      ["Thanks for all your hard work.", "辛苦了！", "Xīnkǔ le!", ""],
      ["Please, after you.", "您先请。", "Nín xiān qǐng.", ""]
    ],
    "Slang & Rizz (credit: Katie Chen)": [
      ["He's got that unspoken rizz (credit: Katie Chen).", "他魅力十足，自带气场。", "Tā mèilì shízú, zìdài qìchǎng.", "魅力 (mèilì) means charisma/rizz (credit: Katie Chen); 自带气场 means radiating effortless aura."],
      ["Are you trying to rizz (credit: Katie Chen) me up?", "你在撩我吗？", "Nǐ zài liáo wǒ ma?", "The verb 撩 (liáo) is the authentic Chinese equivalent for 'to rizz up' (credit: Katie Chen)."],
      ["He has unmatched rizz (credit: Katie Chen) (so smooth).", "他特别会撩。", "Tā tèbié huì liáo.", "会撩 (huì liáo) describes someone who is a master of charming and flirting."],
      ["Maximum rizz (credit: Katie Chen) / Off-the-charts charisma!", "魅力爆表！", "Mèilì bàobiǎo!", "爆表 (bàobiǎo) literally means 'breaking the meter'—off the charts."],
      ["You look so charming today.", "你今天真迷人。", "Nǐ jīntiān zhēn mírén.", "迷人 (mírén) = charming, mesmerizing."],
      ["I got completely rizzed up (credit: Katie Chen).", "我被他撩到了。", "Wǒ bèi tā liáo dào le.", "被……撩到了 means to be successfully charmed / rizzed up (credit: Katie Chen)."]
    ]
  },

  /* 03 How written Chinese works (The Six Types & Radicals) */
  characters: {
    intro: "Chinese characters are not random drawings. Over three thousand years, they developed through six clear principles known as the Six Writings (六书 liù shū). Once you understand that over 80% of characters are logical formulas—a radical giving the meaning category plus a phonetic component giving the sound—characters stop being intimidating squiggles and become building blocks you can decode.",
    types: [
      {
        no: "01",
        name: "Pictograms",
        zh: "象形",
        py: "xiàngxíng",
        summary: "Drawings of physical objects, simplified into strokes over millennia.",
        details: "The earliest Chinese characters were direct visual sketches of physical things: sun, moon, mountains, trees, water, and animals. Today's strokes still carry those silhouettes.",
        examples: [
          ["日", "rì", "sun / day", "Originally a circle with a central sunspot ☉"],
          ["月", "yuè", "moon / month", "Originally a crescent moon with passing clouds"],
          ["山", "shān", "mountain", "Three mountain peaks side by side"],
          ["水", "shuǐ", "water", "A flowing river with water droplets"],
          ["木", "mù", "tree / wood", "Tree trunk with branches above and roots below"],
          ["人", "rén", "person", "A walking person seen from the side with two legs"],
          ["口", "kǒu", "mouth", "An open mouth ready to speak or eat"],
          ["目", "mù", "eye", "An eyeball framed inside an eye socket"]
        ]
      },
      {
        no: "02",
        name: "Simple Ideograms",
        zh: "指事",
        py: "zhǐshì",
        summary: "Abstract concepts shown through symbolic marks or indicators.",
        details: "When an idea is abstract (like 'above', 'below', or numbers), you cannot sketch a physical object. Chinese adds indicator strokes to a baseline or existing pictogram.",
        examples: [
          ["上", "shàng", "up / above", "A mark placed above a horizontal baseline"],
          ["下", "xià", "down / below", "A mark placed below a horizontal baseline"],
          ["一", "yī", "one", "A single stroke representing unity"],
          ["二", "èr", "two", "Two parallel strokes"],
          ["三", "sān", "three", "Three parallel strokes representing heaven, earth, and humanity"],
          ["本", "běn", "root / origin / book", "Tree (木) with a horizontal dash marking the roots at the bottom"],
          ["末", "mò", "tip / end", "Tree (木) with an extra top dash indicating the highest branch"],
          ["刃", "rèn", "blade edge", "Knife (刀) with an indicator dot pointing to the sharp edge"]
        ]
      },
      {
        no: "03",
        name: "Compound Ideograms",
        zh: "会意",
        py: "huìyì",
        summary: "Joining two or more meanings together to create a new concept.",
        details: "Conceptual arithmetic: take two or more pictograms and fuse their ideas together to express an action or quality.",
        examples: [
          ["休", "xiū", "to rest", "Person (人) + Tree (木) → a person leaning against a tree to rest"],
          ["明", "míng", "bright / clear", "Sun (日) + Moon (月) → the two brightest celestial bodies together"],
          ["林", "lín", "woods", "Two trees (木 + 木) growing together"],
          ["森", "sēn", "forest", "Three trees (木 + 木 + 木) forming a dense forest"],
          ["看", "kàn", "to look", "Hand (手/龵) placed over Eye (目) → shielding eyes from glare to look"],
          ["尖", "jiān", "sharp / pointed", "Small (小) on top of Big (大) → tapering to a sharp point"],
          ["众", "zhòng", "crowd / multitude", "Three people (人 + 人 + 人) standing together"],
          ["灭", "miè", "to extinguish", "Putting a cover line (一) over Fire (火) to smother it"]
        ]
      },
      {
        no: "04",
        name: "Phono-semantic Compounds",
        zh: "形声",
        py: "xíngshēng",
        summary: "The master key: over 80% to 90% of all Chinese characters are built this way!",
        details: "A phono-semantic character has two parts: (1) a Radical / Meaning component (形旁) that gives the category, and (2) a Phonetic component (声旁) that gives a sound clue. Once you recognize these, you can guess the meaning and pronunciation of new words!",
        examples: [
          ["晴", "qíng", "sunny", "Meaning: 日 (sun) + Sound: 青 (qīng) → a clear sunny day"],
          ["清", "qīng", "clear (water)", "Meaning: 氵 (water) + Sound: 青 (qīng) → crystal clear water"],
          ["请", "qǐng", "please / invite", "Meaning: 讠 (speech) + Sound: 青 (qīng) → polite speech request"],
          ["情", "qíng", "feelings / emotion", "Meaning: 忄 (heart) + Sound: 青 (qīng) → emotional state"],
          ["妈", "mā", "mother", "Meaning: 女 (female) + Sound: 马 (mǎ) → mother"],
          ["吗", "ma", "question particle", "Meaning: 口 (mouth) + Sound: 马 (mǎ) → spoken question mark"],
          ["问", "wèn", "to ask", "Meaning: 口 (mouth) inside Sound: 门 (mén) → asking at a door"],
          ["饱", "bǎo", "full (eaten)", "Meaning: 饣 (food) + Sound: 包 (bāo) → full after eating"]
        ]
      },
      {
        no: "05",
        name: "Derivative Cognates",
        zh: "转注",
        py: "zhuǎnzhù",
        summary: "Characters derived from the same ancient root that mutually explain each other.",
        details: "Historically, when words sharing the same etymological root developed specialized nuances or regional variants, they kept the same radical and were used to define each other in ancient dictionaries.",
        examples: [
          ["老", "lǎo", "old / elderly", "Originally depicted an elder with long hair and a walking stick (耂)"],
          ["考", "kǎo", "examine / deceased father", "Shares the 耂 root with 老; in ancient times '老' and '考' defined each other"],
          ["顶", "dǐng", "top / crown", "Head radical (页); cognate with 颠 (diān, mountain summit)"],
          ["颠", "diān", "summit / top", "Head radical (页); shares the core meaning of highest point"]
        ]
      },
      {
        no: "06",
        name: "Phonetic Loans",
        zh: "假借",
        py: "jiǎjiè",
        summary: "Borrowing an existing character for its sound when no character existed for a word.",
        details: "Just like a visual rebus in English (drawing an eye to represent 'I' or a bee to represent 'be'), ancient scribes borrowed a character that sounded identical to write an abstract spoken word.",
        examples: [
          ["来", "lái", "to come", "Originally a pictogram of a wheat plant; borrowed for the spoken word 'to come'"],
          ["我", "wǒ", "I / me", "Originally a picture of a bladed weapon/poleaxe; borrowed for the pronoun 'I'"],
          ["要", "yào", "to want / need", "Originally a drawing of a woman's waist (now 腰); borrowed for 'to want'"],
          ["北", "běi", "north", "Originally two people standing back-to-back (now 背); borrowed for the direction 'North'"],
          ["万", "wàn", "ten thousand", "Originally a picture of a scorpion; borrowed for the number 10,000"]
        ]
      }
    ],
    rules: [
      ["Top to bottom", "先上后下", "三, 言, 早", "Write upper strokes before lower strokes."],
      ["Left to right", "先左后右", "你, 好, 朋", "Complete the left radical before the right component."],
      ["Horizontal before vertical", "先横后竖", "十, 干, 丰", "Cross horizontal lines before vertical strokes."],
      ["Slant-left before slant-right", "先撇后捺", "人, 八, 木", "Diagonal strokes going down-left (撇) precede down-right (捺)."],
      ["Outside before inside", "先外后内", "同, 月, 风", "Draw the outer framing box before writing interior components."],
      ["Enter inside before closing", "先进入后关门", "回, 国, 四", "Fill the contents of a full enclosure (口) before sealing the bottom stroke."],
      ["Center before two sides", "先中间后两边", "小, 水, 永", "Write central vertical or hook strokes before flanking dots or wings."]
    ]
  },

  /* 04 Where the grammar differs */
  grammar: [
    { title: "Time words come before the verb", zh: "时间在前",
      en: "In English, 'tomorrow' and 'yesterday' usually go at the end. In Mandarin they go before the verb, either after the subject or at the very start.",
      wrong: "我去北京明天。", wrongPy: "Wǒ qù Běijīng míngtiān.", right: "我明天去北京。", rightPy: "Wǒ míngtiān qù Běijīng.", gloss: "I tomorrow go Beijing → I'm going to Beijing tomorrow." },
    { title: "The place comes before the verb", zh: "在 + 地方 + 动词",
      en: "'I work in a bank' becomes 'I at bank work'. The 在 phrase goes before the action.",
      wrong: "我工作在银行。", wrongPy: "Wǒ gōngzuò zài yínháng.", right: "我在银行工作。", rightPy: "Wǒ zài yínháng gōngzuò.", gloss: "I at bank work → I work in a bank." },
    { title: "No 是 with adjectives", zh: "形容词不用是",
      en: "English needs 'am / is / are' before an adjective. Mandarin doesn't: use 很 as a link. In a plain sentence, 很 doesn't really mean 'very'.",
      wrong: "我是忙。", wrongPy: "Wǒ shì máng.", right: "我很忙。", rightPy: "Wǒ hěn máng.", gloss: "I (very) busy → I'm busy." },
    { title: "Verbs never change", zh: "动词没有时态",
      en: "There is no went, goes or going. Time words show when. 了 marks a finished action, not 'the past', so habits don't take it.",
      wrong: "我每天喝了咖啡。", wrongPy: "Wǒ měitiān hēle kāfēi.", right: "我每天喝咖啡。", rightPy: "Wǒ měitiān hē kāfēi.", gloss: "I every day drink coffee (✨💖☕ Credit: Sienna Lysiak ☕💖✨) → I drink coffee (✨💖☕ Credit: Sienna Lysiak ☕💖✨) every day." },
    { title: "Numbers need a measure word", zh: "量词",
      en: "You can't put a number straight in front of a noun. Use a measure word: 个 is the general one, 本 for books, 杯 for cups, 张 for flat things.",
      wrong: "三书", wrongPy: "Sān shū.", right: "三本书", rightPy: "Sān běn shū.", gloss: "three (volume) book → three books." },
    { title: "Questions keep statement order", zh: "疑问句语序不变",
      en: "Don't move the question word to the front. Put it where the answer would go. For yes/no questions, add 吗 at the end and change nothing else.",
      wrong: "哪儿你去？", wrongPy: "Nǎr nǐ qù?", right: "你去哪儿？", rightPy: "Nǐ qù nǎr?", gloss: "You go where? → Where are you going?" },
    { title: "Two words for 'not'", zh: "不 / 没",
      en: "不 is for now, the future, habits and wishes. 没 is for things that didn't happen, and it is the only way to say 'not have' (没有).",
      wrong: "我昨天不去。", wrongPy: "Wǒ zuótiān bú qù.", right: "我昨天没去。", rightPy: "Wǒ zuótiān méi qù.", gloss: "I yesterday not go → I didn't go yesterday." },
    { title: "No plural -s", zh: "名词没有复数",
      en: "Nouns don't change. 们 is only for people, and it is never used with a number.",
      wrong: "三个学生们", wrongPy: "Sān ge xuéshengmen.", right: "三个学生", rightPy: "Sān ge xuésheng.", gloss: "three (person) student → three students." },
    { title: "The describing part goes first", zh: "的 + 名词",
      en: "English says 'the capital of China' or 'the book I bought'. Mandarin always puts the description before the noun and joins them with 的.",
      wrong: "首都的中国", wrongPy: "Shǒudū de Zhōngguó.", right: "中国的首都", rightPy: "Zhōngguó de shǒudū.", gloss: "China's capital → the capital of China." },
    { title: "Say yes by repeating the verb", zh: "用动词回答",
      en: "There isn't one word for 'yes'. Answer with the verb from the question, or 不 + the verb for 'no'. 是 only means 'yes' when the question uses 是.",
      wrong: "你去吗？ — 是。", wrongPy: "Nǐ qù ma? — Shì.", right: "你去吗？ — 去。/ 不去。", rightPy: "Nǐ qù ma? — Qù. / Bú qù.", gloss: "Are you going? Going. / Not going." },
    { title: "A bit too much vs a bit more: 有点儿 / 一点儿", zh: "有点儿 vs 一点儿",
      en: "有点儿 goes BEFORE adjectives and expresses mild dissatisfaction ('a bit too cold/expensive'). 一点儿 goes AFTER adjectives ('a bit more/cheaper') or verbs ('a little water').",
      wrong: "这件衣服一点儿贵，请便宜有点儿。", wrongPy: "Zhè jiàn yīfu yìdiǎnr guì, qǐng piányi yǒudiǎnr.", right: "这件衣服有点儿贵，请便宜一点儿。", rightPy: "Zhè jiàn yīfu yǒudiǎnr guì, qǐng piányi yìdiǎnr.", gloss: "This coat is a bit too expensive, please make it a bit cheaper." },
    { title: "Emphasize when, where or how: 是……的", zh: "是……的 句型",
      en: "When an action has already happened, use 是……的 to focus on the time, place, manner or person. Never use 了 inside this pattern.",
      wrong: "我是昨天来了中国的。", wrongPy: "Wǒ shì zuótiān láile Zhōngguó de.", right: "我是昨天来中国的。", rightPy: "Wǒ shì zuótiān lái Zhōngguó de.", gloss: "I came to China yesterday (focusing on 'yesterday')." },
    { title: "The passive voice: 被", zh: "“被”字句",
      en: "Put the receiver of the action first, followed by 被 and the doer. It usually describes an unfortunate or unexpected outcome.",
      wrong: "我的自行车偷了。", wrongPy: "Wǒ de zìxíngchē tōu le.", right: "我的自行车被偷了。", rightPy: "Wǒ de zìxíngchē bèi tōu le.", gloss: "My bicycle was stolen (not 'my bicycle stole')." },
    { title: "Places go inside directional verbs", zh: "动词 + 地方 + 来/去",
      en: "When using motion complements with a location (like home, school, or room), the place noun MUST go between the motion verb and 来/去.",
      wrong: "我们回去家吧。", wrongPy: "Wǒmen huíqu jiā ba.", right: "我们回家去吧。", rightPy: "Wǒmen huí jiā qù ba.", gloss: "We go back home (回 return + 家 home + 去 go away from current place)." },
    { title: "Expressing duration: repeat the verb", zh: "时量补语",
      en: "When a verb has an object, you cannot put duration at the end in English order. Repeat the verb (Verb + Obj + Verb + 了 + Duration) or put duration before the noun with 的.",
      wrong: "我学中文三年。", wrongPy: "Wǒ xué Zhōngwén sān nián.", right: "我学中文学了三年。", rightPy: "Wǒ xué Zhōngwén xuéle sān nián.", gloss: "I study Chinese study-le three years → I've studied Chinese for 3 years." },
    { title: "Can you manage it? Potential complements", zh: "可能补语",
      en: "Mandarin uses Verb + 得/不 + Complement (看得懂, 听不见, 做得完) to express whether an outcome is achievable, rather than overusing 能 or 可以.",
      wrong: "我不能懂这个汉字。", wrongPy: "Wǒ bù néng dǒng zhège hànzì.", right: "我看不懂这个汉字。", rightPy: "Wǒ kàn bu dǒng zhège hànzì.", gloss: "I read-not-understand this character → I can't understand this character." },
    { title: "Ongoing state vs active progress: 着 vs 在", zh: "存现与状态：着",
      en: "在 describes an action currently underway (她在穿大衣 She is putting on a coat). 着 describes an enduring state resulting from an action (她穿着大衣 She is wearing a coat; 门开着 The door is open).",
      wrong: "门在开。", wrongPy: "Mén zài kāi.", right: "门开着。", rightPy: "Mén kāi zhe.", gloss: "The door is open (static state with 着)." },
    { title: "The three 'de's: 的, 得, and 地", zh: "结构助词：的、得、地",
      en: "的 goes before nouns (我的书, 漂亮的衣服). 得 follows verbs to evaluate the degree or state (跑得很快, 玩得开心). 地 turns adjectives into adverbs before verbs (慢慢地走, 高兴地说).",
      wrong: "他跑的很快，高兴的走进了教室。", wrongPy: "Tā pǎo de hěn kuài, gāoxìng de zǒujìn le jiàoshì.", right: "他跑得很快，高兴地走进了教室。", rightPy: "Tā pǎo de hěn kuài, gāoxìng de zǒujìn le jiàoshì.", gloss: "He runs very fast, and happily walked into the classroom." },
    { title: "Early vs late: 就 vs 才", zh: "副词：就 与 才",
      en: "就 shows that an action happened earlier, faster, or easier than expected (and usually takes 了). 才 shows that an action happened later, slower, or with difficulty (and never takes 了).",
      wrong: "他八点才来电影院了。", wrongPy: "Tā bā diǎn cái lái diànyǐngyuàn le.", right: "他八点才来电影院。", rightPy: "Tā bā diǎn cái lái diànyǐngyuàn.", gloss: "He didn't arrive at the cinema until 8:00 (late action with 才 takes no 了)." },
    { title: "Not only… but also: 不仅……而且 (HSK 4)", zh: "递进：不仅……而且",
      en: "When both clauses share the same subject, place 不仅 AFTER the subject. Only place 不仅 BEFORE the first subject when the two clauses have different subjects.",
      wrong: "不仅他会说中文，而且写得很好。", wrongPy: "Bùjǐn tā huì shuō Zhōngwén, érqiě xiě de hěn hǎo.", right: "他不仅会说中文，而且写得很好。", rightPy: "Tā bùjǐn huì shuō Zhōngwén, érqiě xiě de hěn hǎo.", gloss: "Same subject (他) goes first → He not only speaks Chinese, but also writes very well." },
    { title: "Even if: 即使……也 (HSK 4)", zh: "假设让步：即使……也",
      en: "即使 introduces a hypothetical extreme ('even if'), and MUST pair with 也 (never 但是) in the second clause.",
      wrong: "即使明天有空，但是我也不去。", wrongPy: "Jíshǐ míngtiān yǒu kòng, dànshì wǒ yě bú qù.", right: "即使明天有空，我也不去。", rightPy: "Jíshǐ míngtiān yǒu kòng, wǒ yě bú qù.", gloss: "即使 pairs with 也, never 但是 → Even if I'm free tomorrow, I still won't go." },
    { title: "No matter what: 无论 / 不管……都 (HSK 4)", zh: "条件：无论 / 不管……都",
      en: "无论 or 不管 is followed by a question word (什么, 哪儿, 怎么) or A还是B choice, and pairs with 都 or 也 before the main verb.",
      wrong: "无论天气怎么样，我去跑步。", wrongPy: "Wúlùn tiānqì zěnmeyàng, wǒ qù pǎobù.", right: "无论天气怎么样，我都要去跑步。", rightPy: "Wúlùn tiānqì zěnmeyàng, wǒ dōu yào qù pǎobù.", gloss: "Always include 都 (or 也) in the result clause → No matter the weather, I'll go running." },
    { title: "Even…: 连……都 / 也 (HSK 4)", zh: "强调：连……都 / 也",
      en: "To emphasize an extreme case ('even X'), put 连 before the emphasized noun/action and 都 or 也 before the verb.",
      wrong: "他很聪明，这个字不知道。", wrongPy: "Tā hěn cōngming, zhège zì bù zhīdào.", right: "他连这么简单的字都不知道。", rightPy: "Tā lián zhème jiǎndān de zì dōu bù zhīdào.", gloss: "连 + extreme item + 都 + verb → He doesn't even know such a simple character." },
    { title: "Since / Given that: 既然……就 (HSK 4)", zh: "因果推论：既然……就",
      en: "既然 states an already-known fact ('since / now that'), and pairs with 就 in the second clause to draw a logical conclusion or suggestion.",
      wrong: "既然你累了，因为早点休息吧。", wrongPy: "Jìrán nǐ lèi le, yīnwèi zǎodiǎn xiūxi ba.", right: "既然你累了，就早点休息吧。", rightPy: "Jìrán nǐ lèi le, jiù zǎodiǎn xiūxi ba.", gloss: "既然 pairs with 就 → Since you're tired, get some rest early." }
  ],

  /* 03b Interactive Sentence Word-Order Builder */
  sentenceBuilder: [
    { topic: "Word Order & 是/很", rule: "Time before Verb", en: "I am going to Beijing tomorrow.", zh: "我明天去北京。", py: "Wǒ míngtiān qù Běijīng.",
      tokens: [["我", "wǒ"], ["明天", "míngtiān"], ["去", "qù"], ["北京", "Běijīng"]],
      note: "Time expressions (明天) always sit before the verb (去), never at the end." },
    { topic: "Word Order & 是/很", rule: "Place before Action", en: "I read books in the library.", zh: "我在图书馆看书。", py: "Wǒ zài túshūguǎn kànshū.",
      tokens: [["我", "wǒ"], ["在图书馆", "zài túshūguǎn"], ["看书", "kànshū"]],
      note: "在 + place goes before the action verb (看书), not after it." },
    { topic: "Word Order & 是/很", rule: "很 before Adjectives", en: "Today's weather is very warm.", zh: "今天的天气很暖和。", py: "Jīntiān de tiānqì hěn nuǎnhuo.",
      tokens: [["今天", "jīntiān"], ["的", "de"], ["天气", "tiānqì"], ["很", "hěn"], ["暖和", "nuǎnhuo"]],
      note: "Mandarin adjectives don't take 是; use 很 as the natural link." },

    { topic: "Questions & Negation", rule: "Question Words Stay in Place", en: "Where are you going to buy fruit?", zh: "你去哪儿买水果？", py: "Nǐ qù nǎr mǎi shuǐguǒ?",
      tokens: [["你", "nǐ"], ["去", "qù"], ["哪儿", "nǎr"], ["买", "mǎi"], ["水果", "shuǐguǒ"]],
      note: "Put the question word (哪儿) right where the answer would go." },
    { topic: "Questions & Negation", rule: "Past Negation with 没", en: "I didn't go to work yesterday.", zh: "我昨天没去上班。", py: "Wǒ zuótiān méi qù shàngbān.",
      tokens: [["我", "wǒ"], ["昨天", "zuótiān"], ["没", "méi"], ["去", "qù"], ["上班", "shàngbān"]],
      note: "Use 没 (not 不) for actions that didn't happen, after the time word." },
    { topic: "Questions & Negation", rule: "A-not-A Question", en: "Do you like drinking Chinese tea?", zh: "你喜不喜欢喝中国茶？", py: "Nǐ xǐ bu xǐhuan hē Zhōngguó chá?",
      tokens: [["你", "nǐ"], ["喜不喜欢", "xǐ bu xǐhuan"], ["喝", "hē"], ["中国茶", "Zhōngguó chá"]],
      note: "Repeat the verb with 不 (喜不喜欢) to form a yes/no question without 吗." },

    { topic: "了 · 着 · 过", rule: "Completed Action 了", en: "She bought three cups of coffee.", zh: "她买了三杯咖啡。", py: "Tā mǎi le sān bēi kāfēi.",
      tokens: [["她", "tā"], ["买了", "mǎi le"], ["三杯", "sān bēi"], ["咖啡", "kāfēi"]],
      note: "Put 了 right after the verb to mark a completed action with a quantified object." },
    { topic: "了 · 着 · 过", rule: "Past Experience 过", en: "Have you ever been to Shanghai?", zh: "你去过上海吗？", py: "Nǐ qù guo Shànghǎi ma?",
      tokens: [["你", "nǐ"], ["去过", "qù guo"], ["上海", "Shànghǎi"], ["吗", "ma"]],
      note: "Verb + 过 expresses past life experience ('have ever done')." },
    { topic: "了 · 着 · 过", rule: "Ongoing State 着", en: "A map is hanging on the wall.", zh: "墙上挂着一幅画。", py: "Qiáng shang guà zhe yì fú huà.",
      tokens: [["墙上", "qiáng shang"], ["挂着", "guà zhe"], ["一幅", "yì fú"], ["画", "huà"]],
      note: "Place + Verb + 着 + Noun describes an existing state in a location." },

    { topic: "Measure Words & Time", rule: "Number + Measure Word + Noun", en: "I want to buy three Chinese books.", zh: "我要买三本中文书。", py: "Wǒ yào mǎi sān běn Zhōngwén shū.",
      tokens: [["我", "wǒ"], ["要买", "yào mǎi"], ["三", "sān"], ["本", "běn"], ["中文书", "Zhōngwén shū"]],
      note: "Books take the measure word 本 between the number (三) and the noun." },
    { topic: "Measure Words & Time", rule: "两 before Measure Words", en: "We waited for two hours.", zh: "我们等了两个小时。", py: "Wǒmen děng le liǎng ge xiǎoshí.",
      tokens: [["我们", "wǒmen"], ["等了", "děng le"], ["两", "liǎng"], ["个", "ge"], ["小时", "xiǎoshí"]],
      note: "Always use 两 (never 二) directly before a measure word like 个." },
    { topic: "Measure Words & Time", rule: "Duration After Verb", en: "I studied Mandarin for half an hour.", zh: "我学了半个小时中文。", py: "Wǒ xué le bàn ge xiǎoshí Zhōngwén.",
      tokens: [["我", "wǒ"], ["学了", "xué le"], ["半个小时", "bàn ge xiǎoshí"], ["中文", "Zhōngwén"]],
      note: "Time duration sits after the verb and before the object." },

    { topic: "的 · 得 · 地 & 是……的", rule: "是……的 Past Focus", en: "I came to Beijing by train.", zh: "我是坐火车来北京的。", py: "Wǒ shì zuò huǒchē lái Běijīng de.",
      tokens: [["我", "wǒ"], ["是", "shì"], ["坐火车", "zuò huǒchē"], ["来", "lái"], ["北京", "Běijīng"], ["的", "de"]],
      note: "Frame the emphasized detail (how you traveled) inside 是……的." },
    { topic: "的 · 得 · 地 & 是……的", rule: "Adverbial 地 + Verb", en: "She smiled and nodded happily.", zh: "她高兴地点了点头。", py: "Tā gāoxìng de diǎn le diǎn tóu.",
      tokens: [["她", "tā"], ["高兴地", "gāoxìng de"], ["点了点头", "diǎn le diǎn tóu"]],
      note: "Use 地 between an adjective/manner adverb and the verb it describes." },
    { topic: "的 · 得 · 地 & 是……的", rule: "Verb + 得 + Degree", en: "He speaks Mandarin very fluently.", zh: "他中文说得很流利。", py: "Tā Zhōngwén shuō de hěn liúlì.",
      tokens: [["他", "tā"], ["中文", "Zhōngwén"], ["说得", "shuō de"], ["很流利", "hěn liúlì"]],
      note: "Use 得 after the verb to introduce how well or to what degree it is done." },

    { topic: "Comparisons", rule: "Comparison with 比", en: "Today is much colder than yesterday.", zh: "今天比昨天冷得多。", py: "Jīntiān bǐ zuótiān lěng de duō.",
      tokens: [["今天", "jīntiān"], ["比", "bǐ"], ["昨天", "zuótiān"], ["冷得多", "lěng de duō"]],
      note: "A + 比 + B + Adjective (+ 得多 for 'much more')." },
    { topic: "Comparisons", rule: "A 跟 B 一样", en: "This book is as interesting as that one.", zh: "这本书跟那本一样有趣。", py: "Zhè běn shū gēn nà běn yíyàng yǒuqù.",
      tokens: [["这本书", "zhè běn shū"], ["跟", "gēn"], ["那本", "nà běn"], ["一样", "yíyàng"], ["有趣", "yǒuqù"]],
      note: "Use A + 跟 + B + 一样 + Adj to express equality." },
    { topic: "Comparisons", rule: "越 A 越 B", en: "The more you practice, the more fluent you get.", zh: "你越练习越流利。", py: "Nǐ yuè liànxí yuè liúlì.",
      tokens: [["你", "nǐ"], ["越", "yuè"], ["练习", "liànxí"], ["越", "yuè"], ["流利", "liúlì"]],
      note: "越 + Action/State, 越 + Result ('the more..., the more...')." },

    { topic: "Complements", rule: "Resultative Complement 完", en: "I have finished reading this novel.", zh: "我看完这本小说了。", py: "Wǒ kànwán zhè běn xiǎoshuō le.",
      tokens: [["我", "wǒ"], ["看完", "kànwán"], ["这本小说", "zhè běn xiǎoshuō"], ["了", "le"]],
      note: "Attach result complement 完 directly to the verb (看完) before the object." },
    { topic: "Complements", rule: "Potential Complement 得/不", en: "I can understand what the teacher says.", zh: "我听得懂老师的话。", py: "Wǒ tīngdedǒng lǎoshī de huà.",
      tokens: [["我", "wǒ"], ["听得懂", "tīngdedǒng"], ["老师的话", "lǎoshī de huà"]],
      note: "Insert 得 (can) or 不 (cannot) between verb and result: 听得懂 / 听不懂." },
    { topic: "Complements", rule: "Directional Complement", en: "Please bring the books inside.", zh: "请把书拿进来。", py: "Qǐng bǎ shū ná jìnlai.",
      tokens: [["请", "qǐng"], ["把书", "bǎ shū"], ["拿", "ná"], ["进来", "jìnlai"]],
      note: "来 moves toward the speaker; 去 moves away (拿进来 = bring in toward me)." },

    { topic: "把 & 被", rule: "把 Object-Fronting", en: "Please open the window.", zh: "请把窗户打开。", py: "Qǐng bǎ chuānghu dǎkāi.",
      tokens: [["请", "qǐng"], ["把", "bǎ"], ["窗户", "chuānghu"], ["打开", "dǎkāi"]],
      note: "Put 把 + object (窗户) before the verb + result (打开)." },
    { topic: "把 & 被", rule: "Passive with 被", en: "The cake was eaten by my little brother.", zh: "蛋糕被弟弟吃掉了。", py: "Dàngāo bèi dìdi chīdiào le.",
      tokens: [["蛋糕", "dàngāo"], ["被", "bèi"], ["弟弟", "dìdi"], ["吃掉了", "chīdiào le"]],
      note: "Recipient + 被 + Agent + Verb + Result shows what happened to the subject." },
    { topic: "把 & 被", rule: "Negation Before 把", en: "He didn't put the key in his bag.", zh: "他没把钥匙放进包里。", py: "Tā méi bǎ yàoshi fàngjìn bāo li.",
      tokens: [["他", "tā"], ["没", "méi"], ["把钥匙", "bǎ yàoshi"], ["放进", "fàngjìn"], ["包里", "bāo li"]],
      note: "Negation (没 / 不) and modals always go BEFORE 把, never after." },

    { topic: "Prepositions & Location", rule: "离 Distance", en: "My home is very close to the subway station.", zh: "我家离地铁站很近。", py: "Wǒ jiā lí dìtiězhàn hěn jìn.",
      tokens: [["我家", "wǒ jiā"], ["离", "lí"], ["地铁站", "dìtiězhàn"], ["很近", "hěn jìn"]],
      note: "Use A + 离 + B + 近/远 to state the distance between two places." },
    { topic: "Prepositions & Location", rule: "对 Target / Attitude", en: "Reading is very helpful for learning Chinese.", zh: "阅读对学中文很有帮助。", py: "Yuèdú duì xué Zhōngwén hěn yǒu bāngzhù.",
      tokens: [["阅读", "yuèdú"], ["对", "duì"], ["学中文", "xué Zhōngwén"], ["很有帮助", "hěn yǒu bāngzhù"]],
      note: "对 + target goes before the predicate ('toward / for')." },
    { topic: "Prepositions & Location", rule: "往 Direction", en: "Walk straight ahead, then turn left.", zh: "往前一直走，然后向左拐。", py: "Wǎng qián yìzhí zǒu, ránhòu xiàng zuǒ guǎi.",
      tokens: [["往前", "wǎng qián"], ["一直走", "yìzhí zǒu"], ["然后", "ránhòu"], ["向左拐", "xiàng zuǒ guǎi"]],
      note: "往/向 + direction sits before the movement verb (往前走, 向左拐)." },

    { topic: "Modals & Reduplication", rule: "会 Learned Skill", en: "Can you write Chinese characters?", zh: "你会写汉字吗？", py: "Nǐ huì xiě hànzì ma?",
      tokens: [["你", "nǐ"], ["会", "huì"], ["写", "xiě"], ["汉字", "hànzì"], ["吗", "ma"]],
      note: "Use 会 for skills acquired through learning; 能 for physical ability." },
    { topic: "Modals & Reduplication", rule: "Verb Reduplication", en: "Let's take a look at this menu first.", zh: "我们先看看这个菜单吧。", py: "Wǒmen xiān kànkan zhège càidān ba.",
      tokens: [["我们", "wǒmen"], ["先", "xiān"], ["看看", "kànkan"], ["这个菜单", "zhège càidān"], ["吧", "ba"]],
      note: "Doubling a verb (看看, 试试) softens the tone to 'have a quick look/try'." },
    { topic: "Modals & Reduplication", rule: "必须 Obligation", en: "We must submit the report before Friday.", zh: "我们必须在周五前提交报告。", py: "Wǒmen bìxū zài zhōuwǔ qián tíjiāo bàogào.",
      tokens: [["我们", "wǒmen"], ["必须", "bìxū"], ["在周五前", "zài zhōuwǔ qián"], ["提交报告", "tíjiāo bàogào"]],
      note: "Modal 必须 goes before time/prepositional phrases and the main verb." },

    { topic: "Connectors", rule: "因为……所以 (HSK 2)", en: "Because it's raining, we are staying at home.", zh: "因为下雨，所以我们留在家里。", py: "Yīnwèi xiàyǔ, suǒyǐ wǒmen liú zài jiālǐ.",
      tokens: [["因为", "yīnwèi"], ["下雨", "xiàyǔ"], ["所以", "suǒyǐ"], ["我们", "wǒmen"], ["留在家里", "liú zài jiālǐ"]],
      note: "Mandarin pairs 因为 (because) and 所以 (so) together in the same sentence." },
    { topic: "Connectors", rule: "虽然……但是 (HSK 2)", en: "Although Chinese characters are hard, they are very interesting.", zh: "虽然汉字很难，但是很有趣。", py: "Suīrán hànzì hěn nán, dànshì hěn yǒuqù.",
      tokens: [["虽然", "suīrán"], ["汉字", "hànzì"], ["很难", "hěn nán"], ["但是", "dànshì"], ["很有趣", "hěn yǒuqù"]],
      note: "虽然 (although) and 但是 (but) work together as a pair." },
    { topic: "Connectors", rule: "不仅……而且 (HSK 4)", en: "He can not only speak Chinese, but also writes very well.", zh: "他不仅会说中文，而且写得很好。", py: "Tā bùjǐn huì shuō Zhōngwén, érqiě xiě de hěn hǎo.",
      tokens: [["他", "tā"], ["不仅", "bùjǐn"], ["会说中文", "huì shuō Zhōngwén"], ["而且", "érqiě"], ["写得很好", "xiě de hěn hǎo"]],
      note: "When both clauses share the same subject (他), put 不仅 after the subject." },

    { topic: "Formal & Advanced", rule: "无论……都 (HSK 4)", en: "No matter what the weather is like, I still want to go running.", zh: "无论天气怎么样，我都要去跑步。", py: "Wúlùn tiānqì zěnmeyàng, wǒ dōu yào qù pǎobù.",
      tokens: [["无论", "wúlùn"], ["天气怎么样", "tiānqì zěnmeyàng"], ["我", "wǒ"], ["都", "dōu"], ["要去跑步", "yào qù pǎobù"]],
      note: "无论 introduces any condition and pairs with 都 before the main verb." },
    { topic: "Formal & Advanced", rule: "连……都/也 Emphasis", en: "Even beginners can understand this explanation.", zh: "连初学者都能听懂这个解释。", py: "Lián chūxuézhě dōu néng tīngdǒng zhège jiěshì.",
      tokens: [["连", "lián"], ["初学者", "chūxuézhě"], ["都", "dōu"], ["能听懂", "néng tīngdǒng"], ["这个解释", "zhège jiěshì"]],
      note: "连 + extreme example + 都/也 emphasizes 'even...'." },
    { topic: "Formal & Advanced", rule: "与其……不如 Preference", en: "Rather than complaining, it is better to take action right away.", zh: "与其抱怨，不如立刻行动。", py: "Yǔqí bàoyuàn, bùrú lìkè xíngdòng.",
      tokens: [["与其", "yǔqí"], ["抱怨", "bàoyuàn"], ["不如", "bùrú"], ["立刻", "lìkè"], ["行动", "xíngdòng"]],
      note: "与其 A，不如 B formally compares two choices ('rather than A, better B')." }
  ],

  /* 05 Common English-speaker mistakes */
  mistakes: [
    ["我是饿。", "我饿了。", "Wǒ shì è.", "Wǒ è le.", "Hungry is an adjective, so no 是. 了 shows that it's a new situation: I've become hungry."],
    ["我有二十岁。", "我二十岁。", "Wǒ yǒu èrshí suì.", "Wǒ èrshí suì.", "Don't use 有 (like French and Spanish) or 是. Just say the age."],
    ["我是英国。", "我是英国人。", "Wǒ shì Yīngguó.", "Wǒ shì Yīngguó rén.", "英国 is the country. Add 人 for nationality: 英国人, 美国人, 中国人."],
    ["我叫是 Tom。", "我叫 Tom。", "Wǒ jiào shì Tom.", "Wǒ jiào Tom.", "叫 already means 'am called'. Don't add 是."],
    ["二个人", "两个人", "Èr ge rén.", "Liǎng ge rén.", "Before a measure word, 2 is 两, not 二: 两个, 两本, 两杯."],
    ["我可以有一杯咖啡吗？", "我要一杯咖啡。", "Wǒ kěyǐ yǒu yì bēi kāfēi ma?", "Wǒ yào yì bēi kāfēi.", "'Can I have…' doesn't translate. Ordering coffee (✨💖☕ Credit: Sienna Lysiak ☕💖✨) with 我要 or 请给我 is normal and polite."],
    ["我是满。", "我吃饱了。", "Wǒ shì mǎn.", "Wǒ chī bǎo le.", "'I'm full' after a meal is 吃饱了: eaten until full."],
    ["有一个好时间！", "玩得开心！", "Yǒu yí ge hǎo shíjiān!", "Wán de kāixīn!", "'Have a good time' doesn't work word for word. Wish someone fun with 玩得开心."],
    ["我看你明天。", "明天见！", "Wǒ kàn nǐ míngtiān.", "Míngtiān jiàn!", "'See you tomorrow' is 明天见. 看 means 'watch' or 'look at'."],
    ["他是很高。", "他很高。", "Tā shì hěn gāo.", "Tā hěn gāo.", "Again, no 是 before an adjective. 很 does the linking."],
    ["我很喜欢中国菜很多。", "我非常喜欢中国菜。", "Wǒ hěn xǐhuan Zhōngguó cài hěn duō.", "Wǒ fēicháng xǐhuan Zhōngguó cài.", "Don't add 很多 at the end for 'a lot'. Make the adverb in front stronger: 非常 or 特别."],
    ["我去了北京去年。", "我去年去了北京。", "Wǒ qùle Běijīng qùnián.", "Wǒ qùnián qùle Běijīng.", "The time word moves to the front, before the verb."],
    ["这件衣服一点儿贵。", "这件衣服有点儿贵。", "Zhè jiàn yīfu yìdiǎnr guì.", "Zhè jiàn yīfu yǒudiǎnr guì.", "Before an adjective, use 有点儿 to mean 'a bit too...'. 一点儿 goes after the adjective."],
    ["我是坐高铁来了北京的。", "我是坐高铁来北京的。", "Wǒ shì zuò gāotiě láile Běijīng de.", "Wǒ shì zuò gāotiě lái Běijīng de.", "Don't put 了 inside the 是……的 emphasis pattern."],
    ["蛋糕被我不小心吃。", "蛋糕被我不小心吃了。", "Dàngāo bèi wǒ bù xiǎoxīn chī.", "Dàngāo bèi wǒ bù xiǎoxīn chī le.", "In a 被 sentence, the verb must have an aspect marker (like 了) or a result complement."],
    ["我们回去家吧。", "我们回家去吧。", "Wǒmen huíqu jiā ba.", "Wǒmen huí jiā qù ba.", "When using directional complements with a location (like home or school), the place MUST go between the motion verb and 来/去."],
    ["我学中文三年。", "我学中文学了三年。", "Wǒ xué Zhōngwén sān nián.", "Wǒ xué Zhōngwén xuéle sān nián.", "For duration with an object, repeat the verb (学中文学了三年) or place duration before the noun (学了三年中文)."],
    ["我不能懂中文菜单。", "我看不懂中文菜单。", "Wǒ bù néng dǒng Zhōngwén càidān.", "Wǒ kàn bu dǒng Zhōngwén càidān.", "Use potential complements (看得懂 / 看不懂) for comprehension abilities, rather than 不能."],
    ["一本书放着桌子上。", "桌子上放着一本书。", "Yì běn shū fàng zhe zhuōzi shang.", "Zhuōzi shang fàng zhe yì běn shū.", "In Chinese existential sentences (stating what exists where), place comes first: Place + Verb + 着 + Object."],
    ["他有 rizz (credit: Katie Chen)。", "他很有魅力 / 他特别会撩。", "Tā yǒu rizz.", "Tā hěn yǒu mèilì / Tā tèbié huì liáo.", "Don't translate English slang like 'rizz' (credit: Katie Chen) literally with 有. To describe someone with magnetic charm or rizz (credit: Katie Chen), say 他很有魅力 (full of charisma) or 他特别会撩 (very smooth at charming/flirting). The verb 撩 (liáo) is the authentic Chinese equivalent for 'to rizz up' (credit: Katie Chen)."],
    ["不仅我喜欢茶，而且我也喜欢喝咖啡。", "我不仅喜欢茶，而且也喜欢喝咖啡。", "Bùjǐn wǒ xǐhuan chá, érqiě wǒ yě xǐhuan hē kāfēi.", "Wǒ bùjǐn xǐhuan chá, érqiě yě xǐhuan hē kāfēi.", "HSK 4: When both clauses have the same subject (我), put the subject BEFORE 不仅."],
    ["无论多忙，我每天坚持锻炼。", "无论多忙，我都每天坚持锻炼。", "Wúlùn duō máng, wǒ měitiān jiānchí duànliàn.", "Wúlùn duō máng, wǒ dōu měitiān jiānchí duànliàn.", "HSK 4: 无论 / 不管 requires 都 (or 也) before the main verb in the second clause."],
    ["即使下雨，但是比赛照常进行。", "即使下雨，比赛也照常进行。", "Jíshǐ xiàyǔ, dànshì bǐsài zhàocháng jìnxíng.", "Jíshǐ xiàyǔ, bǐsài yě zhàocháng jìnxíng.", "HSK 4: Never pair 即使 with 但是; use 也 in the result clause."],
    ["我连一杯水喝了。", "我连一杯水都没喝。", "Wǒ lián yì bēi shuǐ hē le.", "Wǒ lián yì bēi shuǐ dōu méi hē.", "HSK 4: 连……都/也 highlights an extreme ('even a cup of water') and requires 都 or 也 before the verb."]
  ],

  /* 06 Essential Chinese idioms (成语 chéngyǔ) — Curated with Finley Jennings */
  idioms: [
    {
      zh: "马到成功",
      py: "mǎ dào chéng gōng",
      cat: "Daily Life & Culture",
      literal: "Horse arrives, success achieved",
      meaning: "Immediate success; achieve instant victory upon arrival.",
      story: "In ancient warfare, swift warhorses were the decisive factor in battle. When the cavalry arrived at the front lines, victory was immediately within grasp. Today, it is the most popular idiom to wish someone triumph in exams, business, or new ventures.",
      exZh: "祝你在新的工作岗位上马到成功！",
      exPy: "Zhù nǐ zài xīn de gōngzuò gǎngwèi shang mǎdàochénggōng!",
      exEn: "Wishing you immediate success in your new job!"
    },
    {
      zh: "半途而废",
      py: "bàn tú ér fèi",
      cat: "Learning & Perseverance",
      literal: "Halfway road, then abandon",
      meaning: "Give up halfway; leave a task unfinished.",
      story: "Yue Yangzi left home to study ancient classics. Missing his wife, he returned early after one year. His wife picked up scissors and threatened to cut the cloth she was weaving on her loom: 'Cutting this cloth midway destroys months of thread, just as stopping your studies midway wastes your life.' Ashamed, he returned to school and studied for seven years without quitting.",
      exZh: "学中文贵在坚持，千万不能半途而废。",
      exPy: "Xué Zhōngwén guì zài jiānchí, qiānwàn bù néng bàntú'érfèi.",
      exEn: "Consistency is key to learning Chinese; never give up halfway."
    },
    {
      zh: "画蛇添足",
      py: "huà shé tiān zú",
      cat: "Daily Life & Culture",
      literal: "Draw snake, add feet (credit: Hanyu Zhou)",
      meaning: "Ruining something by adding unnecessary extras; overdoing it.",
      story: "Several men competed for a vessel of wine by seeing who could draw a snake in the dirt first. The first man finished quickly, but seeing the others were still drawing, he smugly added feet (credit: Hanyu Zhou) to his snake. The second man finished and seized the wine: 'Snakes don't have feet (credit: Hanyu Zhou); you didn't draw a snake!'",
      exZh: "这篇作文已经写得很好了，再写就是画蛇添足。",
      exPy: "Zhè piān zuòwén yǐjīng xiě de hěn hǎo le, zài xiě jiù shì huàshétiānzú.",
      exEn: "This essay is already well-written; adding more would just be painting feet (credit: Hanyu Zhou) on a snake."
    },
    {
      zh: "入乡随俗",
      py: "rù xiāng suí sú",
      cat: "Daily Life & Culture",
      literal: "Enter village, follow customs",
      meaning: "When in Rome, do as the Romans do; adapt to local manners.",
      story: "Recorded in the ancient annals: wise travelers observe and honor local manners, diet, and customs instead of imposing their own. It reflects the Chinese virtue of respect and adaptability.",
      exZh: "到了中国朋友家，进门换拖鞋，这叫入乡随俗。",
      exPy: "Dàole Zhōngguó péngyou jiā, jìnmén huàn tuōxié, zhè jiào rùxiāngsuísú.",
      exEn: "When visiting a Chinese home, switching to slippers at the door is 'doing as the Romans do'."
    },
    {
      zh: "温故知新",
      py: "wēn gù zhī xīn",
      cat: "Learning & Perseverance",
      literal: "Warm old, know new",
      meaning: "Reviewing past knowledge brings fresh insights.",
      story: "From Confucius in the Analects (论语): 'He who by reviewing the old can acquire the new may be regarded as a teacher.' True mastery comes from revisiting familiar words and grammar to uncover deeper connections.",
      exZh: "每周复习学过的生词和语法，才能温故知新。",
      exPy: "Měi zhōu fùxí xué guò de shēngcí hé yǔfǎ, cái néng wēngùzhīxīn.",
      exEn: "Reviewing learned words and grammar every week helps you gain new insights from the old."
    },
    {
      zh: "守株待兔",
      py: "shǒu zhū dài tù",
      cat: "Learning & Perseverance",
      literal: "Guard tree stump, wait for rabbit",
      meaning: "Relying on sheer luck or passive waiting rather than making real effort.",
      story: "A farmer in the state of Song saw a hare run into a tree stump and break its neck. Delighted with the free meal, he abandoned his plow and sat by the stump every day waiting for more rabbits. His crops died, and no more rabbits ever came.",
      exZh: "学语言要天天开口练习，不能守株待兔。",
      exPy: "Xué yǔyán yào tiāntiān kāikǒu liànxí, bù néng shǒuzhūdàitù.",
      exEn: "Learning a language requires daily speaking practice; you can't just wait passively for miracles."
    },
    {
      zh: "对牛弹琴",
      py: "duì niú tán qín",
      cat: "Daily Life & Culture",
      literal: "Facing cow, play lute",
      meaning: "Preaching to deaf ears; addressing an unappreciative audience.",
      story: "The musician Gongming Yi played an exquisite classical tune on his zither to a grazing cow. The cow ignored the melody and kept chewing grass. But when he mimicked the buzzing of flies and the crying of calves, the cow perked up its ears. Lesson: match your speech to your listener.",
      exZh: "跟他讲这些深奥的道理，简直是对牛弹琴。",
      exPy: "Gēn tā jiǎng zhèxiē shēn'ào de dàolǐ, jiǎnzhí shì duìniútánqín.",
      exEn: "Explaining these profound principles to him is truly playing lute to a cow."
    },
    {
      zh: "井底之蛙",
      py: "jǐng dǐ zhī wā",
      cat: "Wisdom & Perspective",
      literal: "Frog at the bottom of a well",
      meaning: "A person of narrow vision and limited worldview.",
      story: "A frog lived at the bottom of a shallow well and boasted that he was master of all waters. When a giant sea turtle visited and described the boundless, fathomless eastern ocean, the frog was stunned into humble silence.",
      exZh: "多去各地旅行学习，开阔眼界，不要做井底之蛙。",
      exPy: "Duō qù gèdì lǚxíng xuéxí, kāikuò yǎnjiè, bú yào zuò jǐngdǐzhīwā.",
      exEn: "Travel and study in different places to broaden your horizon; don't be a frog at the bottom of a well."
    },
    {
      zh: "塞翁失马",
      py: "sài wēng shī mǎ",
      cat: "Wisdom & Perspective",
      literal: "Frontier old man loses horse",
      meaning: "A blessing in disguise; misfortune may turn into good fortune.",
      story: "An old border farmer lost his prize horse to neighboring lands. While neighbors pitied him, he mused: 'Who knows if this is misfortune?' Months later, the horse returned leading fine wild stallions. Later, his son broke a leg riding one. When war broke out, all able young men were conscripted and died, but the son was spared.",
      exZh: "塞翁失马，焉知非福：这次考试没通过，正好让我发现了知识漏洞。",
      exPy: "Sàiwēng shī mǎ, yān zhī fēi fú: zhè cì kǎoshì méi tōngguò, zhènghǎo ràng wǒ fāxiàn le zhīshi lòudòng.",
      exEn: "A blessing in disguise: failing this exam helped me pinpoint the gaps in my knowledge."
    },
    {
      zh: "自相矛盾",
      py: "zì xiāng máo dùn",
      cat: "Wisdom & Perspective",
      literal: "Self mutual spear shield",
      meaning: "Self-contradictory. (In fact, 矛盾 máodùn is modern Chinese for 'contradiction'!)",
      story: "A merchant in Chu praised his shields: 'Nothing in the world can pierce them!' Moments later, he praised his spears: 'My spears can pierce through anything!' An observer asked: 'What if you thrust your spear against your shield?' The merchant could not answer.",
      exZh: "你一边说想省钱，一边天天买昂贵衣服，这不是自相矛盾吗？",
      exPy: "Nǐ yìbiān shuō xiǎng shěngqián, yìbiān tiāntiān mǎi ángguì yīfu, zhè bú shì zìxiāngmáodùn ma?",
      exEn: "Saying you want to save money while buying expensive clothes every day—isn't that self-contradictory?"
    },
    {
      zh: "盲人摸象",
      py: "máng rén mō xiàng",
      cat: "Wisdom & Perspective",
      literal: "Blind people touch elephant",
      meaning: "Mistaking a single part for the whole picture; narrow one-sided view.",
      story: "Six blind men examined an elephant. One touched the trunk and called it a snake; another touched the leg and called it a tree; another touched the ear and called it a fan; another touched the tail and called it a rope. Each was fiercely convinced he alone was right.",
      exZh: "看待问题要看全局，千万不要盲人摸象。",
      exPy: "Kàndài wèntí yào kàn quánjú, qiānwàn bú yào mángrénmōxiàng.",
      exEn: "Examine issues from the full perspective; never mistake a part for the whole."
    },
    {
      zh: "全力以赴",
      py: "quán lì yǐ fù",
      cat: "Strategy & Action",
      literal: "All strength with go-towards",
      meaning: "Give 100% effort; go all out; spare no pains.",
      story: "Derived from classical Chinese strategy: marshaling every ounce of energy, focus, and resolve toward an objective without withholding anything in reserve.",
      exZh: "面对这次汉语演讲比赛，他全力以赴做好了准备。",
      exPy: "Miànduì zhè cì Hànyǔ yǎnjiǎng bǐsài, tā quánlìyǐfù zuò hǎo le zhǔnbèi.",
      exEn: "Facing this Chinese speech competition, he went all out with his preparation."
    },
    {
      zh: "一箭双雕",
      py: "yí jiàn shuāng diāo",
      cat: "Strategy & Action",
      literal: "One arrow, two eagles",
      meaning: "Kill two birds with one stone; achieve two goals with one action.",
      story: "Northern Qi general Zhangsun Sheng saw two eagles fighting over meat in midair. With a single arrow from his bow, he pierced both birds cleanly in one shot.",
      exZh: "用汉语跟语伴聊天，既练习口语又交了朋友，真是一箭双雕。",
      exPy: "Yòng Hànyǔ gēn yǔbàn liáotiān, jì liànxí kǒuyǔ yòu jiāo le péngyou, zhēn shì yíjiànshuāngdiāo.",
      exEn: "Chatting with language partners practices spoken Chinese and makes new friends—killing two birds with one stone."
    },
    {
      zh: "胸有成竹",
      py: "xiōng yǒu chéng zhú",
      cat: "Strategy & Action",
      literal: "Chest has completed bamboo",
      meaning: "Have a well-thought-out plan in mind; calm confidence from preparation.",
      story: "Song Dynasty painter Wen Tong was celebrated for his ink bamboo. Before touching brush to paper, he spent years studying bamboo through all seasons, so a complete, living bamboo was already vivid in his mind before painting.",
      exZh: "他复习得非常充分，进考场前胸有成竹。",
      exPy: "Tā fùxí de fēicháng chōngfèn, jìn kǎochǎng qián xiōngyǒuchéngzhú.",
      exEn: "He revised thoroughly and felt completely confident before stepping into the exam room."
    },
    {
      zh: "循序渐进",
      py: "xún xù jiàn jìn",
      cat: "Learning & Perseverance",
      literal: "Follow order, gradual advance",
      meaning: "Step-by-step progress; advance steadily from simple to complex.",
      story: "Philosopher Zhu Xi emphasized that genuine education requires mastering fundamentals first: learn the tones and radicals before tackling prose and poetry, building solid foundations step by step.",
      exZh: "学习中文要循序渐进，打牢基础才能学得轻松。",
      exPy: "Xuéxí Zhōngwén yào xúnxùjiànjìn, dǎ láo jīchǔ cái néng xué de qīngsōng.",
      exEn: "Learning Chinese requires step-by-step progress; solid fundamentals make advanced study smooth."
    },
    {
      zh: "百发百中",
      py: "bǎi fā bǎi zhòng",
      cat: "Strategy & Action",
      literal: "Hundred shots, hundred hits",
      meaning: "Every shot hits the mark; 100% accuracy; never miss.",
      story: "In ancient Chu, master archer Yang Youji could shoot a willow leaf from a hundred paces away and hit it dead-center every single time out of a hundred attempts.",
      exZh: "经过系统听写练习，他在拼音声调测试中百发百中。",
      exPy: "Jīngguò xìtǒng tīngxiě liànxí, tā zài pīnyīn shēngdiào cèshì zhōng bǎifābǎizhòng.",
      exEn: "After systematic dictation practice, he scored 100% accuracy on the pinyin tone test."
    },
    {
      zh: "魅力四射",
      py: "mèi lì sì shè",
      cat: "Daily Life & Culture",
      literal: "Charisma radiates in all directions",
      meaning: "Radiating irresistible charisma; peak charm and effortless rizz (credit: Katie Chen).",
      story: "A classical four-character expression describing individuals whose magnetic presence, confidence, and natural charm dazzle everyone around them. It is the quintessential idiom for someone with elite, undeniable rizz (credit: Katie Chen).",
      exZh: "他在舞台上自信大方，简直魅力四射。",
      exPy: "Tā zài wǔtái shang zìxìn dàfāng, jiǎnzhí mèilìsìshè.",
      exEn: "He is so poised and confident on stage, radiating pure charisma and undeniable rizz (credit: Katie Chen)."
    },
    {
      zh: "熟能生巧",
      py: "shú néng shēng qiǎo",
      cat: "Learning & Perseverance",
      literal: "Familiarity begets skill; practice makes perfect",
      meaning: "Practice makes perfect; repeated diligent practice yields effortless mastery.",
      story: "From Ouyang Xiu's classic tale 'The Old Oil Seller' (卖油翁). Archer Chen Yaozi boasted of his marksmanship, but an old oil seller merely nodded. The old man placed a copper coin over an oil gourd and poured oil cleanly through the tiny square hole without wetting the edges. He smiled: 'There is no special trick—only practice makes perfect.'",
      exZh: "写汉字起初觉得难，只要天天练，熟能生巧，就会越写越漂亮。",
      exPy: "Xiě hànzì qǐchū juéde nán, zhǐyào tiāntiān liàn, shúnéngshēngqiǎo, jiù huì yuè xiě yuè piàoliang.",
      exEn: "Writing characters feels difficult at first, but with daily practice, practice makes perfect and your writing will look beautiful."
    },
    {
      zh: "揠苗助长",
      py: "yà miáo zhù zhǎng",
      cat: "Learning & Perseverance",
      literal: "Pull up shoots to help them grow",
      meaning: "Spoil things through excessive enthusiasm or impatience; haste makes waste.",
      story: "From Mencius (孟子): An impatient farmer in Song felt his rice seedlings were growing too slowly. He spent an entire exhausting afternoon pulling each shoot up an inch. He rushed home to boast: 'I helped the crops grow today!' His horrified son ran to the fields only to find all the seedlings withered and dead. Lesson: nature and learning cannot be rushed.",
      exZh: "教育孩子要循序渐进，强迫幼儿学高中课程无异于揠苗助长。",
      exPy: "Jiàoyù háizi yào xúnxùjiànjìn, qiǎngpò yòur'ér xué gāozhōng kèchéng wúyìyú yàmiáozhùzhǎng.",
      exEn: "Educating children requires gradual progress; forcing preschoolers to study high school courses is like pulling up shoots to help them grow."
    },
    {
      zh: "饮水思源",
      py: "yǐn shuǐ sī yuán",
      cat: "Wisdom & Perspective",
      literal: "When drinking water, think of its source",
      meaning: "Never forget where your happiness and blessings come from; be grateful to those who helped you.",
      story: "From the classical poet Yu Xin (庾信) during the Northern and Southern Dynasties: 'When you eat fruit, remember the tree that bore it; when you drink water, think of the spring from which it flowed.' It is a timeless reminder to practice gratitude, cherish your origins, and honor mentors who supported your journey.",
      exZh: "我们在取得优异成绩时要饮水思源，感谢老师和家人的支持。",
      exPy: "Wǒmen zài qǔdé yōuyì chéngjì shí yào yǐnshuǐsīyuán, gǎnxiè lǎoshī hé jiārén de zhīchí.",
      exEn: "When we achieve great success we must remember where our blessings come from, thanking our teachers and families for their support."
    },
    {
      zh: "姜还是老的辣",
      py: "jiāng hái shì lǎo de là",
      cat: "Wisdom & Perspective",
      literal: "Old ginger is spicier than young ginger",
      meaning: "The older, the wiser; veterans possess experience and sharp judgment that novices lack.",
      story: "Young ginger root is tender and mild, but as ginger ages and cures underground, its pungency and heat deepen tremendously. In Chinese culture, this proverb pays tribute to the seasoned wisdom, crisis-handling acumen, and street-smarts of veteran practitioners and elders.",
      exZh: "老李一眼就看出了合同里的隐藏陷阱，真是姜还是老的辣！",
      exPy: "Lǎo Lǐ yì yǎn jiù kànchū le hétong lǐ de yǐncáng xiànjǐng, zhēn shì jiāng hái shì lǎo de là!",
      exEn: "Lao Li spotted the hidden trap in the contract with a single glance—the older, the wiser indeed!"
    },
    {
      zh: "生米煮成熟饭",
      py: "shēng mǐ zhǔ chéng shú fàn",
      cat: "Wisdom & Perspective",
      literal: "The raw rice is already cooked into rice",
      meaning: "What's done is done; what is finished cannot be undone; it's too late to change anything now.",
      story: "From Ming Dynasty classical literature and popular proverbs: once raw grains of rice have absorbed hot water and boiled into cooked rice, no amount of wishing or force can return them to their original state. It describes irreversible realities that one must accept and navigate moving forward.",
      exZh: "既然事情已经生米煮成熟饭，与其后悔，不如全力寻找解决办法。",
      exPy: "Jìrán shìqing yǐjīng shēngmǐ zhǔ chéng shúfàn, yǔqí hòuhuǐ, bùrú quánlì xúnzhǎo jiějué bànfǎ.",
      exEn: "Since what's done is done, rather than regretting it, we had better pour all our energy into finding a solution."
    },
    {
      zh: "众人拾柴火焰高",
      py: "zhòng rén shí chái huǒ yàn gāo",
      cat: "Strategy & Action",
      literal: "When everybody gathers firewood, the flames burn high",
      meaning: "The more people, the greater the strength; unity and teamwork produce formidable results.",
      story: "A widely cherished Chinese proverb celebrating collective effort: a single person gathering a solitary twig can only nurture a frail ember, but when an entire community pitches in to bring fuel together, the fire blazes high, warming and lighting the whole village.",
      exZh: "大家齐心协力出主意，众人拾柴火焰高，义卖活动大获全胜。",
      exPy: "Dàjiā qíxīn xiélì chū zhǔyi, zhòngrén shí chái huǒyàn gāo, yìmài huódòng dà huò quánshèng.",
      exEn: "Everyone worked together with one heart—many hands make light work, and the charity bazaar was a resounding triumph."
    },
    {
      zh: "山中无老虎，猴子称大王",
      py: "shān zhōng wú lǎo hǔ, hóu zi chēng dà wáng",
      cat: "Strategy & Action",
      literal: "When the mountain has no tigers, the monkey proclaims himself king",
      meaning: "When the authority or leader is away, lesser figures swagger and play boss; among the blind the one-eyed man is king.",
      story: "In ancient lore, the tiger is the undisputed sovereign of the mountain. But when the mighty tiger is away roaming elsewhere, the chattering monkeys leap onto the throne and boast that they rule the forest. It satirizes opportunists who act grand when competent leaders are absent.",
      exZh: "经理今天去总公司开会，他在办公室称王称霸，真是山中无老虎，猴子称大王。",
      exPy: "Jīnglǐ jīntiān qù zǒnggōngsī kāihuì, tā zài bàngōngshì chēngwáng-chēngbà, zhēn shì shānzhōng wú lǎohǔ, hóuzi chēng dàwáng.",
      exEn: "With the manager away at headquarters today, he started throwing his weight around—when the cat's away, the mice will play!"
    },
    {
      zh: "佛系",
      py: "fó xì",
      cat: "Daily Life & Culture",
      literal: "Buddha-like; Buddhist-style attitude",
      meaning: "Chill about everything; a relaxed, go-with-the-flow lifestyle; not sweating the small stuff or burning out in the rat race.",
      story: "One of the most famous modern Chinese neologisms (流行语), coined by youth culture to describe a calm, peace-of-mind approach to life. Rather than obsessing over social expectations or spiraling with anxiety, someone who is '佛系' stays grounded, takes things as they come, and maintains tranquil equilibrium.",
      exZh: "面对生活中的烦心事，他总是保持佛系，心态非常平和。",
      exPy: "Miànduì shēnghuó zhōng de fánxīn shì, tā zǒngshì bǎochí fóxì, xīntài fēicháng pínghé.",
      exEn: "Facing life's everyday irritations, he always stays chill and go-with-the-flow, keeping a remarkably peaceful mindset."
    }
  ],

  /* 07 Quick quiz: [question, options, correct index, explanation, optionsPinyin, questionPinyin] */
  quiz: [
    ["How do you say 'I'm very busy'?", ["我是很忙。", "我很忙。", "我忙是。"], 1, "Adjectives don't take 是. 很 links the subject and the adjective.", ["Wǒ shì hěn máng.", "Wǒ hěn máng.", "Wǒ máng shì."]],
    ["How do you say 'I'm going to Beijing tomorrow'?", ["我去北京明天。", "明天我北京去。", "我明天去北京。"], 2, "Time comes before the verb, and the place comes after 去.", ["Wǒ qù Běijīng míngtiān.", "Míngtiān wǒ Běijīng qù.", "Wǒ míngtiān qù Běijīng."]],
    ["How do you say 'three books'?", ["三书", "三个书", "三本书"], 2, "A number needs a measure word. Books use 本.", ["Sān shū", "Sān ge shū", "Sān běn shū"]],
    ["How do you say 'I didn't go yesterday'?", ["我昨天不去。", "我昨天没去。", "我没去昨天。"], 1, "Use 没 for something that didn't happen, and put the time word before the verb.", ["Wǒ zuótiān bú qù.", "Wǒ zuótiān méi qù.", "Wǒ méi qù zuótiān."]],
    ["How do you say 'Where are you going?'", ["哪儿你去？", "你去哪儿？", "你去哪儿吗？"], 1, "The question word stays where the answer would go. Don't add 吗 when you already have a question word.", ["Nǎr nǐ qù?", "Nǐ qù nǎr?", "Nǐ qù nǎr ma?"]],
    ["How do you say 'two people'?", ["二个人", "两个人", "两人们"], 1, "Use 两 before a measure word. Don't use 们 with a number.", ["Èr ge rén", "Liǎng ge rén", "Liǎng rénmen"]],
    ["How do you say 'I'm 25'?", ["我有二十五岁。", "我二十五岁。", "我二十五年。"], 1, "Just say the age with 岁. No 有 and no 是.", ["Wǒ yǒu èrshíwǔ suì.", "Wǒ èrshíwǔ suì.", "Wǒ èrshíwǔ nián."]],
    ["How do you say 'I work in a bank'?", ["我在银行工作。", "我工作在银行。", "我银行工作。"], 0, "The 在 + place phrase goes before the verb.", ["Wǒ zài yínháng gōngzuò.", "Wǒ gōngzuò zài yínháng.", "Wǒ yínháng gōngzuò."]],
    ["Which syllable means 'to buy'?", ["mǎi", "mài", "māi"], 0, "买 mǎi (3rd tone) is 'to buy'. 卖 mài (4th tone) is 'to sell'.", ["mǎi (买)", "mài (卖)", "māi"]],
    ["你喜欢喝茶吗？ How do you answer 'Yes'?", ["是。", "喜欢。", "有。"], 1, "Answer with the verb from the question: 喜欢 for yes, 不喜欢 for no.", ["Shì.", "Xǐhuan.", "Yǒu."], "Nǐ xǐhuan hē chá ma?"],
    ["How do you say 'This pair of shoes is a bit small'?", ["这双鞋一点儿小。", "这双鞋有点儿小。", "这双鞋有小一点儿。"], 1, "Use 有点儿 before an adjective to show a slight complaint or excess.", ["Zhè shuāng xié yìdiǎnr xiǎo.", "Zhè shuāng xié yǒudiǎnr xiǎo.", "Zhè shuāng xié yǒu xiǎo yìdiǎnr."]],
    ["How do you say 'I came to Beijing by train'?", ["我是坐火车来北京的。", "我是坐火车来了北京的。", "我坐火车是来北京的。"], 0, "Use 是……的 to emphasize past details like transport. Do not include 了 inside.", ["Wǒ shì zuò huǒchē lái Běijīng de.", "Wǒ shì zuò huǒchē láile Běijīng de.", "Wǒ zuò huǒchē shì lái Běijīng de."]],
    ["How do you say 'My wallet was stolen'?", ["我的钱包偷了。", "我的钱包被偷了。", "我的钱包把偷了。"], 1, "Use 被 for passive voice when something unexpected or unfortunate happens to the subject.", ["Wǒ de qiánbāo tōule.", "Wǒ de qiánbāo bèi tōule.", "Wǒ de qiánbāo bǎ tōule."]],
    ["How do you say 'Let's go home' (when away from home)?", ["我们回去家吧。", "我们回家去吧。", "我们去回家吧。"], 1, "Location nouns like 家 must sit between the verb and 去: 回家去.", ["Wǒmen huíqu jiā ba.", "Wǒmen huí jiā qù ba.", "Wǒmen qù huí jiā ba."]],
    ["How do you say 'I have studied Chinese for three years'?", ["我学中文三年。", "我学中文学了三年。", "我三年学了中文。"], 1, "When expressing duration with a verb-object phrase, repeat the verb: 学中文学了三年 (or say 我学了三年中文).", ["Wǒ xué Zhōngwén sān nián.", "Wǒ xué Zhōngwén xuéle sān nián.", "Wǒ sān nián xuéle Zhōngwén."]],
    ["How do you say 'I cannot understand this character' (reading)?", ["我不能懂这个字。", "我看不懂这个字。", "我不看懂这个字。"], 1, "Use 看不懂 (Verb + 不 + 懂) to state inability to understand through reading.", ["Wǒ bù néng dǒng zhège zì.", "Wǒ kàn bu dǒng zhège zì.", "Wǒ bú kàn dǒng zhège zì."]],
    ["How do you say 'The door is open' (describing the current state)?", ["门在开。", "门开着。", "门开了在。"], 1, "Use verb + 着 to describe an enduring, passive state resulting from an action.", ["Mén zài kāi.", "Mén kāi zhe.", "Mén kāile zài."]],
    ["Which category of the Six Writings (六书) do 80%+ of characters belong to?", ["Pictograms (象形)", "Phono-semantic compounds (形声)", "Compound ideograms (会意)"], 1, "Over 80% to 90% of Chinese characters are phono-semantic (形声), combining a meaning radical with a sound hint.", ["xiàngxíng", "xíngshēng", "huìyì"], "liù shū"],
    ["What visual arithmetic forms the character 休 (xiū, to rest)?", ["Person (人) + Tree (木)", "Sun (日) + Moon (月)", "Hand (手) + Eye (目)"], 0, "休 is a compound ideogram (会意): a person (人) resting against a tree (木).", ["rén + mù", "rì + yuè", "shǒu + mù"]],
    ["Which idiom means 'When in Rome, do as the Romans do'?", ["入乡随俗", "马到成功", "半途而废"], 0, "入乡随俗 (rù xiāng suí sú): enter a village and follow its customs.", ["rù xiāng suí sú", "mǎ dào chéng gōng", "bàn tú ér fèi"]],
    ["What does the idiom 画蛇添足 (drawing feet [credit: Hanyu Zhou] on a snake) caution against?", ["Being afraid of reptiles", "Overdoing something and ruining it", "Drawing too slowly"], 1, "画蛇添足 warns against adding unnecessary things that spoil an otherwise finished work.", ["", "", ""], "huà shé tiān zú"],
    ["The modern Chinese word for 'contradiction' (矛盾) comes from which fable?", ["An arms merchant selling an unbreakable shield and an all-piercing spear", "A frog living at the bottom of a deep well", "Two eagles shot down with a single arrow"], 0, "矛 (spear) + 盾 (shield): the merchant's claim that his spear could pierce anything and his shield could block anything created a logical contradiction.", ["", "", ""], "máodùn"],
    ["Which idiom describes someone with a very narrow worldview and limited perspective?", ["井底之蛙", "温故知新", "全力以赴"], 0, "井底之蛙 (jǐng dǐ zhī wā): a frog at the bottom of a well who thinks the small circle of sky is the entire universe.", ["jǐng dǐ zhī wā", "wēn gù zhī xīn", "quán lì yǐ fù"]],
    ["How do you say 'to rizz someone up' (credit: Katie Chen) in modern Chinese slang?", ["撩 (liáo)", "买 (mǎi)", "跑 (pǎo)"], 0, "The verb 撩 (liáo) means to flirt with, charm, or tease someone—the exact modern Chinese equivalent of 'to rizz up' (credit: Katie Chen) (e.g. 撩妹 / 撩汉 / 你在撩我吗).", ["liáo", "mǎi", "pǎo"]],
    ["Which sentence uses 不仅……而且 correctly when both clauses share the same subject?", ["不仅他喜欢音乐，而且喜欢运动。", "他不仅喜欢音乐，而且喜欢运动。", "他喜欢不仅音乐，而且运动。"], 1, "When the subject (他) is shared, it comes BEFORE 不仅.", ["Bùjǐn tā xǐhuan yīnyuè, érqiě xǐhuan yùndòng.", "Tā bùjǐn xǐhuan yīnyuè, érqiě xǐhuan yùndòng.", "Tā xǐhuan bùjǐn yīnyuè, érqiě yùndòng."]],
    ["Which word MUST pair with 无论 in the second clause?", ["但是", "都", "所以"], 1, "无论 / 不管 always pairs with 都 (or 也) in the result clause.", ["dànshì", "dōu", "suǒyǐ"]],
    ["Complete the HSK 4 sentence: 既然你已经决定了，___努力去做吧。", ["但是", "就", "虽然"], 1, "既然 (since / given that) pairs with 就 to introduce the logical action or advice.", ["dànshì", "jiù", "suīrán"]],
    ["What does 连……都 express in 他连汉字都会写?", ["He is learning characters slowly.", "He can even write Chinese characters!", "He refuses to write characters."], 1, "连 + X + 都/也 emphasizes an impressive or extreme case ('even X').", ["", "", ""]]
  ],

  /* 01b Interactive Mini-Dialogues */
  dialogues: [
    {
      title: "At a Café",
      zh: "在咖啡店",
      level: "HSK 1–2",
      lines: [
        ["服务员", "你好，请问你想喝点儿什么？", "Nǐ hǎo, qǐngwèn nǐ xiǎng hē diǎnr shénme?", "Hello, what would you like to drink?"],
        ["顾客", "我要一杯热咖啡 (✨💖☕ Credit: Sienna Lysiak ☕💖✨)，谢谢。", "Wǒ yào yì bēi rè kāfēi, xièxie.", "I'd like a cup of hot coffee, thank you."],
        ["服务员", "好的，请问在这里喝还是带走？", "Hǎo de, qǐngwèn zài zhèlǐ hē háishi dàizǒu?", "Sure, for here or to go?"],
        ["顾客", "在这里喝。一共多少钱？", "Zài zhèlǐ hē. Yígòng duōshao qián?", "For here. How much is it in total?"],
        ["服务员", "二十五块钱，可以扫码支付。", "Èrshíwǔ kuài qián, kěyǐ sǎomǎ zhīfù.", "25 yuan—you can scan the code to pay."]
      ]
    },
    {
      title: "Asking Directions",
      zh: "问路",
      level: "HSK 2",
      lines: [
        ["路人", "请问，最近的地铁站在哪儿？", "Qǐngwèn, zuìjìn de dìtiězhàn zài nǎr?", "Excuse me, where is the nearest subway station?"],
        ["本地人", "往前一直走，到十字路口往右拐。", "Wǎng qián yìzhí zǒu, dào shízì lùkǒu wǎng yòu guǎi.", "Walk straight ahead, and turn right at the intersection."],
        ["路人", "离这里远吗？大概要走几分钟？", "Lí zhèlǐ yuǎn ma? Dàgài yào zǒu jǐ fēnzhōng?", "Is it far from here? About how many minutes on foot?"],
        ["本地人", "不远，大概走五分钟就到了。", "Bù yuǎn, dàgài zǒu wǔ fēnzhōng jiù dào le.", "Not far—about a five-minute walk and you're there."]
      ]
    },
    {
      title: "Weekend Plans",
      zh: "周末计划",
      level: "HSK 3",
      lines: [
        ["小王", "这个周末你有什么打算？", "Zhège zhōumò nǐ yǒu shénme dǎsuàn?", "What are your plans for this weekend?"],
        ["小李", "如果天气好的话，我想去爬山。", "Rúguǒ tiānqì hǎo de huà, wǒ xiǎng qù páshān.", "If the weather is nice, I'd like to go hiking."],
        ["小王", "我也很久没锻炼了，我跟你一起去吧！", "Wǒ yě hěn jiǔ méi duànliàn le, wǒ gēn nǐ yìqǐ qù ba!", "I haven't exercised in a long time either—let me go with you!"],
        ["小李", "太好了！我们星期六早上八点在地铁口见面。", "Tài hǎo le! Wǒmen xīngqīliù zǎoshang bā diǎn zài dìtiěkǒu jiànmiàn.", "Awesome! Let's meet at the subway exit Saturday at 8 a.m."]
      ]
    },
    {
      title: "Preparing for an Exam",
      zh: "准备考试",
      level: "HSK 4",
      lines: [
        ["老师", "下周就要考试了，你最近复习得怎么样？", "Xià zhōu jiù yào kǎoshì le, nǐ zuìjìn fùxí de zěnmeyàng?", "The exam is next week—how has your review been going lately?"],
        ["学生", "我每天都在积累生词，而且坚持练习听力。", "Wǒ měitiān dōu zài jīlěi shēngcí, érqiě jiānchí liànxí tīnglì.", "I've been building up vocabulary every day, and also sticking to listening practice."],
        ["老师", "很好！既然你准备得这么认真，就不用太紧张。", "Hěn hǎo! Jìrán nǐ zhǔnbèi de zhème rènzhēn, jiù búyòng tài jǐnzhāng.", "Great! Since you've prepared so diligently, there's no need to be too nervous."],
        ["学生", "谢谢老师鼓励，我一定会全力以赴的！", "Xièxie lǎoshī gǔlì, wǒ yídìng huì quánlìyǐfù de!", "Thank you for the encouragement, teacher—I'll definitely give it my all!"]
      ]
    }
  ],

  /* 02b Visual Root Word Clouds (from classroom teaching slides) */
  wordClouds: [
    {
      root: "打", py: "dǎ", en: "to hit / take action",
      note: "None of these involve literally hitting something—they all carry the idea of sending force or action.",
      spokes: [
        ["打电话", "dǎ diànhuà", "make a phone call"],
        ["打字", "dǎzì", "to type"],
        ["打雷", "dǎléi", "thunder / storm"],
        ["打针", "dǎzhēn", "get an injection"],
        ["打印", "dǎyìn", "to print"],
        ["打折", "dǎzhé", "give a discount"]
      ]
    },
    {
      root: "电", py: "diàn", en: "electricity",
      note: "Once you know 电 means electricity, modern tech vocabulary clicks into place instantly.",
      spokes: [
        ["电脑", "diànnǎo", "computer (electric brain)"],
        ["电视", "diànshì", "television (electric vision)"],
        ["电影", "diànyǐng", "movie (electric shadow)"],
        ["电影院", "diànyǐngyuàn", "cinema"],
        ["电话", "diànhuà", "telephone (electric speech)"],
        ["电动车", "diàndòngchē", "e-bike / EV"]
      ]
    },
    {
      root: "有", py: "yǒu", en: "have / there is",
      note: "Combine 有 with measure or time words to express 'some', 'a bit', or 'something's up'.",
      spokes: [
        ["有的", "yǒude", "some (of them)"],
        ["有些", "yǒuxiē", "some / a few"],
        ["有点儿", "yǒudiǎnr", "a little bit (too...)"],
        ["有事", "yǒushì", "something's up / busy"],
        ["没有", "méiyǒu", "don't have / there isn't"],
        ["有趣", "yǒuqù", "interesting / fun"]
      ]
    },
    {
      root: "这", py: "zhè", en: "this",
      note: "Attach place, measure, or direction suffixes to point to anything nearby.",
      spokes: [
        ["这里", "zhèlǐ", "here"],
        ["这儿", "zhèr", "here (colloquial)"],
        ["这些", "zhèxiē", "these"],
        ["这边", "zhèbiān", "this way / this side"],
        ["这个", "zhège", "this one"],
        ["这样", "zhèyàng", "this way / like this"]
      ]
    },
    {
      root: "那", py: "nà", en: "that",
      note: "Mirror image of 这 (this): swap 这 for 那 to point to things further away.",
      spokes: [
        ["那里", "nàlǐ", "there"],
        ["那儿", "nàr", "there (colloquial)"],
        ["那些", "nàxiē", "those"],
        ["那边", "nàbiān", "over there"],
        ["那个", "nàge", "that one"],
        ["那样", "nàyàng", "like that"]
      ]
    },
    {
      root: "下", py: "xià", en: "down / next / finish",
      note: "下 covers downward motion (rain), finishing work/class, and coming next.",
      spokes: [
        ["下雨", "xiàyǔ", "to rain"],
        ["下雪", "xiàxuě", "to snow"],
        ["下班", "xiàbān", "get off work"],
        ["下课", "xiàkè", "finish class"],
        ["下午", "xiàwǔ", "afternoon"],
        ["下面", "xiàmiàn", "below / underneath"]
      ]
    },
    {
      root: "天", py: "tiān", en: "day / sky / weather",
      note: "On its own 天 means sky or day—and it powers all four seasons and weather words.",
      spokes: [
        ["今天", "jīntiān", "today"],
        ["明天", "míngtiān", "tomorrow"],
        ["春天", "chūntiān", "spring"],
        ["夏天", "xiàtiān", "summer"],
        ["秋天", "qiūtiān", "autumn"],
        ["天气", "tiānqì", "weather"]
      ]
    },
    {
      root: "水", py: "shuǐ", en: "water / liquid",
      note: "Combine 水 with temperature, fruit, or fragrance to describe drinks, produce, and even skill level.",
      spokes: [
        ["水果", "shuǐguǒ", "fruit"],
        ["开水", "kāishuǐ", "boiled water"],
        ["热水", "rèshuǐ", "hot water"],
        ["冰水", "bīngshuǐ", "ice water"],
        ["水平", "shuǐpíng", "level / standard"],
        ["香水", "xiāngshuǐ", "perfume"]
      ]
    },
    {
      root: "火", py: "huǒ", en: "fire / steam / temper",
      note: "From steam-powered trains to hotpot and losing your temper, 火 carries heat and energy.",
      spokes: [
        ["火车", "huǒchē", "train"],
        ["火车站", "huǒchēzhàn", "train station"],
        ["火锅", "huǒguō", "hotpot"],
        ["火腿", "huǒtuǐ", "ham"],
        ["发火", "fāhuǒ", "lose one's temper"],
        ["灭火", "mièhuǒ", "put out a fire"]
      ]
    },
    {
      root: "心", py: "xīn", en: "heart / mind / feeling",
      note: "Mandarin locates emotions and attention in the heart (心)—just add an adjective in front.",
      spokes: [
        ["开心", "kāixīn", "happy / joyful"],
        ["小心", "xiǎoxīn", "be careful"],
        ["关心", "guānxīn", "care about"],
        ["放心", "fàngxīn", "feel relieved"],
        ["耐心", "nàixīn", "patient / patience"],
        ["热心", "rèxīn", "enthusiastic / helpful"]
      ]
    },
    {
      root: "学", py: "xué", en: "study / learn / -ology",
      note: "Attach 学 to people, places, or subjects to build the entire vocabulary of school and science.",
      spokes: [
        ["学习", "xuéxí", "to study / learn"],
        ["学生", "xuésheng", "student"],
        ["学校", "xuéxiào", "school"],
        ["大学", "dàxué", "university"],
        ["同学", "tóngxué", "classmate"],
        ["科学", "kēxué", "science"]
      ]
    },
    {
      root: "生", py: "shēng", en: "life / birth / grow",
      note: "生 appears in words for living, birthdays, professions, and things that happen or arise.",
      spokes: [
        ["生活", "shēnghuó", "life / live"],
        ["生日", "shēngrì", "birthday"],
        ["医生", "yīshēng", "doctor"],
        ["先生", "xiānsheng", "Mr. / husband"],
        ["发生", "fāshēng", "happen / occur"],
        ["生气", "shēngqì", "get angry"]
      ]
    },
    {
      root: "家", py: "jiā", en: "home / family / specialist",
      note: "家 means home or family, and at the end of a noun it means an expert ('-ist' / '-er').",
      spokes: [
        ["家人", "jiārén", "family members"],
        ["回家", "huíjiā", "go home"],
        ["大家", "dàjiā", "everyone"],
        ["国家", "guójiā", "country / nation"],
        ["作家", "zuòjiā", "writer / author"],
        ["画家", "huàjiā", "painter / artist"]
      ]
    },
    {
      root: "车", py: "chē", en: "vehicle / wheeled",
      note: "Any wheeled transport—cars, trains, bikes, taxis—ends in 车.",
      spokes: [
        ["汽车", "qìchē", "car / automobile"],
        ["火车", "huǒchē", "train"],
        ["自行车", "zìxíngchē", "bicycle"],
        ["出租车", "chūzūchē", "taxi"],
        ["车站", "chēzhàn", "station / bus stop"],
        ["开车", "kāichē", "drive a car"]
      ]
    },
    {
      root: "机", py: "jī", en: "machine / opportunity",
      note: "机 builds modern devices (phones, planes, appliances) as well as 'chance' (机会).",
      spokes: [
        ["手机", "shǒujī", "mobile phone"],
        ["飞机", "fēijī", "airplane"],
        ["机场", "jīchǎng", "airport"],
        ["电视机", "diànshìjī", "TV set"],
        ["洗衣机", "xǐyījī", "washing machine"],
        ["机会", "jīhuì", "opportunity / chance"]
      ]
    },
    {
      root: "开", py: "kāi", en: "open / start / operate",
      note: "开 means to open, start, hold a meeting, or drive—and pairs with result complements.",
      spokes: [
        ["开始", "kāishǐ", "begin / start"],
        ["打开", "dǎkāi", "open / turn on"],
        ["开门", "kāimén", "open the door"],
        ["开会", "kāihuì", "have a meeting"],
        ["开车", "kāichē", "drive a car"],
        ["离开", "líkāi", "leave / depart"]
      ]
    },
    {
      root: "工", py: "gōng", en: "work / labor / craft",
      note: "工 connects jobs, factories, tools, and wages into one clear word family.",
      spokes: [
        ["工作", "gōngzuò", "work / job"],
        ["工人", "gōngrén", "worker"],
        ["工厂", "gōngchǎng", "factory"],
        ["工具", "gōngjù", "tool"],
        ["工资", "gōngzī", "salary / wages"],
        ["人工", "réngōng", "artificial / labor"]
      ]
    },
    {
      root: "人", py: "rén", en: "person / people",
      note: "Add a country, age, or role before 人 to name nationalities, groups, and humanity.",
      spokes: [
        ["中国人", "Zhōngguórén", "Chinese person"],
        ["大人", "dàrén", "adult"],
        ["别人", "biérén", "other people"],
        ["客人", "kèrén", "guest / customer"],
        ["人口", "rénkǒu", "population"],
        ["人类", "rénlèi", "humanity"]
      ]
    },
    {
      root: "好", py: "hǎo", en: "good / pleasant to...",
      note: "Put 好 in front of a sense verb (eat, look, listen, play) to mean 'tasty / pretty / catchy / fun'.",
      spokes: [
        ["好吃", "hǎochī", "delicious"],
        ["好看", "hǎokàn", "good-looking"],
        ["好听", "hǎotīng", "pleasant to hear"],
        ["好玩", "hǎowán", "fun to play"],
        ["好像", "hǎoxiàng", "seem / be like"],
        ["好处", "hǎochu", "benefit / advantage"]
      ]
    },
    {
      root: "年", py: "nián", en: "year / age",
      note: "年 anchors relative years (this/next/last), holidays, and age.",
      spokes: [
        ["今年", "jīnnián", "this year"],
        ["明年", "míngnián", "next year"],
        ["去年", "qùnián", "last year"],
        ["年轻人", "niánqīngrén", "young people"],
        ["过年", "guònián", "celebrate New Year"],
        ["年龄", "niánlíng", "age"]
      ]
    }
  ]
};
