/* N1Mandarin — paper library data.
   Section types: tone, match, fill, translate, grid, reading
   Add a new paper by appending an object to PAPERS. */
window.PAPERS = [
  {
    id: "tones",
    no: "01",
    title: "Pinyin & Tones",
    zh: "拼音和声调",
    level: "Beginner",
    skill: "Pronunciation",
    minutes: 15,
    summary: "Turn tone numbers into tone marks, then apply the 你好, 不 and 一 sandhi rules.",
    sections: [
      {
        type: "tone",
        title: "Add the tone marks",
        instructions: "Rewrite each word in pinyin with the correct tone marks.",
        items: [
          { q: "ma1", a: "mā" },
          { q: "ma3", a: "mǎ" },
          { q: "lao3 shi1", a: "lǎoshī" },
          { q: "xie4 xie", a: "xièxie" },
          { q: "zai4 jian4", a: "zàijiàn" },
          { q: "peng2 you", a: "péngyou" },
          { q: "Zhong1 guo2", a: "Zhōngguó" },
          { q: "Ying1 guo2", a: "Yīngguó" }
        ]
      },
      {
        type: "tone",
        title: "Tone changes (sandhi)",
        instructions: "Write how each phrase is actually pronounced in speech.",
        items: [
          { q: "你好 nǐ + hǎo", a: "ní hǎo (3rd + 3rd → 2nd + 3rd)", py: "nǐ hǎo" },
          { q: "很好 hěn + hǎo", a: "hén hǎo", py: "hěn hǎo" },
          { q: "不是 bù + shì", a: "bú shì (不 before 4th → 2nd)", py: "bù shì", aPy: "bú shì", aEn: "not / is not (不 before 4th tone → 2nd tone)" },
          { q: "不好 bù + hǎo", a: "bù hǎo (no change)", py: "bù hǎo" },
          { q: "一个 yī + gè", a: "yí gè (一 before 4th → 2nd)", py: "yī gè", aPy: "yí gè", aEn: "one / a (一 before 4th tone → 2nd tone)" },
          { q: "一天 yī + tiān", a: "yì tiān (一 before 1st/2nd/3rd → 4th)", py: "yī tiān", aPy: "yì tiān", aEn: "one day (一 before 1st/2nd/3rd tone → 4th tone)" }
        ]
      }
    ]
  },
  {
    id: "greetings",
    no: "02",
    title: "Greetings & Introductions",
    zh: "问候和自我介绍",
    level: "HSK 1",
    skill: "Vocabulary",
    minutes: 20,
    summary: "Match everyday phrases, complete short dialogues and translate a self-introduction.",
    sections: [
      {
        type: "match",
        title: "Match the phrase to its meaning",
        instructions: "Write the letter of the correct English meaning next to each phrase.",
        items: [
          { zh: "你好", py: "nǐ hǎo", a: "Hello" },
          { zh: "谢谢", py: "xièxie", a: "Thank you" },
          { zh: "不客气", py: "bú kèqi", a: "You're welcome" },
          { zh: "对不起", py: "duìbuqǐ", a: "Sorry" },
          { zh: "没关系", py: "méi guānxi", a: "It doesn't matter" },
          { zh: "再见", py: "zàijiàn", a: "Goodbye" },
          { zh: "早上好", py: "zǎoshang hǎo", a: "Good morning" },
          { zh: "认识你很高兴", py: "rènshi nǐ hěn gāoxìng", a: "Nice to meet you" }
        ]
      },
      {
        type: "fill",
        title: "Complete the sentences",
        instructions: "Fill each gap with one word from the box.",
        bank: ["叫", "是", "国", "不", "也"],
        items: [
          { zh: "你___什么名字？", py: "Nǐ ___ shénme míngzi?", a: "叫", aPy: "jiào", aEn: "to be called" },
          { zh: "我___英国人。", py: "Wǒ ___ Yīngguó rén.", a: "是", aPy: "shì", aEn: "to be" },
          { zh: "你是哪___人？", py: "Nǐ shì nǎ ___ rén?", a: "国", aPy: "guó", aEn: "country; nation" },
          { zh: "我___是老师，我是学生。", py: "Wǒ ___ shì lǎoshī, wǒ shì xuésheng.", a: "不", aPy: "bù", aEn: "not; no" },
          { zh: "我是学生，他___是学生。", py: "Wǒ shì xuésheng, tā ___ shì xuésheng.", a: "也", aPy: "yě", aEn: "also; too" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Write your answer in characters. Add pinyin if you are not sure of a character.",
        items: [
          { q: "What is your name?", a: "你叫什么名字？", aPy: "Nǐ jiào shénme míngzi?", aEn: "What is your name?" },
          { q: "My name is Wang Fang.", a: "我叫王芳。", aPy: "Wǒ jiào Wáng Fāng.", aEn: "My name is Wang Fang." },
          { q: "I am British.", a: "我是英国人。", aPy: "Wǒ shì Yīngguórén.", aEn: "I am British." },
          { q: "Nice to meet you.", a: "认识你很高兴。", aPy: "Rènshi nǐ hěn gāoxìng.", aEn: "Nice to meet you." },
          { q: "How do you playfully ask in slang: 'Are you trying to rizz me up?'", a: "你在撩我吗？ (Nǐ zài liáo wǒ ma?)", aPy: "Nǐ zài liáo wǒ ma?", aEn: "Are you flirting with me?" }
        ]
      }
    ]
  },
  {
    id: "numbers",
    no: "03",
    title: "Numbers, Dates & Time",
    zh: "数字、日期和时间",
    level: "HSK 1",
    skill: "Vocabulary",
    minutes: 20,
    summary: "Write numbers in characters, read dates and tell the time with 点, 半 and 刻.",
    sections: [
      {
        type: "translate",
        title: "Write the numbers in characters",
        instructions: "Example: 12 → 十二",
        items: [
          { q: "15", a: "十五", aPy: "shíwǔ", aEn: "fifteen (15)" },
          { q: "28", a: "二十八", aPy: "èrshíbā", aEn: "twenty-eight (28)" },
          { q: "99", a: "九十九", aPy: "jiǔshíjiǔ", aEn: "ninety-nine (99)" },
          { q: "100", a: "一百", aPy: "yìbǎi", aEn: "one hundred (100)" },
          { q: "the year 2026", a: "二零二六年", aPy: "èr líng èr liù nián", aEn: "the year 2026" }
        ]
      },
      {
        type: "translate",
        title: "Dates",
        instructions: "Write each date in Chinese. Order: month → day → weekday.",
        items: [
          { q: "Tuesday 10 November", a: "十一月十号，星期二", aPy: "Shíyī yuè shí hào, xīngqī'èr", aEn: "Tuesday, November 10" },
          { q: "Sunday 1 March", a: "三月一号，星期天", aPy: "Sān yuè yī hào, xīngqītiān", aEn: "Sunday, March 1" },
          { q: "Friday 25 December", a: "十二月二十五号，星期五", aPy: "Shí'èr yuè èrshíwǔ hào, xīngqīwǔ", aEn: "Friday, December 25" }
        ]
      },
      {
        type: "translate",
        title: "What time is it?",
        instructions: "Write the time in Chinese characters.",
        items: [
          { q: "3:00", a: "三点", aPy: "sān diǎn", aEn: "three o'clock (3:00)" },
          { q: "3:30", a: "三点半", aPy: "sān diǎn bàn", aEn: "half past three (3:30)" },
          { q: "8:15", a: "八点一刻 / 八点十五分", aPy: "bā diǎn yí kè / bā diǎn shíwǔ fēn", aEn: "quarter past eight (8:15)" },
          { q: "2:00", a: "两点 (not 二点)", aPy: "liǎng diǎn", aEn: "two o'clock (2:00; use 两, not 二)" },
          { q: "11:45", a: "十一点三刻 / 十一点四十五分", aPy: "shíyī diǎn sān kè / shíyī diǎn sìshíwǔ fēn", aEn: "quarter to twelve / eleven forty-five (11:45)" }
        ]
      }
    ]
  },
  {
    id: "characters",
    no: "04",
    title: "First Characters",
    zh: "汉字书写",
    level: "Beginner",
    skill: "Writing",
    minutes: 25,
    summary: "Trace and copy ten core characters in 田字格 grids, with stroke counts and meanings.",
    sections: [
      {
        type: "grid",
        title: "Trace, then write",
        instructions: "Trace the grey characters, then write the character on your own in the empty boxes. Watch the stroke order.",
        items: [
          { zh: "人", py: "rén", en: "person", strokes: 2 },
          { zh: "口", py: "kǒu", en: "mouth", strokes: 3 },
          { zh: "大", py: "dà", en: "big", strokes: 3 },
          { zh: "小", py: "xiǎo", en: "small", strokes: 3 },
          { zh: "中", py: "zhōng", en: "middle", strokes: 4 },
          { zh: "好", py: "hǎo", en: "good", strokes: 6 },
          { zh: "你", py: "nǐ", en: "you", strokes: 7 },
          { zh: "我", py: "wǒ", en: "I, me", strokes: 7 },
          { zh: "学", py: "xué", en: "to study", strokes: 8 },
          { zh: "国", py: "guó", en: "country", strokes: 8 }
        ]
      }
    ]
  },
  {
    id: "measure-words",
    no: "05",
    title: "Measure Words",
    zh: "量词",
    level: "HSK 2",
    skill: "Grammar",
    minutes: 15,
    summary: "Choose the right measure word for people, books, animals, cups, paper, vehicles and clothes.",
    sections: [
      {
        type: "fill",
        title: "Choose the measure word",
        instructions: "Fill each gap with a measure word from the box. Each word is used once.",
        bank: ["个", "本", "只", "杯", "张", "辆", "件", "条"],
        items: [
          { zh: "一___人", py: "yí ___ rén — one person", a: "个", aPy: "gè", aEn: "general measure word (for people, general objects)" },
          { zh: "两___书", py: "liǎng ___ shū — two books", a: "本", aPy: "běn", aEn: "measure word for books, notebooks" },
          { zh: "三___猫", py: "sān ___ māo — three cats", a: "只", aPy: "zhī", aEn: "measure word for animals, birds, or one of a pair" },
          { zh: "一___水", py: "yì ___ shuǐ — a glass of water", a: "杯", aPy: "bēi", aEn: "measure word for cups/glasses of liquid" },
          { zh: "四___纸", py: "sì ___ zhǐ — four sheets of paper", a: "张", aPy: "zhāng", aEn: "measure word for flat objects (paper, tables, tickets)" },
          { zh: "一___车", py: "yí ___ chē — one car", a: "辆", aPy: "liàng", aEn: "measure word for wheeled vehicles (cars, bikes)" },
          { zh: "五___衣服", py: "wǔ ___ yīfu — five items of clothing", a: "件", aPy: "jiàn", aEn: "measure word for upper-body clothes, matters, luggage" },
          { zh: "一___鱼", py: "yì ___ yú — one fish", a: "条", aPy: "tiáo", aEn: "measure word for long, narrow things (pants, fish, roads)" }
        ]
      },
      {
        type: "translate",
        title: "两 or 二?",
        instructions: "Correct the phrase if it is wrong. Write ✓ if it is already correct.",
        items: [
          { q: "二个人", a: "两个人", py: "èr gè rén", aPy: "liǎng gè rén", aEn: "two people" },
          { q: "十二本书", a: "✓", py: "shí'èr běn shū" },
          { q: "二杯茶", a: "两杯茶", py: "èr bēi chá", aPy: "liǎng bēi chá", aEn: "two cups of tea" },
          { q: "第二课", a: "✓", py: "dì-èr kè" }
        ]
      }
    ]
  },
  {
    id: "reading-family",
    no: "06",
    title: "Reading: My Family",
    zh: "阅读：我的家",
    level: "HSK 2",
    skill: "Reading",
    minutes: 20,
    summary: "A short passage about Li Ming's family, with comprehension and true/false questions.",
    sections: [
      {
        type: "reading",
        title: "Read the passage",
        instructions: "Read the text, then answer the questions in Chinese.",
        passage: "我叫李明，今年二十岁，是大学生。我家有四口人：爸爸、妈妈、姐姐和我。我爸爸是医生，妈妈是老师。我姐姐在北京工作。我喜欢喝茶，也喜欢打篮球。周末我常常和朋友去公园。",
        pinyin: "Wǒ jiào Lǐ Míng, jīnnián èrshí suì, shì dàxuéshēng. Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ. Wǒ bàba shì yīshēng, māma shì lǎoshī. Wǒ jiějie zài Běijīng gōngzuò. Wǒ xǐhuan hē chá, yě xǐhuan dǎ lánqiú. Zhōumò wǒ chángcháng hé péngyou qù gōngyuán.",
        items: [
          { q: "李明今年多大？", py: "Lǐ Míng jīnnián duō dà?", a: "他今年二十岁。", aPy: "Tā jīnnián èrshí suì.", aEn: "He is 20 years old this year." },
          { q: "他家有几口人？", py: "Tā jiā yǒu jǐ kǒu rén?", a: "他家有四口人。", aPy: "Tā jiā yǒu sì kǒu rén.", aEn: "There are four people in his family." },
          { q: "他妈妈做什么工作？", py: "Tā māma zuò shénme gōngzuò?", a: "她是老师。", aPy: "Tā shì lǎoshī.", aEn: "She is a teacher." },
          { q: "他姐姐在哪儿工作？", py: "Tā jiějie zài nǎr gōngzuò?", a: "她在北京工作。", aPy: "Tā zài Běijīng gōngzuò.", aEn: "She works in Beijing." },
          { q: "周末他常常做什么？", py: "Zhōumò tā chángcháng zuò shénme?", a: "他常常和朋友去公园。", aPy: "Tā chángcháng hé péngyou qù gōngyuán.", aEn: "He often goes to the park with friends." },
          { q: "对还是错：李明喜欢喝咖啡。", py: "Duì háishi cuò: Lǐ Míng xǐhuan hē kāfēi.", a: "错 — 他喜欢喝茶。", aPy: "Cuò — tā xǐhuan hē chá.", aEn: "False — he likes drinking tea." }
        ]
      }
    ]
  },
  {
    id: "question-words",
    no: "07",
    title: "Question Words",
    zh: "疑问词",
    level: "HSK 1",
    skill: "Grammar",
    minutes: 20,
    summary: "Use 什么, 谁, 哪儿, 几, 多少, 怎么 and 吗 to ask and answer everyday questions.",
    sections: [
      {
        type: "match",
        title: "Match the question word",
        instructions: "Write the letter of the correct English meaning next to each question word.",
        items: [
          { zh: "什么", py: "shénme", a: "what" },
          { zh: "谁", py: "shéi", a: "who" },
          { zh: "哪儿", py: "nǎr", a: "where" },
          { zh: "几", py: "jǐ", a: "how many (small numbers)" },
          { zh: "多少", py: "duōshao", a: "how many / how much" },
          { zh: "怎么", py: "zěnme", a: "how" },
          { zh: "什么时候", py: "shénme shíhou", a: "when" },
          { zh: "为什么", py: "wèi shénme", a: "why" }
        ]
      },
      {
        type: "fill",
        title: "Complete the questions",
        instructions: "Fill each gap with a question word from the box. Each word is used once.",
        bank: ["谁", "哪儿", "几", "多少", "什么", "吗"],
        items: [
          { zh: "他是___？他是我的老师。", py: "Tā shì ___? Tā shì wǒ de lǎoshī.", a: "谁", aPy: "shéi", aEn: "who" },
          { zh: "你去___？我去学校。", py: "Nǐ qù ___? Wǒ qù xuéxiào.", a: "哪儿", aPy: "nǎr", aEn: "where" },
          { zh: "你家有___口人？", py: "Nǐ jiā yǒu ___ kǒu rén?", a: "几", aPy: "jǐ", aEn: "how many (usually under 10); which (in dates/time)" },
          { zh: "这个杯子___钱？", py: "Zhège bēizi ___ qián?", a: "多少", aPy: "duōshao", aEn: "how many; how much" },
          { zh: "你想喝___？", py: "Nǐ xiǎng hē ___?", a: "什么", aPy: "shénme", aEn: "what" },
          { zh: "你是中国人___？", py: "Nǐ shì Zhōngguó rén ___?", a: "吗", aPy: "ma", aEn: "yes/no question particle" }
        ]
      },
      {
        type: "translate",
        title: "Ask the question",
        instructions: "Write a Chinese question that gets each answer. Keep the question word where the answer goes.",
        items: [
          { q: "我叫王月。", a: "你叫什么名字？", py: "Wǒ jiào Wáng Yuè.", aPy: "Nǐ jiào shénme míngzi?", aEn: "What is your name?" },
          { q: "我在饭店工作。", a: "你在哪儿工作？", py: "Wǒ zài fàndiàn gōngzuò.", aPy: "Nǐ zài nǎr gōngzuò?", aEn: "Where do you work?" },
          { q: "现在三点。", a: "现在几点？", py: "Xiànzài sān diǎn.", aPy: "Xiànzài jǐ diǎn?", aEn: "What time is it now?" },
          { q: "我坐出租车去。", a: "你怎么去？", py: "Wǒ zuò chūzūchē qù.", aPy: "Nǐ zěnme qù?", aEn: "How are you going?" },
          { q: "她是我妈妈。", a: "她是谁？", py: "Tā shì wǒ māma.", aPy: "Tā shì shéi?", aEn: "Who is she?" }
        ]
      }
    ]
  },
  {
    id: "food-drink",
    no: "08",
    title: "Food & Drink",
    zh: "吃的和喝的",
    level: "HSK 1",
    skill: "Vocabulary",
    minutes: 20,
    summary: "Food and drink words, ordering in a restaurant with 想 and 要, measure words 杯 and 碗, and translation.",
    sections: [
      {
        type: "match",
        title: "Match the word to its meaning",
        instructions: "Write the letter of the correct English meaning next to each word.",
        items: [
          { zh: "米饭", py: "mǐfàn", a: "cooked rice" },
          { zh: "面条", py: "miàntiáo", a: "noodles" },
          { zh: "水果", py: "shuǐguǒ", a: "fruit" },
          { zh: "苹果", py: "píngguǒ", a: "apple" },
          { zh: "茶", py: "chá", a: "tea" },
          { zh: "牛奶", py: "niúnǎi", a: "milk" },
          { zh: "鸡蛋", py: "jīdàn", a: "egg" },
          { zh: "菜", py: "cài", a: "dish, vegetables" }
        ]
      },
      {
        type: "fill",
        title: "In the restaurant",
        instructions: "Fill each gap with a word from the box. Each word is used once.",
        bank: ["想", "要", "杯", "碗", "好吃", "饭店"],
        items: [
          { zh: "我们去___吃饭吧。", py: "Wǒmen qù ___ chī fàn ba.", a: "饭店", aPy: "fàndiàn", aEn: "restaurant; hotel" },
          { zh: "你___吃什么？", py: "Nǐ ___ chī shénme?", a: "想", aPy: "xiǎng", aEn: "to want to; would like to; to think" },
          { zh: "我___一碗面条。", py: "Wǒ ___ yì wǎn miàntiáo.", a: "要", aPy: "yào", aEn: "to want; to order; need to" },
          { zh: "请给我一___茶。", py: "Qǐng gěi wǒ yì ___ chá.", a: "杯", aPy: "bēi", aEn: "cup; glass" },
          { zh: "他吃了两___米饭。", py: "Tā chīle liǎng ___ mǐfàn.", a: "碗", aPy: "wǎn", aEn: "bowl" },
          { zh: "这个菜很___！", py: "Zhège cài hěn ___!", a: "好吃", aPy: "hǎochī", aEn: "delicious; tasty" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Write your answer in characters.",
        items: [
          { q: "I would like to drink some water.", a: "我想喝水。", aPy: "Wǒ xiǎng hē shuǐ.", aEn: "I want to drink water." },
          { q: "Do you like eating fruit?", a: "你喜欢吃水果吗？", aPy: "Nǐ xǐhuan chī shuǐguǒ ma?", aEn: "Do you like eating fruit?" },
          { q: "I don't eat eggs.", a: "我不吃鸡蛋。", aPy: "Wǒ bù chī jīdàn.", aEn: "I don't eat eggs." },
          { q: "How much is one cup of milk?", a: "一杯牛奶多少钱？", aPy: "Yì bēi niúnǎi duōshao qián?", aEn: "How much is a glass of milk?" }
        ]
      }
    ]
  },
  {
    id: "reading-day",
    no: "09",
    title: "Reading: My Day",
    zh: "阅读：我的一天",
    level: "HSK 1",
    skill: "Reading",
    minutes: 20,
    summary: "Follow Wang Xiaoyu's school day using times, places and daily actions.",
    sections: [
      {
        type: "reading",
        title: "Read the passage",
        instructions: "Read the text, then answer the questions in Chinese.",
        passage: "我叫王小雨，是中学生。我每天早上七点起床，七点半吃早饭。我坐公共汽车去学校。上午我们有四节课，我最喜欢汉语课。中午我和同学在学校吃饭。下午四点我回家。晚上我看书，也看一会儿电视。我十点睡觉。",
        pinyin: "Wǒ jiào Wáng Xiǎoyǔ, shì zhōngxuéshēng. Wǒ měi tiān zǎoshang qī diǎn qǐchuáng, qī diǎn bàn chī zǎofàn. Wǒ zuò gōnggòng qìchē qù xuéxiào. Shàngwǔ wǒmen yǒu sì jié kè, wǒ zuì xǐhuan Hànyǔ kè. Zhōngwǔ wǒ hé tóngxué zài xuéxiào chī fàn. Xiàwǔ sì diǎn wǒ huí jiā. Wǎnshang wǒ kàn shū, yě kàn yíhuìr diànshì. Wǒ shí diǎn shuìjiào.",
        items: [
          { q: "王小雨几点起床？", py: "Wáng Xiǎoyǔ jǐ diǎn qǐchuáng?", a: "她七点起床。", aPy: "Tā qī diǎn qǐchuáng.", aEn: "She gets up at 7 o'clock." },
          { q: "她怎么去学校？", py: "Tā zěnme qù xuéxiào?", a: "她坐公共汽车去学校。", aPy: "Tā zuò gōnggòng qìchē qù xuéxiào.", aEn: "She takes the bus to school." },
          { q: "她最喜欢什么课？", py: "Tā zuì xǐhuan shénme kè?", a: "她最喜欢汉语课。", aPy: "Tā zuì xǐhuan Hànyǔ kè.", aEn: "Her favorite class is Mandarin Chinese." },
          { q: "中午她在哪儿吃饭？", py: "Zhōngwǔ tā zài nǎr chīfàn?", a: "她在学校吃饭。", aPy: "Tā zài xuéxiào chīfàn.", aEn: "She eats lunch at school." },
          { q: "她几点回家？", py: "Tā jǐ diǎn huíjiā?", a: "她下午四点回家。", aPy: "Tā xiàwǔ sì diǎn huíjiā.", aEn: "She goes home at 4:00 p.m." },
          { q: "对还是错：王小雨晚上十一点睡觉。", py: "Duì háishi cuò: Wáng Xiǎoyǔ wǎnshang shíyī diǎn shuìjiào.", a: "错 — 她十点睡觉。", aPy: "Cuò — tā shí diǎn shuìjiào.", aEn: "False — she goes to sleep at 10 o'clock." }
        ]
      },
      {
        type: "translate",
        title: "Your day",
        instructions: "Answer about yourself in a full Chinese sentence.",
        items: [
          { q: "你每天几点起床？", py: "Nǐ měitiān jǐ diǎn qǐchuáng?", a: "我每天早上七点起床。", aPy: "Wǒ měitiān zǎoshang qī diǎn qǐchuáng.", aEn: "Model: I get up at 7:00 every morning." },
          { q: "你怎么去学校 / 工作？", py: "Nǐ zěnme qù xuéxiào / gōngzuò?", a: "我坐地铁去学校。", aPy: "Wǒ zuò dìtiě qù xuéxiào.", aEn: "Model: I take the subway to school." },
          { q: "晚上你做什么？", py: "Wǎnshang nǐ zuò shénme?", a: "晚上我看书。", aPy: "Wǎnshang wǒ kànshū.", aEn: "Model: In the evening I read books." }
        ]
      }
    ]
  },
  {
    id: "characters-2",
    no: "10",
    title: "Characters: Nature & People",
    zh: "汉字：自然和人",
    level: "HSK 1",
    skill: "Writing",
    minutes: 25,
    summary: "Trace and copy ten more HSK 1 characters, from picture characters like 日 and 山 to 他 and 家.",
    sections: [
      {
        type: "grid",
        title: "Trace, then write",
        instructions: "Trace the grey characters, then write the character on your own in the empty boxes. Watch the stroke order.",
        items: [
          { zh: "日", py: "rì", en: "sun, day", strokes: 4 },
          { zh: "月", py: "yuè", en: "moon, month", strokes: 4 },
          { zh: "山", py: "shān", en: "mountain", strokes: 3 },
          { zh: "水", py: "shuǐ", en: "water", strokes: 4 },
          { zh: "火", py: "huǒ", en: "fire", strokes: 4 },
          { zh: "木", py: "mù", en: "tree, wood", strokes: 4 },
          { zh: "天", py: "tiān", en: "sky, day", strokes: 4 },
          { zh: "生", py: "shēng", en: "to be born, life", strokes: 5 },
          { zh: "他", py: "tā", en: "he, him", strokes: 5 },
          { zh: "家", py: "jiā", en: "home, family", strokes: 10 }
        ]
      },
      {
        type: "translate",
        title: "Build a word",
        instructions: "Write the two-character word using a character from above.",
        items: [
          { q: "today (今 + ?)", a: "今天", py: "jīn", aPy: "jīntiān", aEn: "today" },
          { q: "student (学 + ?)", a: "学生", py: "xué", aPy: "xuésheng", aEn: "student" },
          { q: "Japan (? + 本)", a: "日本", py: "běn", aPy: "Rìběn", aEn: "Japan" },
          { q: "fruit (? + 果)", a: "水果", py: "guǒ", aPy: "shuǐguǒ", aEn: "fruit" },
          { q: "train (? + 车)", a: "火车", py: "chē", aPy: "huǒchē", aEn: "train" }
        ]
      }
    ]
  },
  {
    id: "comparisons",
    no: "11",
    title: "Comparing with 比",
    zh: "比较句",
    level: "HSK 2",
    skill: "Grammar",
    minutes: 20,
    summary: "Make comparisons with A 比 B + adjective, add 一点儿 or 多了, and use 没有 for the negative.",
    sections: [
      {
        type: "fill",
        title: "Complete the comparison",
        instructions: "Fill each gap with a word from the box. Each word is used once.",
        bank: ["比", "没有", "一点儿", "多了", "更"],
        items: [
          { zh: "哥哥___我高。", py: "Gēge ___ wǒ gāo.", a: "比", aPy: "bǐ", aEn: "than (comparison marker)" },
          { zh: "今天比昨天冷___。", py: "Jīntiān bǐ zuótiān lěng ___.", a: "一点儿", aPy: "yìdiǎnr", aEn: "a little bit" },
          { zh: "北京比我的城市大___。", py: "Běijīng bǐ wǒ de chéngshì dà ___.", a: "多了", aPy: "duō le", aEn: "much more (after an adjective in comparisons)" },
          { zh: "我的汉语___他的好。", py: "Wǒ de Hànyǔ ___ tā de hǎo.", a: "没有", aPy: "méiyǒu", aEn: "not as ... as (negative comparison)" },
          { zh: "火车很快，飞机___快。", py: "Huǒchē hěn kuài, fēijī ___ kuài.", a: "更", aPy: "gèng", aEn: "even more" }
        ]
      },
      {
        type: "translate",
        title: "Find the mistake",
        instructions: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "我比他很高。", a: "我比他高。 (no 很 in a 比 sentence)", py: "Wǒ bǐ tā hěn gāo.", aPy: "Wǒ bǐ tā gāo.", aEn: "I am taller than him. (no 很 in a 比 sentence)" },
          { q: "这本书比那本书不贵。", a: "这本书没有那本书贵。 (use 没有 for the negative)", py: "Zhè běn shū bǐ nà běn shū bú guì.", aPy: "Zhè běn shū méiyǒu nà běn shū guì.", aEn: "This book is not as expensive as that book. (use 没有 for the negative)" },
          { q: "他比我大两岁多了。", a: "他比我大两岁。", py: "Tā bǐ wǒ dà liǎng suì duō le.", aPy: "Tā bǐ wǒ dà liǎng suì.", aEn: "He is two years older than me." },
          { q: "我妹妹比我非常漂亮。", a: "我妹妹比我漂亮。", py: "Wǒ mèimei bǐ wǒ fēicháng piàoliang.", aPy: "Wǒ mèimei bǐ wǒ piàoliang.", aEn: "My younger sister is prettier than me." }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Use 比 or 没有 in each answer.",
        items: [
          { q: "Coffee is more expensive than tea.", a: "咖啡比茶贵。", aPy: "Kāfēi bǐ chá guì.", aEn: "Coffee is more expensive than tea." },
          { q: "My brother is three years older than me.", a: "我哥哥比我大三岁。", aPy: "Wǒ gēge bǐ wǒ dà sān suì.", aEn: "My older brother is three years older than me." },
          { q: "This room isn't as big as that room.", a: "这个房间没有那个房间大。", aPy: "Zhège fángjiān méiyǒu nàge fángjiān dà.", aEn: "This room is not as big as that room." },
          { q: "Today is a little warmer than yesterday.", a: "今天比昨天暖和一点儿。", aPy: "Jīntiān bǐ zuótiān nuǎnhuo yìdiǎnr.", aEn: "Today is a little warmer than yesterday." }
        ]
      }
    ]
  },
  {
    id: "le-guo",
    no: "12",
    title: "Past Actions: 了 and 过",
    zh: "了和过",
    level: "HSK 2",
    skill: "Grammar",
    minutes: 20,
    summary: "Use 了 for completed actions, 过 for past experiences, and 没 for the negative of both.",
    sections: [
      {
        type: "fill",
        title: "了 or 过?",
        instructions: "Fill each gap with 了 or 过.",
        bank: ["了", "过"],
        items: [
          { zh: "昨天我买___一件衣服。", py: "Zuótiān wǒ mǎi ___ yí jiàn yīfu.", a: "了", aPy: "le", aEn: "completed action / change of state particle (le)" },
          { zh: "你去___中国吗？", py: "Nǐ qù ___ Zhōngguó ma?", a: "过", aPy: "guo", aEn: "past experience particle (guo)" },
          { zh: "我从来没吃___北京烤鸭。", py: "Wǒ cónglái méi chī ___ Běijīng kǎoyā.", a: "过", aPy: "guo", aEn: "past experience particle (guo)" },
          { zh: "他已经回家___。", py: "Tā yǐjīng huí jiā ___.", a: "了", aPy: "le", aEn: "completed action / change of state particle (le)" },
          { zh: "我看___这个电影，很好看。", py: "Wǒ kàn ___ zhège diànyǐng, hěn hǎokàn.", a: "过", aPy: "guo", aEn: "past experience particle (guo)" },
          { zh: "今天早上我喝___两杯咖啡。", py: "Jīntiān zǎoshang wǒ hē ___ liǎng bēi kāfēi.", a: "了", aPy: "le", aEn: "completed action / change of state particle (le)" }
        ]
      },
      {
        type: "translate",
        title: "Make it negative",
        instructions: "Rewrite each sentence in the negative. Remember: use 没, and drop 了 (but keep 过).",
        items: [
          { q: "我吃了早饭。", a: "我没吃早饭。", py: "Wǒ chī le zǎofàn.", aPy: "Wǒ méi chī zǎofàn.", aEn: "I didn't eat breakfast." },
          { q: "他去过上海。", a: "他没去过上海。", py: "Tā qù guo Shànghǎi.", aPy: "Tā méi qù guo Shànghǎi.", aEn: "He hasn't been to Shanghai." },
          { q: "妈妈买了水果。", a: "妈妈没买水果。", py: "Māma mǎi le shuǐguǒ.", aPy: "Māma méi mǎi shuǐguǒ.", aEn: "Mom didn't buy fruit." },
          { q: "我学过日语。", a: "我没学过日语。", py: "Wǒ xué guo Rìyǔ.", aPy: "Wǒ méi xué guo Rìyǔ.", aEn: "I haven't studied Japanese before." }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Write your answer in characters.",
        items: [
          { q: "Have you ever been to Beijing?", a: "你去过北京吗？", aPy: "Nǐ qù guo Běijīng ma?", aEn: "Have you ever been to Beijing?" },
          { q: "I bought two books yesterday.", a: "我昨天买了两本书。", aPy: "Wǒ zuótiān mǎi le liǎng běn shū.", aEn: "I bought two books yesterday." },
          { q: "He has never ridden a horse.", a: "他从来没骑过马。", aPy: "Tā cónglái méi qí guo mǎ.", aEn: "He has never ridden a horse." },
          { q: "Did you watch TV last night?", a: "你昨天晚上看电视了吗？", aPy: "Nǐ zuótiān wǎnshang kàn diànshì le ma?", aEn: "Did you watch TV last night?" }
        ]
      }
    ]
  },
  {
    id: "directions",
    no: "13",
    title: "Places & Directions",
    zh: "地点和方向",
    level: "HSK 2",
    skill: "Vocabulary",
    minutes: 20,
    summary: "Position words like 左边, 旁边 and 对面, places around town, and asking the way.",
    sections: [
      {
        type: "match",
        title: "Match the position word",
        instructions: "Write the letter of the correct English meaning next to each word.",
        items: [
          { zh: "左边", py: "zuǒbian", a: "left side" },
          { zh: "右边", py: "yòubian", a: "right side" },
          { zh: "前边", py: "qiánbian", a: "in front" },
          { zh: "后边", py: "hòubian", a: "behind" },
          { zh: "旁边", py: "pángbiān", a: "next to" },
          { zh: "对面", py: "duìmiàn", a: "opposite" },
          { zh: "里边", py: "lǐbian", a: "inside" },
          { zh: "中间", py: "zhōngjiān", a: "in the middle" }
        ]
      },
      {
        type: "fill",
        title: "Asking the way",
        instructions: "Fill each gap with a word from the box. Each word is used once.",
        bank: ["怎么", "往", "离", "远", "到", "在"],
        items: [
          { zh: "请问，去火车站___走？", py: "Qǐngwèn, qù huǒchēzhàn ___ zǒu?", a: "怎么", aPy: "zěnme", aEn: "how" },
          { zh: "一直___前走，然后往左。", py: "Yìzhí ___ qián zǒu, ránhòu wǎng zuǒ.", a: "往", aPy: "wǎng", aEn: "toward; in the direction of" },
          { zh: "火车站___这儿远吗？", py: "Huǒchēzhàn ___ zhèr yuǎn ma?", a: "离", aPy: "lí", aEn: "away from (distance)" },
          { zh: "不___，走五分钟就到了。", py: "Bù ___, zǒu wǔ fēnzhōng jiù dào le.", a: "远", aPy: "yuǎn", aEn: "far" },
          { zh: "医院___银行旁边。", py: "Yīyuàn ___ yínháng pángbiān.", a: "在", aPy: "zài", aEn: "at; in; on (location)" },
          { zh: "坐地铁___机场要一个小时。", py: "Zuò dìtiě ___ jīchǎng yào yí ge xiǎoshí.", a: "到", aPy: "dào", aEn: "to; until; to arrive at" }
        ]
      },
      {
        type: "translate",
        title: "Where is it?",
        instructions: "Write a Chinese sentence using 在 and a position word.",
        items: [
          { q: "The shop is opposite the school.", a: "商店在学校对面。", aPy: "Shāngdiàn zài xuéxiào duìmiàn.", aEn: "The store is across from the school." },
          { q: "The cat is under the table.", a: "猫在桌子下边。", aPy: "Māo zài zhuōzi xiàbian.", aEn: "The cat is under the table." },
          { q: "My home is next to the park.", a: "我家在公园旁边。", aPy: "Wǒ jiā zài gōngyuán pángbiān.", aEn: "My home is next to the park." },
          { q: "The bank is on the left of the hospital.", a: "银行在医院左边。", aPy: "Yínháng zài yīyuàn zuǒbiān.", aEn: "The bank is to the left of the hospital." }
        ]
      }
    ]
  },
  {
    id: "reading-shopping",
    no: "14",
    title: "Reading: Weekend Shopping",
    zh: "阅读：周末买东西",
    level: "HSK 2",
    skill: "Reading",
    minutes: 25,
    summary: "A weekend shopping trip with prices, colours and comparisons, plus true/false questions.",
    sections: [
      {
        type: "reading",
        title: "Read the passage",
        instructions: "Read the text, then answer the questions in Chinese.",
        passage: "上个星期六，我和妹妹去商店买衣服。天气很冷，所以我想买一件新的外套。我看了一件红色的和一件黑色的。红色的三百块，黑色的比红色的便宜一百块。妹妹说红色的更漂亮，可是我觉得黑色的也很好看。最后我买了黑色的。妹妹买了一双运动鞋。买完东西，我们去咖啡店喝了咖啡，下午五点才回家。",
        pinyin: "Shàng ge xīngqīliù, wǒ hé mèimei qù shāngdiàn mǎi yīfu. Tiānqì hěn lěng, suǒyǐ wǒ xiǎng mǎi yí jiàn xīn de wàitào. Wǒ kànle yí jiàn hóngsè de hé yí jiàn hēisè de. Hóngsè de sānbǎi kuài, hēisè de bǐ hóngsè de piányi yìbǎi kuài. Mèimei shuō hóngsè de gèng piàoliang, kěshì wǒ juéde hēisè de yě hěn hǎokàn. Zuìhòu wǒ mǎile hēisè de. Mèimei mǎile yì shuāng yùndòngxié. Mǎiwán dōngxi, wǒmen qù kāfēidiàn hēle kāfēi, xiàwǔ wǔ diǎn cái huí jiā.",
        items: [
          { q: "他们什么时候去买东西？", py: "Tāmen shénme shíhou qù mǎi dōngxi?", a: "上个星期六。", aPy: "Shàng ge xīngqīliù.", aEn: "Last Saturday." },
          { q: "为什么“我”想买外套？", py: "Wèishénme \"wǒ\" xiǎng mǎi wàitào?", a: "因为天气很冷。", aPy: "Yīnwèi tiānqì hěn lěng.", aEn: "Because the weather was very cold." },
          { q: "黑色的外套多少钱？", py: "Hēisè de wàitào duōshao qián?", a: "两百块。", aPy: "Liǎng bǎi kuài.", aEn: "200 yuan (kuai)." },
          { q: "妹妹觉得哪件更漂亮？", py: "Mèimei juéde nǎ jiàn gèng piàoliang?", a: "她觉得红色的更漂亮。", aPy: "Tā juéde hóngsè de gèng piàoliang.", aEn: "She thought the red one was prettier." },
          { q: "妹妹买了什么？", py: "Mèimei mǎi le shénme?", a: "她买了一双运动鞋。", aPy: "Tā mǎi le yì shuāng yùndòngxié.", aEn: "She bought a pair of sneakers." },
          { q: "对还是错：他们中午就回家了。", py: "Duì háishi cuò: Tāmen zhōngwǔ jiù huíjiā le.", a: "错 — 他们下午五点才回家。", aPy: "Cuò — tāmen xiàwǔ wǔ diǎn cái huíjiā.", aEn: "False — they didn't go home until 5:00 p.m." }
        ]
      },
      {
        type: "translate",
        title: "Answer about yourself",
        instructions: "Answer in a full Chinese sentence.",
        items: [
          { q: "你喜欢什么颜色的衣服？", py: "Nǐ xǐhuan shénme yánsè de yīfu?", a: "我喜欢蓝色的衣服。", aPy: "Wǒ xǐhuan lánsè de yīfu.", aEn: "Model: I like blue clothes." },
          { q: "周末你常常去哪儿买东西？", py: "Zhōumò nǐ chángcháng qù nǎr mǎi dōngxi?", a: "周末我常常去商店买东西。", aPy: "Zhōumò wǒ chángcháng qù shāngdiàn mǎi dōngxi.", aEn: "Model: On weekends I often go to the store to shop." },
          { q: "你最近买了什么？多少钱？", py: "Nǐ zuìjìn mǎi le shénme? Duōshao qián?", a: "我最近买了一本书，五十块。", aPy: "Wǒ zuìjìn mǎi le yì běn shū, wǔshí kuài.", aEn: "Model: I recently bought a book for 50 yuan." }
        ]
      }
    ]
  },
  {
    id: "de",
    no: "15",
    title: "Using 的",
    zh: "结构助词“的”",
    level: "HSK 1",
    skill: "Grammar",
    minutes: 20,
    summary: "Show possession and describe things with 的, and learn when it can be left out (我妈妈, 我家).",
    sections: [
      {
        type: "fill",
        title: "的 or nothing?",
        instructions: "Write 的 in the gap, or ✗ if it is normally left out. 的 is often dropped with close family and 家.",
        bank: ["的", "✗"],
        items: [
          { zh: "这是我___书。", py: "Zhè shì wǒ ___ shū.", a: "的", aPy: "de", aEn: "possessive / modifier particle (de)" },
          { zh: "我___妈妈是医生。", py: "Wǒ ___ māma shì yīshēng.", a: "✗ (的 is possible but usually dropped)", aPy: "de", aEn: "not needed (的 is possible but usually dropped)" },
          { zh: "老师___电脑很新。", py: "Lǎoshī ___ diànnǎo hěn xīn.", a: "的", aPy: "de", aEn: "possessive / modifier particle (de)" },
          { zh: "我___家在北京。", py: "Wǒ ___ jiā zài Běijīng.", a: "✗ (我家)", aPy: "wǒ jiā", aEn: "not needed (我家, my home/family)" },
          { zh: "这是谁___杯子？", py: "Zhè shì shéi ___ bēizi?", a: "的", aPy: "de", aEn: "possessive / modifier particle (de)" },
          { zh: "我有一个很好___朋友。", py: "Wǒ yǒu yí ge hěn hǎo ___ péngyou.", a: "的 (很 + adjective needs 的)", aPy: "de", aEn: "的 is required (很 + adjective needs 的)" },
          { zh: "他是中国___老师。", py: "Tā shì Zhōngguó ___ lǎoshī.", a: "✗ (中国老师 = Chinese teacher)", aPy: "Zhōngguó lǎoshī", aEn: "not needed (中国老师 = Chinese teacher)" }
        ]
      },
      {
        type: "translate",
        title: "Put the words in order",
        instructions: "Write a correct sentence using all the words.",
        items: [
          { q: "的 / 这 / 我 / 是 / 手机", a: "这是我的手机。", py: "de / zhè / wǒ / shì / shǒujī", aPy: "Zhè shì wǒ de shǒujī.", aEn: "This is my cell phone." },
          { q: "衣服 / 漂亮 / 你 / 的 / 很", a: "你的衣服很漂亮。", py: "yīfu / piàoliang / nǐ / de / hěn", aPy: "Nǐ de yīfu hěn piàoliang.", aEn: "Your clothes are very pretty." },
          { q: "是 / 那 / 的 / 本 / 书 / 老师", a: "那本书是老师的。", py: "shì / nà / de / běn / shū / lǎoshī", aPy: "Nà běn shū shì lǎoshī de.", aEn: "That book is the teacher's." },
          { q: "好吃 / 很 / 菜 / 的 / 这是", a: "这是很好吃的菜。", py: "hǎochī / hěn / cài / de / zhè shì", aPy: "Zhè shì hěn hǎochī de cài.", aEn: "This is very delicious food." }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Write your answer in characters.",
        items: [
          { q: "my teacher's book", a: "我老师的书", aPy: "wǒ lǎoshī de shū", aEn: "my teacher's book" },
          { q: "This is mine.", a: "这是我的。", aPy: "Zhè shì wǒ de.", aEn: "This is mine." },
          { q: "a very big room", a: "很大的房间", aPy: "hěn dà de fángjiān", aEn: "a very big room" },
          { q: "Whose phone is this?", a: "这是谁的手机？", aPy: "Zhè shì shéi de shǒujī?", aEn: "Whose cell phone is this?" },
          { q: "the person who is reading", a: "看书的人", aPy: "kànshū de rén", aEn: "the person reading a book" }
        ]
      }
    ]
  },
  {
    id: "zai",
    no: "16",
    title: "Three Uses of 在",
    zh: "“在”的用法",
    level: "HSK 1",
    skill: "Grammar",
    minutes: 20,
    summary: "在 as 'to be at', 在 + place before the verb, and 在 / 正在 for actions in progress.",
    sections: [
      {
        type: "translate",
        title: "What is 在 doing?",
        instructions: "Write A (to be at a place), B (place before the verb) or C (action in progress).",
        items: [
          { q: "我在家。", a: "A", py: "Wǒ zài jiā." },
          { q: "我在家看书。", a: "B", py: "Wǒ zài jiā kànshū." },
          { q: "他在看书。", a: "C", py: "Tā zài kànshū." },
          { q: "妈妈正在做饭。", a: "C", py: "Māma zhèngzài zuòfàn." },
          { q: "学校在医院旁边。", a: "A", py: "Xuéxiào zài yīyuàn pángbiān." },
          { q: "我们在饭店吃饭。", a: "B", py: "Wǒmen zài fàndiàn chīfàn." }
        ]
      },
      {
        type: "translate",
        title: "Fix the word order",
        instructions: "In Chinese the place comes before the verb. Rewrite each sentence correctly.",
        items: [
          { q: "我吃饭在饭店。", a: "我在饭店吃饭。", py: "Wǒ chīfàn zài fàndiàn.", aPy: "Wǒ zài fàndiàn chīfàn.", aEn: "I eat at the restaurant." },
          { q: "他工作在北京。", a: "他在北京工作。", py: "Tā gōngzuò zài Běijīng.", aPy: "Tā zài Běijīng gōngzuò.", aEn: "He works in Beijing." },
          { q: "她看电视在。", a: "她在看电视。", py: "Tā kàn diànshì zài.", aPy: "Tā zài kàn diànshì.", aEn: "She is watching TV." },
          { q: "我们学习汉语在学校。", a: "我们在学校学习汉语。", py: "Wǒmen xuéxí Hànyǔ zài xuéxiào.", aPy: "Wǒmen zài xuéxiào xuéxí Hànyǔ.", aEn: "We study Chinese at school." }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Use 在 in each answer.",
        items: [
          { q: "I am studying Chinese (right now).", a: "我在学汉语。 / 我正在学汉语。", aPy: "Wǒ zài xué Hànyǔ. / Wǒ zhèngzài xué Hànyǔ.", aEn: "I am studying Chinese." },
          { q: "Where do you work?", a: "你在哪儿工作？", aPy: "Nǐ zài nǎr gōngzuò?", aEn: "Where do you work?" },
          { q: "My phone is on the table.", a: "我的手机在桌子上。", aPy: "Wǒ de shǒujī zài zhuōzi shàng.", aEn: "My cell phone is on the table." },
          { q: "Dad isn't at home.", a: "爸爸不在家。", aPy: "Bàba bú zài jiā.", aEn: "Dad is not at home." },
          { q: "What are you doing?", a: "你在做什么？", aPy: "Nǐ zài zuò shénme?", aEn: "What are you doing?" }
        ]
      }
    ]
  },
  {
    id: "hui-neng-keyi",
    no: "17",
    title: "Can: 会, 能 or 可以?",
    zh: "会、能、可以",
    level: "HSK 2",
    skill: "Grammar",
    minutes: 25,
    summary: "会 for learned skills and likelihood, 能 for ability in the moment, 可以 for permission.",
    sections: [
      {
        type: "match",
        title: "Match the use",
        instructions: "Write the letter of the best explanation next to each sentence.",
        items: [
          { zh: "我会游泳。", py: "Wǒ huì yóuyǒng.", a: "a skill I have learned (会)", aPy: "huì", aEn: "a skill I have learned (会)" },
          { zh: "明天会下雨。", py: "Míngtiān huì xià yǔ.", a: "something likely to happen (会)", aPy: "huì", aEn: "something likely to happen (会)" },
          { zh: "我今天不能来。", py: "Wǒ jīntiān bù néng lái.", a: "not possible because of circumstances (能)", aPy: "néng", aEn: "not possible because of circumstances (能)" },
          { zh: "这儿可以坐吗？", py: "Zhèr kěyǐ zuò ma?", a: "asking permission (可以)", aPy: "kěyǐ", aEn: "asking permission (can / may)" },
          { zh: "他一次能喝三杯咖啡。", py: "Tā yí cì néng hē sān bēi kāfēi.", a: "how much someone is able to do (能)", aPy: "néng", aEn: "how much someone is able to do (can / be able to)" }
        ]
      },
      {
        type: "fill",
        title: "Choose the word",
        instructions: "Fill each gap with 会, 能 or 可以. Words can be used more than once.",
        bank: ["会", "能", "可以"],
        items: [
          { zh: "我___说一点儿汉语。", py: "Wǒ ___ shuō yìdiǎnr Hànyǔ.", a: "会", aPy: "huì", aEn: "can (learned skill) / will" },
          { zh: "我妹妹三岁，还不___写字。", py: "Wǒ mèimei sān suì, hái bú ___ xiě zì.", a: "会", aPy: "huì", aEn: "can (learned skill) / will" },
          { zh: "老师，我___进来吗？", py: "Lǎoshī, wǒ ___ jìnlai ma?", a: "可以 (能 is also heard)", aPy: "kěyǐ / néng", aEn: "can / may ('able to' is also heard)" },
          { zh: "我今天很忙，不___去看电影。", py: "Wǒ jīntiān hěn máng, bù ___ qù kàn diànyǐng.", a: "能", aPy: "néng", aEn: "can / be able to" },
          { zh: "你看，天阴了，下午___下雨。", py: "Nǐ kàn, tiān yīn le, xiàwǔ ___ xià yǔ.", a: "会", aPy: "huì", aEn: "can (learned skill) / will" },
          { zh: "你___帮我一下吗？", py: "Nǐ ___ bāng wǒ yíxià ma?", a: "能 / 可以", aPy: "néng / kěyǐ", aEn: "can / may" },
          { zh: "他喝酒了，不___开车。", py: "Tā hē jiǔ le, bù ___ kāichē.", a: "能", aPy: "néng", aEn: "can / be able to" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Choose 会, 能 or 可以 carefully.",
        items: [
          { q: "I can drive (I learned how).", a: "我会开车。", aPy: "Wǒ huì kāichē.", aEn: "I can drive." },
          { q: "May I use your phone?", a: "我可以用你的手机吗？", aPy: "Wǒ kěyǐ yòng nǐ de shǒujī ma?", aEn: "May I use your phone?" },
          { q: "Will it rain tomorrow?", a: "明天会下雨吗？", aPy: "Míngtiān huì xiàyǔ ma?", aEn: "Will it rain tomorrow?" },
          { q: "I'm ill, so I can't go to school today.", a: "我病了，今天不能去学校。", aPy: "Wǒ bìng le, jīntiān bù néng qù xuéxiào.", aEn: "I am sick; I cannot go to school today." }
        ]
      }
    ]
  },
  {
    id: "characters-hsk2",
    no: "18",
    title: "HSK 2 Characters",
    zh: "二级汉字",
    level: "HSK 2",
    skill: "Writing",
    minutes: 25,
    summary: "Trace and copy ten HSK 2 characters, from directions like 左 and 右 to 远, 近 and 快.",
    sections: [
      {
        type: "grid",
        title: "Trace, then write",
        instructions: "Trace the grey characters, then write the character on your own in the empty boxes. Watch the stroke order.",
        items: [
          { zh: "左", py: "zuǒ", en: "left", strokes: 5 },
          { zh: "右", py: "yòu", en: "right", strokes: 5 },
          { zh: "门", py: "mén", en: "door", strokes: 3 },
          { zh: "飞", py: "fēi", en: "to fly", strokes: 3 },
          { zh: "比", py: "bǐ", en: "than, to compare", strokes: 4 },
          { zh: "长", py: "cháng", en: "long", strokes: 4 },
          { zh: "走", py: "zǒu", en: "to walk", strokes: 7 },
          { zh: "远", py: "yuǎn", en: "far", strokes: 7 },
          { zh: "近", py: "jìn", en: "near", strokes: 7 },
          { zh: "快", py: "kuài", en: "fast", strokes: 7 }
        ]
      },
      {
        type: "translate",
        title: "Opposites",
        instructions: "Write the character with the opposite meaning.",
        items: [
          { q: "左 left ↔ ?", a: "右", py: "zuǒ", aPy: "yòu", aEn: "right" },
          { q: "远 far ↔ ?", a: "近", py: "yuǎn", aPy: "jìn", aEn: "near / close" },
          { q: "快 fast ↔ ?", a: "慢", py: "kuài", aPy: "màn", aEn: "slow" },
          { q: "长 long ↔ ?", a: "短", py: "cháng", aPy: "duǎn", aEn: "short" }
        ]
      },
      {
        type: "translate",
        title: "Build a word",
        instructions: "Write the two-character word using a character from above.",
        items: [
          { q: "aeroplane (? + 机)", a: "飞机", py: "jī", aPy: "fēijī", aEn: "aeroplane / airplane" },
          { q: "on the left (? + 边)", a: "左边", py: "biān", aPy: "zuǒbiān", aEn: "on the left / left side" },
          { q: "doorway (? + 口)", a: "门口", py: "kǒu", aPy: "ménkǒu", aEn: "doorway / entrance" },
          { q: "recently (最 + ?)", a: "最近", py: "zuì", aPy: "zuìjìn", aEn: "recently" }
        ]
      }
    ]
  },
  {
    id: "initials-finals",
    no: "19",
    title: "Initials & Finals",
    zh: "声母和韵母",
    level: "Beginner",
    skill: "Pronunciation",
    minutes: 20,
    summary: "Split syllables into initial + final + tone, hear the difference a puff of air makes, and build syllables back up.",
    sections: [
      {
        type: "tone",
        title: "Split the syllable",
        instructions: "Write the initial, the final and the tone number. Example: hǎo → h + ao, 3.",
        items: [
          { q: "bā 八", a: "b + a, 1", py: "bā" },
          { q: "mén 门", a: "m + en, 2", py: "mén" },
          { q: "gěi 给", a: "g + ei, 3", py: "gěi" },
          { q: "tīng 听", a: "t + ing, 1", py: "tīng" },
          { q: "jiā 家", a: "j + ia, 1", py: "jiā" },
          { q: "qù 去", a: "q + ü, 4 (written u after q)", py: "qù" },
          { q: "xué 学", a: "x + üe, 2 (written ue after x)", py: "xué" },
          { q: "zhōng 中", a: "zh + ong, 1", py: "zhōng" },
          { q: "shuō 说", a: "sh + uo, 1", py: "shuō" },
          { q: "chī 吃", a: "ch + -i (buzz), 1", py: "chī" },
          { q: "duì 对", a: "d + ui (uei), 4", py: "duì" },
          { q: "yǒu 有", a: "no initial: iou (y is a spelling letter), 3", py: "yǒu" }
        ]
      },
      {
        type: "fill",
        title: "Puff of air?",
        instructions: "Each pair sounds alike, but the second letter has a puff of air. Write the missing initial.",
        bank: ["b", "p", "d", "t", "g", "k", "j", "q", "zh", "ch", "z", "c"],
        items: [
          { zh: "爸 ___à", py: "dad — b or p?", a: "b" },
          { zh: "跑 ___ǎo", py: "to run — b or p?", a: "p" },
          { zh: "大 ___à", py: "big — d or t?", a: "d" },
          { zh: "他 ___ā", py: "he — d or t?", a: "t" },
          { zh: "哥 ___ē", py: "older brother — g or k?", a: "g" },
          { zh: "看 ___àn", py: "to look — g or k?", a: "k" },
          { zh: "家 ___iā", py: "home — j or q?", a: "j" },
          { zh: "去 ___ù", py: "to go — j or q?", a: "q" },
          { zh: "中 ___ōng", py: "middle — zh or ch?", a: "zh" },
          { zh: "茶 ___á", py: "tea — zh or ch?", a: "ch" },
          { zh: "在 ___ài", py: "at — z or c?", a: "z" },
          { zh: "菜 ___ài", py: "dish — z or c?", a: "c" }
        ]
      },
      {
        type: "tone",
        title: "Build the syllable",
        instructions: "Join the parts and write the syllable with its tone mark. Watch the spelling rules.",
        items: [
          { q: "sh + i, 4", a: "shì" },
          { q: "l + ü, 4", a: "lǜ (ü keeps its dots after l and n)" },
          { q: "j + ü, 3", a: "jǔ (dots dropped after j)" },
          { q: "(none) + i, 1", a: "yī" },
          { q: "(none) + u, 3", a: "wǔ" },
          { q: "(none) + uo, 3", a: "wǒ" },
          { q: "(none) + ü + e, 4", a: "yuè" },
          { q: "h + uei, 4", a: "huì (uei → ui)" }
        ]
      }
    ]
  },
  {
    id: "tricky-sounds",
    no: "20",
    title: "Tricky Sounds",
    zh: "易混音",
    level: "HSK 1",
    skill: "Pronunciation",
    minutes: 20,
    summary: "Curled vs flat tongue (zh/z, ch/c, sh/s), -n vs -ng, and j q x vs zh ch sh, all with HSK 1 words.",
    sections: [
      {
        type: "fill",
        title: "Curled or flat tongue?",
        instructions: "Write the missing initial. zh, ch, sh curl the tongue back; z, c, s keep it flat behind the teeth.",
        bank: ["zh", "z", "ch", "c", "sh", "s"],
        items: [
          { zh: "知道 ___īdào", py: "to know", a: "zh" },
          { zh: "写字 xiě ___ì", py: "to write characters", a: "z" },
          { zh: "吃饭 ___īfàn", py: "to eat a meal", a: "ch" },
          { zh: "菜 ___ài", py: "dish", a: "c" },
          { zh: "是 ___ì", py: "to be", a: "sh" },
          { zh: "四 ___ì", py: "four", a: "s" },
          { zh: "十 ___í", py: "ten", a: "sh" },
          { zh: "坐 ___uò", py: "to sit", a: "z" }
        ]
      },
      {
        type: "fill",
        title: "-n or -ng?",
        instructions: "Write n or ng. For -ng, the back of the tongue closes and the mouth stays open, as in 'sing'.",
        bank: ["n", "ng"],
        items: [
          { zh: "看 kà___", py: "to look", a: "n" },
          { zh: "忙 má___", py: "busy", a: "ng" },
          { zh: "很 hě___", py: "very", a: "n" },
          { zh: "冷 lě___", py: "cold", a: "ng" },
          { zh: "今天 jī___tiān", py: "today", a: "n" },
          { zh: "北京 Běijī___", py: "Beijing", a: "ng" },
          { zh: "饭 fà___", py: "meal", a: "n" },
          { zh: "房间 fá___jiān", py: "room", a: "ng" }
        ]
      },
      {
        type: "tone",
        title: "Which spelling is right?",
        instructions: "Circle or write the correct pinyin. Remember: j, q and x are only followed by i or ü.",
        items: [
          { q: "学 xué or shué?", a: "xué", py: "xué" },
          { q: "说 xuō or shuō?", a: "shuō", py: "shuō" },
          { q: "去 qù or chù?", a: "qù", py: "qù" },
          { q: "吃 qī or chī?", a: "chī", py: "chī" },
          { q: "家 jiā or zhiā?", a: "jiā", py: "jiā" },
          { q: "中 jōng or zhōng?", a: "zhōng", py: "zhōng" },
          { q: "女 nǚ or lǚ?", a: "nǚ", py: "nǚ" },
          { q: "绿 nǜ or lǜ?", a: "lǜ", py: "lǜ" }
        ]
      }
    ]
  },
  {
    id: "ba",
    no: "21",
    title: "The 把 Sentence",
    zh: "“把”字句",
    level: "HSK 3",
    skill: "Grammar",
    minutes: 25,
    summary: "Move the object before the verb with 把 to say what you did to something, and avoid the four common 把 mistakes.",
    sections: [
      {
        type: "translate",
        title: "Rewrite with 把",
        instructions: "Pattern: subject + 把 + object + verb + something else (了, a result or a place).",
        items: [
          { q: "我喝了那杯咖啡。", a: "我把那杯咖啡喝了。", py: "Wǒ hē le nà bēi kāfēi.", aPy: "Wǒ bǎ nà bēi kāfēi hē le.", aEn: "I drank that cup of coffee." },
          { q: "我做完了作业。", a: "我把作业做完了。", py: "Wǒ zuòwán le zuòyè.", aPy: "Wǒ bǎ zuòyè zuòwán le.", aEn: "I finished doing the homework." },
          { q: "妈妈洗干净了衣服。", a: "妈妈把衣服洗干净了。", py: "Māma xǐ gānjìng le yīfu.", aPy: "Māma bǎ yīfu xǐ gānjìng le.", aEn: "Mom washed the clothes clean." },
          { q: "你关一下门。", a: "你把门关一下。", py: "Nǐ guān yíxià mén.", aPy: "Nǐ bǎ mén guān yíxià.", aEn: "Please close the door." },
          { q: "他放了书在桌子上。 (correct it with 把)", a: "他把书放在桌子上了。", py: "Tā fàng le shū zài zhuōzi shàng. (bǎ)", aPy: "Tā bǎ shū fàng zài zhuōzi shàng le.", aEn: "He put the book on the table." }
        ]
      },
      {
        type: "translate",
        title: "Find the mistake",
        instructions: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "我把书看。", a: "我把书看完了。 (the verb needs something after it)", py: "Wǒ bǎ shū kàn.", aPy: "Wǒ bǎ shū kànwán le.", aEn: "I finished reading the book. (the verb needs something after it)" },
          { q: "他把一本书放在桌子上。", a: "他把那本书放在桌子上。 (the object must be specific)", py: "Tā bǎ yì běn shū fàng zài zhuōzi shàng.", aPy: "Tā bǎ nà běn shū fàng zài zhuōzi shàng.", aEn: "He put that book on the table. (the object must be specific)" },
          { q: "我把作业没做完。", a: "我没把作业做完。 (没 / 不 go before 把)", py: "Wǒ bǎ zuòyè méi zuòwán.", aPy: "Wǒ méi bǎ zuòyè zuòwán. (méi / bù; bǎ)", aEn: "I didn't finish the homework. (méi / bù go before bǎ)" },
          { q: "我把这个问题懂了。", a: "我懂了这个问题。 (懂 can't be used with 把)", py: "Wǒ bǎ zhège wèntí dǒng le.", aPy: "Wǒ dǒng le zhège wèntí. (dǒng; bǎ)", aEn: "I understood this question. (dǒng can't be used with bǎ)" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Use 把 in each answer.",
        items: [
          { q: "Please put the bag on the chair.", a: "请把包放在椅子上。", aPy: "Qǐng bǎ bāo fàng zài yǐzi shàng.", aEn: "Please put the bag on the chair." },
          { q: "I lost my passport.", a: "我把护照丢了。", aPy: "Wǒ bǎ hùzhào diū le.", aEn: "I lost my passport." },
          { q: "Have you finished your homework?", a: "你把作业做完了吗？", aPy: "Nǐ bǎ zuòyè zuòwán le ma?", aEn: "Have you finished doing your homework?" },
          { q: "Take the umbrella with you.", a: "把伞带上。", aPy: "Bǎ sǎn dài shàng.", aEn: "Bring the umbrella with you." }
        ]
      }
    ]
  },
  {
    id: "result-complements",
    no: "22",
    title: "Result Complements",
    zh: "结果补语",
    level: "HSK 3",
    skill: "Grammar",
    minutes: 20,
    summary: "Add 完, 好, 到, 懂, 见, 错, 干净 and 清楚 after a verb to show the result, and make them negative with 没.",
    sections: [
      {
        type: "fill",
        title: "Add the result",
        instructions: "Fill each gap with a word from the box. Each word is used once.",
        bank: ["完", "好", "到", "懂", "见", "错", "干净", "清楚"],
        items: [
          { zh: "我已经吃___饭了。", py: "Wǒ yǐjīng chī ___ fàn le.", a: "完", aPy: "wán", aEn: "to finish" },
          { zh: "老师说的话你听___了吗？", py: "Lǎoshī shuō de huà nǐ tīng ___ le ma?", a: "懂", aPy: "dǒng", aEn: "to understand" },
          { zh: "我找___我的手机了。", py: "Wǒ zhǎo ___ wǒ de shǒujī le.", a: "到", aPy: "dào", aEn: "to succeed in / reach / get" },
          { zh: "对不起，我写___了一个字。", py: "Duìbuqǐ, wǒ xiě ___ le yí ge zì.", a: "错", aPy: "cuò", aEn: "wrong / mistakenly" },
          { zh: "你看___我的猫了吗？", py: "Nǐ kàn ___ wǒ de māo le ma?", a: "见", aPy: "jiàn", aEn: "to see / perceive (resultative complement)" },
          { zh: "他把房间打扫___了。", py: "Tā bǎ fángjiān dǎsǎo ___ le.", a: "干净", aPy: "gānjìng", aEn: "clean" },
          { zh: "你能说___一点儿吗？", py: "Nǐ néng shuō ___ yìdiǎnr ma?", a: "清楚", aPy: "qīngchu", aEn: "clear" },
          { zh: "饭做___了，快来吃吧！", py: "Fàn zuò ___ le, kuài lái chī ba!", a: "好", aPy: "hǎo", aEn: "well / properly / ready" }
        ]
      },
      {
        type: "translate",
        title: "Make it negative",
        instructions: "Use 没 before the verb and drop 了.",
        items: [
          { q: "我看完了这本书。", a: "我没看完这本书。", py: "Wǒ kànwán le zhè běn shū.", aPy: "Wǒ méi kànwán zhè běn shū.", aEn: "I haven't finished reading this book." },
          { q: "他听懂了。", a: "他没听懂。", py: "Tā tīngdǒng le.", aPy: "Tā méi tīngdǒng.", aEn: "He didn't understand (what he heard)." },
          { q: "我买到了票。", a: "我没买到票。", py: "Wǒ mǎidào le piào.", aPy: "Wǒ méi mǎidào piào.", aEn: "I didn't manage to buy a ticket." },
          { q: "她洗干净了碗。", a: "她没洗干净碗。 / 她没把碗洗干净。", py: "Tā xǐ gānjìng le wǎn.", aPy: "Tā méi xǐ gānjìng wǎn. / Tā méi bǎ wǎn xǐ gānjìng.", aEn: "She didn't wash the bowls clean." }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Use a result complement in each answer.",
        items: [
          { q: "I didn't hear clearly.", a: "我没听清楚。", aPy: "Wǒ méi tīng qīngchu.", aEn: "I didn't hear clearly." },
          { q: "Have you finished writing?", a: "你写完了吗？", aPy: "Nǐ xiěwán le ma?", aEn: "Have you finished writing?" },
          { q: "I bought the wrong ticket.", a: "我买错票了。", aPy: "Wǒ mǎicuò piào le.", aEn: "I bought the wrong ticket." },
          { q: "Did you understand?", a: "你听懂了吗？ / 你看懂了吗？", aPy: "Nǐ tīngdǒng le ma? / Nǐ kàndǒng le ma?", aEn: "Did you understand (listening)? / Did you understand (reading)?" }
        ]
      }
    ]
  },
  {
    id: "connectors",
    no: "23",
    title: "Linking Ideas",
    zh: "关联词",
    level: "HSK 3",
    skill: "Grammar",
    minutes: 25,
    summary: "Join sentences with 虽然…但是, 因为…所以, 如果…就 and 一边…一边, and choose between 还是 and 或者.",
    sections: [
      {
        type: "fill",
        title: "Choose the linking words",
        instructions: "Fill the gaps with words from the box. Some sentences need two words.",
        bank: ["虽然", "但是", "因为", "所以", "如果", "就", "一边", "还是", "或者"],
        items: [
          { zh: "___天气不好，___我们还是去了公园。", py: "___ tiānqì bù hǎo, ___ wǒmen háishi qùle gōngyuán.", a: "虽然 … 但是", aPy: "suīrán … dànshì", aEn: "although ... (yet / but)" },
          { zh: "___他感冒了，___今天没来上课。", py: "___ tā gǎnmào le, ___ jīntiān méi lái shàngkè.", a: "因为 … 所以", aPy: "yīnwèi … suǒyǐ", aEn: "because ... therefore / so" },
          { zh: "___明天下雨，我们___不去公园了。", py: "___ míngtiān xià yǔ, wǒmen ___ bú qù gōngyuán le.", a: "如果 … 就", aPy: "rúguǒ … jiù", aEn: "if ... then" },
          { zh: "他喜欢___吃饭___看电视。", py: "Tā xǐhuan ___ chī fàn ___ kàn diànshì.", a: "一边 … 一边", aPy: "yìbiān … yìbiān", aEn: "while ... (doing two things at the same time)" },
          { zh: "你想喝茶___咖啡？", py: "Nǐ xiǎng hē chá ___ kāfēi?", a: "还是 (in questions)", aPy: "háishi", aEn: "or (in questions)" },
          { zh: "周末我去看电影___去图书馆。", py: "Zhōumò wǒ qù kàn diànyǐng ___ qù túshūguǎn.", a: "或者 (in statements)", aPy: "huòzhě", aEn: "or (in statements)" }
        ]
      },
      {
        type: "translate",
        title: "Join the sentences",
        instructions: "Join each pair into one sentence using the words in brackets.",
        items: [
          { q: "我很累。我想早点儿睡觉。(因为…所以)", a: "因为我很累，所以我想早点儿睡觉。", py: "Wǒ hěn lèi. Wǒ xiǎng zǎodiǎnr shuìjiào. (yīnwèi…suǒyǐ)", aPy: "Yīnwèi wǒ hěn lèi, suǒyǐ wǒ xiǎng zǎodiǎnr shuìjiào.", aEn: "Because I am very tired, I want to go to bed a bit earlier." },
          { q: "你有时间。我们一起去吃饭。(如果…就)", a: "如果你有时间，我们就一起去吃饭。", py: "Nǐ yǒu shíjiān. Wǒmen yìqǐ qù chīfàn. (rúguǒ…jiù)", aPy: "Rúguǒ nǐ yǒu shíjiān, wǒmen jiù yìqǐ qù chīfàn.", aEn: "If you have time, let's go eat together." },
          { q: "她听音乐。她做作业。(一边…一边)", a: "她一边听音乐，一边做作业。", py: "Tā tīng yīnyuè. Tā zuò zuòyè. (yìbiān…yìbiān)", aPy: "Tā yìbiān tīng yīnyuè, yìbiān zuò zuòyè.", aEn: "She listens to music while doing her homework." },
          { q: "中文很难。我很喜欢学。(虽然…但是)", a: "虽然中文很难，但是我很喜欢学。", py: "Zhōngwén hěn nán. Wǒ hěn xǐhuan xué. (suīrán…dànshì)", aPy: "Suīrán Zhōngwén hěn nán, dànshì wǒ hěn xǐhuan xué.", aEn: "Although Chinese is difficult, I really like learning it." }
        ]
      }
    ]
  },
  {
    id: "reading-guest",
    no: "24",
    title: "Reading: Being a Guest",
    zh: "阅读：去邻居家做客",
    level: "HSK 3",
    skill: "Reading",
    minutes: 25,
    summary: "A visit to the neighbours' home for dinner, with comprehension and true/false questions.",
    sections: [
      {
        type: "reading",
        title: "Read the passage",
        instructions: "Read the text, then answer the questions in Chinese.",
        passage: "上个周末，我的邻居王阿姨请我去她家做客。我买了一些水果送给她。王阿姨很热情，做了很多菜，她的菜又好吃又健康。吃饭的时候，她的爱人李叔叔给我讲了很多中国的文化和节日。我以前不太了解中国的节日，现在知道了很多。吃完饭，我想帮他们洗碗，可是王阿姨说：“你是客人，不用洗。”我们一直聊天，晚上九点我才回家。我打算下个月请他们来我家吃饭。",
        pinyin: "Shàng ge zhōumò, wǒ de línjū Wáng āyí qǐng wǒ qù tā jiā zuòkè. Wǒ mǎile yìxiē shuǐguǒ sòng gěi tā. Wáng āyí hěn rèqíng, zuòle hěn duō cài, tā de cài yòu hǎochī yòu jiànkāng. Chī fàn de shíhou, tā de àiren Lǐ shūshu gěi wǒ jiǎngle hěn duō Zhōngguó de wénhuà hé jiérì. Wǒ yǐqián bú tài liǎojiě Zhōngguó de jiérì, xiànzài zhīdaole hěn duō. Chīwán fàn, wǒ xiǎng bāng tāmen xǐ wǎn, kěshì Wáng āyí shuō: “Nǐ shì kèrén, búyòng xǐ.” Wǒmen yìzhí liáotiān, wǎnshang jiǔ diǎn wǒ cái huí jiā. Wǒ dǎsuàn xià ge yuè qǐng tāmen lái wǒ jiā chī fàn.",
        items: [
          { q: "谁请“我”去做客？", py: "Shéi qǐng \"wǒ\" qù zuòkè?", a: "邻居王阿姨。", aPy: "Línjū Wáng āyí.", aEn: "Neighbor Auntie Wang." },
          { q: "“我”送给王阿姨什么？", py: "\"Wǒ\" sòng gěi Wáng āyí shénme?", a: "一些水果。", aPy: "Yìxiē shuǐguǒ.", aEn: "Some fruit." },
          { q: "王阿姨的菜怎么样？", py: "Wáng āyí de cài zěnmeyàng?", a: "又好吃又健康。", aPy: "Yòu hǎochī yòu jiànkāng.", aEn: "Both delicious and healthy." },
          { q: "李叔叔给“我”讲了什么？", py: "Lǐ shūshu gěi \"wǒ\" jiǎng le shénme?", a: "中国的文化和节日。", aPy: "Zhōngguó de wénhuà hé jiérì.", aEn: "Chinese culture and festivals." },
          { q: "王阿姨为什么不让“我”洗碗？", py: "Wáng āyí wèishénme bú ràng \"wǒ\" xǐ wǎn?", a: "因为“我”是客人。", aPy: "Yīnwèi \"wǒ\" shì kèrén.", aEn: "Because 'I' am the guest." },
          { q: "对还是错：“我”晚上八点就回家了。", py: "Duì háishi cuò: \"Wǒ\" wǎnshang bā diǎn jiù huíjiā le.", a: "错 — 九点才回家。", aPy: "Cuò — jiǔ diǎn cái huíjiā.", aEn: "False — didn't go home until 9 o'clock." },
          { q: "“我”下个月打算做什么？", py: "\"Wǒ\" xià ge yuè dǎsuàn zuò shénme?", a: "请他们来家里吃饭。", aPy: "Qǐng tāmen lái jiālǐ chīfàn.", aEn: "Invite them to come over for dinner." }
        ]
      }
    ]
  },
  {
    id: "weather-seasons",
    no: "25",
    title: "Weather & Seasons",
    zh: "天气和季节",
    level: "HSK 3",
    skill: "Vocabulary",
    minutes: 20,
    summary: "The four seasons, weather words like 晴, 阴 and 凉快, and talking about the weather with 会 and 但是.",
    sections: [
      {
        type: "match",
        title: "Match the word to its meaning",
        instructions: "Write the letter of the correct English meaning next to each word.",
        items: [
          { zh: "春天", py: "chūntiān", a: "spring" },
          { zh: "夏天", py: "xiàtiān", a: "summer" },
          { zh: "秋天", py: "qiūtiān", a: "autumn" },
          { zh: "冬天", py: "dōngtiān", a: "winter" },
          { zh: "季节", py: "jìjié", a: "season" },
          { zh: "凉快", py: "liángkuai", a: "pleasantly cool" },
          { zh: "晴", py: "qíng", a: "sunny, clear" },
          { zh: "伞", py: "sǎn", a: "umbrella" }
        ]
      },
      {
        type: "fill",
        title: "Talk about the weather",
        instructions: "Fill the gaps with words from the box. One sentence needs two words.",
        bank: ["季节", "冷", "热", "凉快", "伞", "晴", "下雨"],
        items: [
          { zh: "一年有四个___。", py: "Yì nián yǒu sì ge ___.", a: "季节", aPy: "jìjié", aEn: "season" },
          { zh: "北京的冬天很___。", py: "Běijīng de dōngtiān hěn ___.", a: "冷", aPy: "lěng", aEn: "cold" },
          { zh: "夏天太___了，我不想出去。", py: "Xiàtiān tài ___ le, wǒ bù xiǎng chūqu.", a: "热", aPy: "rè", aEn: "hot" },
          { zh: "秋天不冷也不热，很___。", py: "Qiūtiān bù lěng yě bú rè, hěn ___.", a: "凉快", aPy: "liángkuai", aEn: "cool (pleasantly cool)" },
          { zh: "外边在___，别忘了带___。", py: "Wàibian zài ___, bié wàngle dài ___.", a: "下雨 … 伞", aPy: "xiàyǔ … sǎn", aEn: "to rain ... umbrella" },
          { zh: "明天是___天，我们去公园吧。", py: "Míngtiān shì ___ tiān, wǒmen qù gōngyuán ba.", a: "晴", aPy: "qíng", aEn: "sunny / clear" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Write your answer in characters.",
        items: [
          { q: "Which season do you like best?", a: "你最喜欢哪个季节？", aPy: "Nǐ zuì xǐhuan nǎge jìjié?", aEn: "Which season do you like best?" },
          { q: "It's sunny today, but it will rain tomorrow.", a: "今天是晴天，但是明天会下雨。", aPy: "Jīntiān shì qíngtiān, dànshì míngtiān huì xiàyǔ.", aEn: "Today is sunny, but it will rain tomorrow." },
          { q: "In summer I often go swimming.", a: "夏天我常常去游泳。", aPy: "Xiàtiān wǒ chángcháng qù yóuyǒng.", aEn: "In summer I often go swimming." },
          { q: "What's the weather like in your city in winter?", a: "你们城市的冬天天气怎么样？", aPy: "Nǐmen chéngshì de dōngtiān tiānqì zěnmeyàng?", aEn: "How is the winter weather in your city?" }
        ]
      }
    ]
  },
  {
    id: "characters-hsk3",
    no: "26",
    title: "HSK 3 Characters",
    zh: "三级汉字",
    level: "HSK 3",
    skill: "Writing",
    minutes: 25,
    summary: "Trace and copy ten HSK 3 characters: the four directions 东南西北 and nature words like 风, 河, 海 and 树.",
    sections: [
      {
        type: "grid",
        title: "Trace, then write",
        instructions: "Trace the grey characters, then write the character on your own in the empty boxes. Watch the stroke order.",
        items: [
          { zh: "东", py: "dōng", en: "east", strokes: 5 },
          { zh: "南", py: "nán", en: "south", strokes: 9 },
          { zh: "西", py: "xī", en: "west", strokes: 6 },
          { zh: "北", py: "běi", en: "north", strokes: 5 },
          { zh: "风", py: "fēng", en: "wind", strokes: 4 },
          { zh: "冰", py: "bīng", en: "ice", strokes: 6 },
          { zh: "河", py: "hé", en: "river", strokes: 8 },
          { zh: "海", py: "hǎi", en: "sea", strokes: 10 },
          { zh: "树", py: "shù", en: "tree", strokes: 9 },
          { zh: "草", py: "cǎo", en: "grass", strokes: 9 }
        ]
      },
      {
        type: "translate",
        title: "Spot the radical",
        instructions: "Which characters above have the water radical 氵? Which one has the grass radical 艹?",
        items: [
          { q: "water 氵", a: "河, 海 (冰 has 冫, the ice radical)", py: "sāndiǎnshuǐ", aPy: "hé, hǎi (bīng; liǎngdiǎnshuǐ)", aEn: "river, sea (bīng 'ice' has the ice radical)" },
          { q: "grass 艹", a: "草 (and 茶, 菜 from earlier papers)", py: "cǎozìtóu", aPy: "cǎo (chá, cài)", aEn: "grass (and tea, dish/vegetable from earlier papers)" }
        ]
      },
      {
        type: "translate",
        title: "Build a word",
        instructions: "Write the two-character word using a character from above.",
        items: [
          { q: "thing (? + 西)", a: "东西", py: "xī", aPy: "dōngxi", aEn: "thing" },
          { q: "the south (? + 方)", a: "南方", py: "fāng", aPy: "nánfāng", aEn: "the south" },
          { q: "ice water (? + 水)", a: "冰水", py: "shuǐ", aPy: "bīngshuǐ", aEn: "ice water" },
          { q: "Beijing (? + 京)", a: "北京", py: "jīng", aPy: "Běijīng", aEn: "Beijing" }
        ]
      }
    ]
  },
  {
    id: "bei",
    no: "27",
    title: "The Passive with 被",
    zh: "“被”字句",
    level: "HSK 3",
    skill: "Grammar",
    minutes: 25,
    summary: "Form passive sentences with 被, express unexpected or unfortunate outcomes, and switch between active, 把 and 被 structures.",
    sections: [
      {
        type: "fill",
        title: "Fill the gap: 被, 没, or 让/叫",
        instructions: "Pattern: Receiver + 被 (+ Doer) + Verb + other element. Fill each blank with the right word from the box.",
        bank: ["被", "没", "叫", "让"],
        items: [
          { zh: "我的手机___小偷偷走了。", py: "Wǒ de shǒujī ___ xiǎotōu tōu zǒu le.", a: "被", aPy: "bèi", aEn: "by (passive marker)" },
          { zh: "桌子上的蛋糕___弟弟吃了。", py: "Zhuōzi shang de dàngāo ___ dìdi chī le.", a: "被", aPy: "bèi", aEn: "by (passive marker)" },
          { zh: "那张电影票___被他拿走，还在我这儿。", py: "Nà zhāng diànyǐng piào ___ bèi tā ná zǒu, hái zài wǒ zhèr.", a: "没", aPy: "méi", aEn: "not / did not" },
          { zh: "自行车被大雨淋___了。", py: "Zìxíngchē bèi dàyǔ lín ___ le.", a: "湿", aPy: "shī", aEn: "wet" },
          { zh: "我的杯子不知被谁弄___了。", py: "Wǒ de bēizi bù zhī bèi shéi nòng ___ le.", a: "坏", aPy: "huài", aEn: "broken / bad" }
        ]
      },
      {
        type: "translate",
        title: "Rewrite into a 被 sentence",
        instructions: "Turn the active or 把 sentence into a passive sentence with 被.",
        items: [
          { q: "小偷偷走了他的钱包。", a: "他的钱包被小偷偷走了。", py: "Xiǎotōu tōuzǒu le tā de qiánbāo.", aPy: "Tā de qiánbāo bèi xiǎotōu tōuzǒu le.", aEn: "His wallet was stolen by a thief." },
          { q: "大雨淋湿了我们的衣服。", a: "我们的衣服被大雨淋湿了。", py: "Dàyǔ línshī le wǒmen de yīfu.", aPy: "Wǒmen de yīfu bèi dàyǔ línshī le.", aEn: "Our clothes were drenched by the heavy rain." },
          { q: "猫吃了桌子上的鱼。", a: "桌子上的鱼被猫吃了。", py: "Māo chī le zhuōzi shàng de yú.", aPy: "Zhuōzi shàng de yú bèi māo chī le.", aEn: "The fish on the table was eaten by the cat." },
          { q: "我把那杯牛奶喝光了。", a: "那杯牛奶被我喝光了。", py: "Wǒ bǎ nà bēi niúnǎi hēguāng le.", aPy: "Nà bēi niúnǎi bèi wǒ hēguāng le.", aEn: "That glass of milk was drunk up by me." },
          { q: "他没打破那个花瓶。", a: "那个花瓶没被他打破。 (没 goes before 被)", py: "Tā méi dǎpò nàge huāpíng.", aPy: "Nàge huāpíng méi bèi tā dǎpò. (méi, bèi)", aEn: "That vase wasn't broken by him. (méi goes before bèi)" }
        ]
      },
      {
        type: "translate",
        title: "Spot the mistake",
        instructions: "Each sentence has one common mistake. Write the corrected sentence.",
        items: [
          { q: "我的自行车被偷。", a: "我的自行车被偷了。 (the verb needs an ending like 了 or a complement)", py: "Wǒ de zìxíngchē bèi tōu.", aPy: "Wǒ de zìxíngchē bèi tōu le. (le)", aEn: "My bicycle was stolen. (the verb needs an ending like le or a complement)" },
          { q: "衣服被我没弄脏。", a: "衣服没被我弄脏。 (negation 没 must go before 被)", py: "Yīfu bèi wǒ méi nòngzāng.", aPy: "Yīfu méi bèi wǒ nòngzāng. (méi, bèi)", aEn: "The clothes weren't dirtied by me. (negation méi must go before bèi)" },
          { q: "蛋糕被吃了我。", a: "蛋糕被我吃了。 (pattern: 被 + doer + verb, not verb + doer)", py: "Dàngāo bèi chī le wǒ.", aPy: "Dàngāo bèi wǒ chī le. (bèi)", aEn: "The cake was eaten by me. (pattern: bèi + doer + verb, not verb + doer)" },
          { q: "今天早上我被他听见了这首歌。", a: "这首歌被他听见了。 (verbs of perception like 听见 / 看见 take the object as subject)", py: "Jīntiān zǎoshang wǒ bèi tā tīngjiàn le zhè shǒu gē.", aPy: "Zhè shǒu gē bèi tā tīngjiàn le. (tīngjiàn / kànjiàn)", aEn: "This song was overheard by him. (verbs of perception like tīngjiàn / kànjiàn take the object as subject)" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Use a 被 sentence for each translation.",
        items: [
          { q: "My keys were taken away by someone.", a: "我的钥匙被别人拿走了。", aPy: "Wǒ de yàoshi bèi biérén názǒu le.", aEn: "My keys were taken away by someone else." },
          { q: "The apple was eaten by the dog.", a: "苹果被狗吃了。", aPy: "Píngguǒ bèi gǒu chī le.", aEn: "The apple was eaten by the dog." },
          { q: "His glasses were broken by his younger brother.", a: "他的眼镜被弟弟弄坏了 / 打破了。", aPy: "Tā de yǎnjìng bèi dìdi nònghuài le / dǎpò le.", aEn: "His glasses were broken by his younger brother." },
          { q: "The luggage wasn't lost by the airline.", a: "行李没被弄丢。", aPy: "Xíngli méi bèi nòngdiū.", aEn: "The luggage wasn't lost." }
        ]
      }
    ]
  },
  {
    id: "youdianr-yidianr",
    no: "28",
    title: "A Bit: 有点儿 vs 一点儿",
    zh: "有点儿和一点儿",
    level: "HSK 2",
    skill: "Grammar",
    minutes: 20,
    summary: "Master one of Mandarin's most common traps: 有点儿 goes before adjectives (usually showing complaint), while 一点儿 goes after verbs or adjectives.",
    sections: [
      {
        type: "fill",
        title: "Choose 有点儿 or 一点儿",
        instructions: "Fill in each gap with 有点儿 (before negative adjective) or 一点儿 (after verb or adjective).",
        bank: ["有点儿", "一点儿"],
        items: [
          { zh: "今天外边___冷，多穿件衣服吧。", py: "Jīntiān wàibian ___ lěng, duō chuān jiàn yīfu ba.", a: "有点儿", aPy: "yǒudiǎnr", aEn: "a bit / somewhat (before adjectives)" },
          { zh: "请你说慢___，我听不懂。", py: "Qǐng nǐ shuō màn ___, wǒ tīng bù dǒng.", a: "一点儿", aPy: "yìdiǎnr", aEn: "a little / a bit" },
          { zh: "这件毛衣___贵，有没有便宜___的？", py: "Zhè jiàn máoyī ___ guì, yǒu méiyǒu piányi ___ de?", a: "有点儿 … 一点儿", aPy: "yǒudiǎnr … yìdiǎnr", aEn: "a bit (before adj) ... a little more (after adj)" },
          { zh: "我嗓子疼，想喝___热水。", py: "Wǒ sǎngzi téng, xiǎng hē ___ rèshuǐ.", a: "一点儿", aPy: "yìdiǎnr", aEn: "a little / a bit" },
          { zh: "我今天___累，晚上不想去看电影了。", py: "Wǒ jīntiān ___ lèi, wǎnshang bù xiǎng qù kàn diànyǐng le.", a: "有点儿", aPy: "yǒudiǎnr", aEn: "a bit / somewhat" },
          { zh: "快___，我们快要迟到了！", py: "Kuài ___, wǒmen kuàiyào chídào le!", a: "一点儿", aPy: "yìdiǎnr", aEn: "a little / a bit" }
        ]
      },
      {
        type: "match",
        title: "Match the phrase to the English meaning",
        instructions: "Notice where 有点儿 or 一点儿 sits in each sentence.",
        items: [
          { zh: "这双鞋有点儿大。", py: "Zhè shuāng xié yǒudiǎnr dà.", a: "These shoes are slightly too big (displeased)." },
          { zh: "有没有大一点儿的？", py: "Yǒu méiyǒu dà yìdiǎnr de?", a: "Do you have ones that are slightly bigger?" },
          { zh: "我想买一点儿水果。", py: "Wǒ xiǎng mǎi yìdiǎnr shuǐguǒ.", a: "I'd like to buy a little fruit." },
          { zh: "他今天有点儿不舒服。", py: "Tā jīntiān yǒudiǎnr bù shūfu.", a: "He feels a bit unwell today." },
          { zh: "请声音大一点儿。", py: "Qǐng shēngyīn dà yìdiǎnr.", a: "Please be a little bit louder." },
          { zh: "这道题有点儿难。", py: "Zhè dào tí yǒudiǎnr nán.", a: "This question is a bit difficult." }
        ]
      },
      {
        type: "translate",
        title: "Fix the mistake",
        instructions: "Correct the misplaced 有点儿 or 一点儿 in each sentence.",
        items: [
          { q: "我今天一点儿累。 (I'm a bit tired today)", a: "我今天有点儿累。 (有点儿 goes before adjectives)", py: "Wǒ jīntiān yìdiǎnr lèi.", aPy: "Wǒ jīntiān yǒudiǎnr lèi. (yǒudiǎnr)", aEn: "I'm a bit tired today. (yǒudiǎnr goes before adjectives)" },
          { q: "请说一点儿慢。 (Please speak a bit slower)", a: "请说慢一点儿。 (一点儿 goes after the adjective to mean 'a bit more')", py: "Qǐng shuō yìdiǎnr màn.", aPy: "Qǐng shuō màn yìdiǎnr. (yìdiǎnr)", aEn: "Please speak a bit slower. (yìdiǎnr goes after the adjective to mean 'a bit more')" },
          { q: "这个菜好吃有点儿。 (This dish is a bit delicious)", a: "这个菜很好吃。 (有点儿 is usually for negative feelings, not compliments!)", py: "Zhège cài hǎochī yǒudiǎnr.", aPy: "Zhège cài hěn hǎochī. (yǒudiǎnr)", aEn: "This dish is very delicious. (yǒudiǎnr is usually for negative feelings, not compliments!)" },
          { q: "我要买有点儿面包。 (I want to buy a little bread)", a: "我要买一点儿面包。 (verb + 一点儿 + noun)", py: "Wǒ yào mǎi yǒudiǎnr miànbāo.", aPy: "Wǒ yào mǎi yìdiǎnr miànbāo. (yìdiǎnr)", aEn: "I want to buy a little bread. (verb + yìdiǎnr + noun)" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Use either 有点儿 or 一点儿 correctly.",
        items: [
          { q: "It's a little bit cold today.", a: "今天有点儿冷。", aPy: "Jīntiān yǒudiǎnr lěng.", aEn: "It's a bit cold today." },
          { q: "Could you walk a bit faster?", a: "请你走快一点儿。", aPy: "Qǐng nǐ zǒu kuài yìdiǎnr.", aEn: "Please walk a bit faster." },
          { q: "I'd like to have a little coffee.", a: "我想喝一点儿咖啡。", aPy: "Wǒ xiǎng hē yìdiǎnr kāfēi.", aEn: "I want to drink a little coffee." },
          { q: "This computer is a bit expensive.", a: "这台电脑有点儿贵。", aPy: "Zhè tái diànnǎo yǒudiǎnr guì.", aEn: "This computer is a bit expensive." }
        ]
      }
    ]
  },
  {
    id: "shi-de",
    no: "29",
    title: "The 是……的 Construction",
    zh: "“是……的”句",
    level: "HSK 2",
    skill: "Grammar",
    minutes: 20,
    summary: "When an action has already occurred, use 是……的 to zoom in on the time, place, manner, or person. Never mix it with 了!",
    sections: [
      {
        type: "match",
        title: "What is being emphasized?",
        instructions: "Match each sentence with the element it emphasizes.",
        items: [
          { zh: "我是昨天到北京的。", py: "Wǒ shì zuótiān dào Běijīng de.", a: "Time (when)" },
          { zh: "我们是在大学认识的。", py: "Wǒmen shì zài dàxué rènshi de.", a: "Place (where)" },
          { zh: "他是坐高铁来的。", py: "Tā shì zuò gāotiě lái de.", a: "Manner / Transport (how)" },
          { zh: "这本字典是他买的。", py: "Zhè běn zìdiǎn shì tā mǎi de.", a: "Person / Agent (who)" },
          { zh: "我是跟朋友一起来的。", py: "Wǒ shì gēn péngyou yìqǐ lái de.", a: "Company (with whom)" },
          { zh: "他不是一个人去的。", py: "Tā bú shì yí ge rén qù de.", a: "Negative emphasis (not alone)" }
        ]
      },
      {
        type: "translate",
        title: "Rewrite with 是……的",
        instructions: "Rewrite each sentence using 是……的 to emphasize the underlined detail in brackets.",
        items: [
          { q: "他去年九月来中国。 (emphasize: 去年九月)", a: "他是去年九月来中国的。", py: "Tā qùnián jiǔyuè lái Zhōngguó. (qùnián jiǔyuè)", aPy: "Tā shì qùnián jiǔyuè lái Zhōngguó de.", aEn: "It was last September that he came to China." },
          { q: "我在网上买了这个包。 (emphasize: 在网上)", a: "这个包我是在网上买的。 / 我是在网上买这个包的。", py: "Wǒ zài wǎngshàng mǎi le zhège bāo. (zài wǎngshàng)", aPy: "Zhège bāo wǒ shì zài wǎngshàng mǎi de. / Wǒ shì zài wǎngshàng mǎi zhège bāo de.", aEn: "It was online that I bought this bag." },
          { q: "他们坐飞机去上海。 (emphasize: 坐飞机)", a: "他们是坐飞机去上海的。", py: "Tāmen zuò fēijī qù Shànghǎi. (zuò fēijī)", aPy: "Tāmen shì zuò fēijī qù Shànghǎi de.", aEn: "It was by plane that they went to Shanghai." },
          { q: "谁写的这个汉字？ (emphasize: 谁)", a: "这个汉字是谁写的？", py: "Shéi xiě de zhège Hànzì? (shéi)", aPy: "Zhège Hànzì shì shéi xiě de?", aEn: "Who was it that wrote this Chinese character?" }
        ]
      },
      {
        type: "translate",
        title: "Find the mistake",
        instructions: "Find and fix the error in each 是……的 sentence.",
        items: [
          { q: "我是昨天来了学校的。", a: "我是昨天来学校的。 (never put 了 inside 是……的)", py: "Wǒ shì zuótiān lái le xuéxiào de.", aPy: "Wǒ shì zuótiān lái xuéxiào de. (le; shì……de)", aEn: "I came to school yesterday. (never put le inside shì...de)" },
          { q: "你什么时候是来的？", a: "你是什么时候来的？ (是 must go right in front of the emphasized phrase)", py: "Nǐ shénme shíhou shì lái de?", aPy: "Nǐ shì shénme shíhou lái de? (shì)", aEn: "When did you arrive? (shì must go right in front of the emphasized phrase)" },
          { q: "他不是坐火车来。", a: "他不是坐火车来的。 (don't forget 的 at the end)", py: "Tā bú shì zuò huǒchē lái.", aPy: "Tā bú shì zuò huǒchē lái de. (de)", aEn: "He didn't come by train. (don't forget de at the end)" },
          { q: "我明天是去看电影的。", a: "我明天去看电影。 (是……的 is for past completed actions, not tomorrow)", py: "Wǒ míngtiān shì qù kàn diànyǐng de.", aPy: "Wǒ míngtiān qù kàn diànyǐng. (shì……de)", aEn: "I'm going to see a movie tomorrow. (shì...de is for past completed actions, not tomorrow)" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Use the 是……的 structure for each translation.",
        items: [
          { q: "I came to London in 2020.", a: "我是2020年来伦敦的。", aPy: "Wǒ shì 2020 nián lái Lúndūn de.", aEn: "I came to London in 2020." },
          { q: "Where did you buy this coat?", a: "你这件大衣是在哪儿买的？", aPy: "Nǐ zhè jiàn dàyī shì zài nǎr mǎi de?", aEn: "Where did you buy this coat?" },
          { q: "How did you get here? — I came by bike.", a: "你是在怎么来的？ — 我是骑自行车来的。", aPy: "Nǐ shì zài zěnme lái de? — Wǒ shì qí zìxíngchē lái de.", aEn: "How did you get here? — I came by bicycle." },
          { q: "This cake was made by my mom.", a: "这个蛋糕是我妈妈做的。", aPy: "Zhège dàngāo shì wǒ māma zuò de.", aEn: "This cake was made by my mom." }
        ]
      }
    ]
  },
  {
    id: "direction",
    no: "30",
    title: "Directional Complements",
    zh: "趋向补语",
    level: "HSK 3",
    skill: "Grammar",
    minutes: 25,
    summary: "Describe motion towards or away from the speaker with 来/去, master compounds like 进来, 出来 and 站起来, and learn the golden rule for place nouns.",
    sections: [
      {
        type: "match",
        title: "Match the direction pair to the speaker's perspective",
        instructions: "Remember: 来 moves toward the speaker, 去 moves away from the speaker.",
        items: [
          { zh: "进来", py: "jìnlái", a: "Come in (speaker is inside the room)" },
          { zh: "进去", py: "jìnqu", a: "Go in (speaker is outside the room)" },
          { zh: "出来", py: "chūlái", a: "Come out (speaker is outside)" },
          { zh: "出去", py: "chūqu", a: "Go out (speaker is inside)" },
          { zh: "回来", py: "huílái", a: "Come back (speaker is at base/home)" },
          { zh: "回去", py: "huíqu", a: "Go back (speaker is away from base/home)" },
          { zh: "站起来", py: "zhàn qǐlái", a: "Stand up (upward movement)" },
          { zh: "拿出来", py: "ná chūlái", a: "Take out (outward movement towards speaker)" }
        ]
      },
      {
        type: "fill",
        title: "Complete with the correct direction word",
        instructions: "Fill each gap from the box. Golden rule: location nouns must go between the verb and 来/去 (e.g. 回家去, 进教室来).",
        bank: ["来", "去", "出来", "进去", "起", "下"],
        items: [
          { zh: "外面太冷了，快进屋子___吧！ (speaker is in the room)", py: "Wàimiàn tài lěng le, kuài jìn wūzi ___ ba!", a: "来", aPy: "lái", aEn: "to come (toward the speaker)" },
          { zh: "天黑了，我们快回宿舍___吧。 (speakers are outside)", py: "Tiān hēi le, wǒmen kuài huí sùshè ___ ba.", a: "去", aPy: "qù", aEn: "to go (away from the speaker)" },
          { zh: "他从书包里拿___一本新词典。", py: "Tā cóng shūbāo li ná ___ yì běn xīn cídiǎn.", a: "出来", aPy: "chūlái", aEn: "to come out" },
          { zh: "老师走进教室___，大家马上安静了。", py: "Lǎoshī zǒu jìn jiàoshì ___, dàjiā mǎshàng ānjìng le.", a: "来", aPy: "lái", aEn: "to come (toward the speaker)" },
          { zh: "请大家站___来，我们一起唱首歌。", py: "Qǐng dàjiā zhàn ___ lái, wǒmen yìqǐ chàng shǒu gē.", a: "起", aPy: "qǐ", aEn: "up / to rise (directional complement)" },
          { zh: "走累了吧？我们在树下坐___来休息会儿。", py: "Zǒu lèi le ba? Wǒmen zài shù xià zuò ___ lái xiūxi huìr.", a: "下", aPy: "xià", aEn: "down / to go down (directional complement)" }
        ]
      },
      {
        type: "translate",
        title: "Spot the mistake: Golden Rule of Place",
        instructions: "Rewrite each sentence fixing the word order mistake.",
        items: [
          { q: "我们回去家吧。", a: "我们回家去吧。 (location nouns like 家 must sit between the verb and 去/来)", py: "Wǒmen huí qù jiā ba.", aPy: "Wǒmen huí jiā qù ba. (jiā)", aEn: "Let's go home. (Location nouns like 'home' must sit between the verb and qù/lái.)" },
          { q: "他走进去图书馆了。", a: "他走进图书馆去了。 (图书馆 sits between 进 and 去)", py: "Tā zǒu jìn qù túshūguǎn le.", aPy: "Tā zǒu jìn túshūguǎn qù le. (túshūguǎn; jìn; qù)", aEn: "He walked into the library. (The location 'library' sits between jìn and qù.)" },
          { q: "请站起你来。", a: "请你站起来。 (pronouns go in front of the verb phrase)", py: "Qǐng zhàn qǐ nǐ lái.", aPy: "Qǐng nǐ zhàn qǐlái.", aEn: "Please stand up. (Pronouns go in front of the verb phrase.)" },
          { q: "快上车去，车要开走了！ (speaker is on the train)", a: "快上车来，车要开走了！ (use 来 because speaker is already on board)", py: "Kuài shàngchē qù, chē yào kāizǒu le!", aPy: "Kuài shàngchē lái, chē yào kāizǒu le! (lái)", aEn: "Hurry and get on the train, it's about to leave! (Use lái because the speaker is already on board.)" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Pay close attention to speaker perspective (come vs go) and place noun order.",
        items: [
          { q: "Please come in! (speaker is inside the room)", a: "请进来！", aPy: "Qǐng jìnlái!", aEn: "Please come in!" },
          { q: "He took out his mobile phone from his coat.", a: "他从大衣里拿出了手机。", aPy: "Tā cóng dàyī lǐ náchū le shǒujī.", aEn: "He took his mobile phone out of his coat." },
          { q: "I am going back home now. (speaker is at the office)", a: "我现在回家去了。", aPy: "Wǒ xiànzài huí jiā qù le.", aEn: "I'm going home now." },
          { q: "The teacher asked the students to stand up.", a: "老师让学生们站起来。", aPy: "Lǎoshī ràng xuéshengmen zhàn qǐlái.", aEn: "The teacher asked the students to stand up." }
        ]
      }
    ]
  },
  {
    id: "duration-frequency",
    no: "31",
    title: "Duration & Frequency",
    zh: "时量与动量补语",
    level: "HSK 2",
    skill: "Grammar",
    minutes: 20,
    summary: "Express how long an action lasted (duration) or how many times it occurred (frequency), and master the verb-copying pattern (学汉语学了三年).",
    sections: [
      {
        type: "match",
        title: "Duration vs Frequency vs Point in Time",
        instructions: "Match each time phrase with what kind of concept it conveys.",
        items: [
          { zh: "学了两个小时", py: "xuéle liǎng ge xiǎoshí", a: "Duration (for two hours)" },
          { zh: "去过三次", py: "qùguo sān cì", a: "Frequency (three times)" },
          { zh: "两点钟见", py: "liǎng diǎn zhōng jiàn", a: "Point in time (at 2 o'clock)" },
          { zh: "住了一年半", py: "zhùle yì nián bàn", a: "Duration (for a year and a half)" },
          { zh: "看了一遍", py: "kànle yí biàn", a: "Frequency (once from start to end)" },
          { zh: "等了一会儿", py: "děngle yíhuìr", a: "Duration (for a little while)" }
        ]
      },
      {
        type: "fill",
        title: "Fill in the blank: Verb copying and measure words",
        instructions: "When an action has an object, repeat the verb: Verb + Obj + Verb + 了 + Duration.",
        bank: ["学", "看", "次", "遍", "天", "年"],
        items: [
          { zh: "他学汉语___了三年。", py: "Tā xué Hànyǔ ___ le sān nián.", a: "学", aPy: "xué", aEn: "to study / to learn" },
          { zh: "我看书___了一个小时，眼睛有点儿累。", py: "Wǒ kàn shū ___ le yí ge xiǎoshí, yǎnjing yǒudiǎnr lèi.", a: "看", aPy: "kàn", aEn: "to watch / to read / to look" },
          { zh: "这本书很有意思，我已经看了三___了。", py: "Zhè běn shū hěn yǒu yìsi, wǒ yǐjīng kànle sān ___ le.", a: "遍", aPy: "biàn", aEn: "time (measure word for a complete action from start to finish)" },
          { zh: "我去年去过一___上海。", py: "Wǒ qùnián qùguo yí ___ Shànghǎi.", a: "次", aPy: "cì", aEn: "time (measure word for occurrences or visits)" },
          { zh: "我们在北京住了五___，非常喜欢那里。", py: "Wǒmen zài Běijīng zhùle wǔ ___, fēicháng xǐhuan nàlǐ.", a: "年", aPy: "nián", aEn: "year" },
          { zh: "他病了，在床上躺了整整两___。", py: "Tā bìng le, zài chuáng shang tǎngle zhěngzhěng liǎng ___.", a: "天", aPy: "tiān", aEn: "day" }
        ]
      },
      {
        type: "translate",
        title: "Spot the mistake: Expressing duration and frequency",
        instructions: "Each sentence violates Chinese duration or frequency grammar. Fix it.",
        items: [
          { q: "我学中文三年了。 (pattern: repeat the verb)", a: "我学中文学了三年了。 / 我学了三年中文了。", py: "Wǒ xué Zhōngwén sān nián le.", aPy: "Wǒ xué Zhōngwén xué le sān nián le. / Wǒ xué le sān nián Zhōngwén le.", aEn: "I have been studying Chinese for three years." },
          { q: "他去过中国两遍。 (遍 is for processes from beginning to end)", a: "他去过中国两次。 (use 次 for visits/events)", py: "Tā qù guo Zhōngguó liǎng biàn. (biàn)", aPy: "Tā qù guo Zhōngguó liǎng cì. (cì)", aEn: "He has been to China twice. (Use cì for visits/events.)" },
          { q: "我游泳两个小时昨天。 (time and duration order)", a: "我昨天游了两个小时泳。 / 我昨天游泳游了两个小时。", py: "Wǒ yóuyǒng liǎng gè xiǎoshí zuótiān.", aPy: "Wǒ zuótiān yóu le liǎng gè xiǎoshí yǒng. / Wǒ zuótiān yóuyǒng yóu le liǎng gè xiǎoshí.", aEn: "Yesterday I swam for two hours." },
          { q: "我等了三个小时他。 (pronoun placement)", a: "我等了他三个小时。 (pronouns like 他/你 go directly after the verb, before duration)", py: "Wǒ děng le sān gè xiǎoshí tā.", aPy: "Wǒ děng le tā sān gè xiǎoshí. (tā / nǐ)", aEn: "I waited for him for three hours. (Pronouns like 'he'/'you' go directly after the verb, before duration.)" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Translate using duration and frequency structures.",
        items: [
          { q: "I have lived in Beijing for two years.", a: "我在北京住了两年。", aPy: "Wǒ zài Běijīng zhù le liǎng nián.", aEn: "I lived in Beijing for two years." },
          { q: "I have been to China twice.", a: "我去过两次中国。", aPy: "Wǒ qù guo liǎng cì Zhōngguó.", aEn: "I have been to China twice." },
          { q: "She practiced piano for an hour yesterday.", a: "她昨天练琴练了一个小时。 / 她昨天练了一个小时琴。", aPy: "Tā zuótiān liànqín liàn le yī gè xiǎoshí. / Tā zuótiān liàn le yī gè xiǎoshí qín.", aEn: "She practiced the piano/instrument for an hour yesterday." },
          { q: "Please listen to this audio one more time.", a: "请把这段录音再听一遍。", aPy: "Qǐng bǎ zhè duàn lùyīn zài tīng yī biàn.", aEn: "Please listen to this recording one more time." }
        ]
      }
    ]
  },
  {
    id: "potential",
    no: "32",
    title: "Potential Complements",
    zh: "可能补语",
    level: "HSK 3",
    skill: "Grammar",
    minutes: 25,
    summary: "Express whether an outcome is achievable using verb + 得/不 + result/direction (看得懂, 听不见, 做得完, 买得到) instead of overusing 能 or 可以.",
    sections: [
      {
        type: "match",
        title: "Match affirmative and negative potential pairs",
        instructions: "Affirmative uses 得 (can achieve), negative uses 不 (cannot achieve).",
        items: [
          { zh: "看得懂", py: "kàn de dǒng", a: "Can understand by reading" },
          { zh: "看不懂", py: "kàn bu dǒng", a: "Cannot understand by reading" },
          { zh: "听得见", py: "tīng de jiàn", a: "Can hear (audible)" },
          { zh: "听不见", py: "tīng bu jiàn", a: "Cannot hear (inaudible)" },
          { zh: "做得到", py: "zuò de dào", a: "Can achieve / manage to do" },
          { zh: "做不到", py: "zuò bu dào", a: "Cannot achieve / manage to do" },
          { zh: "买得到", py: "mǎi de dào", a: "Can buy / available" },
          { zh: "买不到", py: "mǎi bu dào", a: "Cannot buy / sold out" }
        ]
      },
      {
        type: "fill",
        title: "Complete with 得 or 不",
        instructions: "Fill each blank with 得 (affirmative) or 不 (negative).",
        bank: ["得", "不"],
        items: [
          { zh: "字太小了，我看不___，请戴上眼镜。", py: "Zì tài xiǎo le, wǒ kàn bu ___, qǐng dài shang yǎnjìng.", a: "清", aPy: "qīng", aEn: "clear (potential complement for seeing/hearing clearly)" },
          { zh: "这里的菜太多了，我们两个人吃___完吗？", py: "Zhèlǐ de cài tài duō le, wǒmen liǎng ge rén chī ___ wán ma?", a: "得", aPy: "de", aEn: "can / able to (affirmative potential complement particle)" },
          { zh: "后排的同学，你们听___见老师说话吗？", py: "Hòupái de tóngxué, nǐmen tīng ___ jiàn lǎoshī shuōhuà ma?", a: "得", aPy: "de", aEn: "can / able to (affirmative potential complement particle)" },
          { zh: "今天的作业实在太多了，我一个人做___完。", py: "Jīntiān de zuòyè shízài tài duō le, wǒ yí ge rén zuò ___ wán.", a: "不", aPy: "bù", aEn: "cannot / unable to (negative potential complement particle)" },
          { zh: "明天的火车票太抢手了，我根本买___到。", py: "Míngtiān de huǒchē piào tài qiǎngshǒu le, wǒ gēnběn mǎi ___ dào.", a: "不", aPy: "bù", aEn: "cannot / unable to (negative potential complement particle)" }
        ]
      },
      {
        type: "translate",
        title: "Spot the mistake: Avoid overusing 能/不能",
        instructions: "English speakers often say 我不能懂 instead of natural Chinese. Rewrite each sentence.",
        items: [
          { q: "我不能懂这个汉字。", a: "我看不懂这个汉字。 (use 看不懂 for comprehension of text)", py: "Wǒ bù néng dǒng zhège Hànzì.", aPy: "Wǒ kàn bù dǒng zhège Hànzì. (kàn bù dǒng)", aEn: "I can't understand this Chinese character. (Use kàn bù dǒng for reading comprehension.)" },
          { q: "你能听见吗？ — 我不听见。", a: "我听不见。 (negative potential is 听不见, not 不听见)", py: "Nǐ néng tīngjiàn ma? — Wǒ bù tīngjiàn.", aPy: "Wǒ tīng bù jiàn. (tīng bù jiàn; bù tīngjiàn)", aEn: "I can't hear it. (The negative potential form is tīng bù jiàn, not bù tīngjiàn.)" },
          { q: "菜太多，我吃不了完。", a: "菜太多，我吃不完。 (pattern: verb + 不 + complement, no 了)", py: "Cài tài duō, wǒ chī bù liǎo wán.", aPy: "Cài tài duō, wǒ chī bù wán. (bù; le)", aEn: "There is too much food; I can't finish it. (Pattern: verb + bù + complement, without le.)" },
          { q: "他跑得太快了，我跑不跟他。", a: "他跑得太快了，我跑不过他。 / 我跟不上他。", py: "Tā pǎo de tài kuài le, wǒ pǎo bù gēn tā.", aPy: "Tā pǎo de tài kuài le, wǒ pǎo bù guò tā. / Wǒ gēn bù shàng tā.", aEn: "He runs too fast; I can't outrun him. / I can't keep up with him." }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Use potential complements in your answers.",
        items: [
          { q: "Can you understand this Chinese menu?", a: "你看得懂这份中文菜单吗？", aPy: "Nǐ kàn de dǒng zhè fèn Zhōngwén càidān ma?", aEn: "Can you read and understand this Chinese menu?" },
          { q: "Please speak a bit louder, I can't hear you.", a: "请大声一点儿，我听不见。", aPy: "Qǐng dàshēng yīdiǎnr, wǒ tīng bù jiàn.", aEn: "Please speak a little louder; I can't hear you." },
          { q: "There are so many dishes, we can't finish them.", a: "菜太多了，我们吃不完。", aPy: "Cài tài duō le, wǒmen chī bù wán.", aEn: "There is too much food; we can't finish it." },
          { q: "I couldn't buy the train ticket.", a: "我买不到火车票。", aPy: "Wǒ mǎi bù dào huǒchēpiào.", aEn: "I can't buy a train ticket." }
        ]
      }
    ]
  },
  {
    id: "zhe",
    no: "33",
    title: "Continuous State with 着",
    zh: "存现句与“着”",
    level: "HSK 2",
    skill: "Grammar",
    minutes: 20,
    summary: "Distinguish ongoing actions (在 + verb) from ongoing static states (verb + 着), and master existential sentences (桌子上放着一本书, 门开着).",
    sections: [
      {
        type: "match",
        title: "Action in progress (在) vs Ongoing state (着)",
        instructions: "Match each phrase to whether it describes an ongoing action or an enduring state.",
        items: [
          { zh: "门开着", py: "mén kāi zhe", a: "The door is open (static state)" },
          { zh: "他在开门", py: "tā zài kāi mén", a: "He is opening the door (action in progress)" },
          { zh: "穿上大衣", py: "chuān shang dàyī", a: "Put on an overcoat (action)" },
          { zh: "穿着大衣", py: "chuān zhe dàyī", a: "Wearing an overcoat (static state)" },
          { zh: "墙上挂着一张中国地图", py: "qiáng shang guà zhe yì zhāng Zhōngguó dìtú", a: "A map of China is hanging on the wall (existential)" },
          { zh: "手里拿着一杯温水", py: "shǒu li ná zhe yì bēi wēnshuǐ", a: "Holding a cup of warm water (state)" }
        ]
      },
      {
        type: "fill",
        title: "Choose 在 or 着",
        instructions: "Fill each gap with 在 (active progress) or 着 (resulting state).",
        bank: ["在", "着"],
        items: [
          { zh: "外边风很大，房间的窗户关___呢。", py: "Wàibian fēng hěn dà, fángjiān de chuānghu guān ___ ne.", a: "着", aPy: "zhe", aEn: "continuous state particle (attached after a verb)" },
          { zh: "快下雨了，妈妈正___关阳台的窗户。", py: "Kuài xiàyǔ le, māma zhèng ___ guān yángtái de chuānghu.", a: "在", aPy: "zài", aEn: "in the middle of doing (progressive action marker)" },
          { zh: "桌子上放___三本中文课本和一个水杯。", py: "Zhuōzi shang fàng ___ sān běn Zhōngwén kèběn hé yí ge shuǐbēi.", a: "着", aPy: "zhe", aEn: "continuous state particle (attached after a verb)" },
          { zh: "老师笑___对大家说：“请同学们坐下。”", py: "Lǎoshī xiào ___ duì dàjiā shuō: “Qǐng tóngxuémen zuòxia.”", a: "着", aPy: "zhe", aEn: "continuous state particle (attached after a verb)" },
          { zh: "黑板上写___明天的考试时间。", py: "Hēibǎn shang xiě ___ míngtiān de kǎoshì shíjiān.", a: "着", aPy: "zhe", aEn: "continuous state particle (attached after a verb)" }
        ]
      },
      {
        type: "translate",
        title: "Fix the existential word order",
        instructions: "Pattern: Location + Verb + 着 + Noun phrase (e.g. 门口站着一个人, NOT 一个人站着门口).",
        items: [
          { q: "一本书放着桌子上。", a: "桌子上放着一本书。 (Location comes first in existential sentences)", py: "Yī běn shū fàng zhe zhuōzi shàng.", aPy: "Zhuōzi shàng fàng zhe yī běn shū.", aEn: "There is a book on the table. (Location comes first in existential sentences.)" },
          { q: "他现在戴一顶蓝帽子。 (state of wearing)", a: "他现在戴着一顶蓝帽子。", py: "Tā xiànzài dài yī dǐng lán màozi.", aPy: "Tā xiànzài dài zhe yī dǐng lán màozi.", aEn: "He is wearing a blue hat right now." },
          { q: "门没开着。 (negating a state uses 没 + verb without 着)", a: "门没开。", py: "Mén méi kāi zhe. (méi; zhe)", aPy: "Mén méi kāi.", aEn: "The door isn't open." },
          { q: "他在看着电视吃饭。 (verb 1 + 着 shows manner of verb 2)", a: "他看着电视吃饭。", py: "Tā zài kàn zhe diànshì chīfàn. (zhe)", aPy: "Tā kàn zhe diànshì chīfàn.", aEn: "He eats while watching TV." }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Use the aspect particle 着 in each sentence.",
        items: [
          { q: "The classroom door is open.", a: "教室的门开着。", aPy: "Jiàoshì de mén kāi zhe.", aEn: "The classroom door is open." },
          { q: "There is a cup of hot tea on the table.", a: "桌子上放着一杯热茶。", aPy: "Zhuōzi shàng fàng zhe yī bēi rè chá.", aEn: "There is a cup of hot tea on the table." },
          { q: "She is wearing a white dress today.", a: "她今天穿着一条白裙子。", aPy: "Tā jīntiān chuān zhe yī tiáo bái qúnzi.", aEn: "She is wearing a white skirt today." },
          { q: "He said with a smile: 'Nice to meet you.'", a: "他笑着说：“很高兴认识你。”", aPy: "Tā xiào zhe shuō: 'Hěn gāoxìng rènshi nǐ.'", aEn: "He smiled and said, 'Nice to meet you.'" }
        ]
      }
    ]
  },
  {
    id: "health",
    no: "34",
    title: "Health & Seeing a Doctor",
    zh: "看病与健康",
    level: "HSK 2",
    skill: "Vocabulary",
    minutes: 20,
    summary: "Describe illness and symptoms (发烧, 头疼, 感冒, 肚子疼), understand prescriptions and medical advice (按时吃药, 多喝热水, 好好休息).",
    sections: [
      {
        type: "match",
        title: "Match medical terms to English",
        instructions: "Match each symptom or medical action to its meaning.",
        items: [
          { zh: "感冒", py: "gǎnmào", a: "Catch a cold / have a cold" },
          { zh: "发烧", py: "fāshāo", a: "Have a fever" },
          { zh: "头疼", py: "tóuténg", a: "Headache" },
          { zh: "肚子疼", py: "dùzi téng", a: "Stomachache" },
          { zh: "咳嗽", py: "késou", a: "Cough" },
          { zh: "吃药", py: "chī yào", a: "Take medicine" },
          { zh: "量体温", py: "liáng tǐwēn", a: "Take one's temperature" },
          { zh: "舒服 / 难受", py: "shūfu / nánshòu", a: "Comfortable / feeling unwell" }
        ]
      },
      {
        type: "fill",
        title: "Complete the doctor's consultation",
        instructions: "Fill each gap from the word bank.",
        bank: ["哪儿", "发烧", "按时", "多喝", "好好"],
        items: [
          { zh: "医生：你身体___觉得不舒服？", py: "Yīshēng: Nǐ shēntǐ ___ juéde bù shūfu?", a: "哪儿", aPy: "nǎr", aEn: "where" },
          { zh: "病人：我头疼，咳嗽，而且还有点儿___。", py: "Bìngrén: Wǒ tóuténg, késou, érqiě hái yǒudiǎnr ___.", a: "发烧", aPy: "fāshāo", aEn: "to have a fever" },
          { zh: "医生：这个感冒药一天吃三次，饭后___吃两片。", py: "Yīshēng: Zhège gǎnmàoyào yì tiān chī sān cì, fànhòu ___ chī liǎng piàn.", a: "按时", aPy: "ànshí", aEn: "on time / on schedule" },
          { zh: "医生：回去以后要___温水，别吃辛辣生冷食物。", py: "Yīshēng: Huíqu yǐhòu yào ___ wēnshuǐ, bié chī xīnlà shēnglěng shíwù.", a: "多喝", aPy: "duō hē", aEn: "to drink more" },
          { zh: "医生：多卧床，在家里___休息两天。", py: "Yīshēng: Duō wòchuáng, zài jiā li ___ xiūxi liǎng tiān.", a: "好好", aPy: "hǎohǎo", aEn: "well / properly / thoroughly" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Translate common health and medical phrases.",
        items: [
          { q: "I caught a cold and have a headache.", a: "我感冒了，而且头很疼。", aPy: "Wǒ gǎnmào le, érqiě tóu hěn téng.", aEn: "I have a cold, and my head hurts a lot." },
          { q: "Take this medicine three times a day, two pills each time.", a: "这个药一天吃三次，一次吃两片。", aPy: "Zhège yào yī tiān chī sān cì, yī cì chī liǎng piàn.", aEn: "Take this medicine three times a day, two tablets each time." },
          { q: "Where does it hurt? — My stomach hurts.", a: "你哪儿疼？ — 我肚子疼。", aPy: "Nǐ nǎr téng? — Wǒ dùzi téng.", aEn: "Where does it hurt? — My stomach hurts." },
          { q: "Drink plenty of warm water and rest well.", a: "多喝温水，好好休息。", aPy: "Duō hē wēnshuǐ, hǎohǎo xiūxi.", aEn: "Drink plenty of warm water and get good rest." }
        ]
      }
    ]
  },
  {
    id: "reading-food",
    no: "35",
    title: "Reading: Chinese Food & Ordering",
    zh: "阅读：中国美食与点菜",
    level: "HSK 2",
    skill: "Reading",
    minutes: 20,
    summary: "Read a story about dining at a traditional restaurant with friends, exploring classic dishes, tastes (酸甜苦辣), and dining etiquette.",
    sections: [
      {
        type: "reading",
        title: "Read the story",
        instructions: "Read the passage, then answer the questions in Chinese.",
        passage: "星期五晚上，马克和中国朋友李华去一家有名的中国餐馆吃饭。服务员热情地拿来菜单。马克喜欢吃肉，但是不能吃太辣的菜；李华喜欢吃清淡的蔬菜。他们点了一份酸甜可口的糖醋里脊、一份少辣的宫保鸡丁和一盘新鲜的炒青菜，还点了一大碗西红柿鸡蛋汤。服务员问：“两位喝点儿什么？”马克要了一壶热绿茶。菜很快就上齐了，色香味俱全。马克高兴地说：“中国菜真的太好吃了，以后我要经常来！”最后，李华主动去前台买单，马克说：“下次一定要让我请客！”",
        pinyin: "Xīngqīwǔ wǎnshang, Mǎkè hé Zhōngguó péngyou Lǐ Huá qù yì jiā yǒumíng de Zhōngguó cānguǎn chīfàn. Fúwùyuán rèqíng de nálái càidān. Mǎkè xǐhuan chī ròu, dànshì bù néng chī tài là de cài; Lǐ Huá xǐhuan chī qīngdàn de shūcài. Tāmen diǎnle yí fèn suāntián kěkǒu de tángcù lǐji, yí fèn shǎo là de gōngbǎo jīdīng hé yì pán xīnxiān de chǎo qīngcài, hái diǎnle yí dà wǎn xīhóngshì jīdàntāng. Fúwùyuán wèn: “Liǎng wèi hē diǎnr shénme?” Mǎkè yàole yì hú rè lǜchá. Cài kuài jiù shàng qí le, sèxiāngwèi jùquán. Mǎkè gāoxìng de shuō: “Zhōngguó cài zhēnde tài hǎochī le, yǐhòu wǒ yào jīngcháng lái!” Zuìhòu, Lǐ Huá zhǔdòng qù qiántái mǎidān, Mǎkè shuō: “Xià cì yídìng yào ràng wǒ qǐngkè!”",
        items: [
          { q: "马克和李华一共点了几个菜和一个汤？", py: "Mǎkè hé Lǐ Huá yígòng diǎn le jǐ ge cài hé yí ge tāng?", a: "三个菜和一个汤。", aPy: "Sān ge cài hé yí ge tāng.", aEn: "Three dishes and one soup (sweet & sour pork, Kung Pao chicken, stir-fried greens, tomato egg soup)." },
          { q: "马克为什么不点特辣的菜？", py: "Mǎkè wèishénme bù diǎn tè là de cài?", a: "因为他不能吃太辣的菜。", aPy: "Yīnwèi tā bù néng chī tài là de cài.", aEn: "Because he can't eat overly spicy food." },
          { q: "他们点了什么热饮？", py: "Tāmen diǎn le shénme rèyǐn?", a: "一壶热绿茶。", aPy: "Yì hú rè lǜchá.", aEn: "A pot of hot green tea." },
          { q: "最后是谁去买单的？", py: "Zuìhòu shì shéi qù mǎidān de?", a: "李华买单的。", aPy: "Lǐ Huá mǎidān de.", aEn: "Li Hua paid the bill (Mark said he'll treat next time)." }
        ]
      },
      {
        type: "translate",
        title: "Restaurant expressions",
        instructions: "Translate these useful dining expressions into Chinese.",
        items: [
          { q: "Waiter, the menu please!", a: "服务员，请给我们菜单！", aPy: "Fúwùyuán, qǐng gěi wǒmen càidān!", aEn: "Waiter, please give us the menu!" },
          { q: "We would like a pot of hot tea.", a: "我们要一壶热茶。", aPy: "Wǒmen yào yī hú rè chá.", aEn: "We would like a pot of hot tea." },
          { q: "Please don't make it too spicy.", a: "请不要做得太辣。 / 少放点儿辣。", aPy: "Qǐng bùyào zuò de tài là. / Shǎo fàng diǎnr là.", aEn: "Please don't make it too spicy. / Put in less spice." },
          { q: "Check, please! It's my treat today.", a: "买单！今天我请客。", aPy: "Mǎidān! Jīntiān wǒ qǐngkè.", aEn: "Check, please! Today it's my treat." }
        ]
      }
    ]
  },
  {
    id: "liushu",
    no: "36",
    title: "How Characters Work: The Six Categories",
    zh: "汉字造字法：六书",
    level: "Beginner",
    skill: "Writing",
    minutes: 25,
    summary: "Unlock the code of written Chinese: master the Six Writings (六书 liùshū) — pictograms, ideograms, associative compounds, and phono-semantic formulas — plus stroke order rules.",
    sections: [
      {
        type: "match",
        title: "Match the character to its formation category",
        instructions: "Connect each character or character group with its Six Writings (六书) formation type.",
        items: [
          { zh: "日、月、山、木", py: "rì, yuè, shān, mù", a: "Pictogram (象形 — drawing of physical object)", aPy: "xiàngxíng", aEn: "Pictogram (drawing of a physical object)" },
          { zh: "上、下、本、刃", py: "shàng, xià, běn, rèn", a: "Simple Ideogram (指事 — abstract indicator stroke)", aPy: "zhǐshì", aEn: "Simple Ideogram (abstract indicator stroke)" },
          { zh: "休、明、林、看", py: "xiū, míng, lín, kàn", a: "Compound Ideogram (会意 — person+tree=rest, sun+moon=bright)", aPy: "huìyì", aEn: "Compound Ideogram (person + tree = rest, sun + moon = bright)" },
          { zh: "晴、清、情、请", py: "qíng, qīng, qíng, qǐng", a: "Phono-semantic (形声 — radical meaning + sound clue)", aPy: "xíngshēng", aEn: "Phono-semantic compound (meaning radical + sound clue)" },
          { zh: "老、考", py: "lǎo, kǎo", a: "Derivative Cognates (转注 — shared ancient root)", aPy: "zhuǎnzhù", aEn: "Derivative Cognates (characters sharing an ancient root)" },
          { zh: "来、我、北、万", py: "lái, wǒ, běi, wàn", a: "Phonetic Loan (假借 — borrowed existing character for sound)", aPy: "jiǎjiè", aEn: "Phonetic Loan (existing character borrowed for its sound)" }
        ]
      },
      {
        type: "fill",
        title: "Phono-semantic decomposition (形旁 vs 声旁)",
        instructions: "Over 80% of Chinese characters are phono-semantic. Fill each gap with the meaning radical or sound component from the box.",
        bank: ["日", "氵", "女", "讠", "青", "马"],
        items: [
          { zh: "晴 (sunny): 意义部分是___ (sun)，声音部分是___ (qīng)。", py: "Qíng (sunny): Yìyì bùfen shì ___ (sun), shēngyīn bùfen shì ___ (qīng).", a: "日 … 青", aPy: "rì ... qīng", aEn: "sun radical (rì) ... qīng phonetic component (forms 晴 qíng, clear/sunny)" },
          { zh: "清 (clear water): 意义部分是___ (water)，声音部分是___ (qīng)。", py: "Qīng (clear water): Yìyì bùfen shì ___ (water), shēngyīn bùfen shì ___ (qīng).", a: "氵 … 青", aPy: "sāndiǎnshuǐ (shuǐ) ... qīng", aEn: "three-drop water radical ... qīng phonetic component (forms 清 qīng, clear)" },
          { zh: "妈 (mother): 意义部分是___ (female)，声音部分是___ (mǎ)。", py: "Mā (mother): Yìyì bùfen shì ___ (female), shēngyīn bùfen shì ___ (mǎ).", a: "女 … 马", aPy: "nǚ ... mǎ", aEn: "woman radical ... horse phonetic component (forms 妈 mā, mother)" },
          { zh: "请 (please): 意义部分是___ (speech)，声音部分是___ (qīng)。", py: "Qǐng (please): Yìyì bùfen shì ___ (speech), shēngyīn bùfen shì ___ (qīng).", a: "讠 … 青", aPy: "yánzìpáng (yán) ... qīng", aEn: "speech radical ... qīng phonetic component (forms 请 qǐng, please)" }
        ]
      },
      {
        type: "translate",
        title: "Character logic & stroke order rules",
        instructions: "Explain the visual logic and stroke order of each character.",
        items: [
          { q: "What visual arithmetic forms 休 (xiū, to rest)?", a: "Person (人) + Tree (木) → a person leaning against a tree to rest.", py: "xiū", aPy: "rén; mù", aEn: "Person (rén) + Tree (mù) -> a person leaning against a tree to rest." },
          { q: "What two pictograms combine to form 看 (kàn, to look)?", a: "Hand (手/龵) placed over eye (目), shielding eyes from glare to look.", py: "kàn", aPy: "shǒu; mù", aEn: "Hand (shǒu) placed over eye (mù), shielding the eyes from glare to look." },
          { q: "What does the bottom horizontal dash in 本 (běn) indicate?", a: "The roots or base of the tree (木), giving the meaning 'root / origin / book'.", py: "běn", aPy: "mù", aEn: "The roots or base of the tree (mù), giving the meaning 'root / origin / book'." },
          { q: "Which stroke is written first in 十 (shí, ten)?", a: "The horizontal stroke 一 (rule: horizontal before vertical 先横后竖).", py: "shí", aPy: "yī; xiān héng hòu shù", aEn: "The horizontal stroke 一 (rule: horizontal before vertical)." },
          { q: "Why is the bottom stroke of 回 (huí) written last?", a: "Because of the rule: enter inside before closing the door (先进入后关门).", py: "huí", aPy: "xiān jìnrù hòu guānmén", aEn: "Because of the rule: enter inside before closing the enclosure." }
        ]
      },
      {
        type: "grid",
        title: "Trace and write foundational pictograms and ideograms",
        instructions: "Trace the grey characters in stroke order, then practice writing on your own in the empty Tianzige squares.",
        items: [
          { zh: "日", py: "rì", en: "sun / day (pictogram)", strokes: 4 },
          { zh: "月", py: "yuè", en: "moon / month (pictogram)", strokes: 4 },
          { zh: "山", py: "shān", en: "mountain (pictogram)", strokes: 3 },
          { zh: "水", py: "shuǐ", en: "water (pictogram)", strokes: 4 },
          { zh: "木", py: "mù", en: "tree / wood (pictogram)", strokes: 4 },
          { zh: "人", py: "rén", en: "person (pictogram)", strokes: 2 },
          { zh: "上", py: "shàng", en: "up / above (ideogram)", strokes: 3 },
          { zh: "下", py: "xià", en: "down / below (ideogram)", strokes: 3 },
          { zh: "本", py: "běn", en: "root / origin (ideogram)", strokes: 5 },
          { zh: "休", py: "xiū", en: "to rest (compound)", strokes: 6 }
        ]
      }
    ]
  },
  {
    id: "idioms",
    no: "37",
    title: "Common Idioms & Fables",
    zh: "常用成语与典故",
    level: "Intermediate",
    skill: "Reading & Culture",
    minutes: 25,
    eyebrow: "Paper 37 · Intermediate · Reading & Culture",
    summary: "Master foundational four-character idioms (成语 chéngyǔ) and classic Chinese proverbs: match idioms to English equivalents, complete character gaps, and read the classical fable of 塞翁失马.",
    sections: [
      {
        type: "match",
        title: "Match the idiom to its English meaning",
        instructions: "Match each four-character idiom with its English meaning and metaphor.",
        items: [
          { zh: "画蛇添足", py: "huà shé tiān zú", a: "Ruining work by adding redundant extras (drawing feet on a snake)" },
          { zh: "井底之蛙", py: "jǐng dǐ zhī wā", a: "A person with narrow vision and limited perspective (frog in a well)" },
          { zh: "入乡随俗", py: "rù xiāng suí sú", a: "When in Rome, do as the Romans do (adapt to local customs)" },
          { zh: "半途而废", py: "bàn tú ér fèi", a: "Give up halfway / leave an endeavor unfinished" },
          { zh: "塞翁失马", py: "sài wēng shī mǎ", a: "A blessing in disguise / misfortune turning into good fortune" },
          { zh: "自相矛盾", py: "zì xiāng máo dùn", a: "Self-contradictory (unpierceable shield vs all-piercing spear)" },
          { zh: "一箭双雕", py: "yí jiàn shuāng diāo", a: "Kill two birds with one stone (pierce two eagles with one arrow)" },
          { zh: "马到成功", py: "mǎ dào chéng gōng", a: "Immediate success / victory upon arrival" }
        ]
      },
      {
        type: "fill",
        title: "Complete the four-character idioms",
        instructions: "Complete each four-character idiom by filling the gap with the missing character from the box.",
        bank: ["兔", "竹", "新", "中", "赴", "琴"],
        items: [
          { zh: "守株待___ (Waiting passively by the stump for another rabbit)", py: "Shǒu zhū dài ___", a: "兔", aPy: "tù", aEn: "rabbit / hare" },
          { zh: "胸有成___ (Calm confidence with a completed bamboo in mind)", py: "Xiōng yǒu chéng ___", a: "竹", aPy: "zhú", aEn: "bamboo" },
          { zh: "温故知___ (Reviewing the old to gain fresh insights)", py: "Wēn gù zhī ___", a: "新", aPy: "xīn", aEn: "new" },
          { zh: "百发百___ (Every shot hits dead-center; 100% accuracy)", py: "Bǎi fā bǎi ___", a: "中", aPy: "zhōng", aEn: "middle / center" },
          { zh: "全力以___ (Spare no effort / go all out with all strength)", py: "Quán lì yǐ ___", a: "赴", aPy: "fù", aEn: "to go to / to attend" },
          { zh: "对牛弹___ (Preaching to deaf ears / playing lute to a cow)", py: "Duì niú tán ___", a: "琴", aPy: "qín", aEn: "stringed musical instrument / zither" }
        ]
      },
      {
        type: "translate",
        title: "Explain the cultural metaphors & fables",
        instructions: "Explain the story origin and moral reasoning of each idiom.",
        items: [
          { q: "Why did the man in 画蛇添足 (Draw snake, add feet) lose the jar of wine?", a: "Because he finished first, but arrogantly took time to add feet to his snake; another painter finished while he was doing so and took the wine since snakes have no feet.", py: "huà shé tiān zú" },
          { q: "What two weapons gave birth to the modern Chinese word for 'contradiction' (矛盾 máodùn)?", a: "An unbreakable shield (盾 dùn) and an all-piercing spear (矛 máo), sold by the same merchant who claimed each was supreme.", py: "máodùn", aPy: "dùn; máo", aEn: "An unbreakable shield (dùn) and an all-piercing spear (máo), sold by the same merchant who claimed each was unbeatable." },
          { q: "What animal and mistake are featured in the idiom 守株待兔?", a: "A rabbit (hare) that ran into a stump and died; the mistake is waiting passively for pure luck instead of working diligently.", py: "shǒu zhū dài tù" },
          { q: "In the idiom 井底之蛙, what visitor opened the frog's eyes to the vast world?", a: "A giant sea turtle from the Eastern Sea who described the boundless ocean.", py: "jǐng dǐ zhī wā" },
          { q: "What does 胸有成竹 literally mean and how does it relate to confidence?", a: "'Having a finished bamboo in one's chest'—painter Wen Tong envisioned the complete bamboo before touching brush to paper, symbolizing thorough preparation.", py: "xiōng yǒu chéng zhú" },
          { q: "Which four-character expression describes someone radiating peak charisma or 'unmatched rizz'?", a: "魅力四射 (mèilì sìshè) — radiating charisma in all directions.", aPy: "mèilì sìshè", aEn: "Radiating charisma in all directions." }
        ]
      },
      {
        type: "reading",
        title: "Reading: 塞翁失马 (A Blessing in Disguise)",
        instructions: "Read the classical fable below, then answer the questions.",
        passage: "从前，边境有一位老人，大家都叫他塞翁。一天，他家的马跑到了邻国。邻居们都来安慰他，塞翁却笑着说：'这怎么知道不是一件好事呢？' 几个月后，那匹马不仅跑了回来，还带回了一群良马。邻居们都来向他道贺，塞翁却皱起眉头说：'这怎么知道不会带来灾祸呢？' 后来，塞翁的儿子喜欢骑马，不小心从马上摔下来，摔断了腿。邻居们又来安慰他，塞翁平静地说：'这也可能是好事。' 一年后，边境爆发了战争，所有的年轻人都被征去当兵打仗，很多人战死了。而塞翁的儿子因为腿有残疾，留在家中，父子俩都保全了性命。这就是成语'塞翁失马，焉知非福'的由来。",
        pinyin: "Cóngqián, biānjìng yǒu yí wèi lǎorén, dàjiā dōu jiào tā Sàiwēng. Yì tiān, tā jiā de mǎ pǎo dào le línguó. Línjūmen dōu lái ānwèi tā, Sàiwēng què xiào zhe shuō: 'Zhè zěnme zhīdào bú shì yí jiàn hǎoshì ne?' Jǐ ge yuè hòu, nà pǐ mǎ bùjǐn pǎo le huílái, hái dài huí le yì qún liángmǎ. Línjūmen dōu lái xiàng tā dàohè, Sàiwēng què zhòuqǐ méitóu shuō: 'Zhè zěnme zhīdào bú huì dàilái zāihuò ne?' Hòulái, Sàiwēng de érzi xǐhuan qímǎ, bù xiǎoxīn cóng mǎ shang shuāi xiàlai, shuāi duàn le tuǐ. Línjūmen yòu lái ānwèi tā, Sàiwēng píngjìng de shuō: 'Zhè yě kěnéng shì hǎoshì.' Yì nián hòu, biānjìng bàofā le zhànzhēng, suǒyǒu de niánqīngrén dōu bèi zhēng qù dāngbīng dǎzhàng, hěn duō rén zhànsǐ le. Ér Sàiwēng de érzi yīnwèi tuǐ yǒu cánjí, liú zài jiā zhōng, fùzǐ liǎ dōu bǎoquán le xìngmìng. Zhè jiù shì chéngyǔ 'Sàiwēng shī mǎ, yān zhī fēi fú' de yóulái.",
        items: [
          { q: "Why was the old man not upset when his horse first ran away?", a: "He believed that misfortunes can unexpectedly turn into good fortune." },
          { q: "What unexpected event happened months after the horse vanished?", a: "The horse returned on its own, bringing back a herd of fine wild horses." },
          { q: "What happened to the son when riding the new horses?", a: "He fell from the horse and broke his leg." },
          { q: "How did the broken leg end up saving the son's life?", a: "When war broke out and all able young men were conscripted and died, his disability kept him safely home with his father." },
          { q: "What life lesson does '塞翁失马，焉知非福' teach?", a: "Misfortune may prove to be a blessing in disguise; remain humble in success and resilient in hardship.", py: "Sài wēng shī mǎ, yān zhī fēi fú" }
        ]
      }
    ]
  },
  {
    id: "de-de-de",
    no: "38",
    title: "The Three 'de's: 的, 得 and 地",
    zh: "结构助词：的、得、地",
    level: "HSK 2",
    skill: "Grammar",
    minutes: 25,
    eyebrow: "Paper 38 · HSK 2 · Grammar",
    summary: "Master the golden rules of the three structural particles (的, 得, 地): distinguish noun modifiers, complements of degree and state (跑得快), and adverbial markers (慢慢地走).",
    sections: [
      {
        type: "match",
        title: "Match the particle to its grammatical function",
        instructions: "Match each structural particle and pattern with its grammatical role.",
        items: [
          { zh: "的 (Noun modifier)", py: "de", a: "Placed before nouns: Adjective / Pronoun + 的 + Noun (我的书, 红色的苹果)", aPy: "de; wǒ de shū, hóngsè de píngguǒ", aEn: "Placed before nouns: Adjective / Pronoun + de + Noun (my book, red apple)" },
          { zh: "得 (Complement of degree/state)", py: "de", a: "Placed after verbs or adjectives to describe outcome/extent: Verb + 得 + 很 / 怎么样 (跑得快, 玩得开心)", aPy: "de; hěn / zěnmeyàng; pǎo de kuài, wán de kāixīn", aEn: "Placed after verbs or adjectives to describe outcome/extent: Verb + de + very / how (run fast, have a great time)" },
          { zh: "地 (Adverbial marker)", py: "de", a: "Placed before verbs to describe manner of action: Adjective + 地 + Verb (慢慢地走, 高兴地说)", aPy: "de; mànmàn de zǒu, gāoxìng de shuō", aEn: "Placed before verbs to describe manner of action: Adjective + de + Verb (walk slowly, say happily)" },
          { zh: "得 (Result & capability evaluation)", py: "de", a: "Evaluates how an action was performed: 他考得怎么样？ (How did he do on the exam?)", aPy: "Tā kǎo de zěnmeyàng?", aEn: "Evaluates how an action was performed: How did he do on the exam?" },
          { zh: "的 (Omission of modified noun)", py: "de", a: "Replaces an already understood noun: 这本是新的，那本是旧的。(This one is new, that is old)", aPy: "Zhè běn shì xīn de, nà běn shì jiù de.", aEn: "Replaces an already understood noun: This one is new, that one is old." },
          { zh: "地 (Mental state before action)", py: "de", a: "Shows speaker attitude or emotion while acting: 认真地听 (listen attentively)", aPy: "rènzhēn de tīng", aEn: "Shows speaker attitude or emotion while acting: listen attentively" }
        ]
      },
      {
        type: "fill",
        title: "Complete with 的, 得, or 地",
        instructions: "Choose the correct structural particle (的, 得, or 地) to complete each sentence.",
        bank: ["的", "得", "地"],
        items: [
          { zh: "这是我___中文老师，她讲课很有意思。", py: "Zhè shì wǒ ___ Zhōngwén lǎoshī, tā jiǎngkè hěn yǒu yìsi.", a: "的", aPy: "de", aEn: "possessive / attributive modifier particle (before nouns)" },
          { zh: "他汉语说___非常流利，就像中国人一样。", py: "Tā Hànyǔ shuō ___ fēicháng liúlì, jiù xiàng Zhōngguórén yíyàng.", a: "得", aPy: "de", aEn: "degree / result complement particle (after verbs or adjectives)" },
          { zh: "听到好消息，弟弟高兴___跳了起来。", py: "Tīngdào hǎo xiāoxi, dìdi gāoxìng ___ tiào le qǐlai.", a: "地", aPy: "de", aEn: "adverbial manner particle (before verbs)" },
          { zh: "今天的天气真___好，我们去公园散步吧。", py: "Jīntiān de tiānqì zhēn ___ hǎo, wǒmen qù gōngyuán sànbù ba.", a: "的", aPy: "de", aEn: "possessive / attributive modifier particle (before nouns)" },
          { zh: "昨天晚上的聚会，大家玩___很开心。", py: "Zuótiān wǎnshang de jùhuì, dàjiā wán ___ hěn kāixīn.", a: "得", aPy: "de", aEn: "degree / result complement particle (after verbs or adjectives)" },
          { zh: "外面刚下过雨，请大家慢___走，小心滑倒。", py: "Wàimiàn gāng xià guo yǔ, qǐng dàjiā màn ___ zǒu, xiǎoxīn huádǎo.", a: "地", aPy: "de", aEn: "adverbial manner particle (before verbs)" },
          { zh: "她唱___歌好听极了，大家都鼓掌欢迎。", py: "Tā chàng ___ gē hǎotīng jí le, dàjiā dōu gǔzhǎng huānyíng.", a: "的", aPy: "de", aEn: "possessive / attributive modifier particle (before nouns)" },
          { zh: "加了一整天班，他累___连晚饭都不想吃了。", py: "Jiā le yì zhěng tiān bān, tā lèi ___ lián wǎnfàn dōu bù xiǎng chī le.", a: "得", aPy: "de", aEn: "degree / result complement particle (after verbs or adjectives)" }
        ]
      },
      {
        type: "translate",
        title: "Spot the mistake: Fix the structural particle",
        instructions: "Identify the incorrect 'de' particle and write the grammatically correct sentence.",
        items: [
          { q: "我跑的很快。(Mistake: action complement)", a: "我跑得很快。 (Use 得 after verbs to describe the manner or degree of an action)", py: "Wǒ pǎo de hěn kuài.", aPy: "Wǒ pǎo de hěn kuài. (de)", aEn: "I run very fast. (Use de [得] after verbs to describe the manner or degree of an action.)" },
          { q: "孩子们高兴的跑进了公园。(Mistake: adverbial manner)", a: "孩子们高兴地跑进了公园。 (Use 地 when an adjective describes how an action is performed)", py: "Háizimen gāoxìng de pǎo jìn le gōngyuán.", aPy: "Háizimen gāoxìng de pǎo jìn le gōngyuán. (de)", aEn: "The children ran happily into the park. (Use de [地] when an adjective describes how an action is performed.)" },
          { q: "他买了一件很漂亮地衣服。(Mistake: noun modifier)", a: "他买了一件很漂亮的衣服。 (Use 的 before nouns)", py: "Tā mǎi le yī jiàn hěn piàoliang de yīfu.", aPy: "Tā mǎi le yī jiàn hěn piàoliang de yīfu. (de)", aEn: "He bought a very pretty piece of clothing. (Use de [的] before nouns.)" },
          { q: "你昨天的考试考的怎么样？(Mistake: complement after verb)", a: "你昨天的考试考得怎么样？ (Use 得 to evaluate verb outcome: 考得怎么样)", py: "Nǐ zuótiān de kǎoshì kǎo de zěnmeyàng?", aPy: "Nǐ zuótiān de kǎoshì kǎo de zěnmeyàng? (de; kǎo de zěnmeyàng)", aEn: "How did you do on yesterday's exam? (Use de [得] to evaluate verb outcome.)" },
          { q: "老师认真得给我们讲解语法。(Mistake: manner before verb)", a: "老师认真地给我们讲解语法。 (Use 地 before the verb 讲解 to show manner)", py: "Lǎoshī rènzhēn de gěi wǒmen jiǎngjiě yǔfǎ.", aPy: "Lǎoshī rènzhēn de gěi wǒmen jiǎngjiě yǔfǎ. (de; jiǎngjiě)", aEn: "The teacher explained grammar to us earnestly. (Use de [地] before the verb to show manner.)" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese using the correct 'de'",
        instructions: "Translate each English sentence into Mandarin using the appropriate particle (的, 得, or 地).",
        items: [
          { q: "He runs very fast.", a: "他跑得很快。 (Tā pǎo de hěn kuài.)", aPy: "Tā pǎo de hěn kuài.", aEn: "He runs very fast." },
          { q: "She smiled happily and said 'thank you'.", a: "她高兴地笑着说“谢谢”。 (Tā gāoxìng de xiào zhe shuō \"xièxie\".)", aPy: "Tā gāoxìng de xiào zhe shuō 'xièxie'.", aEn: "She smiled happily and said, 'Thank you.'" },
          { q: "This is my friend's new bicycle.", a: "这是我朋友的新自行车。 (Zhè shì wǒ péngyou de xīn zìxíngchē.)", aPy: "Zhè shì wǒ péngyou de xīn zìxíngchē.", aEn: "This is my friend's new bicycle." },
          { q: "Did you sleep well yesterday?", a: "你昨天睡得好吗？ (Nǐ zuótiān shuì de hǎo ma?)", aPy: "Nǐ zuótiān shuì de hǎo ma?", aEn: "Did you sleep well yesterday?" }
        ]
      }
    ]
  },
  {
    id: "jiu-cai",
    no: "39",
    title: "Earliness vs Lateness: 就 and 才",
    zh: "副词：就 与 才",
    level: "HSK 2",
    skill: "Grammar",
    minutes: 25,
    eyebrow: "Paper 39 · HSK 2 · Grammar",
    summary: "Master the two essential adverbs 就 (earlier, faster, or easier than expected) and 才 (later, slower, or harder than expected), and their aspect pairing with 了.",
    sections: [
      {
        type: "match",
        title: "Match the sentence to its expectation nuance",
        instructions: "Match each sentence with 就 or 才 to the speaker's expectation.",
        items: [
          { zh: "他早上八点就到了。", py: "Tā zǎoshang bā diǎn jiù dào le.", a: "Arrived earlier than expected (promptness / ease; takes 了)", aPy: "le", aEn: "Arrived earlier than expected (promptness / ease; takes le)" },
          { zh: "他晚上八点才到。", py: "Tā wǎnshang bā diǎn cái dào.", a: "Didn't arrive until 8:00 (lateness / delay; never takes 了)", aPy: "le", aEn: "Didn't arrive until 8:00 (lateness / delay; never takes le)" },
          { zh: "坐高铁半个小时就到了。", py: "Zuò gāotiě bàn ge xiǎoshí jiù dào le.", a: "Fast and convenient transport (takes only 30 minutes)" },
          { zh: "排队排了一个小时才买到票。", py: "Páiduì pái le yí ge xiǎoshí cái mǎidào piào.", a: "Lengthy and tedious effort required before succeeding" },
          { zh: "我十五岁就学会了开车。", py: "Wǒ shíwǔ suì jiù xuéhuì le kāichē.", a: "Learned at an impressively early age" },
          { zh: "他三十岁才开始学中文。", py: "Tā sānshí suì cái kāishǐ xué Zhōngwén.", a: "Started comparatively late in life" }
        ]
      },
      {
        type: "fill",
        title: "Complete with 就 or 才",
        instructions: "Fill in each blank with 就 (early/quick) or 才 (late/delayed).",
        bank: ["就", "才"],
        items: [
          { zh: "电影七点半开始，他七点___到了电影院。(Arrived 30 mins early)", py: "Diànyǐng qī diǎn bàn kāishǐ, tā qī diǎn ___ dào le diànyǐngyuàn.", a: "就", aPy: "jiù", aEn: "as early as / right away (indicates earliness or ease)" },
          { zh: "你怎么现在___来？大家都等你好久了。(Arriving late)", py: "Nǐ zěnme xiànzài ___ lái? Dàjiā dōu děng nǐ hǎo jiǔ le.", a: "才", aPy: "cái", aEn: "not until / only then (indicates lateness or difficulty)" },
          { zh: "今天的作业很少，我半个小时___做完了。(Finished quickly)", py: "Jīntiān de zuòyè hěn shǎo, wǒ bàn ge xiǎoshí ___ zuòwán le.", a: "就", aPy: "jiù", aEn: "as early as / right away (indicates earliness or ease)" },
          { zh: "这个问题太复杂了，我想了三天___想明白。(Only understood after 3 days)", py: "Zhège wèntí tài fùzá le, wǒ xiǎng le sān tiān ___ xiǎng míngbai.", a: "才", aPy: "cái", aEn: "not until / only then (indicates lateness or difficulty)" },
          { zh: "坐飞机两个小时___能到北京，非常方便。(Quick journey)", py: "Zuò fēijī liǎng ge xiǎoshí ___ néng dào Běijīng, fēicháng fāngbiàn.", a: "就", aPy: "jiù", aEn: "as early as / right away (indicates earliness or ease)" },
          { zh: "他生病了，吃了药好好休息几天___能康复。(Takes patience)", py: "Tā shēngbìng le, chī le yào hǎohāo xiūxi jǐ tiān ___ néng kāngfù.", a: "才", aPy: "cái", aEn: "not until / only then (indicates lateness or difficulty)" }
        ]
      },
      {
        type: "translate",
        title: "Spot the mistake: Grammar rules with 就 and 才",
        instructions: "Correct the grammatical mistake in each sentence.",
        items: [
          { q: "他昨晚十二点才回家了。(Mistake: 了 with 才)", a: "他昨晚十二点才回家。 (Rule: Sentences with 才 indicating late actions NEVER take 了 at the end)", py: "Tā zuówǎn shí'èr diǎn cái huí jiā le. (le; cái)", aPy: "Tā zuówǎn shí'èr diǎn cái huí jiā. (cái; le)", aEn: "He didn't come home until 12 o'clock last night. (Sentences with cái indicating late actions never take le at the end.)" },
          { q: "飞机延误了三个小时，我们凌晨两点就降落。(Mistake: delay logic)", a: "飞机延误了三个小时，我们凌晨两点才降落。 (A delay implies lateness, so use 才 instead of 就)", py: "Fēijī yánwù le sān gè xiǎoshí, wǒmen língchén liǎng diǎn jiù jiàngluò.", aPy: "Fēijī yánwù le sān gè xiǎoshí, wǒmen língchén liǎng diǎn cái jiàngluò. (cái; jiù)", aEn: "The flight was delayed for three hours, so we didn't land until 2:00 AM. (A delay implies lateness, so use cái instead of jiù.)" },
          { q: "他早上五点才起床去跑步，起得非常早。(Mistake: earliness logic)", a: "他早上五点就起床去跑步，起得非常早。 (5:00 AM is early, so use 就 to indicate earliness)", py: "Tā zǎoshang wǔ diǎn cái qǐchuáng qù pǎobù, qǐ de fēicháng zǎo.", aPy: "Tā zǎoshang wǔ diǎn jiù qǐchuáng qù pǎobù, qǐ de fēicháng zǎo. (jiù)", aEn: "He got up at 5:00 AM to go running, waking up very early. (5:00 AM is early, so use jiù to indicate earliness.)" },
          { q: "我十分钟就看完了这本书。(Verify correctness)", a: "正确：我十分钟就看完了这本书。 (Correct: 就 pairs naturally with 了 to show rapid completion)", py: "Wǒ shí fēnzhōng jiù kàn wán le zhè běn shū.", aPy: "Zhèngquè: Wǒ shí fēnzhōng jiù kàn wán le zhè běn shū. (jiù; le)", aEn: "Correct: I finished reading this book in just ten minutes. (Jiù pairs naturally with le to show rapid completion.)" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese using 就 or 才",
        instructions: "Translate each sentence into Chinese using 就 or 才 appropriately.",
        items: [
          { q: "I woke up as early as 6:00 this morning.", a: "我今天早上六点就起床了。 (Wǒ jīntiān zǎoshang liù diǎn jiù qǐchuáng le.)", aPy: "Wǒ jīntiān zǎoshang liù diǎn jiù qǐchuáng le.", aEn: "I got up at 6:00 AM today (early)." },
          { q: "Why did you only reply to my message now?", a: "你怎么现在才回我的信息？ (Nǐ zěnme xiànzài cái huí wǒ de xìnxī?)", aPy: "Nǐ zěnme xiànzài cái huí wǒ de xìnxī?", aEn: "Why are you only replying to my message now?" },
          { q: "It takes only five minutes to walk to the subway.", a: "走路到地铁站五分钟就到了。 (Zǒulù dào dìtiězhàn wǔ fēnzhōng jiù dào le.)", aPy: "Zǒulù dào dìtiězhàn wǔ fēnzhōng jiù dào le.", aEn: "Walking to the subway station takes only five minutes." },
          { q: "He didn't eat lunch until 2:00 in the afternoon.", a: "他下午两点才吃午饭。 (Tā xiàwǔ liǎng diǎn cái chī wǔfàn.)", aPy: "Tā xiàwǔ liǎng diǎn cái chī wǔfàn.", aEn: "He didn't eat lunch until 2:00 PM." }
        ]
      }
    ]
  },
  {
    id: "yiyang-yuelaiyue",
    no: "40",
    title: "Equal Comparisons & Changes: 一样 and 越来越",
    zh: "比较与变化：一样、越来越、越……越……",
    level: "HSK 2",
    skill: "Grammar",
    minutes: 25,
    eyebrow: "Paper 40 · HSK 2 · Grammar",
    summary: "Express equality with 和/跟……一样 (as... as), progressive escalation with 越来越 (more and more), and proportional change with 越……越…… (the more... the more...).",
    sections: [
      {
        type: "match",
        title: "Match comparison and progression patterns",
        instructions: "Match each pattern with its English meaning and function.",
        items: [
          { zh: "A 跟 B 一样 + 形容词", py: "A gēn B yíyàng + Adj", a: "A is as [adjective] as B (e.g. 他跟我一样高 He is as tall as me)", aPy: "Tā gēn wǒ yīyàng gāo", aEn: "A is as [adjective] as B (e.g., He is as tall as me)" },
          { zh: "A 和 B 不一样", py: "A hé B bù yíyàng", a: "A and B are different / not identical (e.g. 这两本书不一样)", aPy: "Zhè liǎng běn shū bù yīyàng", aEn: "A and B are different / not identical (e.g., These two books are different)" },
          { zh: "越来越 + 形容词 / 心理动词", py: "yuè lái yuè + Adj / Verb", a: "More and more... / increasingly... (e.g. 天气越来越热了)", aPy: "Tiānqì yuè lái yuè rè le", aEn: "More and more... / increasingly... (e.g., The weather is getting hotter and hotter)" },
          { zh: "越 A 越 B", py: "yuè A yuè B", a: "The more A, the more B (e.g. 越多越好 the more the better)", aPy: "yuè duō yuè hǎo", aEn: "The more A, the more B (e.g., the more the better)" },
          { zh: "A 没有 B 那么 + 形容词", py: "A méiyǒu B nàme + Adj", a: "A is not as [adjective] as B (inferiority comparison)" },
          { zh: "越学越有意思", py: "yuè xué yuè yǒu yìsi", a: "The more one studies, the more interesting it gets" }
        ]
      },
      {
        type: "fill",
        title: "Complete with 一样, 越来越, or 越",
        instructions: "Fill the gap with 一样, 越来越, or 越.",
        bank: ["一样", "越来越", "越"],
        items: [
          { zh: "他的汉语发音跟中国人___标准，听起来很地道。(As standard as)", py: "Tā de Hànyǔ fāyīn gēn Zhōngguórén ___ biāozhǔn, tīng qǐlai hěn dìdao.", a: "一样", aPy: "yíyàng", aEn: "the same / alike" },
          { zh: "春天来了，公园里的花开得___漂亮了。(More and more beautiful)", py: "Chūntiān lái le, gōngyuán lǐ de huā kāi de ___ piàoliang le.", a: "越来越", aPy: "yuè lái yuè", aEn: "more and more" },
          { zh: "中文汉字___学___觉得神奇有趣。(The more I learn, the more fascinated I am)", py: "Zhōngwén hànzì ___ xué ___ juéde shénqí yǒu yìsi.", a: "越", aPy: "yuè", aEn: "the more..." },
          { zh: "这两件衣服的颜色不___，这件深一点儿。(Not the same)", py: "Zhè liǎng jiàn yīfu de yánsè bù ___, zhè jiàn shēn yìdiǎnr.", a: "一样", aPy: "yíyàng", aEn: "the same / alike" },
          { zh: "离期末考试只有三天了，他心里___紧张。(Increasingly nervous)", py: "Lí qīmò kǎoshì zhǐyǒu sān tiān le, tā xīnlǐ ___ jǐnzhāng.", a: "越来越", aPy: "yuè lái yuè", aEn: "more and more" },
          { zh: "俗话说，好朋友之间___真诚___好。(The more sincere the better)", py: "Súhuà shuō, hǎo péngyou zhījiān ___ zhēnchéng ___ hǎo.", a: "越", aPy: "yuè", aEn: "the more..." }
        ]
      },
      {
        type: "translate",
        title: "Spot the mistake: Rules of 越来越 and 一样",
        instructions: "Correct the grammatical mistakes in each sentence.",
        items: [
          { q: "天气越来越很热了。(Mistake: combining 越来越 with 很)", a: "天气越来越热了。 (Rule: 越来越 already expresses progression, so NEVER combine it with 很, 非常, or 太)", py: "Tiānqì yuè lái yuè hěn rè le. (yuè lái yuè; hěn)", aPy: "Tiānqì yuè lái yuè rè le. (yuè lái yuè; hěn; fēicháng; tài)", aEn: "The weather is getting hotter and hotter. (Rule: '越来越' already expresses progression, so never combine it with '很', '非常', or '太'.)" },
          { q: "我的手机比他的一样新。(Mistake: mixing 比 with 一样)", a: "我的手机跟他的一样新。 (Rule: Use 跟 or 和 for equal comparisons with 一样, never 比)", py: "Wǒ de shǒujī bǐ tā de yíyàng xīn. (bǐ; yíyàng)", aPy: "Wǒ de shǒujī gēn tā de yíyàng xīn. (gēn; hé; yíyàng; bǐ)", aEn: "My phone is as new as his. (Rule: Use '跟' or '和' for equal comparisons with '一样', never '比'.)" },
          { q: "他跑得越来越更快了。(Mistake: combining 越来越 with 更)", a: "他跑得越来越快了。 (Do not insert 更 inside the 越来越 pattern)", py: "Tā pǎo de yuè lái yuè gèng kuài le. (yuè lái yuè; gèng)", aPy: "Tā pǎo de yuè lái yuè kuài le. (gèng; yuè lái yuè)", aEn: "He runs faster and faster. (Do not insert '更' inside the '越来越' pattern.)" },
          { q: "中国菜和英国菜一样吗？(Verify correctness)", a: "正确：中国菜和英国菜一样吗？ (Correct: A 和 B 一样吗？ asking if two things are the same)", py: "Zhōngguó cài hé Yīngguó cài yíyàng ma?", aPy: "Zhèngquè: Zhōngguó cài hé Yīngguó cài yíyàng ma? (hé; yíyàng ma)", aEn: "Correct: Are Chinese food and British food the same? (Correct pattern: A 和 B 一样吗？ asking if two things are the same.)" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Translate each sentence into Chinese using 一样 or 越来越.",
        items: [
          { q: "My older brother is as tall as my father.", a: "我哥哥跟我爸爸一样高。 (Wǒ gēge gēn wǒ bàba yíyàng gāo.)", aPy: "Wǒ gēge gēn wǒ bàba yíyàng gāo.", aEn: "My older brother is as tall as my father." },
          { q: "His spoken Chinese is getting better and better.", a: "他的汉语口语越来越好了。 (Tā de Hànyǔ kǒuyǔ yuè lái yuè hǎo le.)", aPy: "Tā de Hànyǔ kǒuyǔ yuè lái yuè hǎo le.", aEn: "His spoken Chinese is getting better and better." },
          { q: "The more you practice listening, the easier it becomes.", a: "听力越练越容易。 (Tīnglì yuè liàn yuè róngyì.)", aPy: "Tīnglì yuè liàn yuè róngyì.", aEn: "The more you practice listening, the easier it gets." },
          { q: "Chinese food and Western food are not the same.", a: "中国菜和西餐不一样。 (Zhōngguó cài hé xīcān bù yíyàng.)", aPy: "Zhōngguó cài hé xīcān bù yíyàng.", aEn: "Chinese food and Western food are not the same." }
        ]
      }
    ]
  },
  {
    id: "chule-yijiu",
    no: "41",
    title: "Connectors: 除了……以外 and 一……就……",
    zh: "关联词：除了……以外 与 一……就……",
    level: "HSK 3",
    skill: "Grammar",
    minutes: 25,
    eyebrow: "Paper 41 · HSK 3 · Grammar",
    summary: "Master two foundational HSK 3 conjunctions: expressing exceptions vs additions with 除了……以外 (besides / except), and rapid sequential actions with 一……就…… (as soon as / whenever).",
    sections: [
      {
        type: "match",
        title: "Match the conjunction pattern to its logical function",
        instructions: "Match each pattern with its grammatical function and meaning.",
        items: [
          { zh: "除了 A 以外，都……", py: "chúle A yǐwài, dōu...", a: "Exclusion: Except for A, everyone / all... (e.g. 除了他，大家都去了)", aPy: "Chúle tā, dàjiā dōu qù le", aEn: "Exclusion: Except for A, everyone / all... (e.g., Except for him, everyone went.)" },
          { zh: "除了 A 以外，还 / 也……", py: "chúle A yǐwài, hái / yě...", a: "Inclusion: In addition to A, also / as well... (e.g. 除了苹果，我还买了香蕉)", aPy: "Chúle píngguǒ, wǒ hái mǎi le xiāngjiāo", aEn: "Inclusion: In addition to A, also / as well... (e.g., Besides apples, I also bought bananas.)" },
          { zh: "一……就…… (Immediate sequence)", py: "yī... jiù...", a: "As soon as Action 1 happens, Action 2 follows immediately (e.g. 他一回家就做作业)", aPy: "Tā yì huíjiā jiù zuò zuòyè", aEn: "As soon as Action 1 happens, Action 2 follows immediately (e.g., As soon as he gets home, he does homework.)" },
          { zh: "一……就…… (Habitual cause & effect)", py: "yī... jiù...", a: "Whenever Condition 1 occurs, Condition 2 always results (e.g. 我一喝咖啡就睡不着)", aPy: "Wǒ yì hē kāfēi jiù shuìbuzháo", aEn: "Whenever Condition 1 occurs, Condition 2 always results (e.g., Whenever I drink coffee, I cannot fall asleep.)" },
          { zh: "一听就懂", py: "yì tīng jiù dǒng", a: "Understand immediately upon hearing (quick comprehension)" },
          { zh: "除了周末以外", py: "chúle zhōumò yǐwài", a: "Except on weekends (routine exclusion)" }
        ]
      },
      {
        type: "fill",
        title: "Complete with 都, 还, or 就",
        instructions: "Fill in the blank with 都 (exclusion), 还 (inclusion), or 就 (immediate action).",
        bank: ["都", "还", "就"],
        items: [
          { zh: "除了星期天以外，图书馆每天___开门。(Exclusion: opens every day except Sunday)", py: "Chúle xīngqītiān yǐwài, túshūguǎn měitiān ___ kāimén.", a: "都", aPy: "dōu", aEn: "all / both" },
          { zh: "除了英语以外，他___会说法语和汉语。(Inclusion: speaks French & Chinese in addition)", py: "Chúle Yīngyǔ yǐwài, tā ___ huì shuō Fǎyǔ hé Hànyǔ.", a: "还", aPy: "hái", aEn: "also / in addition" },
          { zh: "他一看到好吃的中国菜，肚子___咕咕叫了。(Immediate response)", py: "Tā yí kàndào hǎochī de Zhōngguó cài, dùzi ___ gūgū jiào le.", a: "就", aPy: "jiù", aEn: "then / right away" },
          { zh: "今天除了小李请病假以外，其他同事___按时到了。(Exclusion: all others arrived on time)", py: "Jīntiān chúle Xiǎo Lǐ qǐng bìngjià yǐwài, qítā tóngshì ___ ànshí dào le.", a: "都", aPy: "dōu", aEn: "all / both" },
          { zh: "去超市除了买面包，我___想买一些新鲜牛奶。(Inclusion: also want to buy milk)", py: "Qù chāoshì chúle mǎi miànbāo, wǒ ___ xiǎng mǎi yìxiē xīnxiān niúnǎi.", a: "还", aPy: "hái", aEn: "also / in addition" },
          { zh: "外面的雨一停，孩子们___跑出去踢足球了。(Immediate sequence)", py: "Wàimiàn de yǔ yì tíng, háizimen ___ pǎo chūqu tī zúqiú le.", a: "就", aPy: "jiù", aEn: "then / right away" }
        ]
      },
      {
        type: "translate",
        title: "Spot the mistake: Conjunction rules",
        instructions: "Find and correct the mistake in each sentence.",
        items: [
          { q: "他一回家，然后做晚饭。(Mistake: pairing with 一)", a: "他一回家就做晚饭。 (Rule: 一 pairs strictly with 就 to show immediate sequence, not 然后)", py: "Tā yì huíjiā, ránhòu zuò wǎnfàn. (yī)", aPy: "Tā yì huíjiā jiù zuò wǎnfàn. (yī; jiù; ránhòu)", aEn: "As soon as he gets home, he makes dinner. (Rule: '一' pairs strictly with '就' to show immediate sequence, not '然后'.)" },
          { q: "除了大卫，大家都还没做完作业。(Mistake: logic of exclusion)", a: "除了大卫以外，大家都没做完作业。 (Only David finished; except for David, no one finished)", py: "Chúle Dàwèi, dàjiā dōu hái méi zuòwán zuòyè.", aPy: "Chúle Dàwèi yǐwài, dàjiā dōu méi zuòwán zuòyè.", aEn: "Except for David, no one has finished their homework. (Only David finished; except for David, no one finished.)" },
          { q: "除了跑步以外，我也非常喜欢游泳。(Verify correctness)", a: "正确：除了跑步以外，我也非常喜欢游泳。 (Correct: Inclusion structure with 除了...也)", py: "Chúle pǎobù yǐwài, wǒ yě fēicháng xǐhuan yóuyǒng.", aPy: "Zhèngquè: Chúle pǎobù yǐwài, wǒ yě fēicháng xǐhuan yóuyǒng. (chúle...yě)", aEn: "Correct: Besides running, I also really like swimming. (Correct: Inclusion structure with '除了...也'.)" },
          { q: "我一喝咖啡 就睡不着觉。(Verify correctness)", a: "正确：我一喝咖啡 就睡不着觉。 (Correct: Whenever I drink coffee, I immediately cannot sleep)", py: "Wǒ yì hē kāfēi jiù shuìbuzháo jiào.", aPy: "Zhèngquè: Wǒ yì hē kāfēi jiù shuìbuzháo jiào.", aEn: "Correct: Whenever I drink coffee, I cannot fall asleep. (Correct: Whenever I drink coffee, I immediately cannot sleep.)" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Translate each sentence into Chinese using 除了……以外 or 一……就…….",
        items: [
          { q: "Except for Xiao Wang, everyone attended the meeting.", a: "除了小王以外，大家都参加了会议。 (Chúle Xiǎo Wáng yǐwài, dàjiā dōu cānjiā le huìyì.)", aPy: "Chúle Xiǎo Wáng yǐwài, dàjiā dōu cānjiā le huìyì.", aEn: "Except for Xiao Wang, everyone attended the meeting." },
          { q: "Besides tea, do you also like drinking coffee?", a: "除了茶以外，你还喜欢喝咖啡 吗？ (Chúle chá yǐwài, nǐ hái xǐhuan hē kāfēi ma?)", aPy: "Chúle chá yǐwài, nǐ hái xǐhuan hē kāfēi ma?", aEn: "Besides tea, do you also like drinking coffee?" },
          { q: "I will give you a call as soon as I arrive at the airport.", a: "我一到机场就给你打电话。 (Wǒ yí dào jīchǎng jiù gěi nǐ dǎ diànhuà.)", aPy: "Wǒ yí dào jīchǎng jiù gěi nǐ dǎ diànhuà.", aEn: "I will call you as soon as I arrive at the airport." },
          { q: "He understands as soon as the teacher explains.", a: "老师一讲他就明白了。 (Lǎoshī yì jiǎng tā jiù míngbai le.)", aPy: "Lǎoshī yì jiǎng tā jiù míngbai le.", aEn: "As soon as the teacher explained it, he understood." }
        ]
      }
    ]
  },

  {
    id: "hsk4-conjunctions",
    no: "42",
    title: "HSK 4 Conjunctions: 不仅……而且 & 即使……也",
    zh: "关联词：不仅……而且 与 即使……也",
    level: "HSK 4",
    skill: "Grammar",
    minutes: 25,
    eyebrow: "Paper 42 · HSK 4 · Grammar",
    summary: "Master progressive addition with 不仅……而且 (not only... but also) and hypothetical concession with 即使……也 (even if).",
    sections: [
      {
        type: "match",
        title: "Match each HSK 4 pattern to its rule",
        instructions: "Write the letter of the matching grammar rule.",
        items: [
          { zh: "他不仅会写，而且说得流利", py: "Tā bùjǐn huì xiě, érqiě shuō de liúlì", a: "Same subject: Subject sits BEFORE 不仅", aPy: "bùjǐn", aEn: "Same subject: Subject sits before '不仅' (not only)." },
          { zh: "不仅他去了，而且我也去了", py: "Bùjǐn tā qù le, érqiě wǒ yě qù le", a: "Different subjects: 不仅 sits BEFORE Subject 1", aPy: "bùjǐn", aEn: "Different subjects: '不仅' (not only) sits before Subject 1." },
          { zh: "即使下雨，我也去跑步", py: "Jíshǐ xiàyǔ, wǒ yě qù pǎobù", a: "Hypothetical 'even if': 即使 pairs strictly with 也", aPy: "jíshǐ; yě", aEn: "Hypothetical 'even if': '即使' pairs strictly with '也'." },
          { zh: "虽然下雨，但是我还是去了", py: "Suīrán xiàyǔ, dànshì wǒ háishi qù le", a: "Real fact 'although': 虽然 pairs with 但是", aPy: "suīrán; dànshì", aEn: "Real fact 'although': '虽然' pairs with '但是'." }
        ]
      },
      {
        type: "fill",
        title: "Complete with 不仅, 而且, 即使, or 也",
        instructions: "Fill in the blank with the right conjunction.",
        bank: ["不仅", "而且", "即使", "也"],
        items: [
          { zh: "这家餐厅的菜___味道好，___价格非常合理。", py: "Zhè jiā cāntīng de cài ___ wèidào hǎo, ___ jiàgé fēicháng hélǐ.", a: "不仅 / 而且", aPy: "bùjǐn / érqiě", aEn: "not only / but also" },
          { zh: "___工作再忙，她每天___坚持看半小时书。", py: "___ gōngzuò zài máng, tā měitiān ___ jiānchí kàn bàn xiǎoshí shū.", a: "即使 / 也", aPy: "jíshǐ / yě", aEn: "even if / still (also)" },
          { zh: "他___参加了比赛，___获得了第一名。", py: "Tā ___ cānjiā le bǐsài, ___ huòdé le dì-yī míng.", a: "不仅 / 而且", aPy: "bùjǐn / érqiě", aEn: "not only / but also" },
          { zh: "___路很远，我们___要按时到达。", py: "___ lù hěn yuǎn, wǒmen ___ yào ànshí dàodá.", a: "即使 / 也", aPy: "jíshǐ / yě", aEn: "even if / still (also)" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Use 不仅……而且 or 即使……也.",
        items: [
          { q: "She can not only play the piano, but also sings very well.", a: "她不仅会弹钢琴，而且唱得很好。 (Tā bùjǐn huì tán gāngqín, érqiě chàng de hěn hǎo.)", aPy: "Tā bùjǐn huì tán gāngqín, érqiě chàng de hěn hǎo.", aEn: "She can not only play the piano, but also sings very well." },
          { q: "Even if the exam is difficult, I will not give up.", a: "即使考试很难，我也不会放弃。 (Jíshǐ kǎoshì hěn nán, wǒ yě bú huì fàngqì.)", aPy: "Jíshǐ kǎoshì hěn nán, wǒ yě bú huì fàngqì.", aEn: "Even if the exam is very difficult, I will not give up." },
          { q: "This software is not only free, but also very easy to use.", a: "这个软件不仅免费，而且非常好用。 (Zhège ruǎnjiàn bùjǐn miǎnfèi, érqiě fēicháng hǎoyòng.)", aPy: "Zhège ruǎnjiàn bùjǐn miǎnfèi, érqiě fēicháng hǎoyòng.", aEn: "This software is not only free, but also very easy to use." }
        ]
      }
    ]
  },

  {
    id: "hsk4-conditionals",
    no: "43",
    title: "HSK 4 Conditionals & Emphasis: 无论……都 & 连……都",
    zh: "句式：无论……都 与 连……都/也",
    level: "HSK 4",
    skill: "Grammar",
    minutes: 25,
    eyebrow: "Paper 43 · HSK 4 · Grammar",
    summary: "Express unconditional results with 无论 / 不管……都 and emphasize extremes with 连……都 / 也.",
    sections: [
      {
        type: "fill",
        title: "Complete with 无论, 都, or 连",
        instructions: "Fill in each blank using 无论, 都, or 连.",
        bank: ["无论", "都", "连"],
        items: [
          { zh: "___发生什么事，我___会支持你。", py: "___ fāshēng shénme shì, wǒ ___ huì zhīchí nǐ.", a: "无论 / 都", aPy: "wúlùn / dōu", aEn: "no matter (what/where/how) / all (always)" },
          { zh: "他忙得___午饭___没时间吃。", py: "Tā máng de ___ wǔfàn ___ méi shíjiān chī.", a: "连 / 都", aPy: "lián / dōu", aEn: "even / all (emphatic)" },
          { zh: "___天气好还是不好，我们___按计划出发。", py: "___ tiānqì hǎo háishi bù hǎo, wǒmen ___ àn jìhuà chūfā.", a: "无论 / 都", aPy: "wúlùn / dōu", aEn: "no matter (what/where/how) / all (always)" },
          { zh: "小王___这么复杂的语法题___能做对。", py: "Xiǎo Wáng ___ zhème fùzá de yǔfǎtí ___ néng zuò duì.", a: "连 / 都", aPy: "lián / dōu", aEn: "even / all (emphatic)" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Use 无论……都 or 连……都/也.",
        items: [
          { q: "No matter where you go, remember to contact me.", a: "无论你去哪儿，都要记得联系我。 (Wúlùn nǐ qù nǎr, dōu yào jìde liánxì wǒ.)", aPy: "Wúlùn nǐ qù nǎr, dōu yào jìde liánxì wǒ.", aEn: "No matter where you go, remember to contact me." },
          { q: "He doesn't even know his own phone number!", a: "他连自己的电话号码都不知道！ (Tā lián zìjǐ de diànhuà hàomǎ dōu bù zhīdào!)", aPy: "Tā lián zìjǐ de diànhuà hàomǎ dōu bù zhīdào!", aEn: "He doesn't even know his own phone number!" },
          { q: "No matter how busy I am, I read the news every morning.", a: "无论多忙，我每天早上都看新闻。 (Wúlùn duō máng, wǒ měitiān zǎoshang dōu kàn xīnwén.)", aPy: "Wúlùn duō máng, wǒ měitiān zǎoshang dōu kàn xīnwén.", aEn: "No matter how busy I am, I watch/read the news every morning." }
        ]
      }
    ]
  },

  {
    id: "hsk4-reasoning",
    no: "44",
    title: "HSK 4 Reasoning & Contrast: 既然……就, 否则 & 然而",
    zh: "逻辑连接：既然……就、否则、然而",
    level: "HSK 4",
    skill: "Grammar",
    minutes: 25,
    eyebrow: "Paper 44 · HSK 4 · Grammar",
    summary: "Connect reasons, warnings, and contrasts naturally at the HSK 4 level using 既然……就, 否则 (otherwise), and 然而 (however).",
    sections: [
      {
        type: "match",
        title: "Match each connector to its meaning",
        instructions: "Write the letter of the matching English meaning.",
        items: [
          { zh: "既然……就……", py: "jìrán... jiù...", a: "Since / Now that (known fact), then..." },
          { zh: "否则", py: "fǒuzé", a: "Otherwise / If not (warning of alternative)" },
          { zh: "然而", py: "rán'ér", a: "However / Yet (formal contrast)" },
          { zh: "因此", py: "yīncǐ", a: "Therefore / For this reason" }
        ]
      },
      {
        type: "fill",
        title: "Choose 既然, 就, 否则, or 然而",
        instructions: "Fill in the blank with the best HSK 4 connector.",
        bank: ["既然", "就", "否则", "然而"],
        items: [
          { zh: "___大家都同意这个方案，我们___开始准备吧。", py: "___ dàjiā dōu tóngyì zhège fāng'àn, wǒmen ___ kāishǐ zhǔnbèi ba.", a: "既然 / 就", aPy: "jìrán / jiù", aEn: "since (now that) / then" },
          { zh: "我们必须提前出发，___路上堵车会迟到。", py: "Wǒmen bìxū tíqián chūfā, ___ lùshang dǔchē huì chídào.", a: "否则", aPy: "fǒuzé", aEn: "otherwise / or else" },
          { zh: "他虽然学历不高，___工作经验非常丰富。", py: "Tā suīrán xuélì bù gāo, ___ gōngzuò jīngyàn fēicháng fēngfù.", a: "然而", aPy: "rán'ér", aEn: "however / yet" },
          { zh: "___你已经买了票，___不要浪费了。", py: "___ nǐ yǐjīng mǎi le piào, ___ búyào làngfèi le.", a: "既然 / 就", aPy: "jìrán / jiù", aEn: "since (now that) / then" }
        ]
      }
    ]
  },

  {
    id: "hsk4-reading",
    no: "45",
    title: "HSK 4 Reading: Balance & Habits",
    zh: "四级阅读：学习与生活的平衡",
    level: "HSK 4",
    skill: "Reading",
    minutes: 20,
    eyebrow: "Paper 45 · HSK 4 · Reading",
    summary: "A short HSK 4 reading passage integrating Level 4 vocabulary (压力, 习惯, 放松, 积累, 效率) with comprehension questions.",
    sections: [
      {
        type: "reading",
        title: "Read the passage and answer the questions",
        passage: "现在很多年轻人的工作和学习压力都很大。然而，每天只知道加班或熬夜，不仅容易感到疲劳，而且学习效率也会下降。其实，无论多忙，我们都应该学会合理安排时间。比如，每天抽出二十分钟去散步或者听听音乐，让心情放松一下。另外，学语言最重要的是每天坚持积累，哪怕只记五个生词，时间长了，效果也会非常明显。",
        passagePy: "Xiànzài hěn duō niánqīngrén de gōngzuò hé xuéxí yālì dōu hěn dà. Rán'ér, měitiān zhǐ zhīdào jiābān huò áoyè, bùjǐn róngyì gǎndào píláo, érqiě xuéxí xiàolǜ yě huì xiàjiàng. Qíshí, wúlùn duō máng, wǒmen dōu yīnggāi xuéhuì hélǐ ānpái shíjiān. Bǐrú, měitiān chōuchū èrshí fēnzhōng qù sànbù huòzhě tīngting yīnyuè, ràng xīnqíng fàngsōng yíxià. Lìngwài, xué yǔyán zuì zhòngyào de shì měitiān jiānchí jīlěi, nǎpà zhǐ jì wǔ ge shēngcí, shíjiān cháng le, xiàoguǒ yě huì fēicháng míngxiǎn.",
        items: [
          { q: "According to the passage, what happens if you only work overtime or stay up late?", a: "不仅容易感到疲劳，而且学习效率也会下降。 (You easily feel tired and your learning efficiency drops.)", aPy: "Bùjǐn róngyì gǎndào píláo, érqiě xuéxí xiàolǜ yě huì xiàjiàng.", aEn: "Not only do you easily feel tired, but your learning efficiency also drops." },
          { q: "What two relaxing activities does the author suggest?", a: "散步或者听音乐。 (Taking a walk or listening to music for 20 minutes a day.)", aPy: "Sànbù huòzhě tīng yīnyuè.", aEn: "Taking a walk or listening to music (for 20 minutes a day)." },
          { q: "What is the most important thing when learning a language?", a: "每天坚持积累。 (Sticking to daily accumulation, even just 5 new words a day.)", aPy: "Měitiān jiānchí jīlěi.", aEn: "Sticking to daily accumulation (even just 5 new words a day)." }
        ]
      }
    ]
  },
{
    id: "hsk5-vocab",
    no: "46",
    title: "HSK 5 Core Vocabulary & Collocations",
    zh: "五级核心词汇与搭配",
    level: "HSK 5",
    skill: "Vocabulary",
    minutes: 20,
    eyebrow: "Paper 46 · HSK 5 · Vocabulary",
    summary: "Master high-frequency HSK 5 nouns, verbs, and natural collocations through matching and contextual sentence completion.",
    sections: [
      {
        type: "match",
        title: "Match each HSK 5 word to its meaning",
        instructions: "Write the letter of the correct English meaning next to each word.",
        items: [
          { zh: "趋势", py: "qūshì", a: "trend / tendency" },
          { zh: "体会", py: "tǐhuì", a: "to know from experience / realize" },
          { zh: "避免", py: "bìmiǎn", a: "to avoid / avert" },
          { zh: "承担", py: "chéngdān", a: "to undertake / bear (responsibility)" },
          { zh: "改善", py: "gǎishàn", a: "to improve / make better" },
          { zh: "发挥", py: "fāhuī", a: "to bring into play / give full play to" },
          { zh: "珍惜", py: "zhēnxī", a: "to cherish / treasure" },
          { zh: "启发", py: "qǐfā", a: "to inspire / enlighten" }
        ]
      },
      {
        type: "fill",
        title: "Complete each sentence with the best word",
        instructions: "Fill each blank with the appropriate HSK 5 verb from the bank.",
        bank: ["发挥", "承担", "避免", "改善", "珍惜"],
        items: [
          { zh: "我们要学会___自己的优势，争取在比赛中取得好成绩。", py: "Wǒmen yào xuéhuì ___ zìjǐ de yōushì, zhēngqǔ zài bǐsài zhōng qǔdé hǎo chéngjì.", a: "发挥", aPy: "fāhuī", aEn: "to give play to / to exert / to demonstrate" },
          { zh: "作为团队负责人，他愿意___这次项目失败的责任。", py: "Zuòwéi tuánduì fùzérén, tā yuànyì ___ zhè cì xiàngmù shībài de zérèn.", a: "承担", aPy: "chéngdān", aEn: "to bear / to undertake / to shoulder" },
          { zh: "为了___不必要的误会，最好把规则提前写清楚。", py: "Wèile ___ bú bìyào de wùhuì, zuì hǎo bǎ guīzé tíqián xiě qīngchu.", a: "避免", aPy: "bìmiǎn", aEn: "to avoid / to prevent" },
          { zh: "近年来，这座城市采取了许多措施来___空气质量。", py: "Jìnnián lái, zhè zuò chéngshì cǎiqǔ le xǔduō cuòshī lái ___ kōngqì zhìliàng.", a: "改善", aPy: "gǎishàn", aEn: "to improve / to make better" },
          { zh: "大学时光非常宝贵，大家一定要好好___。", py: "Dàxué shíguāng fēicháng bǎoguì, dàjiā yídìng yào hǎohǎo ___.", a: "珍惜", aPy: "zhēnxī", aEn: "to cherish / to treasure" }
        ]
      }
    ]
  },
  {
    id: "hsk5-grammar",
    no: "47",
    title: "HSK 5 Connectors & Discourse Markers",
    zh: "五级关联词与语篇衔接",
    level: "HSK 5",
    skill: "Grammar",
    minutes: 20,
    eyebrow: "Paper 47 · HSK 5 · Grammar",
    summary: "Practice HSK 5 complex sentence connectors including 即使……也, 宁可……也不, 与其……不如, 从而, and 除非.",
    sections: [
      {
        type: "fill",
        title: "Choose the right HSK 5 connector",
        instructions: "Fill each blank with the connector from the bank that best fits the logic.",
        bank: ["即使", "宁可", "与其", "从而", "除非"],
        items: [
          { zh: "___遇到再大的困难，我们也不能轻易放弃。", py: "___ yùdào zài dà de kùnnan, wǒmen yě bù néng qīngyì fàngqì.", a: "即使", aPy: "jíshǐ", aEn: "even if" },
          { zh: "他___自己多跑几趟，也不愿意给别人添麻烦。", py: "Tā ___ zìjǐ duō pǎo jǐ tàng, yě bú yuànyì gěi biérén tiān máfan.", a: "宁可", aPy: "nìngkě", aEn: "would rather / prefer to" },
          { zh: "___抱怨环境不够好，不如踏踏实实提升自己的能力。", py: "___ bàoyuàn huánjìng búgòu hǎo, bùrú tātāshíshí tíshēng zìjǐ de nénglì.", a: "与其", aPy: "yǔqí", aEn: "rather than" },
          { zh: "公司优化了生产流程，___大大降低了成本。", py: "Gōngsī yōuhuà le shēngchǎn liúchéng, ___ dàdà jiàngdī le chéngběn.", a: "从而", aPy: "cóng'ér", aEn: "thus / thereby" },
          { zh: "___天气突然恶化，否则明天的户外活动照常进行。", py: "___ tiānqì tūrán èhuà, fǒuzé míngtiān de hùwài huódòng zhàocháng jìnxíng.", a: "除非", aPy: "chúfēi", aEn: "unless / only if" }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese using HSK 5 connectors",
        instructions: "Write your answer in characters and include pinyin if helpful.",
        items: [
          { q: "Even if the task is very challenging, we must complete it on time.", a: "即使任务很有挑战性，我们也必须按时完成。 (Jíshǐ rènwu hěn yǒu tiǎozhànxìng, wǒmen yě bìxū ànshí wánchéng.)", aPy: "Jíshǐ rènwu hěn yǒu tiǎozhànxìng, wǒmen yě bìxū ànshí wánchéng.", aEn: "Even if the task is very challenging, we must complete it on time." },
          { q: "Rather than waiting passively for opportunities, it is better to create them yourself.", a: "与其被动地等待机会，不如自己去创造机会。 (Yǔqí bèidòng de děngdài jīhuì, bùrú zìjǐ qù chuàngzào jīhuì.)", aPy: "Yǔqí bèidòng de děngdài jīhuì, bùrú zìjǐ qù chuàngzào jīhuì.", aEn: "Rather than passively waiting for opportunities, it is better to create opportunities yourself." },
          { q: "He would rather walk for half an hour than take a crowded subway.", a: "他宁可走半个小时，也不愿意坐拥挤的地铁。 (Tā nìngkě zǒu bàn ge xiǎoshí, yě bú yuànyì zuò yōngjǐ de dìtiě.)", aPy: "Tā nìngkě zǒu bàn ge xiǎoshí, yě bú yuànyì zuò yōngjǐ de dìtiě.", aEn: "He would rather walk for half an hour than take the crowded subway." },
          { q: "Unless you sign up in advance, you cannot enter the lecture hall.", a: "除非你提前报名，否则不能进入报告厅。 (Chúfēi nǐ tíqián bàomíng, fǒuzé bù néng jìnrù bàogàotīng.)", aPy: "Chúfēi nǐ tíqián bàomíng, fǒuzé bù néng jìnrù bàogàotīng.", aEn: "Unless you register in advance, you cannot enter the lecture hall." }
        ]
      }
    ]
  },
  {
    id: "hsk5-work-society",
    no: "48",
    title: "HSK 5 Career, Tech & Society",
    zh: "五级专题：职场、科技与社会",
    level: "HSK 5",
    skill: "Vocabulary",
    minutes: 20,
    eyebrow: "Paper 48 · HSK 5 · Vocabulary",
    summary: "Build fluency in HSK 5 workplace, technology, and social discussion vocabulary across matching, gap-fill, and translation tasks.",
    sections: [
      {
        type: "match",
        title: "Match each topic term to its English meaning",
        instructions: "Write the letter of the matching English meaning next to each term.",
        items: [
          { zh: "简历", py: "jiǎnlì", a: "résumé / CV" },
          { zh: "待遇", py: "dàiyù", a: "salary and benefits / treatment" },
          { zh: "行业", py: "hángyè", a: "industry / trade" },
          { zh: "创新", py: "chuàngxīn", a: "innovation / to innovate" },
          { zh: "普及", py: "pǔjí", a: "to popularize / widespread" },
          { zh: "隐私", py: "yǐnsī", a: "privacy" },
          { zh: "现象", py: "xiànxiàng", a: "phenomenon" },
          { zh: "竞争", py: "jìngzhēng", a: "competition / to compete" }
        ]
      },
      {
        type: "fill",
        title: "Complete the sentences in context",
        instructions: "Fill each blank with one word from the bank.",
        bank: ["待遇", "创新", "普及", "隐私"],
        items: [
          { zh: "随着智能手机的___，越来越多的人习惯在网上购物和学习。", py: "Suízhe zhìnéng shǒujī de ___, yuèláiyuè duō de rén xíguàn zài wǎngshàng gòuwù hé xuéxí.", a: "普及", aPy: "pǔjí", aEn: "to popularize / widespread" },
          { zh: "这家科技公司不仅___优厚，而且非常重视员工的个人成长。", py: "Zhè jiā kējì gōngsī bùjǐn ___ yōuhòu, érqiě fēicháng zhòngshì yuángōng de gèrén chéngzhǎng.", a: "待遇", aPy: "dàiyù", aEn: "pay and benefits / treatment" },
          { zh: "在数字化时代，如何保护用户的个人___成了一个重要话题。", py: "Zài shùzìhuà shídài, rúhé bǎohù yònghù de gèrén ___ chéng le yí ge zhòngyào huàtí.", a: "隐私", aPy: "yǐnsī", aEn: "privacy" },
          { zh: "要想在激烈的市场中保持优势，企业就必须不断进行技术___。", py: "Yào xiǎng zài jīliè de shìchǎng zhōng bǎochí yōushì, qǐyè jiù bìxū búduàn jìnxíng jìshù ___.", a: "创新", aPy: "chuàngxīn", aEn: "innovation / to innovate" }
        ]
      },
      {
        type: "translate",
        title: "Translate into natural Chinese",
        instructions: "Use the HSK 5 vocabulary practiced above.",
        items: [
          { q: "Before attending the interview, remember to update your résumé.", a: "参加面试之前，记得更新你的简历。 (Cānjiā miànshì zhīqián, jìde gēngxīn nǐ de jiǎnlì.)", aPy: "Cānjiā miànshì zhīqián, jìde gēngxīn nǐ de jiǎnlì.", aEn: "Before attending the interview, remember to update your resume." },
          { q: "Remote work has become a very common social phenomenon in recent years.", a: "远程办公近年来成了一种很普遍的社会现象。 (Yuǎnchéng bàngōng jìnnián lái chéng le yì zhǒng hěn pǔbiàn de shèhuì xiànxiàng.)", aPy: "Yuǎnchéng bàngōng jìnnián lái chéng le yì zhǒng hěn pǔbiàn de shèhuì xiànxiàng.", aEn: "Remote work has become a very common social phenomenon in recent years." },
          { q: "Although competition in this industry is intense, it also brings new opportunities.", a: "虽然这个行业的竞争很激烈，但也带来了新的机会。 (Suīrán zhège hángyè de jìngzhēng hěn jīliè, dàn yě dàilái le xīn de jīhuì.)", aPy: "Suīrán zhège hángyè de jìngzhēng hěn jīliè, dàn yě dàilái le xīn de jīhuì.", aEn: "Although competition in this industry is fierce, it has also brought new opportunities." }
        ]
      }
    ]
  },
  {
    id: "hsk5-reading",
    no: "49",
    title: "HSK 5 Reading: Urban Life & Innovation",
    zh: "五级阅读：城市生活与创新",
    level: "HSK 5",
    skill: "Reading",
    minutes: 25,
    eyebrow: "Paper 49 · HSK 5 · Reading",
    summary: "Read an HSK 5 passage on smart urban transportation and green innovation, answer comprehension questions, and reinforce key vocabulary.",
    sections: [
      {
        type: "reading",
        title: "Read the passage and answer the questions",
        passage: "近年来，随着城市人口不断增加，交通拥堵和环境污染成了许多大城市面临的共同难题。为了解决这些问题，不少城市开始利用智能交通系统来提高道路效率。例如，一些路口安装了能够根据车流量自动调节时间的红绿灯，从而缩短了司机等待的时间。同时，政府也大力推广新能源汽车和共享单车，鼓励市民选择更加环保的出行方式。事实证明，科技创新不仅改变了人们的出行习惯，也让城市生活变得更加便利和舒适。",
        passagePy: "Jìnnián lái, suízhe chéngshì rénkǒu búduàn zēngjiā, jiāotōng yōngdǔ hé huánjìng wūrǎn chéng le xǔduō dà chéngshì miànlín de gòngtóng nántí. Wèile jiějué zhèxiē wèntí, bùshǎo chéngshì kāishǐ lìyòng zhìnéng jiāotōng xìtǒng lái tígāo dàolù xiàolǜ. Lìrú, yìxiē lùkǒu ānzhuāng le nénggòu gēnjù chēliúliàng zìdòng tiáojié shíjiān de hónglǜdēng, cóng'ér suōduǎn le sījī děngdài de shíjiān. Tóngshí, zhèngfǔ yě dàlì tuīguǎng xīn néngyuán qìchē hé gòngxiǎng dānchē, gǔlì shìmín xuǎnzé gèngjiā huánbǎo de chūxíng fāngshì. Shìshí zhèngmíng, kējì chuàngxīn bùjǐn gǎibiàn le rénmen de chūxíng xíguàn, yě ràng chéngshì shēnghuó biànde gèngjiā biànlì hé shūshì.",
        items: [
          { q: "What two common problems do many large cities face as their populations grow?", a: "交通拥堵和环境污染。 (Traffic congestion and environmental pollution.)", aPy: "Jiāotōng yōngdǔ hé huánjìng wūrǎn.", aEn: "Traffic congestion and environmental pollution." },
          { q: "How do the smart traffic lights mentioned in the passage help reduce waiting time?", a: "它们能够根据车流量自动调节时间。 (They can automatically adjust their timing based on traffic flow.)", aPy: "Tāmen nénggòu gēnjù chēliúliàng zìdòng tiáojié shíjiān.", aEn: "They can automatically adjust their timing based on traffic flow." },
          { q: "What eco-friendly travel options is the government promoting?", a: "新能源汽车和共享单车。 (New-energy vehicles and shared bicycles.)", aPy: "Xīn néngyuán qìchē hé gòngxiǎng dānchē.", aEn: "New-energy vehicles and shared bicycles." }
        ]
      },
      {
        type: "fill",
        title: "Reinforce key vocabulary from the passage",
        instructions: "Fill each blank with a word from the passage.",
        bank: ["面临", "效率", "缩短", "推广"],
        items: [
          { zh: "新系统上线后，团队处理订单的___提高了将近一倍。", py: "Xīn xìtǒng shàngxiàn hòu, tuánduì chǔlǐ dìngdān de ___ tígāo le jiāngjìn yí bèi.", a: "效率", aPy: "xiàolǜ", aEn: "efficiency" },
          { zh: "开通直达高铁以后，两座城市之间的旅行时间大大___了。", py: "Kāitōng zhídá gāotiě yǐhòu, liǎng zuò chéngshì zhījiān de lǚxíng shíjiān dàdà ___ le.", a: "缩短", aPy: "suōduǎn", aEn: "to shorten / to curtail" },
          { zh: "这家传统书店目前正___着客流量减少的挑战。", py: "Zhè jiā chuántǒng shūdiàn mùqián zhèng ___ zhe kèliúliàng jiǎnshǎo de tiǎozhàn.", a: "面临", aPy: "miànlín", aEn: "to face / to confront" },
          { zh: "环保部门正在全国范围内___垃圾分类的理念。", py: "Huánbǎo bùmén zhèngzài quánguó fànwéi nèi ___ lājī fēnlèi de lǐniàn.", a: "推广", aPy: "tuīguǎng", aEn: "to promote / to popularize" }
        ]
      }
    ]
  },
  {
    id: "hsk6-vocab",
    no: "50",
    title: "HSK 6 Precision Verbs & Abstract Nouns",
    zh: "六级精确动词与抽象名词",
    level: "HSK 6",
    skill: "Vocabulary",
    minutes: 25,
    eyebrow: "Paper 50 · HSK 6 · Vocabulary",
    summary: "Refine upper-advanced lexical precision with HSK 6 formal verbs and abstract nouns in matching and contextual fill exercises.",
    sections: [
      {
        type: "match",
        title: "Match each HSK 6 word to its meaning",
        instructions: "Write the letter of the correct English meaning next to each word.",
        items: [
          { zh: "遏制", py: "èzhì", a: "to curb / contain / check" },
          { zh: "赋予", py: "fùyǔ", a: "to endow / entrust with" },
          { zh: "弥补", py: "míbǔ", a: "to make up for / remedy" },
          { zh: "妥协", py: "tuǒxié", a: "to compromise / reach a compromise" },
          { zh: "潜力", py: "qiánlì", a: "potential / latent capacity" },
          { zh: "格局", py: "géjú", a: "pattern / structure / vision" },
          { zh: "共识", py: "gòngshí", a: "consensus / common understanding" },
          { zh: "瓶颈", py: "píngjǐng", a: "bottleneck" }
        ]
      },
      {
        type: "fill",
        title: "Select the most precise HSK 6 word",
        instructions: "Fill each blank with the word from the bank that fits the formal register.",
        bank: ["遏制", "弥补", "妥协", "共识", "瓶颈"],
        items: [
          { zh: "经过多轮协商，双方终于在核心条款上达成了___。", py: "Jīngguò duō lún xiéshāng, shuāngfāng zhōngyú zài héxīn tiáokuǎn shàng dáchéng le ___.", a: "共识", aPy: "gòngshí", aEn: "consensus" },
          { zh: "监管部门出台了一系列新规，旨在___市场上的恶性竞争。", py: "Jiānguǎn bùmén chūtái le yí xìliè xīnguī, zhǐzài ___ shìchǎng shàng de èxìng jìngzhēng.", a: "遏制", aPy: "èzhì", aEn: "to curb / to contain / to restrain" },
          { zh: "科研团队突破了技术___，使芯片性能实现了质的飞跃。", py: "Kēyán tuánduì tūpò le jìshù ___, shǐ xīnpiàn xìngnéng shíxiàn le zhì de fēiyuè.", a: "瓶颈", aPy: "píngjǐng", aEn: "bottleneck" },
          { zh: "单纯依靠加班，往往很难___前期规划不足带来的损失。", py: "Dānchún yīkào jiābān, wǎngwǎng hěn nán ___ qiánqī guīhuà bùzú dàilái de sǔnshī.", a: "弥补", aPy: "míbǔ", aEn: "to make up for / to remedy" },
          { zh: "在原则性问题上绝不能轻易___，否则后果不堪设想。", py: "Zài yuánzéxìng wèntí shàng jué bù néng qīngyì ___, fǒuzé hòuguǒ bùkān shèxiǎng.", a: "妥协", aPy: "tuǒxié", aEn: "to compromise / compromise" }
        ]
      }
    ]
  },
  {
    id: "hsk6-grammar",
    no: "51",
    title: "HSK 6 Formal Structures & Rhetoric",
    zh: "六级书面句式与修辞表达",
    level: "HSK 6",
    skill: "Grammar",
    minutes: 25,
    eyebrow: "Paper 51 · HSK 6 · Grammar",
    summary: "Master HSK 6 formal written syntax and rhetorical connectors including 固然, 倘若, 尚且, 莫过于, and 无非.",
    sections: [
      {
        type: "fill",
        title: "Complete the formal sentences",
        instructions: "Fill each blank with the HSK 6 formal marker that fits the rhetorical nuance.",
        bank: ["固然", "倘若", "尚且", "莫过于", "无非"],
        items: [
          { zh: "这项方案的短期收益___可观，但从长远来看仍存在隐患。", py: "Zhè xiàng fāng'àn de duǎnqī shōuyì ___ kěguān, dàn cóng chángyuǎn lái kàn réng cúnzài yǐnhuàn.", a: "固然", aPy: "gùrán", aEn: "admittedly / it is true that" },
          { zh: "___缺乏必要的监督机制，再好的制度也难以落到实处。", py: "___ quēfá bìyào de jiāndū jīzhì, zài hǎo de zhìdù yě nányǐ luò dào shíchù.", a: "倘若", aPy: "tǎngruò", aEn: "if / supposing" },
          { zh: "成年人面对突发变故___需要时间调整，更何况一个孩子？", py: "Chéngniánrén miànduì tūfā biàngù ___ xūyào shíjiān tiáozhěng, gèng hékuàng yí ge háizi?", a: "尚且", aPy: "shàngqiě", aEn: "even / still (used with '更何况')" },
          { zh: "人生最宝贵的财富，___健康的身体与志同道合的朋友。", py: "Rénshēng zuì bǎoguì de cáifù, ___ jiànkāng de shēntǐ yǔ zhìtóngdàohé de péngyou.", a: "莫过于", aPy: "mòguòyú", aEn: "nothing is more... than" },
          { zh: "他之所以提出反对意见，___是担心项目预算超支罢了。", py: "Tā zhīsuǒyǐ tíchū fǎnduì yìjiàn, ___ shì dānxīn xiàngmù yùsuàn chāozhī bàle.", a: "无非", aPy: "wúfēi", aEn: "nothing more than / merely" }
        ]
      },
      {
        type: "translate",
        title: "Translate into formal written Chinese",
        instructions: "Use HSK 6 formal structures such as 固然, 倘若, 尚且……更何况, and 莫过于.",
        items: [
          { q: "Good intentions are admittedly important, yet practical results matter even more.", a: "良好的初衷固然重要，然而实际成效更为关键。 (Liánghǎo de chūzhōng gùrán zhòngyào, rán'ér shíjì chéngxiào gèng wéi guānjiàn.)", aPy: "Liánghǎo de chūzhōng gùrán zhòngyào, rán'ér shíjì chéngxiào gèng wéi guānjiàn.", aEn: "Good intentions are admittedly important, yet actual results are even more crucial." },
          { q: "If an enterprise ignores user feedback, it will eventually lose market trust.", a: "倘若企业忽视用户反馈，最终必将失去市场信任。 (Tǎngruò qǐyè hūshì yònghù fǎnkuì, zuìzhōng bìjiāng shīqù shìchǎng xìnrèn.)", aPy: "Tǎngruò qǐyè hūshì yònghù fǎnkuì, zuìzhōng bìjiāng shīqù shìchǎng xìnrèn.", aEn: "If an enterprise ignores user feedback, it will ultimately lose market trust." },
          { q: "Even seasoned experts find it hard to avoid mistakes, let alone beginners.", a: "经验丰富的专家尚且难免出错，更何况初学者呢？ (Jīngyàn fēngfù de zhuānjiā shàngqiě nánmiǎn chūcuò, gèng hékuàng chūxuézhě ne?)", aPy: "Jīngyàn fēngfù de zhuānjiā shàngqiě nánmiǎn chūcuò, gèng hékuàng chūxuézhě ne?", aEn: "Even experienced experts can hardly avoid making mistakes, let alone beginners." },
          { q: "What worries educators most is nothing other than students losing their curiosity.", a: "最令教育者担忧的，莫过于学生失去好奇心。 (Zuì lìng jiàoyùzhě dānyōu de, mòguòyú xuésheng shīqù hàoqíxīn.)", aPy: "Zuì lìng jiàoyùzhě dānyōu de, mòguòyú xuésheng shīqù hàoqíxīn.", aEn: "What worries educators the most is nothing less than students losing their curiosity." }
        ]
      }
    ]
  },
{
    id: "hsk6-idioms",
    no: "52",
    title: "HSK 6 Set Phrases & Literary Idioms",
    zh: "六级成语与固定搭配",
    level: "HSK 6",
    skill: "Vocabulary",
    minutes: 25,
    eyebrow: "Paper 52 · HSK 6 · Vocabulary",
    summary: "Master eight high-frequency HSK 6 four-character idioms and practice applying five literary expressions accurately in context.",
    sections: [
      {
        type: "match",
        title: "Match each idiom to its meaning",
        instructions: "Write the letter of the matching English meaning next to each idiom.",
        items: [
          { zh: "循序渐进", py: "xúnxù jiànjìn", a: "To advance step by step in proper order" },
          { zh: "潜移默化", py: "qiányí mòhuà", a: "To exert a subtle, imperceptible influence" },
          { zh: "力所能及", py: "lì suǒ néng jí", a: "Within one's power / ability" },
          { zh: "理所当然", py: "lǐ suǒ dāngrán", a: "As a matter of course / natural and right" },
          { zh: "不言而喻", py: "bù yán ér yù", a: "Self-evident / goes without saying" },
          { zh: "脱颖而出", py: "tuōyǐng ér chū", a: "To stand out from the crowd / reveal talent" },
          { zh: "一举两得", py: "yì jǔ liǎng dé", a: "Kill two birds with one stone" },
          { zh: "迫不及待", py: "pò bù jí dài", a: "Impatient / unable to wait any longer" }
        ]
      },
      {
        type: "fill",
        title: "Complete the sentences",
        instructions: "Fill each blank with the most appropriate idiom from the box.",
        bank: ["循序渐进", "潜移默化", "不言而喻", "脱颖而出", "一举两得"],
        items: [
          { zh: "学习任何一门外语都必须___，不能急于求成。", py: "Xuéxí rènhé yì mén wàiyǔ dōu bìxū ___, bù néng jíyú qiúchéng.", a: "循序渐进", aPy: "xúnxù-jiànjìn", aEn: "to proceed step by step in an orderly way" },
          { zh: "父母的言行举止对孩子有着___的影响。", py: "Fùmǔ de yánxíng jǔzhǐ duì háizi yǒuzhe ___ de yǐngxiǎng.", a: "潜移默化", aPy: "qiányí-mòhuà", aEn: "to exert a subtle, imperceptible influence" },
          { zh: "团队合作对完成这项复杂任务的重要性___。", py: "Tuánduì hézuò duì wánchéng zhè xiàng fùzá rènwu de zhòngyàoxìng ___.", a: "不言而喻", aPy: "bùyán-éryù", aEn: "self-evident / goes without saying" },
          { zh: "凭借扎实的专业能力，她在数百名应聘者中___。", py: "Píngjiè zhāshí de zhuānyè nénglì, tā zài shùbǎi míng yìngpìnzhě zhōng ___.", a: "脱颖而出", aPy: "tuōyǐng-érchū", aEn: "to stand out from the crowd" },
          { zh: "骑自行车上班既能锻炼身体，又能减少碳排放，真可谓___。", py: "Qí zìxíngchē shàngbān jì néng duànliàn shēntǐ, yòu néng jiǎnshǎo tàn páifàng, zhēn kěwèi ___.", a: "一举两得", aPy: "yìjǔ-liǎngdé", aEn: "to kill two birds with one stone" }
        ]
      }
    ]
  },
  {
    id: "hsk6-reading",
    no: "53",
    title: "HSK 6 Reading: Environment & Responsibility",
    zh: "六级阅读：环境保护与社会责任",
    level: "HSK 6",
    skill: "Reading",
    minutes: 25,
    eyebrow: "Paper 53 · HSK 6 · Reading",
    summary: "Read an HSK 6 passage on sustainable consumption and corporate environmental responsibility, then answer comprehension questions and translate key sentences.",
    sections: [
      {
        type: "reading",
        title: "Read the passage and answer the questions",
        instructions: "Read the passage carefully, then answer the comprehension questions in Chinese and English.",
        passage: "随着工业化和城市化进程的不断加快，生态环境正面临前所未有的挑战。过去，人们往往只注重经济增长的速度，却忽视了资源的有限性以及环境污染带来的长远代价。近年来，越来越多的企业意识到，追求经济效益与承担社会责任并不是互相矛盾的，而是相辅相成的。一方面，通过改进生产工艺、淘汰高耗能设备，企业不仅降低了运营成本，还树立了良好的社会形象；另一方面，普通消费者的环保意识也在逐渐增强，大家开始主动减少一次性塑料制品的使用，优先选择绿色低碳的产品。保护环境并非一朝一夕之功，它需要政府、企业与每一位公民长期共同努力，才能真正实现人与自然的和谐共生。",
        passagePy: "Suízhe gōngyèhuà hé chéngshìhuà jìnchéng de búduàn jiākuài, shēngtàihuánjìng zhèng miànlín qiánsuǒwèiyǒu de tiǎozhàn. Guòqù, rénmen wǎngwǎng zhǐ zhùzhòng jīngjì zēngzhǎng de sùdù, què hūshì le zīyuán de yǒuxiànxìng yǐjí huánjìng wūrǎn dàilái de chángyuǎn dàijià. Jìnniánlái, yuèláiyuè duō de qǐyè yìshí dào, zhuīqiú jīngjì xiàoyì yǔ chéngdān shèhuì zérèn bìng bú shì hùxiāng máodùn de, ér shì xiāngfǔxiāngchéng de. Yì fāngmiàn, tōngguò gǎijìn shēngchǎn gōngyì, táotài gāo hàonéng shèbèi, qǐyè bùjǐn jiàngdī le yùnyíng chéngběn, hái shùlì le liánghǎo de shèhuì xíngxiàng; lìng yì fāngmiàn, pǔtōng xiāofèizhě de huánbǎo yìshí yě zài zhújiàn zēngqiáng, dàjiā kāishǐ zhǔdòng jiǎnshǎo yícìxìng sùliào zhìpǐn de shǐyòng, yōuxiān xuǎnzé lǜsè dītàn de chǎnpǐn. Bǎohù huánjìng bìng fēi yìzhāo yìxī zhī gōng, tā xūyào zhèngfǔ, qǐyè yǔ měi yí wèi gōngmín chángqī gòngtóng nǔlì, cái néng zhēnzhèng shíxiàn rén yǔ zìrán de héxié gòngshēng.",
        items: [
          { q: "What mistake did people often make in the past regarding economic growth?", a: "只注重经济增长的速度，却忽视了资源的有限性和环境污染的长远代价。 (Focusing only on growth speed while ignoring resource limits and the long-term cost of pollution.)", aPy: "Zhǐ zhùzhòng jīngjì zēngzhǎng de sùdù, què hūshì le zīyuán de yǒuxiànxìng hé huánjìng wūrǎn de chángyuǎn dàijià.", aEn: "Focusing only on the speed of economic growth while ignoring resource limits and the long-term cost of environmental pollution." },
          { q: "How do businesses benefit from upgrading production processes and phasing out high-energy equipment?", a: "不仅降低了运营成本，还树立了良好的社会形象。 (They lower operating costs and build a positive public image.)", aPy: "Bùjǐn jiàngdī le yùnyíng chéngběn, hái shùlì le liánghǎo de shèhuì xíngxiàng.", aEn: "Not only did they lower operating costs, they also built a positive social image." },
          { q: "What concrete actions are ordinary consumers taking according to the passage?", a: "主动减少一次性塑料制品的使用，优先选择绿色低碳的产品。 (Proactively cutting back on single-use plastics and prioritizing green, low-carbon products.)", aPy: "Zhǔdòng jiǎnshǎo yícìxìng sùliào zhìpǐn de shǐyòng, yōuxiān xuǎnzé lǜsè dītàn de chǎnpǐn.", aEn: "Proactively reducing the use of single-use plastic products and prioritizing green, low-carbon products." }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Translate each sentence into formal HSK 6 Chinese using key expressions from the reading.",
        items: [
          { q: "Economic efficiency and social responsibility are not contradictory; rather, they complement each other.", a: "经济效益与社会责任并不矛盾，而是相辅相成。", aPy: "Jīngjì xiàoyì yǔ shèhuì zérèn bìng bù máodùn, érshì xiāngfǔ-xiāngchéng.", aEn: "Economic benefits and social responsibility are not contradictory; rather, they complement each other." },
          { q: "Protecting the environment cannot be accomplished overnight.", a: "保护环境并非一朝一夕之功。", aPy: "Bǎohù huánjìng bìngfēi yìzhāo-yìxī zhī gōng.", aEn: "Protecting the environment cannot be achieved overnight." },
          { q: "Only through long-term joint efforts can we achieve harmonious coexistence between humanity and nature.", a: "只有通过长期共同努力，才能实现人与自然的和谐共生。", aPy: "Zhǐyǒu tōngguò chángqī gòngtóng nǔlì, cáinéng shíxiàn rén yǔ zìrán de héxié gòngshēng.", aEn: "Only through long-term joint efforts can harmonious coexistence between humanity and nature be achieved." }
        ]
      }
    ]
  },
  {
    id: "hsk79-vocab",
    no: "54",
    title: "HSK 7–9 Academic & Policy Vocabulary",
    zh: "七至九级学术与政策词汇",
    level: "HSK 7–9",
    skill: "Vocabulary",
    minutes: 25,
    eyebrow: "Paper 54 · HSK 7–9 · Vocabulary",
    summary: "Learn eight advanced HSK 7–9 academic and public-policy terms and deploy five of them in formal analytical sentences.",
    sections: [
      {
        type: "match",
        title: "Match each term to its meaning",
        instructions: "Write the letter of the matching English meaning next to each formal term.",
        items: [
          { zh: "统筹兼顾", py: "tǒngchóu jiāngù", a: "To plan holistically while balancing all interests" },
          { zh: "权衡利弊", py: "quánhéng lìbì", a: "To weigh the pros and cons" },
          { zh: "标本兼治", py: "biāoběn jiānzhì", a: "To address both symptoms and root causes" },
          { zh: "滞后性", py: "zhìhòuxìng", a: "Time lag / delayed effect" },
          { zh: "前瞻性", py: "qiánzhānxìng", a: "Foresight / forward-looking nature" },
          { zh: "行之有效", py: "xíng zhī yǒuxiào", a: "Proven effective in practice" },
          { zh: "瓶颈", py: "píngjǐng", a: "Bottleneck / critical constraint" },
          { zh: "冗余", py: "rǒngyú", a: "Redundancy / superfluous excess" }
        ]
      },
      {
        type: "fill",
        title: "Complete the sentences",
        instructions: "Fill each blank with the best HSK 7–9 term from the box.",
        bank: ["权衡利弊", "标本兼治", "滞后性", "前瞻性", "瓶颈"],
        items: [
          { zh: "在制定重大公共政策之前，决策者必须充分___。", py: "Zài zhìdìng zhòngdà gōnggòng zhèngcè zhīqián, juécèzhě bìxū chōngfèn ___.", a: "权衡利弊", aPy: "quánhéng-lìbì", aEn: "to weigh the pros and cons" },
          { zh: "治理交通拥堵需要___，既要疏导路口，也要完善公共交通体系。", py: "Zhìlǐ jiāotōng yōngdǔ xūyào ___, jì yào shūdǎo lùkǒu, yě yào wánshàn gōnggòng jiāotōng tǐxì.", a: "标本兼治", aPy: "biāoběn-jiānzhì", aEn: "to address both the symptoms and the root cause" },
          { zh: "由于宏观调控存在一定的___，政策效果往往要半年后才显现。", py: "Yóuyú hóngguān tiáokòng cúnzài yídìng de ___, zhèngcè xiàoguǒ wǎngwǎng yào bàn nián hòu cái xiǎnxiàn.", a: "滞后性", aPy: "zhìhòuxìng", aEn: "lag / time-lag effect" },
          { zh: "这份五年规划极具___，提前布局了新能源与人工智能基础设施。", py: "Zhè fèn wǔ nián guīhuà jí jù ___, tíqián bùjú le xīn néngyuán yǔ réngōng zhìnéng jīchǔ shèshī.", a: "前瞻性", aPy: "qiánzhānxìng", aEn: "foresight / forward-looking" },
          { zh: "核心芯片制造技术长期以来一直是制约该产业升级的___。", py: "Héxīn xīnpiàn zhìzào jìshù chángqī yǐlái yìzhí shì zhìyuē gāi chǎnyè shēngjí de ___.", a: "瓶颈", aPy: "píngjǐng", aEn: "bottleneck" }
        ]
      }
    ]
  },
  {
    id: "hsk79-grammar",
    no: "55",
    title: "HSK 7–9 Classical Particles & Formal Prose",
    zh: "七至九级文言虚词与书面语表达",
    level: "HSK 7–9",
    skill: "Grammar",
    minutes: 30,
    eyebrow: "Paper 55 · HSK 7–9 · Grammar",
    summary: "Practice classical grammatical particles and formal written connectors (之, 其, 而, 以, 乃) that frequently appear in HSK 7–9 prose.",
    sections: [
      {
        type: "fill",
        title: "Complete with the formal particle",
        instructions: "Select the appropriate classical particle or formal connector from the box for each sentence.",
        bank: ["之", "其", "而", "以", "乃"],
        items: [
          { zh: "学问___大者，往往谦逊温和，不露锋芒。", py: "Xuéwèn ___ dàzhě, wǎngwǎng qiānxùn wēnhé, bú lù fēngmáng.", a: "之", aPy: "zhī", aEn: "of / it (literary possessive or pronoun particle)" },
          { zh: "对待传统工艺，既要保留___精髓，又当赋予现代审美。", py: "Duìdài chuántǒng gōngyì, jì yào bǎoliú ___ jīngsuǐ, yòu dāng fùyǔ xiàndài shěnměi.", a: "其", aPy: "qí", aEn: "its / their / that (literary pronoun)" },
          { zh: "治学当博观___约取，不可浅尝辄止。", py: "Zhìxué dāng bóguān ___ yuēqǔ, bù kě qiǎncháng zhézhǐ.", a: "而", aPy: "ér", aEn: "and / yet / while (literary conjunction)" },
          { zh: "我们应___长远眼光审视技术变革，切忌短视。", py: "Wǒmen yīng ___ chángyuǎn yǎnguāng shěnshì jìshù biàngé, qièjì duǎnshì.", a: "以", aPy: "yǐ", aEn: "in order to / by means of / with" },
          { zh: "诚信___立身之本，亦是企业长久发展的基石。", py: "Chéngxìn ___ lìshēn zhī běn, yì shì qǐyè chángjiǔ fāzhǎn de jīshí.", a: "乃", aPy: "nǎi", aEn: "to be / thus / indeed (literary copula/adverb)" }
        ]
      },
      {
        type: "translate",
        title: "Translate into formal Chinese",
        instructions: "Render each English sentence into concise formal Chinese using classical particles (之, 其, 乃, 鉴于, 与其……不如).",
        items: [
          { q: "Sincerity is the foundation of establishing oneself in society.", a: "诚信乃立身之本。", aPy: "Chéngxìn nǎi lìshēn zhī běn.", aEn: "Integrity is the foundation of personal conduct." },
          { q: "In view of the rapid changes in the market, we must adjust our strategy in a timely manner.", a: "鉴于市场变化迅速，我们须及时调整策略。", aPy: "Jiànyú shìchǎng biànhuà xùnsù, wǒmen xū jíshí tiáozhěng cèlüè.", aEn: "Given the rapid market changes, we must adjust our strategy in a timely manner." },
          { q: "Rather than complaining about difficulties, it is better to seek feasible solutions.", a: "与其抱怨困难，不如寻求可行之策。", aPy: "Yǔqí bàoyuàn kùnnan, bùrú xúnqiú kěxíng zhī cè.", aEn: "Rather than complaining about difficulties, it is better to seek a feasible solution." },
          { q: "Preserve its essence while discarding its dregs.", a: "取其精华，去其糟粕。", aPy: "Qǔ qí jīnghuá, qù qí zāopò.", aEn: "Absorb the essence and discard the dross." }
        ]
      }
    ]
  },
  {
    id: "hsk79-idioms",
    no: "56",
    title: "HSK 7–9 Advanced 成语 & Literary Expressions",
    zh: "七至九级高阶成语与书面典故",
    level: "HSK 7–9",
    skill: "Vocabulary",
    minutes: 25,
    eyebrow: "Paper 56 · HSK 7–9 · Vocabulary",
    summary: "Explore eight advanced literary 成语 and scholarly expressions at the HSK 7–9 level and practice using five of them in academic and literary contexts.",
    sections: [
      {
        type: "match",
        title: "Match each literary expression to its meaning",
        instructions: "Write the letter of the matching English meaning next to each expression.",
        items: [
          { zh: "高屋建瓴", py: "gāowū jiànlíng", a: "To view a situation from a commanding height / strategic vantage point" },
          { zh: "鞭辟入里", py: "biānpì rùlǐ", a: "Penetrating and incisive (of analysis or critique)" },
          { zh: "潜滋暗长", py: "qiánzī ànzhǎng", a: "To grow secretly and imperceptibly" },
          { zh: "曲高和寡", py: "qǔgāo hèguǎ", a: "Too highbrow to be widely understood or appreciated" },
          { zh: "未雨绸缪", py: "wèiyǔ chóumóu", a: "To prepare for a rainy day / take precautions in advance" },
          { zh: "相得益彰", py: "xiāngdé yìzhāng", a: "To bring out the best in each other" },
          { zh: "集思广益", py: "jísī guǎngyì", a: "To pool collective wisdom for greater benefit" },
          { zh: "革故鼎新", py: "gégù dǐngxīn", a: "To discard the old and usher in the new" }
        ]
      },
      {
        type: "fill",
        title: "Complete the sentences",
        instructions: "Fill each blank with the most fitting literary idiom from the box.",
        bank: ["高屋建瓴", "鞭辟入里", "未雨绸缪", "相得益彰", "集思广益"],
        items: [
          { zh: "教授的讲座___，从宏观历史脉络梳理了现代科学思想的演变。", py: "Jiàoshòu de jiǎngzuò ___, cóng hóngguān lìshǐ màiluò shūlǐ le xiàndài kēxué sīxiǎng de yǎnbiàn.", a: "高屋建瓴", aPy: "gāowū-jiànlíng", aEn: "to have a commanding, strategic view from above" },
          { zh: "这篇书评对当代城市孤独感的剖析可谓___，令读者深感共鸣。", py: "Zhè piān shūpíng duì dāngdài chéngshì gūdúgǎn de pōuxī kěwèi ___, lìng dúzhě shēngǎn gòngmíng.", a: "鞭辟入里", aPy: "biānpì-rùlǐ", aEn: "incisive and penetrating (of analysis)" },
          { zh: "面对气候变化可能引发的粮食危机，各国必须___，提前建立储备机制。", py: "Miànduì qìhòu biànhuà kěnéng yǐnfā de liángshi wēijī, gèguó bìxū ___, tíqián jiànlì chǔbèi jīzhì.", a: "未雨绸缪", aPy: "wèiyǔ-chóumóu", aEn: "to prepare ahead of time for a rainy day" },
          { zh: "古典园林的留白意境与现代极简建筑设计结合，往往能达到___的效果。", py: "Gǔdiǎn yuánlín de liúbái yìjìng yǔ xiàndài jíjiǎn jiànzhù shèjì jiéhé, wǎngwǎng néng dádào ___ de xiàoguǒ.", a: "相得益彰", aPy: "xiāngdé-yìzhāng", aEn: "to complement each other and shine together" },
          { zh: "重大课题攻关不能仅靠个人单打独斗，唯有___方能突破难关。", py: "Zhòngdà kètí gōngguān bù néng jǐn kào gèrén dāndǎ dúdòu, wéiyǒu ___ fāng néng tūpò nánguān.", a: "集思广益", aPy: "jísī-guǎngyì", aEn: "to pool collective wisdom" }
        ]
      }
    ]
  },
  {
    id: "hsk79-reading",
    no: "57",
    title: "HSK 7–9 Reading: AI, Ethics & Cultural Heritage",
    zh: "七至九级阅读：人工智能、伦理与文化遗产",
    level: "HSK 7–9",
    skill: "Reading",
    minutes: 30,
    eyebrow: "Paper 57 · HSK 7–9 · Reading",
    summary: "Analyze an HSK 7–9 essay on balancing artificial intelligence, ethical boundaries, and the preservation of cultural heritage, followed by comprehension and translation tasks.",
    sections: [
      {
        type: "reading",
        title: "Read the essay and answer the questions",
        instructions: "Read the passage closely, then answer the analytical questions and complete the translation section.",
        passage: "生成式人工智能的迅猛发展，正在深刻重塑人类获取知识与创作表达的方式。在文化遗产保护领域，算法与高清数字建模不仅让濒临损毁的古籍善本与石窟壁画得以永久留存，还使跨语种文献检索与比对变得前所未有地高效。然而，技术赋能的背后亦潜藏着不容忽视的伦理隐忧。倘若过度依赖算法生成所谓‘复原’图像或标准化叙事，原本承载着地域记忆与工匠温度的文化细节便可能被悄然抹平，甚至引发真伪难辨的认知偏差。更值得深思的是，算法训练往往偏向主流语料，若缺乏审慎的伦理规范与学术把关，弱势群体的口述历史与非物质文化遗产极易在数字浪潮中被边缘化。因此，真正的智慧在于让技术始终服务于人文价值——在拥抱创新工具的同时，坚守真实性、透明度与文化多样性，方能使千年文脉在数字时代焕发持久生机。",
        passagePy: "Shēngchéngshì réngōng zhìnéng de xùnměng fāzhǎn, zhèngzài shēnkè chóngsù rénlèi huòqǔ zhīshi yǔ chuàngzuò biǎodá de fāngshì. Zài wénhuà yíchǎn bǎohù lǐngyù, suànfǎ yǔ gāoqīng shùzì jiànmó bùjǐn ràng bīnlín sǔnhuǐ de gǔjí shànběn yǔ shíkū bìhuà déyǐ yǒngjiǔ liúcún, hái shǐ kuà yǔzhǒng wénxiàn jiǎnsuǒ yǔ bǐduì biànde qiánsuǒwèiyǒu de gāoxiào. Rán'ér, jìshù fùnéng de bèihòu yì qiáncáng zhe bù róng hūshì de lúnlǐ yǐnyōu. Tǎngruò guòdù yīlài suànfǎ shēngchéng suǒwèi 'fùyuán' túxiàng huò biāozhǔnhuà xùshì, yuánběn chéngzài zhe dìyù jìyì yǔ gōngjiàng wēndù de wénhuà xìjié biàn kěnéng bèi qiǎorán mǒpíng, shènzhì yǐnfā zhēnwěi nánbiàn de rènzhī piānchā. Gèng zhídé shēnsī de shì, suànfǎ xùnliàn wǎngwǎng piānxiàng zhǔliú yǔliào, ruò quēfá shěnshèn de lúnlǐ guīfàn yǔ xuéshù bǎguān, ruòshì qúntǐ de kǒushù lìshǐ yǔ fēiwùzhì wénhuà yíchǎn jíyì zài shùzì làngcháo zhōng bèi biānyuánhuà. Yīncǐ, zhēnzhèng de zhìhuì zàiyú ràng jìshù shǐzhōng fúwù yú rénwén jiàzhí — zài yōngbào chuàngxīn gōngjù de tóngshí, jiānshǒu zhēnshíxìng, tòumíngdù yǔ wénhuà duōyàngxìng, fāng néng shǐ qiānnián wénmài zài shùzì shídài huànfā chíjiǔ shēngjī.",
        items: [
          { q: "What two major benefits do algorithms and digital modeling bring to cultural heritage preservation?", a: "使濒临损毁的古籍善本与石窟壁画得以永久留存，并让跨语种文献检索与比对更加高效。 (They permanently preserve endangered rare books and grotto murals, and make cross-lingual document retrieval and comparison far more efficient.)", aPy: "Shǐ bīnlín sǔnhuǐ de gǔjí shànběn yǔ shíkū bìhuà déyǐ yǒngjiǔ liúcún, bìng ràng kuà yǔzhǒng wénxiàn jiǎnsuǒ yǔ bǐduì gèngjiā gāoxiào.", aEn: "They permanently preserve endangered rare books and grotto murals, and make cross-lingual document retrieval and comparison far more efficient." },
          { q: "Why does the author warn against over-reliance on AI-generated 'restoration' images and standardized narratives?", a: "承载地域记忆与工匠温度的文化细节可能被抹平，甚至引发真伪难辨的认知偏差。 (Cultural details carrying local memory and artisan warmth may be erased, potentially causing cognitive bias where authenticity is hard to discern.)", aPy: "Chéngzài dìyù jìyì yǔ gōngjiàng wēndù de wénhuà xìjié kěnéng bèi mǒpíng, shènzhì yǐnfā zhēnwěi nánbiàn de rènzhī piānchā.", aEn: "Cultural details carrying local memory and artisan warmth may be erased, potentially causing cognitive bias where authenticity is hard to discern." },
          { q: "Why are minority oral histories and intangible cultural heritage at risk of marginalization, and what principles must guide AI use?", a: "因为算法训练偏向主流语料；必须在拥抱技术的同时坚守真实性、透明度与文化多样性，让技术服务于人文价值。 (Because algorithm training favors mainstream corpora; we must uphold authenticity, transparency, and cultural diversity so technology serves humanistic values.)", aPy: "Yīnwèi suànfǎ xùnliàn piānxiàng zhǔliú yǔliào; bìxū zài yōngbào jìshù de tóngshí jiānshǒu zhēnshíxìng, tòumíngdù yǔ wénhuà duōyàngxìng, ràng jìshù fúwù yú rénwén jiàzhí.", aEn: "Because algorithm training favors mainstream corpora; while embracing technology, we must uphold authenticity, transparency, and cultural diversity so that technology serves humanistic values." }
        ]
      },
      {
        type: "translate",
        title: "Translate into Chinese",
        instructions: "Translate each sentence into academic HSK 7–9 Chinese.",
        items: [
          { q: "Behind technological empowerment lie ethical concerns that cannot be ignored.", a: "技术赋能的背后潜藏着不容忽视的伦理隐忧。", aPy: "Jìshù fùnéng de bèihòu qiáncáng zhe bùróng hūshì de lúnlǐ yǐnyōu.", aEn: "Behind technological empowerment lurk ethical concerns that cannot be ignored." },
          { q: "Without prudent ethical standards, minority cultures risk being marginalized in the digital wave.", a: "若缺乏审慎的伦理规范，弱势文化极易在数字浪潮中被边缘化。", aPy: "Ruò quēfá shěnshèn de lúnlǐ guīfàn, ruòshì wénhuà jíyì zài shùzì làngcháo zhōng bèi biānyuánhuà.", aEn: "Without prudent ethical standards, vulnerable cultures can easily be marginalized in the digital wave." },
          { q: "True wisdom lies in ensuring that technology always serves humanistic values.", a: "真正的智慧在于让技术始终服务于人文价值。", aPy: "Zhēnzhèng de zhìhuì zàiyú ràng jìshù shǐzhōng fúwù yú rénwén jiàzhí.", aEn: "True wisdom lies in ensuring that technology always serves humanistic values." }
        ]
      }
    ]
  }
];
