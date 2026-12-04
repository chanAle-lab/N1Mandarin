/* Classroom Lesson Slide Decks for Teachers (#/slides).
   Structured for calm, low-stimulation pacing:
   Intro -> Focused Vocab (3-4 words/slide) -> Reading Fluency -> Conversation Confidence.
   Covers 100% of New HSK 1 (300 words) plus real-life responses & spiritual terms. */
window.TEACHER_DECKS = [
  {
    id: "deck-01",
    level: "hsk1",
    no: "01",
    title: "Greetings, Names & Pronouns",
    zh: "问候、姓名与代词",
    homework: ["tones", "initials-finals", "greetings"],
    slides: [
      {
        kind: "intro",
        title: "Welcome to Mandarin",
        zh: "欢迎学习中文",
        tip: "Today's goal: greet someone naturally, introduce your name, and use basic pronouns with the 4 tones.",
        teacher: "Warm-up: Greet the class with 你好 (nǐ hǎo). Remind students that tones change meaning (mā mother vs mǎ horse), so listen and echo together.",
        items: []
      },
      {
        kind: "vocab",
        title: "First Greetings",
        zh: "基本问候",
        tip: "Use 您 (nín) for elders, teachers, or anyone you want to show extra respect.",
        teacher: "Have students say each greeting aloud twice, then greet the person sitting next to them.",
        items: [
          ["你好", "nǐ hǎo", "hello"],
          ["您", "nín", "you (polite)"],
          ["大家", "dàjiā", "everyone"],
          ["再见", "zàijiàn", "goodbye"]
        ]
      },
      {
        kind: "vocab",
        title: "Singular Pronouns",
        zh: "单数代词",
        tip: "他 (he), 她 (she), and 它 (it) all sound identical: tā!",
        teacher: "Point out the radicals: 亻 (person) in 他, 女 (woman) in 她, and 宀 (roof) in 它.",
        items: [
          ["我", "wǒ", "I / me"],
          ["你", "nǐ", "you"],
          ["他 / 她", "tā / tā", "he / she"],
          ["它", "tā", "it"]
        ]
      },
      {
        kind: "vocab",
        title: "Plural Pronouns",
        zh: "复数代词",
        tip: "Just add 们 (men) after any pronoun to make it plural—no verb conjugation needed!",
        teacher: "Quick drill: call out 我, 你, 他, 她 and have the class shout back the plural with 们.",
        items: [
          ["我们", "wǒmen", "we / us"],
          ["你们", "nǐmen", "you (plural)"],
          ["他们 / 她们", "tāmen / tāmen", "they (male / female)"],
          ["它们", "tāmen", "they (things / animals)"]
        ]
      },
      {
        kind: "vocab",
        title: "Names & Meeting People",
        zh: "认识与姓名",
        tip: "In Mandarin, 'to be called' is 叫 (jiào). Question words stay in the same spot as the answer.",
        teacher: "Model: 我叫…… then ask two students 你叫什么名字？",
        items: [
          ["叫", "jiào", "to be called"],
          ["名字", "míngzi", "name"],
          ["认识", "rènshi", "to know / meet"],
          ["人", "rén", "person / people"]
        ]
      },
      {
        kind: "vocab",
        title: "Polite Essentials",
        zh: "礼貌用语",
        tip: "请 (qǐng) means 'please'—put it before a verb to soften any request.",
        teacher: "Explain that 喂 (wèi) is specifically for answering the phone.",
        items: [
          ["请", "qǐng", "please"],
          ["请问", "qǐngwèn", "may I ask..."],
          ["谢谢", "xièxie", "thank you"],
          ["不客气", "bú kèqi", "you're welcome"]
        ]
      },
      {
        kind: "vocab",
        title: "Apologies & Titles",
        zh: "道歉与称呼",
        tip: "先生 (xiānsheng) is Mr. or husband; 女士 (nǚshì) is Ms. or lady.",
        teacher: "Contrast 没关系 (no worries after an apology) and 没事 (it's nothing / all good).",
        items: [
          ["对不起", "duìbuqǐ", "sorry"],
          ["没关系 / 没事", "méi guānxi / méishì", "it's okay / no worries"],
          ["先生 / 女士", "xiānsheng / nǚshì", "Mr. / Ms."],
          ["朋友 / 喂", "péngyou / wèi", "friend / hello (phone)"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Read each sentence aloud together, then hide Pinyin and try again!",
        teacher: "Toggle Pinyin OFF on the second pass so students practice recognizing characters.",
        items: [
          ["大家好！我叫李明。", "Dàjiā hǎo! Wǒ jiào Lǐ Míng.", "Hello everyone! My name is Li Ming."],
          ["请问，您叫什么名字？", "Qǐngwèn, nín jiào shénme míngzi?", "May I ask, what is your name?"],
          ["认识你们我很高兴，谢谢！", "Rènshi nǐmen wǒ hěn gāoxìng, xièxie!", "Nice to meet you all, thank you!"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: First Meeting",
        zh: "情景对话：初次见面",
        tip: "Practice this short exchange with a partner, using your real names.",
        teacher: "Have two volunteers read A & B, then give the class 60 seconds to introduce themselves in pairs.",
        prompt: ["Your Turn", "你好！我叫……，认识你很高兴！", "Nǐ hǎo! Wǒ jiào..., rènshi nǐ hěn gāoxìng!", "Hello! I'm..., nice to meet you!"],
        items: [
          ["你好！请问，你叫什么名字？", "Nǐ hǎo! Qǐngwèn, nǐ jiào shénme míngzi?", "Hello! May I ask what your name is?", "A"],
          ["我叫王林。你呢？", "Wǒ jiào Wáng Lín. Nǐ ne?", "My name is Wang Lin. And you?", "B"],
          ["我叫大卫。认识你很高兴！", "Wǒ jiào Dàwèi. Rènshi nǐ hěn gāoxìng!", "I'm David. Nice to meet you!", "A"],
          ["我也是！再见！", "Wǒ yě shì! Zàijiàn!", "Me too! Goodbye!", "B"]
        ]
      }
    ]
  },
  {
    id: "deck-02",
    level: "hsk1",
    no: "02",
    title: "Numbers, Age & Measure Words",
    zh: "数字、年龄与量词",
    homework: ["characters", "measure-words"],
    slides: [
      {
        kind: "intro",
        title: "Counting & Grouping",
        zh: "数字与量词入门",
        tip: "Today's goal: count from 0 to 1,000+, talk about age, and pair numbers with measure words.",
        teacher: "Explain that Mandarin numbers are completely logical: once you know 1–10, you can count to 99 in seconds.",
        items: []
      },
      {
        kind: "vocab",
        title: "Numbers 0 to 5",
        zh: "数字 0–5",
        tip: "Use 二 (èr) for counting; use 两 (liǎng) when saying '2 of something' before a measure word.",
        teacher: "Show the Chinese hand signs for 1–5 as students repeat each number.",
        items: [
          ["零", "líng", "zero"],
          ["一 / 二", "yī / èr", "one / two (counting)"],
          ["两", "liǎng", "two (before measure words)"],
          ["三 / 四 / 五", "sān / sì / wǔ", "three / four / five"]
        ]
      },
      {
        kind: "vocab",
        title: "Numbers 6 to 10",
        zh: "数字 6–10",
        tip: "Combine 10 + 1..9 for teens: 十一 (11), 二十 (20), 二十七 (27).",
        teacher: "Write 14, 28, 56 on the board and have students say them aloud.",
        items: [
          ["六 / 七", "liù / qī", "six / seven"],
          ["八 / 九", "bā / jiǔ", "eight / nine"],
          ["十", "shí", "ten"]
        ]
      },
      {
        kind: "vocab",
        title: "Big Numbers & Ordinals",
        zh: "百、千与第",
        tip: "Put 第 (dì) in front of any number to make it ordinal: 第一 (1st), 第二 (2nd).",
        teacher: "Practice: 一百 (100), 两千 (2,000), 第一 (first).",
        items: [
          ["百", "bǎi", "hundred"],
          ["千", "qiān", "thousand"],
          ["第", "dì", "ordinal prefix (-st, -nd, -th)"],
          ["岁", "suì", "years old (age)"]
        ]
      },
      {
        kind: "vocab",
        title: "Core Measure Words",
        zh: "常用量词",
        tip: "Never put a number directly before a noun—always insert a measure word in between!",
        teacher: "Give quick examples: 一个人, 两本书, 三件衣服, 四只猫.",
        items: [
          ["个", "gè", "general measure word"],
          ["本", "běn", "for books"],
          ["件", "jiàn", "for clothes / matters"],
          ["只", "zhī", "for animals / one of a pair"]
        ]
      },
      {
        kind: "vocab",
        title: "Money & Amounts",
        zh: "数量与金额",
        tip: "几 (jǐ) asks about small numbers (usually under 10); 多少 (duōshao) asks about any amount.",
        teacher: "Note that 块 (kuài) is the everyday spoken word for Yuan/bucks.",
        items: [
          ["块", "kuài", "piece / yuan (spoken)"],
          ["半 / 一半", "bàn / yíbàn", "half"],
          ["几 / 多少", "jǐ / duōshao", "how many (small) / how many"]
        ]
      },
      {
        kind: "vocab",
        title: "Plural Amounts: Some",
        zh: "“些”与不定数量",
        tip: "些 (xiē) replaces a specific number when you just mean 'some' or 'a few'.",
        teacher: "Point out that 一 + 些 = 一些 (some), and 有 + 的/些 = some of them.",
        items: [
          ["些", "xiē", "some (indefinite)"],
          ["一些", "yìxiē", "some / a few"],
          ["有的", "yǒude", "some of them"],
          ["有些", "yǒuxiē", "some / somewhat"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Notice 两 (liǎng) before 个 and 本!",
        teacher: "Have students read aloud with Pinyin first, then hide Pinyin and read again.",
        items: [
          ["我有两个好朋友。", "Wǒ yǒu liǎng ge hǎo péngyou.", "I have two good friends."],
          ["他今年二十岁了。", "Tā jīnnián èrshí suì le.", "He is twenty years old this year."],
          ["这三本书三十块钱。", "Zhè sān běn shū sānshí kuài qián.", "These three books cost thirty yuan."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Asking Numbers & Age",
        zh: "情景对话：问数量与年龄",
        tip: "Swap the numbers and nouns to make your own mini-conversation.",
        teacher: "Have pairs ask each other how many books/friends they have.",
        prompt: ["Your Turn", "你有几个……？ / 这本书多少钱？", "Nǐ yǒu jǐ ge...? / Zhè běn shū duōshao qián?", "How many ... do you have? / How much is this book?"],
        items: [
          ["你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "How many people are in your family?", "A"],
          ["我家有四口人。", "Wǒ jiā yǒu sì kǒu rén.", "There are four people in my family.", "B"],
          ["你弟弟几岁了？", "Nǐ dìdi jǐ suì le?", "How old is your younger brother?", "A"],
          ["他今年十岁了。", "Tā jīnnián shí suì le.", "He is ten years old this year.", "B"]
        ]
      }
    ]
  },
  {
    id: "deck-03",
    level: "hsk1",
    no: "03",
    title: "Time, Dates & Daily Routine",
    zh: "时间、日期与作息",
    homework: ["daily-routine"],
    slides: [
      {
        kind: "intro",
        title: "Talking About Time",
        zh: "时间与日期",
        tip: "In Mandarin, time always goes from BIG to SMALL: Year → Month → Day → Hour → Minute.",
        teacher: "Write today's date in Mandarin on the board to show the big-to-small order.",
        items: []
      },
      {
        kind: "vocab",
        title: "Years",
        zh: "年份表达",
        tip: "Say years digit by digit: 2026年 = 二零二六年.",
        teacher: "Drill: 去年 (last year) → 今年 (this year) → 明年 (next year).",
        items: [
          ["年", "nián", "year"],
          ["今年", "jīnnián", "this year"],
          ["明年", "míngnián", "next year"],
          ["去年", "qùnián", "last year"]
        ]
      },
      {
        kind: "vocab",
        title: "Months & Days",
        zh: "月、日与星期",
        tip: "Months are just Number + 月 (一月 = Jan). Weekdays are 星期 + 1–6 (Sunday uses 日 or 天).",
        teacher: "Explain that 号 (hào) is used in spoken dates, while 日 (rì) is more formal/written.",
        items: [
          ["月", "yuè", "month / moon"],
          ["日 / 号", "rì / hào", "day / date"],
          ["天 / 白天", "tiān / báitiān", "day / daytime"],
          ["星期 / 星期日 / 星期天", "xīngqī / xīngqīrì / xīngqītiān", "week / Sunday"]
        ]
      },
      {
        kind: "vocab",
        title: "Yesterday, Today, Tomorrow",
        zh: "昨天、今天、明天",
        tip: "Notice how 天 (day) appears in all three words!",
        teacher: "Point to a calendar or timeline and elicit 昨天, 今天, 明天.",
        items: [
          ["昨天", "zuótiān", "yesterday"],
          ["今天", "jīntiān", "today"],
          ["明天", "míngtiān", "tomorrow"],
          ["现在", "xiànzài", "now"]
        ]
      },
      {
        kind: "vocab",
        title: "Clock Time",
        zh: "几点几分",
        tip: "Use 点 (diǎn) for o'clock, 分 (fēn) for minute, and 小时 (xiǎoshí) for duration ('2 hours').",
        teacher: "Contrast 两点 (2:00) vs 两个小时 (2 hours duration).",
        items: [
          ["点", "diǎn", "o'clock"],
          ["分 / 分钟", "fēn / fēnzhōng", "minute"],
          ["小时", "xiǎoshí", "hour (duration)"],
          ["时候 / 时间", "shíhou / shíjiān", "moment / time"]
        ]
      },
      {
        kind: "vocab",
        title: "Parts of the Day",
        zh: "一天的时间",
        tip: "Early to late: 早上 → 上午 → 中午 → 下午 → 晚上.",
        teacher: "Highlight 早 (early) and 晚 (late) as the root characters.",
        items: [
          ["早 / 早上", "zǎo / zǎoshang", "early / early morning"],
          ["上午 / 中午", "shàngwǔ / zhōngwǔ", "morning / noon"],
          ["下午", "xiàwǔ", "afternoon"],
          ["晚 / 晚上", "wǎn / wǎnshang", "late / evening"]
        ]
      },
      {
        kind: "vocab",
        title: "Daily Routine",
        zh: "起床、睡觉与休息",
        tip: "Time words ALWAYS go before the verb: 我早上七点起床 (I get up at 7am).",
        teacher: "Have students mime each action as they say it.",
        items: [
          ["起床", "qǐchuáng", "to get up"],
          ["睡 / 睡觉", "shuì / shuìjiào", "to sleep"],
          ["休息", "xiūxi", "to rest"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Watch the Time-Before-Verb word order!",
        teacher: "Read together, then hide Pinyin and ask one student to translate each line.",
        items: [
          ["今天是星期天，我九点起床。", "Jīntiān shì xīngqītiān, wǒ jiǔ diǎn qǐchuáng.", "Today is Sunday; I get up at 9 o'clock."],
          ["我下午休息两个小时。", "Wǒ xiàwǔ xiūxi liǎng ge xiǎoshí.", "I rest for two hours in the afternoon."],
          ["晚上十一点我睡觉。", "Wǎnshang shíyī diǎn wǒ shuìjiào.", "At 11pm I go to sleep."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Daily Schedule",
        zh: "情景对话：每日作息",
        tip: "Ask your partner what time they wake up and go to sleep.",
        teacher: "Walk around and listen for correct placement of time words before verbs.",
        prompt: ["Your Turn", "你早上几点起床？ / 我早上……点起床。", "Nǐ zǎoshang jǐ diǎn qǐchuáng? / Wǒ zǎoshang... diǎn qǐchuáng.", "What time do you get up? / I get up at..."],
        items: [
          ["现在几点了？", "Xiànzài jǐ diǎn le?", "What time is it now?", "A"],
          ["现在上午十点半。", "Xiànzài shàngwǔ shí diǎn bàn.", "It's 10:30 in the morning now.", "B"],
          ["你昨天晚上几点睡觉？", "Nǐ zuótiān wǎnshang jǐ diǎn shuìjiào?", "What time did you go to sleep last night?", "A"],
          ["我十点半睡觉，今天七点起床。", "Wǒ shí diǎn bàn shuìjiào, jīntiān qī diǎn qǐchuáng.", "I slept at 10:30 and got up at 7 today.", "B"]
        ]
      }
    ]
  },
  {
    id: "deck-04",
    level: "hsk1",
    no: "04",
    title: "Family, People & School",
    zh: "家庭、人物与学校",
    homework: ["characters", "greetings"],
    slides: [
      {
        kind: "intro",
        title: "Family & School Life",
        zh: "家庭与学习",
        tip: "Today's goal: talk about family members, school levels, and learning Mandarin.",
        teacher: "Note that Chinese distinguishes older vs younger siblings, and uses 口 (kǒu) to count family members.",
        items: []
      },
      {
        kind: "vocab",
        title: "Home & Parents",
        zh: "家与父母",
        tip: "家 (jiā) means both 'home' and 'family'.",
        teacher: "Ask: 你家有几口人？ (How many people in your family?)",
        items: [
          ["家", "jiā", "home / family"],
          ["家人", "jiārén", "family member"],
          ["爸爸", "bàba", "dad"],
          ["妈妈", "māma", "mom"]
        ]
      },
      {
        kind: "vocab",
        title: "Siblings",
        zh: "兄弟姐妹",
        tip: "Older vs younger matters in Chinese family words!",
        teacher: "Have students say which siblings they have: 我有…… / 我没有……",
        items: [
          ["哥哥", "gēge", "older brother"],
          ["弟弟", "dìdi", "younger brother"],
          ["姐姐", "jiějie", "older sister"],
          ["妹妹", "mèimei", "younger sister"]
        ]
      },
      {
        kind: "vocab",
        title: "Children & Relationships",
        zh: "孩子与男女",
        tip: "男 (male) + 朋友 (friend) = boyfriend; 女 (female) + 朋友 = girlfriend.",
        teacher: "Highlight 女儿 (nǚ'ér) and 小朋友 (little friend / child).",
        items: [
          ["儿子 / 女儿", "érzi / nǚ'ér", "son / daughter"],
          ["孩子 / 小朋友", "háizi / xiǎopéngyǒu", "child / little kid"],
          ["男 / 女", "nán / nǚ", "male / female"],
          ["男朋友 / 女朋友", "nánpéngyou / nǚpéngyou", "boyfriend / girlfriend"]
        ]
      },
      {
        kind: "vocab",
        title: "Teachers & Classmates",
        zh: "老师与学生",
        tip: "老师 (lǎoshī) is used both as 'teacher' and as a respectful title!",
        teacher: "Remind students they can call you 老师 in class.",
        items: [
          ["老师", "lǎoshī", "teacher"],
          ["学生", "xuésheng", "student"],
          ["同学", "tóngxué", "classmate"],
          ["学校", "xuéxiào", "school"]
        ]
      },
      {
        kind: "vocab",
        title: "School Levels",
        zh: "小学、中学与大学",
        tip: "Small (小) → Middle (中) → Big (大) + 学 (school)! Add 生 for 'student'.",
        teacher: "Show the pattern: 小学→小学生, 中学→中学生, 大学→大学生.",
        items: [
          ["小学 / 小学生", "xiǎoxué / xiǎoxuéshēng", "primary school / student"],
          ["中学 / 中学生", "zhōngxué / zhōngxuéshēng", "middle school / student"],
          ["大学 / 大学生", "dàxué / dàxuéshēng", "university / uni student"]
        ]
      },
      {
        kind: "vocab",
        title: "Classes & Studying",
        zh: "上课与学习",
        tip: "上 (go up/start) + 课 (class) = attend class; 下 (go down/finish) + 课 = finish class.",
        teacher: "Drill 上学 (go to school), 上课 (start class), 下课 (finish class).",
        items: [
          ["课", "kè", "class / lesson"],
          ["上课 / 下课", "shàngkè / xiàkè", "attend class / finish class"],
          ["上学", "shàngxué", "go to school"],
          ["学 / 学习", "xué / xuéxí", "to learn / to study"]
        ]
      },
      {
        kind: "vocab",
        title: "Reading, Writing & Chinese",
        zh: "读写与汉语",
        tip: "汉语 (Hànyǔ) focuses on spoken Chinese; 中文 (Zhōngwén) covers Chinese language & text.",
        teacher: "Compare 读 (read aloud/study) vs 读书 (read a book / study).",
        items: [
          ["读 / 读书", "dú / dúshū", "to read / read a book"],
          ["写", "xiě", "to write"],
          ["字 / 汉字", "zì / Hànzì", "character / Chinese character"],
          ["汉语 / 中文", "Hànyǔ / Zhōngwén", "Chinese language"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second read to build character confidence!",
        teacher: "Call on 3 different students to each read one sentence aloud.",
        items: [
          ["我爸爸妈妈都是老师。", "Wǒ bàba māma dōu shì lǎoshī.", "My mom and dad are both teachers."],
          ["我是大学生，我在学校学习汉语。", "Wǒ shì dàxuéshēng, wǒ zài xuéxiào xuéxí Hànyǔ.", "I'm a uni student; I study Chinese at school."],
          ["我们上午八点上课，十点下课。", "Wǒmen shàngwǔ bā diǎn shàngkè, shí diǎn xiàkè.", "We start class at 8am and finish at 10am."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Family & Studies",
        zh: "情景对话：家人与学习",
        tip: "Ask a classmate about their family and what they study.",
        teacher: "Pair students up for 2 minutes; encourage follow-up questions using 你呢？",
        prompt: ["Your Turn", "你现在学习什么？ / 你有哥哥姐姐吗？", "Nǐ xiànzài xuéxí shénme? / Nǐ yǒu gēge jiějie ma?", "What are you studying? / Do you have older siblings?"],
        items: [
          ["你哥哥是大学生吗？", "Nǐ gēge shì dàxuéshēng ma?", "Is your older brother a university student?", "A"],
          ["是，他在大学学习中文。", "Shì, tā zài dàxué xuéxí Zhōngwén.", "Yes, he studies Chinese at university.", "B"],
          ["写汉字难吗？", "Xiě Hànzì nán ma?", "Is writing Chinese characters hard?", "A"],
          ["有点儿，但是我很喜欢！", "Yǒudiǎnr, dànshì wǒ hěn xǐhuan!", "A little, but I really like it!", "B"]
        ]
      }
    ]
  },
  {
    id: "deck-05",
    level: "hsk1",
    no: "05",
    title: "Food, Drink & Shopping",
    zh: "饮食与购物",
    homework: ["food-drink"],
    slides: [
      {
        kind: "intro",
        title: "Eating, Drinking & Buying",
        zh: "民以食为天",
        tip: "Today's goal: talk about meals, order food and drinks, and ask how much something costs.",
        teacher: "Explain that 饭 (fàn) means cooked rice AND 'a meal' in general: 早饭, 午饭, 晚饭.",
        items: []
      },
      {
        kind: "vocab",
        title: "Meals of the Day",
        zh: "一日三餐",
        tip: "Combine 早 (early), 午 (noon), 晚 (evening) with 饭 (meal)!",
        teacher: "Ask: 你今天吃早饭了吗？ (Did you eat breakfast today?)",
        items: [
          ["吃 / 喝", "chī / hē", "to eat / to drink"],
          ["饭 / 做饭", "fàn / zuò fàn", "rice, meal / to cook"],
          ["早饭 / 午饭 / 晚饭", "zǎofàn / wǔfàn / wǎnfàn", "breakfast / lunch / dinner"],
          ["饭店", "fàndiàn", "restaurant"]
        ]
      },
      {
        kind: "vocab",
        title: "Staple Foods",
        zh: "主食与菜",
        tip: "菜 (cài) means both 'vegetable' and 'a cooked dish'.",
        teacher: "Have students pick their favorite between 米饭, 面条儿, and 面包.",
        items: [
          ["菜", "cài", "vegetable / dish"],
          ["米饭", "mǐfàn", "cooked rice"],
          ["面包", "miànbāo", "bread"],
          ["面条儿", "miàntiáor", "noodles"]
        ]
      },
      {
        kind: "vocab",
        title: "Dumplings, Buns & Fruit",
        zh: "饺子、包子与水果",
        tip: "包子 (bāozi) are fluffy steamed buns; 饺子 (jiǎozi) are boiled/pan-fried dumplings.",
        teacher: "Point out 水 (water) + 果 (fruit) = 水果 (fruit)!",
        items: [
          ["饺子", "jiǎozi", "dumplings"],
          ["包子", "bāozi", "steamed stuffed bun"],
          ["鸡蛋", "jīdàn", "egg"],
          ["水果 / 苹果", "shuǐguǒ / píngguǒ", "fruit / apple"]
        ]
      },
      {
        kind: "vocab",
        title: "Drinks & Taste",
        zh: "饮品与味道",
        tip: "好 (good) + 吃 (eat) = 好吃 (delicious)!",
        teacher: "Credit: Sienna Lysiak for 咖啡! Ask students: 你喝茶还是喝咖啡？",
        items: [
          ["水 / 茶", "shuǐ / chá", "water / tea"],
          ["牛奶", "niúnǎi", "milk"],
          ["咖啡 (Credit: Sienna Lysiak)", "kāfēi", "coffee"],
          ["好吃", "hǎochī", "delicious / tasty"]
        ]
      },
      {
        kind: "vocab",
        title: "Buying, Selling & Prices",
        zh: "买卖与价格",
        tip: "Watch the tone! 买 (mǎi, 3rd tone) = buy; 卖 (mài, 4th tone) = sell.",
        teacher: "Practice the tone pair mǎi vs mài aloud with the class.",
        items: [
          ["买 / 卖", "mǎi / mài", "to buy / to sell"],
          ["钱 / 元", "qián / yuán", "money / yuan"],
          ["贵", "guì", "expensive"],
          ["便宜", "piányi", "cheap / inexpensive"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Read smoothly without pausing between each character!",
        teacher: "Try once with Pinyin, once without Pinyin.",
        items: [
          ["我早上吃面包、鸡蛋，喝牛奶。", "Wǒ zǎoshang chī miànbāo, jīdàn, hē niúnǎi.", "In the morning I eat bread and eggs, and drink milk."],
          ["这家饭店的饺子很好吃，也不贵。", "Zhè jiā fàndiàn de jiǎozi hěn hǎochī, yě bú guì.", "This restaurant's dumplings are delicious and not expensive."],
          ["我去买三个苹果和一杯茶。", "Wǒ qù mǎi sān ge píngguǒ hé yì bēi chá.", "I'm going to buy three apples and a cup of tea."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: At a Shop",
        zh: "情景对话：买东西",
        tip: "Roleplay as customer and shopkeeper!",
        teacher: "Have one student play the shopkeeper and another the customer, then switch.",
        prompt: ["Your Turn", "你最喜欢吃什么？ / 这个多少钱？", "Nǐ zuì xǐhuan chī shénme? / Zhège duōshao qián?", "What do you like eating most? / How much is this?"],
        items: [
          ["请问，苹果多少钱？", "Qǐngwèn, píngguǒ duōshao qián?", "Excuse me, how much are the apples?", "A"],
          ["五块钱两个。很甜，很好吃！", "Wǔ kuài qián liǎng ge. Hěn tián, hěn hǎochī!", "Five yuan for two. Very sweet and delicious!", "B"],
          ["不贵！我要四个苹果。", "Bú guì! Wǒ yào sì ge píngguǒ.", "Not expensive! I'd like four apples.", "A"],
          ["好的，十块钱，谢谢！", "Hǎo de, shí kuài qián, xièxie!", "Sure, ten yuan, thank you!", "B"]
        ]
      }
    ]
  },
  {
    id: "deck-06",
    level: "hsk1",
    no: "06",
    title: "Core Actions, Abilities & Wishes",
    zh: "核心动作与意愿",
    homework: ["daily-routine"],
    slides: [
      {
        kind: "intro",
        title: "Expressing Actions & Wants",
        zh: "动作、能力与喜好",
        tip: "Today's goal: say what you do, what you can do, and what you want or like.",
        teacher: "Keep each verb clear and physical—encourage students to build short 3-word sentences right away.",
        items: []
      },
      {
        kind: "vocab",
        title: "Speak, Listen, Look, Sing",
        zh: "说、听、看、唱",
        tip: "听 (listen) vs 听见 (hear); 看 (look) vs 看见 (see).",
        teacher: "Explain that adding 见 (jiàn) turns 'trying to' into 'succeeded in perceiving'.",
        items: [
          ["说 / 说话", "shuō / shuōhuà", "to say / to talk"],
          ["听 / 听见", "tīng / tīngjiàn", "to listen / to hear"],
          ["看 / 看见", "kàn / kànjiàn", "to look / to see"],
          ["唱 / 歌 / 玩", "chàng / gē / wán", "to sing / song / to play"]
        ]
      },
      {
        kind: "vocab",
        title: "Thinking & Asking",
        zh: "问、知道与觉得",
        tip: "觉得 (juéde) = 'I feel / I think (opinion)'.",
        teacher: "Ask: 你觉得汉语怎么样？ (What do you think of Chinese?)",
        items: [
          ["问 / 问题", "wèn / wèntí", "to ask / question"],
          ["知道", "zhīdào", "to know (a fact)"],
          ["觉得", "juéde", "to feel / to think"]
        ]
      },
      {
        kind: "vocab",
        title: "Can, May & Want",
        zh: "能、会、可以、要",
        tip: "会 = learned skill (speak Chinese); 能 = physical ability; 可以 = permission.",
        teacher: "Contrast 要 (want/need) vs 不要 (don't want / don't!) vs 想 (would like to).",
        items: [
          ["想", "xiǎng", "to think / would like to"],
          ["要 / 不要", "yào / búyào", "to want / don't want"],
          ["会", "huì", "can (learned skill)"],
          ["能 / 可以", "néng / kěyǐ", "can (able) / may (allowed)"]
        ]
      },
      {
        kind: "vocab",
        title: "Coming, Going & Doing",
        zh: "来、去、做与给",
        tip: "来 (come toward speaker) vs 去 (go away from speaker) vs 回 (return).",
        teacher: "Drill quick combinations: 回家 (go home), 去学校 (go to school), 来这里 (come here).",
        items: [
          ["来 / 去", "lái / qù", "to come / to go"],
          ["回 / 到", "huí / dào", "to return / to arrive"],
          ["做 / 开 / 坐", "zuò / kāi / zuò", "to do / to open / to sit"],
          ["给 / 找", "gěi / zhǎo", "to give / to look for"]
        ]
      },
      {
        kind: "vocab",
        title: "Having, Being At & Liking",
        zh: "在、有与喜欢",
        tip: "Always negate 有 (have) with 没有 (méiyǒu), NEVER 不有!",
        teacher: "Show that 在 + verb or 正在 + verb means '-ing' (ongoing action).",
        items: [
          ["在 / 正在", "zài / zhèngzài", "to be at / in the middle of"],
          ["有 / 没有", "yǒu / méiyǒu", "to have / don't have"],
          ["爱", "ài", "to love"],
          ["喜欢", "xǐhuan", "to like"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Notice how 没有 negates 有, and 正在 shows an action happening right now.",
        teacher: "Have students read each sentence twice—second time with Pinyin hidden.",
        items: [
          ["我会说一点儿汉语，我也喜欢唱歌。", "Wǒ huì shuō yìdiǎnr Hànyǔ, wǒ yě xǐhuan chànggē.", "I can speak a little Chinese, and I also like singing."],
          ["他正在听歌，没有看书。", "Tā zhèngzài tīng gē, méiyǒu kànshū.", "He is listening to songs right now, not reading."],
          ["你可以给我找那本书吗？", "Nǐ kěyǐ gěi wǒ zhǎo nà běn shū ma?", "Can you find that book for me?"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Skills & Hobbies",
        zh: "情景对话：能力与爱好",
        tip: "Ask a partner what they can do and what they like to do.",
        teacher: "Encourage full-sentence answers rather than just 是 or 会.",
        prompt: ["Your Turn", "你会……吗？ / 你喜欢做什么？", "Nǐ huì... ma? / Nǐ xǐhuan zuò shénme?", "Can you...? / What do you like to do?"],
        items: [
          ["你会做饭吗？", "Nǐ huì zuò fàn ma?", "Can you cook?", "A"],
          ["我会做一点儿！你呢？", "Wǒ huì zuò yìdiǎnr! Nǐ ne?", "I can cook a little! And you?", "B"],
          ["我不会做饭，可是我很喜欢吃饺子！", "Wǒ bú huì zuò fàn, kěshì wǒ hěn xǐhuan chī jiǎozi!", "I can't cook, but I really love eating dumplings!", "A"],
          ["哈哈，我也是！", "Hāhā, wǒ yě shì!", "Haha, me too!", "B"]
        ]
      }
    ]
  },
  {
    id: "deck-07",
    level: "hsk1",
    no: "07",
    title: "Describing Things & Glue Words",
    zh: "形容词与常用副词",
    homework: ["de-de-de", "comparisons", "connectors"],
    slides: [
      {
        kind: "intro",
        title: "Adding Color & Detail",
        zh: "描述与连接",
        tip: "In Mandarin, adjectives don't need 是 ('is')—put 很 (hěn) in front instead: 她很高兴.",
        teacher: "Explain that 很 before an adjective often just sounds natural rather than strongly 'very'.",
        items: []
      },
      {
        kind: "vocab",
        title: "Good & Pleasant",
        zh: "“好”字家族",
        tip: "好 + action = 'good to [verb]': 好吃 (taste), 好看 (look), 好听 (sound), 好玩儿 (play/fun)!",
        teacher: "Have students guess the meaning of each 好 + verb compound.",
        items: [
          ["好", "hǎo", "good"],
          ["好看", "hǎokàn", "good-looking"],
          ["好听", "hǎotīng", "pleasant to listen to"],
          ["好玩儿", "hǎowánr", "fun / amusing"]
        ]
      },
      {
        kind: "vocab",
        title: "Size, Quantity & Feel",
        zh: "大小、多少与状态",
        tip: "Opposites are easy to remember together: 大/小, 多/少, 冷/热.",
        teacher: "Check that students hear the difference between 对 (correct) and 热 (hot).",
        items: [
          ["大 / 小", "dà / xiǎo", "big / small"],
          ["多 / 少", "duō / shǎo", "many / few"],
          ["高兴 / 漂亮", "gāoxìng / piàoliang", "happy / beautiful"],
          ["新 / 忙 / 冷 / 热 / 对", "xīn / máng / lěng / rè / duì", "new / busy / cold / hot / right"]
        ]
      },
      {
        kind: "vocab",
        title: "Degree Words",
        zh: "程度副词",
        tip: "Strength scale: 有点儿 (a bit) → 很 (very) → 非常 (extremely) → 最 (most) / 太…了 (too…!).",
        teacher: "Note that 有点儿 is used before adjectives (often mild complaints: 有点儿冷), while 一点儿 follows verbs/nouns.",
        items: [
          ["很 / 真", "hěn / zhēn", "very / really"],
          ["非常 / 最", "fēicháng / zuì", "extremely / most"],
          ["太", "tài", "too / extremely"],
          ["一点儿 / 有点儿 / 一下", "yìdiǎnr / yǒudiǎnr / yíxià", "a little / slightly / a bit (action)"]
        ]
      },
      {
        kind: "vocab",
        title: "Negation & Glue Words",
        zh: "否定与常用副词",
        tip: "不 negates habits/present/future; 没 negates past actions. 都 (all) always goes BEFORE the verb!",
        teacher: "Remind students: 和 (hé) connects nouns ONLY (我跟你/我和你), not whole sentences.",
        items: [
          ["不 / 没", "bù / méi", "not / did not"],
          ["都 / 也", "dōu / yě", "all, both / also"],
          ["还 / 再", "hái / zài", "still, also / again"],
          ["是 / 的 / 了 / 和", "shì / de / le / hé", "to be / 's (possessive) / completed / and"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Notice where 都, 也, and 很 sit right before the verb or adjective.",
        teacher: "Read aloud together, then hide Pinyin for a quick character check.",
        items: [
          ["这首歌非常好听，我们都很喜欢。", "Zhè shǒu gē fēicháng hǎotīng, wǒmen dōu hěn xǐhuan.", "This song is super pleasant; we all like it."],
          ["今天有点儿冷，我也非常忙。", "Jīntiān yǒudiǎnr lěng, wǒ yě fēicháng máng.", "Today is a bit cold, and I'm also very busy."],
          ["我看了一下我的新书，真好看！", "Wǒ kàn le yíxià wǒ de xīn shū, zhēn hǎokàn!", "I took a look at my new book—really good!"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Opinions",
        zh: "情景对话：评价与感受",
        tip: "React naturally using 太……了, 真……, and 有点儿……!",
        teacher: "Have pairs share one thing they think is 很好玩儿 or 很好吃.",
        prompt: ["Your Turn", "你觉得……怎么样？ / 我觉得……", "Nǐ juéde... zěnmeyàng? / Wǒ juéde...", "What do you think of...? / I think..."],
        items: [
          ["你觉得这个电影怎么样？", "Nǐ juéde zhège diànyǐng zěnmeyàng?", "What do you think of this movie?", "A"],
          ["我觉得真好看！非常高兴！", "Wǒ juéde zhēn hǎokàn! Fēicháng gāoxìng!", "I think it's really good! So happy!", "B"],
          ["外面冷吗？", "Wàimiàn lěng ma?", "Is it cold outside?", "A"],
          ["有点儿冷，我们喝点儿热茶吧！", "Yǒudiǎnr lěng, wǒmen hē diǎnr rè chá ba!", "A bit cold—let's drink some hot tea!", "B"]
        ]
      }
    ]
  },
  {
    id: "deck-08",
    level: "hsk1",
    no: "08",
    title: "Places, Work, Travel & Health",
    zh: "地点、工作、出行与健康",
    homework: ["directions"],
    slides: [
      {
        kind: "intro",
        title: "Out & About in Town",
        zh: "城市生活与出行",
        tip: "Today's goal: talk about places in town, how you travel, work, and seeing a doctor.",
        teacher: "Point out how 店 (shop) builds 商店 and 书店, and 车 (vehicle) builds 出租车 and 火车.",
        items: []
      },
      {
        kind: "vocab",
        title: "Country & Home Spaces",
        zh: "国家与房间",
        tip: "中国 = Middle (中) + Country (国)!",
        teacher: "Ask: 你住在哪里？ (Where do you live?)",
        items: [
          ["国 / 中国", "guó / Zhōngguó", "country / China"],
          ["住", "zhù", "to live / reside"],
          ["房间", "fángjiān", "room"],
          ["桌子 / 椅子", "zhuōzi / yǐzi", "table / chair"]
        ]
      },
      {
        kind: "vocab",
        title: "Shops & Books",
        zh: "商店与书店",
        tip: "店 (diàn) means shop: 饭店 (restaurant), 商店 (store), 书店 (bookstore).",
        teacher: "Have students connect 书 (book) → 读书 (read) → 书店 (bookstore).",
        items: [
          ["店 / 商店", "diàn / shāngdiàn", "shop / store"],
          ["超市", "chāoshì", "supermarket"],
          ["书 / 书店", "shū / shūdiàn", "book / bookstore"]
        ]
      },
      {
        kind: "vocab",
        title: "Work & Company",
        zh: "工作与上班",
        tip: "上 (start) + 班 (shift) = go to work; 下 (finish) + 班 = get off work.",
        teacher: "Ask: 你几点上班？几点下班？",
        items: [
          ["公司", "gōngsī", "company"],
          ["工作", "gōngzuò", "work / to work"],
          ["上班", "shàngbān", "to go to work"],
          ["下班", "xiàbān", "to get off work"]
        ]
      },
      {
        kind: "vocab",
        title: "Transport & Travel",
        zh: "交通工具",
        tip: "火车 = Fire (火) + Vehicle (车) = train! 飞机 = Flying (飞) + Machine (机) = airplane!",
        teacher: "Point out 坐 (sit) is used for taking transport: 坐飞机, 坐火车, 坐出租车.",
        items: [
          ["车 / 开车", "chē / kāichē", "car / to drive"],
          ["出租车", "chūzūchē", "taxi"],
          ["火车", "huǒchē", "train"],
          ["飞机", "fēijī", "airplane"]
        ]
      },
      {
        kind: "vocab",
        title: "Health & Hospital",
        zh: "生病与医院",
        tip: "Literally: 看病 = 'look at illness' = see a doctor!",
        teacher: "Practice: 我生病了，我要去医院看病。",
        items: [
          ["病 / 生病", "bìng / shēngbìng", "illness / to get sick"],
          ["看病", "kànbìng", "to see a doctor"],
          ["医生", "yīshēng", "doctor"],
          ["医院", "yīyuàn", "hospital"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Read smoothly—notice 在 + place before the verb!",
        teacher: "Toggle Pinyin OFF on the second pass.",
        items: [
          ["我在公司工作，每天坐火车上班。", "Wǒ zài gōngsī gōngzuò, měitiān zuò huǒchē shàngbān.", "I work at a company and take the train to work every day."],
          ["下班以后，我去超市和书店。", "Xiàbān yǐhòu, wǒ qù chāoshì hé shūdiàn.", "After getting off work, I go to the supermarket and bookstore."],
          ["他生病了，坐出租车去医院看病。", "Tā shēngbìng le, zuò chūzūchē qù yīyuàn kànbìng.", "He got sick and took a taxi to the hospital to see a doctor."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Getting Around",
        zh: "情景对话：去哪里、怎么去",
        tip: "Ask a partner where they are going and how they get there.",
        teacher: "Pair students up to ask each other how they get to school or work.",
        prompt: ["Your Turn", "你怎么去……？ / 我坐……去。", "Nǐ zěnme qù...? / Wǒ zuò... qù.", "How do you get to...? / I take..."],
        items: [
          ["你明天去中国吗？", "Nǐ míngtiān qù Zhōngguó ma?", "Are you going to China tomorrow?", "A"],
          ["是，我明天早上坐飞机去！", "Shì, wǒ míngtiān zǎoshang zuò fēijī qù!", "Yes, I'm flying there tomorrow morning!", "B"],
          ["你住在哪里？", "Nǐ zhù zài nǎlǐ?", "Where are you staying?", "A"],
          ["我住在朋友家，附近有超市和医院。", "Wǒ zhù zài péngyou jiā, fùjìn yǒu chāoshì hé yīyuàn.", "I'm staying at a friend's place; there's a supermarket and hospital nearby.", "B"]
        ]
      }
    ]
  },
  {
    id: "deck-09",
    level: "hsk1",
    no: "09",
    title: "Directions, Pointing & Questions",
    zh: "方位、指示与疑问词",
    homework: ["question-words", "directions"],
    slides: [
      {
        kind: "intro",
        title: "Pointing & Asking Questions",
        zh: "这、那、哪与方位",
        tip: "Master three magic words: 这 (this), 那 (that), 哪 (which)—they all follow the exact same pattern!",
        teacher: "Show how adding 个, 里/儿, 边, 些 to 这 / 那 / 哪 unlocks 15 words at once.",
        items: []
      },
      {
        kind: "vocab",
        title: "Positions & Sides",
        zh: "上下前后里外",
        tip: "Add 边 (biān) to indicate a side or direction: 外边 (outside), 这边 (this way).",
        teacher: "Use a book and a table to demonstrate 上, 下, 前, 后, 里, 外 visually.",
        items: [
          ["上 / 下", "shàng / xià", "up, above / down, below"],
          ["前 / 后", "qián / hòu", "front, before / behind, later"],
          ["里 / 外 / 外边", "lǐ / wài / wàibian", "inside / outside"],
          ["边", "biān", "side / direction suffix"]
        ]
      },
      {
        kind: "vocab",
        title: "This: 这 (zhè)",
        zh: "指示代词：这",
        tip: "这里 (zhèlǐ) and 这儿 (zhèr) both mean 'here' (这儿 is more northern/spoken).",
        teacher: "Point near you and have the class repeat 这, 这个, 这里, 这边, 这些.",
        items: [
          ["这 / 这个", "zhè / zhège", "this / this one"],
          ["这里 / 这儿", "zhèlǐ / zhèr", "here"],
          ["这边", "zhèbiān", "this side / over here"],
          ["这些", "zhèxiē", "these"]
        ]
      },
      {
        kind: "vocab",
        title: "That: 那 (nà)",
        zh: "指示代词：那",
        tip: "Exact same suffixes as 这, just swap zhè for nà!",
        teacher: "Point across the room for 那, 那个, 那里/那儿, 那边, 那些.",
        items: [
          ["那 / 那个", "nà / nàge", "that / that one"],
          ["那里 / 那儿", "nàlǐ / nàr", "there"],
          ["那边", "nàbiān", "over there"],
          ["那些", "nàxiē", "those"]
        ]
      },
      {
        kind: "vocab",
        title: "Which & Where: 哪 (nǎ)",
        zh: "疑问代词：哪",
        tip: "哪 (nǎ, 3rd tone) asks 'which?'; 那 (nà, 4th tone) says 'that'!",
        teacher: "Contrast 哪儿 (where?) vs 那儿 (there) by tone.",
        items: [
          ["哪 / 哪个", "nǎ / nǎge", "which / which one"],
          ["哪里 / 哪儿", "nǎlǐ / nǎr", "where"],
          ["哪些", "nǎxiē", "which ones"]
        ]
      },
      {
        kind: "vocab",
        title: "Question Words & Particles",
        zh: "谁、什么、怎么与语气词",
        tip: "吗 = yes/no question; 呢 = 'what about...?'; 吧 = suggestion or 'right?'.",
        teacher: "Remind students: NEVER use 吗 if the sentence already has 谁, 什么, 哪儿, or 怎么!",
        items: [
          ["谁 / 什么", "shéi / shénme", "who / what"],
          ["怎么 / 怎么样", "zěnme / zěnmeyàng", "how / how about"],
          ["吗 / 呢 / 吧", "ma / ne / ba", "yes-no / 'what about' / suggestion"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Watch the tones on 哪 (3rd) vs 那 (4th)!",
        teacher: "Read aloud together, then hide Pinyin.",
        items: [
          ["桌子上面有一本书，椅子下面有一只猫。", "Zhuōzi shàngmiàn yǒu yì běn shū, yǐzi xiàmiàn yǒu yì zhī māo.", "There is a book on the table and a cat under the chair."],
          ["这些苹果很好吃，那些有点儿贵。", "Zhèxiē píngguǒ hěn hǎochī, nàxiē yǒudiǎnr guì.", "These apples are delicious; those are a bit expensive."],
          ["请问，书店在哪里？在那边！", "Qǐngwèn, shūdiàn zài nǎlǐ? Zài nàbiān!", "Excuse me, where is the bookstore? Over there!"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Finding Things",
        zh: "情景对话：找东西",
        tip: "Point to objects in the classroom and ask 哪个 / 在哪里!",
        teacher: "Hold up two items and let pairs ask and answer using 这个/那个 and 在……里/上.",
        prompt: ["Your Turn", "我的……在哪里？ / 在……边！", "Wǒ de... zài nǎlǐ? / Zài... biān!", "Where is my...? / It's over...!"],
        items: [
          ["你在找什么？", "Nǐ zài zhǎo shénme?", "What are you looking for?", "A"],
          ["我在找我的手机。它在哪儿呢？", "Wǒ zài zhǎo wǒ de shǒujī. Tā zài nǎr ne?", "I'm looking for my phone. Where is it?", "B"],
          ["你看，在桌子上面，书的旁边！", "Nǐ kàn, zài zhuōzi shàngmiàn, shū de pángbiān!", "Look, on the table, next to the book!", "A"],
          ["啊，在这里！谢谢！", "À, zài zhèlǐ! Xièxie!", "Ah, right here! Thanks!", "B"]
        ]
      }
    ]
  },
  {
    id: "deck-10",
    level: "hsk1",
    no: "10",
    title: "Objects, Tech, Pets & Weather",
    zh: "物品、科技、宠物与天气",
    homework: ["tricky-sounds"],
    slides: [
      {
        kind: "intro",
        title: "Everyday Objects & Nature",
        zh: "生活物品与自然天气",
        tip: "Today's goal: finish the final HSK 1 vocabulary—things at home, tech, pets, and weather!",
        teacher: "Celebrate with the class—once they finish this deck, they have covered all 300 HSK 1 words!",
        items: []
      },
      {
        kind: "vocab",
        title: "Things, Clothes & Cups",
        zh: "东西、衣服与杯子",
        tip: "东西 literally means 'east-west', and together it means 'thing / stuff'!",
        teacher: "Remind students of the measure words: 一件衣服, 一个杯子.",
        items: [
          ["东西", "dōngxi", "thing / object"],
          ["衣服 / 穿", "yīfu / chuān", "clothes / to wear"],
          ["杯子", "bēizi", "cup / glass"],
          ["事 / 口", "shì / kǒu", "matter, thing / mouth, family MW"]
        ]
      },
      {
        kind: "vocab",
        title: "Tech & Screens (电)",
        zh: "词云：电字家族",
        tip: "电 (electricity) + 脑 (brain) = computer; 电 + 话 (speech) = telephone!",
        teacher: "Have students guess the literal meaning of each 电 compound.",
        items: [
          ["手机", "shǒujī", "cell phone (hand-machine)"],
          ["电话 / 打电话", "diànhuà / dǎ diànhuà", "telephone / make a phone call"],
          ["电脑 / 电视", "diànnǎo / diànshì", "computer / television"],
          ["电影 / 电影院", "diànyǐng / diànyǐngyuàn", "movie / cinema"]
        ]
      },
      {
        kind: "vocab",
        title: "Pets",
        zh: "猫和狗",
        tip: "Both 猫 (cat) and 狗 (dog) use the animal radical 犭 and take the measure word 只 (zhī)!",
        teacher: "Ask: 你喜欢猫还是狗？ (Do you like cats or dogs?)",
        items: [
          ["猫", "māo", "cat"],
          ["狗", "gǒu", "dog"]
        ]
      },
      {
        kind: "vocab",
        title: "Weather: Rain & Snow",
        zh: "天气、下雨与雪",
        tip: "Weather falls DOWN (下): 下雨 (rain), 下雪 (snow)!",
        teacher: "Ask: 今天天气怎么样？冷不冷？",
        items: [
          ["天气", "tiānqì", "weather"],
          ["雨 / 下雨", "yǔ / xià yǔ", "rain / to rain"],
          ["雪", "xuě", "snow"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Read all 3 sentences without Pinyin for a full HSK 1 fluency check!",
        teacher: "Celebrate how much full-character Chinese they can now read smoothly.",
        items: [
          ["今天天气很好，没有下雨，也没有雪。", "Jīntiān tiānqì hěn hǎo, méiyǒu xià yǔ, yě méiyǒu xuě.", "Today's weather is great—no rain and no snow."],
          ["我在房间里看电影，我家的猫在睡觉。", "Wǒ zài fángjiān lǐ kàn diànyǐng, wǒ jiā de māo zài shuìjiào.", "I'm watching a movie in my room; my cat is sleeping."],
          ["她穿新衣服，拿手机给朋友打电话。", "Tā chuān xīn yīfu, ná shǒujī gěi péngyou dǎ diànhuà.", "She wears new clothes and takes her phone to call a friend."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Weekend Plans",
        zh: "情景对话：周末计划",
        tip: "Combine weather, movies, and calling a friend in one natural chat!",
        teacher: "Have pairs plan a rainy-day or sunny-day hangout in Mandarin.",
        prompt: ["Your Turn", "今天天气怎么样？ / 我们去看电影吧！", "Jīntiān tiānqì zěnmeyàng? / Wǒmen qù kàn diànyǐng ba!", "How's the weather today? / Let's go watch a movie!"],
        items: [
          ["喂，今天天气怎么样？", "Wèi, jīntiān tiānqì zěnmeyàng?", "Hey, how's the weather today?", "A"],
          ["外面下雨了，有点儿冷。", "Wàimiàn xià yǔ le, yǒudiǎnr lěng.", "It's raining outside and a bit cold.", "B"],
          ["那我们不去商店了，去电影院看电影吧！", "Nà wǒmen bú qù shāngdiàn le, qù diànyǐngyuàn kàn diànyǐng ba!", "Then let's not go to the store—let's go to the cinema!", "A"],
          ["好啊！我穿好衣服就给你打电话。", "Hǎo a! Wǒ chuān hǎo yīfu jiù gěi nǐ dǎ diànhuà.", "Sounds good! I'll call you once I'm dressed.", "B"]
        ]
      }
    ]
  },
  {
    id: "deck-11",
    level: "extra",
    no: "11",
    title: "Real-Life Responses & Modern Slang",
    zh: "地道回应与流行语",
    homework: ["idioms"],
    slides: [
      {
        kind: "intro",
        title: "Sound Like a Native",
        zh: "超越课本的地道中文",
        tip: "Textbooks teach formal phrases—today we learn how people actually react in daily life!",
        teacher: "Keep the vibe fun and expressive; encourage students to match the intonation.",
        items: []
      },
      {
        kind: "vocab",
        title: "Casual Greetings & Reactions",
        zh: "地道打招呼与反应",
        tip: "哪里哪里 (lit. 'where, where?') is the classic humble reply to a compliment!",
        teacher: "Compliment a student with 你好棒！ and prompt them to reply 哪里哪里！",
        items: [
          ["最近咋样？", "zuìjìn zǎyàng?", "How have you been lately?"],
          ["好久没见！", "hǎojiǔ méi jiàn!", "Long time no see!"],
          ["你好棒！", "nǐ hǎo bàng!", "You're amazing!"],
          ["哪里哪里 / 还行", "nǎli nǎli / háixíng", "Not at all! / It's alright"]
        ]
      },
      {
        kind: "vocab",
        title: "Agreeing & Figuring It Out",
        zh: "赞同与随和回应",
        tip: "These short phrases keep conversations flowing naturally.",
        teacher: "Model each with natural facial expressions and gestures.",
        items: [
          ["有道理 / 没错", "yǒu dàolǐ / méicuò", "That makes sense / Exactly"],
          ["到时候再说", "dào shíhou zài shuō", "We'll figure it out then"],
          ["真的假的？", "zhēn de jiǎ de?", "For real?! (Really or fake?)"],
          ["太棒了 / 太夸张了", "tài bàng le / tài kuāzhāng le", "Awesome! / That's insane!"]
        ]
      },
      {
        kind: "vocab",
        title: "Modern Chinese Slang",
        zh: "网络热词",
        tip: "吃瓜 ('eating melon') = watching drama unfold from the sidelines!",
        teacher: "Ask students which slang phrase fits their favorite show or food.",
        items: [
          ["吃瓜", "chī guā", "here for the drama"],
          ["真香", "zhēn xiāng", "okay, I actually love it!"],
          ["离谱", "lípǔ", "ridiculous / outrageous!"],
          ["上头了", "shàngtóu le", "hooked / addicted!"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Catching Up",
        zh: "情景对话：老朋友聊天",
        tip: "Use at least two casual reactions in your chat!",
        teacher: "Have pairs catch up as old friends who haven't seen each other in months.",
        prompt: ["Your Turn", "最近咋样？ / 真的假的？", "Zuìjìn zǎyàng? / Zhēn de jiǎ de?", "How have you been? / For real?!"],
        items: [
          ["好久没见！最近咋样？", "Hǎojiǔ méi jiàn! Zuìjìn zǎyàng?", "Long time no see! How have you been?", "A"],
          ["还行！我最近在学中文。", "Háixíng! Wǒ zuìjìn zài xué Zhōngwén.", "Not bad! I've been learning Chinese lately.", "B"],
          ["真的假的？你好棒！", "Zhēn de jiǎ de? Nǐ hǎo bàng!", "For real? You're amazing!", "A"],
          ["哪里哪里，现在有点儿上头了！", "Nǎli nǎli, xiànzài yǒudiǎnr shàngtóu le!", "Not at all—I'm kind of hooked on it now!", "B"]
        ]
      }
    ]
  },
  {
    id: "deck-12",
    level: "elf",
    no: "01",
    title: "Spiritual Terms & Ministry",
    zh: "属灵词汇与崇拜服务",
    homework: ["greetings"],
    slides: [
      {
        kind: "intro",
        title: "Spiritual Conversations",
        zh: "属灵词汇入门",
        tip: "Essential vocabulary for spiritual conversations, meetings, and ministry.",
        teacher: "Take it slowly—many of these are 2–4 character terms that become easy once heard in context.",
        items: []
      },
      {
        kind: "vocab",
        title: "Names & Scripture",
        zh: "神圣名称与圣经",
        tip: "圣经 (Shèngjīng) literally means 'Holy Classic / Book'.",
        teacher: "Practice the tones carefully on 耶和华 (Yēhéhuá) and 圣经 (Shèngjīng).",
        items: [
          ["耶和华", "Yēhéhuá", "Jehovah"],
          ["上帝", "Shàngdì", "God"],
          ["耶稣", "Yēsū", "Jesus"],
          ["圣经 / 诗篇", "Shèngjīng / Shīpiān", "Bible / Psalms"]
        ]
      },
      {
        kind: "vocab",
        title: "Spiritual Concepts",
        zh: "属灵原则与目标",
        tip: "属灵 (shǔlíng) = 'belonging to spirit / spiritual'.",
        teacher: "Pair 属灵 with 目标 (goal) and 原则 (principle) in short phrases.",
        items: [
          ["属灵", "shǔlíng", "spiritual"],
          ["原则", "yuánzé", "principle"],
          ["目标", "mùbiāo", "goal"],
          ["神圣的力量", "shénshèng de lìliang", "Holy Spirit"]
        ]
      },
      {
        kind: "vocab",
        title: "Worship & Meetings",
        zh: "祷告、聚会与传道",
        tip: "聚会 (jùhuì) = 'gather-meet' = meeting.",
        teacher: "Have students form a simple sentence with 喜欢 or 去 (e.g. 我喜欢去聚会).",
        items: [
          ["祷告", "dǎogào", "to pray / prayer"],
          ["崇拜 / 传道", "chóngbài / chuándào", "worship / preaching"],
          ["聚会 / 演讲 / 诗歌", "jùhuì / yǎnjiǎng / shīgē", "meeting / talk / song"],
          ["守望台 / 大会", "Shǒuwàngtái / dàhuì", "Watchtower / convention"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency & Conversation",
        zh: "阅读与对话练习",
        tip: "Practice reading and inviting a friend naturally.",
        teacher: "Have pairs practice inviting each other to a meeting or reading a verse together.",
        items: [
          ["我每天读圣经，也向耶和华祷告。", "Wǒ měitiān dú Shèngjīng, yě xiàng Yēhéhuá dǎogào.", "I read the Bible every day and also pray to Jehovah."],
          ["我们星期天去聚会，一起唱诗歌。", "Wǒmen xīngqītiān qù jùhuì, yìqǐ chàng shīgē.", "We go to the meeting on Sunday and sing songs together."],
          ["请问，你喜欢圣经里的哪个原则？", "Qǐngwèn, nǐ xǐhuan Shèngjīng lǐ de nǎge yuánzé?", "May I ask, which principle in the Bible do you like?"]
        ]
      }
    ]
  },
  {
    id: "elf-02",
    level: "elf",
    no: "02",
    title: "Hebrew-Aramaic Scriptures (39 Books)",
    zh: "希伯来语及阿拉米语经卷",
    homework: ["greetings"],
    slides: [
      {
        kind: "intro",
        title: "Hebrew-Aramaic Scriptures",
        zh: "圣经新世界译本 · 希伯来语及阿拉米语经卷",
        tip: "Learn all 39 books of the Hebrew-Aramaic Scriptures in calm groups of 3–4, plus how to look up chapters and verses in class.",
        teacher: "Tip: 章 (zhāng) = chapter, 节 (jié) = verse! E.g. 创世记 1章 1节.",
        items: []
      },
      {
        kind: "vocab",
        title: "Books 1–4: The Pentateuch",
        zh: "摩西五经（一）",
        tip: "记 (jì) means 'record / account'.",
        teacher: "Have students tap and repeat each book name twice.",
        items: [
          ["创世记", "Chuàngshìjì", "Genesis"],
          ["出埃及记", "Chū'āijíjì", "Exodus"],
          ["利未记", "Lìwèijì", "Leviticus"],
          ["民数记", "Mínshùjì", "Numbers"]
        ]
      },
      {
        kind: "vocab",
        title: "Books 5–8: Law & Early History",
        zh: "申命记与早期历史",
        tip: "Notice how 记 (record) appears in all four titles.",
        teacher: "Practice saying 请打开《约书亚记》 (Please open Joshua).",
        items: [
          ["申命记", "Shēnmìngjì", "Deuteronomy"],
          ["约书亚记", "Yuēshūyàjì", "Joshua"],
          ["士师记", "Shìshījì", "Judges"],
          ["路得记", "Lùdéjì", "Ruth"]
        ]
      },
      {
        kind: "vocab",
        title: "Books 9–12: Samuel & Kings",
        zh: "撒母耳记与列王纪",
        tip: "上 (shàng) = 1st / First; 下 (xià) = 2nd / Second!",
        teacher: "Point out 上/下 for two-part Bible books.",
        items: [
          ["撒母耳记上", "Sāmǔ'ěrjì Shàng", "1 Samuel"],
          ["撒母耳记下", "Sāmǔ'ěrjì Xià", "2 Samuel"],
          ["列王纪上", "Lièwángjì Shàng", "1 Kings"],
          ["列王纪下", "Lièwángjì Xià", "2 Kings"]
        ]
      },
      {
        kind: "vocab",
        title: "Books 13–16: Chronicles, Ezra & Nehemiah",
        zh: "历代志、以斯拉记与尼希米记",
        tip: "Again, 上/下 marks 1 and 2 Chronicles!",
        teacher: "Drill the pronunciation of 以斯拉记 (Yǐsīlājì).",
        items: [
          ["历代志上", "Lìdàizhì Shàng", "1 Chronicles"],
          ["历代志下", "Lìdàizhì Xià", "2 Chronicles"],
          ["以斯拉记", "Yǐsīlājì", "Ezra"],
          ["尼希米记", "Níxīmǐjì", "Nehemiah"]
        ]
      },
      {
        kind: "vocab",
        title: "Books 17–20: Esther, Job, Psalms & Proverbs",
        zh: "诗歌与智慧书（一）",
        tip: "诗篇 (Psalms) uses 篇 (piān, 'chapter/poem') instead of 章 when citing a Psalm!",
        teacher: "Model: 诗篇 83篇 18节 (Psalm 83:18).",
        items: [
          ["以斯帖记", "Yǐsītiějì", "Esther"],
          ["约伯记", "Yuēbójì", "Job"],
          ["诗篇", "Shīpiān", "Psalms"],
          ["箴言", "Zhēnyán", "Proverbs"]
        ]
      },
      {
        kind: "vocab",
        title: "Books 21–24: Ecclesiastes, Song, Isaiah, Jeremiah",
        zh: "智慧书与大先知书（一）",
        tip: "书 (shū) means 'book', common in prophet books!",
        teacher: "Practice: 以赛亚书 (Yǐsàiyàshū) and 耶利米书 (Yēlìmǐshū).",
        items: [
          ["传道书", "Chuándàoshū", "Ecclesiastes"],
          ["雅歌", "Yǎgē", "Song of Solomon"],
          ["以赛亚书", "Yǐsàiyàshū", "Isaiah"],
          ["耶利米书", "Yēlìmǐshū", "Jeremiah"]
        ]
      },
      {
        kind: "vocab",
        title: "Books 25–28: Lamentations, Ezekiel, Daniel, Hosea",
        zh: "大先知书与何西阿书",
        tip: "哀歌 (āigē) = 'songs of sorrow / lamentations'.",
        teacher: "Ask: 你最喜欢《但以理书》里的哪个故事？",
        items: [
          ["耶利米哀歌", "Yēlìmǐ'āigē", "Lamentations"],
          ["以西结书", "Yǐxījiéshū", "Ezekiel"],
          ["但以理书", "Dànyǐlǐshū", "Daniel"],
          ["何西阿书", "Héxī'āshū", "Hosea"]
        ]
      },
      {
        kind: "vocab",
        title: "Books 29–32: Joel, Amos, Obadiah, Jonah",
        zh: "小先知书（一）",
        tip: "Short prophetic books—keep the tones crisp!",
        teacher: "Have students read each name with Pinyin hidden.",
        items: [
          ["约珥书", "Yuē'ěrshū", "Joel"],
          ["阿摩司书", "Āmósīshū", "Amos"],
          ["俄巴底亚书", "Ébādǐyàshū", "Obadiah"],
          ["约拿书", "Yuēnáshū", "Jonah"]
        ]
      },
      {
        kind: "vocab",
        title: "Books 33–36: Micah, Nahum, Habakkuk, Zephaniah",
        zh: "小先知书（二）",
        tip: "弥迦书 (Míjiāshū) and 哈巴谷书 (Hābāgǔshū) are great tone practice.",
        teacher: "Practice saying the 4 names smoothly in sequence.",
        items: [
          ["弥迦书", "Míjiāshū", "Micah"],
          ["那鸿书", "Nàhóngshū", "Nahum"],
          ["哈巴谷书", "Hābāgǔshū", "Habakkuk"],
          ["西番雅书", "Xīfānyǎshū", "Zephaniah"]
        ]
      },
      {
        kind: "vocab",
        title: "Books 37–39: Haggai, Zechariah, Malachi",
        zh: "小先知书（三）",
        tip: "The final three books of the Hebrew-Aramaic Scriptures!",
        teacher: "Celebrate finishing all 39 Hebrew-Aramaic books.",
        items: [
          ["哈该书", "Hāgāishū", "Haggai"],
          ["撒迦利亚书", "Sājiālìyàshū", "Zechariah"],
          ["玛拉基书", "Mǎlājīshū", "Malachi"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency: Looking Up Scriptures",
        zh: "阅读流利度：翻阅经文",
        tip: "Pattern: [Book] 第 [X] 章第 [Y] 节 (Chapter X, Verse Y)!",
        teacher: "Call out 2–3 random references and have students read them aloud.",
        items: [
          ["请打开圣经《创世记》第一章第一节。", "Qǐng dǎkāi Shèngjīng Chuàngshìjì dì-yī zhāng dì-yī jié.", "Please open the Bible to Genesis chapter 1, verse 1."],
          ["我很喜欢《诗篇》第八十三篇第十八节。", "Wǒ hěn xǐhuan Shīpiān dì-bāshísān piān dì-shíbā jié.", "I really like Psalm 83, verse 18."],
          ["我们今天一起读《箴言》第三章第五节。", "Wǒmen jīntiān yìqǐ dú Zhēnyán dì-sān zhāng dì-wǔ jié.", "Today let's read Proverbs chapter 3, verse 5 together."]
        ]
      }
    ]
  },
  {
    id: "elf-03",
    level: "elf",
    no: "03",
    title: "Christian Greek Scriptures (27 Books)",
    zh: "希腊语经卷",
    homework: ["greetings"],
    slides: [
      {
        kind: "intro",
        title: "Christian Greek Scriptures",
        zh: "圣经新世界译本 · 希腊语经卷",
        tip: "Learn all 27 books of the Christian Greek Scriptures in calm groups of 3–4, plus how to share a verse in conversation.",
        teacher: "Note: 福音 (fúyīn) = 'Good News / Gospel'; 前书/后书 = 'First/Second Letter' (1 & 2).",
        items: []
      },
      {
        kind: "vocab",
        title: "The Four Gospels",
        zh: "四福音书",
        tip: "All four end in 福音 (Gospel / Good News)!",
        teacher: "Ask: 这四卷福音书里，你最近在读哪一卷？",
        items: [
          ["马太福音", "Mǎtài Fúyīn", "Matthew"],
          ["马可福音", "Mǎkě Fúyīn", "Mark"],
          ["路加福音", "Lùjiā Fúyīn", "Luke"],
          ["约翰福音", "Yuēhàn Fúyīn", "John"]
        ]
      },
      {
        kind: "vocab",
        title: "Acts, Romans & Corinthians",
        zh: "使徒行传与保罗书信（一）",
        tip: "前书 (qiánshū) = 1st / Former letter; 后书 (hòushū) = 2nd / Latter letter.",
        teacher: "Contrast 哥林多前书 (1 Cor) and 哥林多后书 (2 Cor).",
        items: [
          ["使徒行传", "Shǐtú Xíngzhuàn", "Acts"],
          ["罗马书", "Luómǎshū", "Romans"],
          ["哥林多前书", "Gēlínduō Qiánshū", "1 Corinthians"],
          ["哥林多后书", "Gēlínduō Hòushū", "2 Corinthians"]
        ]
      },
      {
        kind: "vocab",
        title: "Galatians to Colossians",
        zh: "保罗书信（二）",
        tip: "Four letters to early congregations—practice the rhythm!",
        teacher: "Read each title slowly, then hide Pinyin.",
        items: [
          ["加拉太书", "Jiālātàishū", "Galatians"],
          ["以弗所书", "Yǐfúsuǒshū", "Ephesians"],
          ["腓立比书", "Féilìbǐshū", "Philippians"],
          ["歌罗西书", "Gēluóxīshū", "Colossians"]
        ]
      },
      {
        kind: "vocab",
        title: "Thessalonians & Timothy",
        zh: "保罗书信（三）",
        tip: "Again, 前书 = 1st and 后书 = 2nd!",
        teacher: "Practice 帖撒罗尼迦前书 (Tiēsāluóníjiā Qiánshū) syllable by syllable.",
        items: [
          ["帖撒罗尼迦前书", "Tiēsāluóníjiā Qiánshū", "1 Thessalonians"],
          ["帖撒罗尼迦后书", "Tiēsāluóníjiā Hòushū", "2 Thessalonians"],
          ["提摩太前书", "Tímótài Qiánshū", "1 Timothy"],
          ["提摩太后书", "Tímótài Hòushū", "2 Timothy"]
        ]
      },
      {
        kind: "vocab",
        title: "Titus, Philemon, Hebrews & James",
        zh: "提多书、腓利门书与雅各书",
        tip: "希伯来书 = Hebrews; 雅各书 = James.",
        teacher: "Have students pick one book and say 第几章.",
        items: [
          ["提多书", "Tíduōshū", "Titus"],
          ["腓利门书", "Féilìménshū", "Philemon"],
          ["希伯来书", "Xībóláishū", "Hebrews"],
          ["雅各书", "Yǎgèshū", "James"]
        ]
      },
      {
        kind: "vocab",
        title: "Peter & John's Letters",
        zh: "彼得与约翰书信",
        tip: "John's three letters use 一书, 二书, 三书 (1, 2, 3)!",
        teacher: "Compare 前书/后书 (Peter) vs 一书/二书/三书 (John).",
        items: [
          ["彼得前书 / 彼得后书", "Bǐdé Qiánshū / Bǐdé Hòushū", "1 Peter / 2 Peter"],
          ["约翰一书", "Yuēhàn Yīshū", "1 John"],
          ["约翰二书", "Yuēhàn Èrshū", "2 John"],
          ["约翰三书", "Yuēhàn Sānshū", "3 John"]
        ]
      },
      {
        kind: "vocab",
        title: "Jude & Revelation",
        zh: "犹大书与启示录",
        tip: "启示录 (Qǐshìlù) = Revelation, the final book of the Bible!",
        teacher: "Celebrate learning all 66 Bible books in Mandarin!",
        items: [
          ["犹大书", "Yóudàshū", "Jude"],
          ["启示录", "Qǐshìlù", "Revelation"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Sharing a Scripture",
        zh: "情景对话：一起读经文",
        tip: "Practice inviting someone to look up and read a favorite verse together!",
        teacher: "Have pairs choose any Bible book they learned and practice this exchange.",
        prompt: ["Your Turn", "请看《……》第……章第……节。", "Qǐng kàn... dì-... zhāng dì-... jié.", "Please look at [Book] chapter ..., verse ..."],
        items: [
          ["请问，你最喜欢圣经里的哪一卷书？", "Qǐngwèn, nǐ zuì xǐhuan Shèngjīng lǐ de nǎ yì juǎn shū?", "May I ask, which book of the Bible do you like most?", "A"],
          ["我很喜欢《马太福音》和《启示录》。", "Wǒ hěn xǐhuan Mǎtài Fúyīn hé Qǐshìlù.", "I really like Matthew and Revelation.", "B"],
          ["太好了！我们可以一起读《启示录》第二十一章第四节吗？", "Tài hǎo le! Wǒmen kěyǐ yìqǐ dú Qǐshìlù dì-èrshíyī zhāng dì-sì jié ma?", "Wonderful! Can we read Revelation chapter 21, verse 4 together?", "A"],
          ["当然可以！请你先读吧。", "Dāngrán kěyǐ! Qǐng nǐ xiān dú ba.", "Of course! Please go ahead and read first.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk2-01",
    level: "hsk2",
    no: "01",
    title: "Introductions, Family & Politeness",
    zh: "自我介绍、家人与礼貌",
    homework: ["greetings"],
    slides: [
      {
        kind: "intro",
        title: "Stepping Up to HSK 2",
        zh: "礼貌交流与家庭",
        tip: "Today's goal: introduce yourself formally with surname, talk about extended family, and ask for help politely.",
        teacher: "Remind students that HSK 2 builds conversational depth—encourage full sentences and natural reactions like 啊! and 不好意思.",
        items: []
      },
      {
        kind: "vocab",
        title: "Names & Introducing Yourself",
        zh: "姓、姓名与介绍",
        tip: "Use 姓 (xìng) for surname ('I am surnamed...') and 姓名 (xìngmíng) on forms for full name.",
        teacher: "Model: 我姓张，我来介绍一下我自己。",
        items: [
          ["姓", "xìng", "surname / to be surnamed"],
          ["姓名", "xìngmíng", "full name"],
          ["介绍", "jièshào", "to introduce"],
          ["自己", "zìjǐ", "oneself"]
        ]
      },
      {
        kind: "vocab",
        title: "Extended Family",
        zh: "爷爷、奶奶与夫妻",
        tip: "爷爷 and 奶奶 are paternal grandparents; 丈夫 and 妻子 are husband and wife.",
        teacher: "Have students share one fact about a family member using 姓 or 在.",
        items: [
          ["爷爷", "yéye", "grandfather"],
          ["奶奶", "nǎinai", "grandmother"],
          ["丈夫", "zhàngfu", "husband"],
          ["妻子", "qīzi", "wife"]
        ]
      },
      {
        kind: "vocab",
        title: "Kids & Polite Counter",
        zh: "孩子与“位”",
        tip: "位 (wèi) is the polite measure word for people: 这位先生 (this gentleman), 那位老师 (that teacher).",
        teacher: "Contrast 个 (general) vs 位 (polite) for people.",
        items: [
          ["男孩儿", "nánháir", "boy"],
          ["女孩儿", "nǚháir", "girl"],
          ["小孩儿", "xiǎoháir", "little kid"],
          ["位", "wèi", "measure word for people (polite)"]
        ]
      },
      {
        kind: "vocab",
        title: "Polite Requests & Help",
        zh: "请人帮忙",
        tip: "不好意思 (bù hǎoyìsi) is softer than 对不起—perfect for 'Excuse me...' or 'Sorry to bother you'.",
        teacher: "Contrast 帮 (help + person: 帮我) vs 帮忙 (help out, no object after 帮忙).",
        items: [
          ["不好意思", "bù hǎoyìsi", "excuse me / embarrassed"],
          ["帮", "bāng", "to help (someone)"],
          ["帮忙", "bāngmáng", "to help out"],
          ["告诉", "gàosu", "to tell"]
        ]
      },
      {
        kind: "vocab",
        title: "Celebrations & Reactions",
        zh: "生日快乐与语气词",
        tip: "啊 (a) adds warmth and natural emotion—don't be afraid to use it!",
        teacher: "Practice singing or saying 生日快乐！ and reacting with 啊，真的吗？",
        items: [
          ["啊", "a", "ah, oh (particle)"],
          ["快乐", "kuàilè", "happy / joyful"],
          ["生日", "shēngrì", "birthday"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Read smoothly with natural pauses—hide Pinyin on the second pass!",
        teacher: "Have students read aloud in chorus, then call on pairs.",
        items: [
          ["不好意思，请问这位老师姓什么？", "Bù hǎoyìsi, qǐngwèn zhè wèi lǎoshī xìng shénme?", "Excuse me, may I ask this teacher's surname?"],
          ["今天是我奶奶的生日，我们祝她生日快乐！", "Jīntiān shì wǒ nǎinai de shēngrì, wǒmen zhù tā shēngrì kuàilè!", "Today is my grandma's birthday; we wish her a happy birthday!"],
          ["请帮我告诉那个男孩儿，我自己回去。", "Qǐng bāng wǒ gàosu nàge nánháir, wǒ zìjǐ huíqù.", "Please help me tell that boy I'm going back myself."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Introducing Someone",
        zh: "情景对话：介绍朋友",
        tip: "Practice introducing a classmate to the rest of the table.",
        teacher: "Put students in groups of 3 so A introduces B to C.",
        prompt: ["Your Turn", "我来介绍一下，这位是……，他/她姓……", "Wǒ lái jièshào yíxià, zhè wèi shì..., tā xìng...", "Let me introduce—this is..., their surname is..."],
        items: [
          ["不好意思，请问您贵姓？", "Bù hǎoyìsi, qǐngwèn nín guìxìng?", "Excuse me, may I ask your surname?", "A"],
          ["我姓王。我来介绍一下，这是我妻子。", "Wǒ xìng Wáng. Wǒ lái jièshào yíxià, zhè shì wǒ qīzi.", "My surname is Wang. Let me introduce—this is my wife.", "B"],
          ["啊，王太太您好！明天是我爷爷的生日。", "À, Wáng tàitai nín hǎo! Míngtiān shì wǒ yéye de shēngrì.", "Oh, hello Mrs. Wang! Tomorrow is my grandpa's birthday.", "A"],
          ["祝您爷爷生日快乐！需要帮忙就告诉我们。", "Zhù nín yéye shēngrì kuàilè! Xūyào bāngmáng jiù gàosu wǒmen.", "Happy birthday to your grandpa! Tell us if you need help.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk2-02",
    level: "hsk2",
    no: "02",
    title: "Classroom, Study & Exams",
    zh: "课堂、学习与考试",
    homework: ["characters"],
    slides: [
      {
        kind: "intro",
        title: "In the Classroom",
        zh: "课堂与考试",
        tip: "Today's goal: talk about classes, school supplies, preparing for tests, and remembering new words.",
        teacher: "Encourage students to actually use 懂 / 记得 / 忘了 during class!",
        items: []
      },
      {
        kind: "vocab",
        title: "Class & School",
        zh: "班级、教室与开学",
        tip: "开学 (kāixué) literally means 'open school'—when the new term begins!",
        teacher: "Ask: 你们班有多少名学生？",
        items: [
          ["班", "bān", "class / team"],
          ["教室", "jiàoshì", "classroom"],
          ["高中", "gāozhōng", "high school"],
          ["开学", "kāixué", "school starts"]
        ]
      },
      {
        kind: "vocab",
        title: "School Supplies",
        zh: "文具与词语",
        tip: "Note: 本 (běn) is for books; 本子 (běnzi) is a notebook!",
        teacher: "Hold up a pen, notebook, and bag to elicit 笔, 本子, 书包.",
        items: [
          ["笔", "bǐ", "pen"],
          ["本子", "běnzi", "notebook"],
          ["书包", "shūbāo", "backpack / schoolbag"],
          ["词", "cí", "word / term"]
        ]
      },
      {
        kind: "vocab",
        title: "Teaching & Starting",
        zh: "教书与准备",
        tip: "教 (jiāo, 1st tone) = to teach. 准备 (zhǔnbèi) = prepare or plan to.",
        teacher: "Ask: 你们准备好上课了吗？",
        items: [
          ["教", "jiāo", "to teach"],
          ["开始", "kāishǐ", "to start / beginning"],
          ["准备", "zhǔnbèi", "to prepare"],
          ["完", "wán", "to finish"]
        ]
      },
      {
        kind: "vocab",
        title: "Exams & Questions",
        zh: "考试与听懂",
        tip: "考 (kǎo) is the verb 'take/give a test'; 考试 (kǎoshì) is 'exam'.",
        teacher: "Ask after explaining: 这个题你们听懂了吗？",
        items: [
          ["考", "kǎo", "to test / take an exam"],
          ["考试", "kǎoshì", "exam"],
          ["题", "tí", "question / problem"],
          ["懂", "dǒng", "to understand"]
        ]
      },
      {
        kind: "vocab",
        title: "Memory & Accuracy",
        zh: "记得、忘记与对错",
        tip: "名 (míng) is a measure word for students/members: 三名学生.",
        teacher: "Practice: 我记得这个词！ / 我忘了！ / 你写错了。",
        items: [
          ["记得", "jìde", "to remember"],
          ["忘", "wàng", "to forget"],
          ["错", "cuò", "wrong / mistaken"],
          ["名", "míng", "measure word for people"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Notice 完 after a verb means 'finished doing': 写完, 考完.",
        teacher: "Toggle Pinyin OFF for the second reading.",
        items: [
          ["开学了，我们班有二十名高中学生。", "Kāixué le, wǒmen bān yǒu èrshí míng gāozhōng xuésheng.", "School has started; our class has twenty high school students."],
          ["老师教的新词我都记得，一个也没忘。", "Lǎoshī jiāo de xīn cí wǒ dōu jìde, yí ge yě méi wàng.", "I remember all the new words the teacher taught—didn't forget a single one."],
          ["明天的考试我已经准备好了，这些题我都懂。", "Míngtiān de kǎoshì wǒ yǐjīng zhǔnbèi hǎo le, zhèxiē tí wǒ dōu dǒng.", "I'm ready for tomorrow's exam; I understand all these questions."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Before an Exam",
        zh: "情景对话：准备考试",
        tip: "Ask a partner how they prepare for tests and whether they finished studying.",
        teacher: "Pairs ask each other: 你准备好了吗？你觉得难不难？",
        prompt: ["Your Turn", "你准备好了吗？ / 这个题你懂吗？", "Nǐ zhǔnbèi hǎo le ma? / Zhège tí nǐ dǒng ma?", "Are you ready? / Do you understand this question?"],
        items: [
          ["书包里怎么没有本子和笔？", "Shūbāo lǐ zěnme méiyǒu běnzi hé bǐ?", "How come there's no notebook or pen in your bag?", "A"],
          ["糟糕，我忘了！今天教室里有考试吗？", "Zāogāo, wǒ wàng le! Jīntiān jiàoshì lǐ yǒu kǎoshì ma?", "Oh no, I forgot! Is there an exam in the classroom today?", "B"],
          ["有啊，十点开始考！不过别急，我有两支笔。", "Yǒu a, shí diǎn kāishǐ kǎo! Búguò bié jí, wǒ yǒu liǎng zhī bǐ.", "Yes, it starts at 10! Don't worry though, I have two pens.", "A"],
          ["太谢谢你了！这几个题我写完了，应该没错。", "Tài xièxie nǐ le! Zhè jǐ ge tí wǒ xiě wán le, yīnggāi méi cuò.", "Thank you so much! I finished these questions—should be right.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk2-03",
    level: "hsk2",
    no: "03",
    title: "Colors, Clothes & Hobbies",
    zh: "颜色、衣服与爱好",
    homework: ["food-drink"],
    slides: [
      {
        kind: "intro",
        title: "Colors, Style & Free Time",
        zh: "颜色、爱好与茶饮",
        tip: "Today's goal: describe colors and personal items, share your hobbies, and order tea or coffee.",
        teacher: "Colors + 色 (sè) are super easy to combine with clothes and objects!",
        items: []
      },
      {
        kind: "vocab",
        title: "Colors",
        zh: "颜色",
        tip: "Put 的 after a color before a noun: 白色的衣服, 红色的包.",
        teacher: "Point to items around the room and ask 这是什么颜色？",
        items: [
          ["颜色", "yánsè", "color"],
          ["白色", "báisè", "white"],
          ["黑色", "hēisè", "black"],
          ["红色 / 绿色", "hóngsè / lǜsè", "red / green"]
        ]
      },
      {
        kind: "vocab",
        title: "Things You Wear & Carry",
        zh: "裤子、手表与包",
        tip: "Watch the measure word for pants: 一条裤子!",
        teacher: "Have students describe one thing they have with a color + item.",
        items: [
          ["裤子", "kùzi", "pants"],
          ["手表", "shǒubiǎo", "wristwatch"],
          ["包", "bāo", "bag / to wrap"],
          ["长", "cháng", "long"]
        ]
      },
      {
        kind: "vocab",
        title: "Hobbies & Joy",
        zh: "爱好、画画与跳舞",
        tip: "爱好 (àihào) can be a noun ('hobby') or a verb ('to be fond of').",
        teacher: "Ask 3 students: 你的爱好是什么？",
        items: [
          ["爱好", "àihào", "hobby"],
          ["画", "huà", "to draw / painting"],
          ["跳舞", "tiàowǔ", "to dance"],
          ["笑", "xiào", "to laugh / smile"]
        ]
      },
      {
        kind: "vocab",
        title: "Cafe Drinks",
        zh: "茶与咖啡",
        tip: "In Chinese, black tea is literally 'red tea' (红茶) because of the color of the brew!",
        teacher: "Poll the class: 咖啡, 奶茶, 红茶, or 绿茶?",
        items: [
          ["咖啡 (✨💖☕ Credit: Sienna Lysiak ☕💖✨)", "kāfēi", "coffee"],
          ["奶茶", "nǎichá", "milk tea"],
          ["红茶", "hóngchá", "black tea"],
          ["绿茶", "lǜchá", "green tea"]
        ]
      },
      {
        kind: "vocab",
        title: "Giving Feedback",
        zh: "有意思与不错",
        tip: "不错 (búcuò) literally means 'not wrong' = 'pretty good / nice!'",
        teacher: "Practice reacting: 这个不错！ / 很有意思！ / 没意思。",
        items: [
          ["有意思", "yǒu yìsi", "interesting / fun"],
          ["没意思", "méi yìsi", "boring"],
          ["不错", "búcuò", "pretty good / not bad"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass to test color & hobby characters!",
        teacher: "Have students read aloud and translate.",
        items: [
          ["我喜欢穿黑色的裤子，拿白色的包。", "Wǒ xǐhuan chuān hēisè de kùzi, ná báisè de bāo.", "I like wearing black pants and carrying a white bag."],
          ["姐姐的爱好是画画和跳舞，她的画很不错。", "Jiějie de àihào shì huàhuà hé tiàowǔ, tā de huà hěn búcuò.", "My older sister's hobbies are drawing and dancing; her paintings are pretty good."],
          ["我们一边喝奶茶一边说话，真有意思！", "Wǒmen yìbiān hē nǎichá yìbiān shuōhuà, zhēn yǒu yìsi!", "We drink milk tea while chatting—so interesting!"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Hobbies & Drinks",
        zh: "情景对话：聊爱好与喝茶",
        tip: "Ask a classmate about their hobbies and favorite cafe drink!",
        teacher: "Pairs chat for 90 seconds using 你的爱好是什么？ and 你喜欢喝什么？",
        prompt: ["Your Turn", "你的爱好是什么？ / 你觉得……有意思吗？", "Nǐ de àihào shì shénme? / Nǐ juéde... yǒu yìsi ma?", "What's your hobby? / Do you find ... interesting?"],
        items: [
          ["你喜欢什么颜色？", "Nǐ xǐhuan shénme yánsè?", "What color do you like?", "A"],
          ["我最喜欢绿色和红色。你的爱好是什么？", "Wǒ zuì xǐhuan lǜsè hé hóngsè. Nǐ de àihào shì shénme?", "I like green and red most. What's your hobby?", "B"],
          ["我喜欢画画，我觉得很有意思！", "Wǒ xǐhuan huàhuà, wǒ juéde hěn yǒu yìsi!", "I like drawing; I find it really interesting!", "A"],
          ["不错啊！走，我请你喝杯奶茶或绿茶！", "Búcuò a! Zǒu, wǒ qǐng nǐ hē bēi nǎichá huò lǜchá!", "Nice! Come on, let me treat you to milk tea or green tea!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk2-04",
    level: "hsk2",
    no: "04",
    title: "Sports, Body & Health",
    zh: "运动、身体与健康",
    homework: ["directions"],
    slides: [
      {
        kind: "intro",
        title: "Staying Active & Healthy",
        zh: "运动与身体健康",
        tip: "Today's goal: talk about sports you play, parts of the body, and what to say when something hurts.",
        teacher: "Notice how 踢 (kick) goes with 足球, while 打 (hit) goes with 篮球!",
        items: []
      },
      {
        kind: "vocab",
        title: "Exercise & Running",
        zh: "运动与跑步",
        tip: "跑步 (pǎobù) = 'run-step' = jogging/running.",
        teacher: "Ask: 你每天运动吗？你喜欢跑步还是踢足球？",
        items: [
          ["运动", "yùndòng", "to exercise / sports"],
          ["跑", "pǎo", "to run"],
          ["跑步", "pǎobù", "to jog / run"],
          ["踢", "tī", "to kick"]
        ]
      },
      {
        kind: "vocab",
        title: "Ball Sports & Swimming",
        zh: "球类与游泳",
        tip: "球 (qiú) means ball: 足球 (foot-ball), 篮球 (basket-ball).",
        teacher: "Remind students: 打篮球 (play basketball) vs 踢足球 (play soccer).",
        items: [
          ["球", "qiú", "ball"],
          ["篮球", "lánqiú", "basketball"],
          ["足球", "zúqiú", "soccer / football"],
          ["游 / 游泳", "yóu / yóuyǒng", "to swim"]
        ]
      },
      {
        kind: "vocab",
        title: "Body & Height",
        zh: "身体、头、眼、手",
        tip: "个子 (gèzi) = stature/height: 他个子很高 (He is tall).",
        teacher: "Point to 头, 眼睛, 手 as the class says each word.",
        items: [
          ["身体", "shēntǐ", "body / health"],
          ["头 / 眼睛 / 手", "tóu / yǎnjing / shǒu", "head / eye / hand"],
          ["个子", "gèzi", "height / stature"],
          ["高", "gāo", "tall / high"]
        ]
      },
      {
        kind: "vocab",
        title: "Feelings, Pain & Medicine",
        zh: "累、舒服、疼与药",
        tip: "Body part + 疼 = '[Body part] hurts': 我头疼 (My head hurts).",
        teacher: "Point out 洗手间 literally means 'wash-hand room'!",
        items: [
          ["累 / 舒服", "lèi / shūfu", "tired / comfortable"],
          ["疼", "téng", "painful / sore"],
          ["药 / 药店", "yào / yàodiàn", "medicine / pharmacy"],
          ["洗 / 洗手间", "xǐ / xǐshǒujiān", "to wash / restroom"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Read smoothly—notice how 踢足球 and 打篮球 pair with different verbs!",
        teacher: "Hide Pinyin on the second pass.",
        items: [
          ["他个子很高，喜欢打篮球和踢足球。", "Tā gèzi hěn gāo, xǐhuan dǎ lánqiú hé tī zúqiú.", "He is very tall and likes playing basketball and soccer."],
          ["今天跑步跑累了，我洗个手休息一下。", "Jīntiān pǎobù pǎo lèi le, wǒ xǐ ge shǒu xiūxi yíxià.", "I got tired from running today; I'll wash my hands and rest a bit."],
          ["我头有点儿疼，身体不太舒服，想去药店买药。", "Wǒ tóu yǒudiǎnr téng, shēntǐ bú tài shūfu, xiǎng qù yàodiàn mǎi yào.", "My head hurts a little and I don't feel well; I want to go to the pharmacy for medicine."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Sports & Health",
        zh: "情景对话：运动与身体",
        tip: "Ask a partner what sports they do and how they feel today.",
        teacher: "Have pairs practice checking in on a tired friend.",
        prompt: ["Your Turn", "你喜欢什么运动？ / 你觉得累吗？", "Nǐ xǐhuan shénme yùndòng? / Nǐ juéde lèi ma?", "What sports do you like? / Do you feel tired?"],
        items: [
          ["你经常做什么运动？", "Nǐ jīngcháng zuò shénme yùndòng?", "What sports do you often do?", "A"],
          ["我喜欢游泳和跑步，对身体很好！", "Wǒ xǐhuan yóuyǒng hé pǎobù, duì shēntǐ hěn hǎo!", "I like swimming and running—great for the body!", "B"],
          ["你今天怎么没去踢球？", "Nǐ jīntiān zěnme méi qù tīqiú?", "How come you didn't go play soccer today?", "A"],
          ["我眼睛有点儿疼，想去药店买点儿药。", "Wǒ yǎnjing yǒudiǎnr téng, xiǎng qù yàodiàn mǎi diǎnr yào.", "My eyes hurt a bit; I want to go to the pharmacy for some medicine.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk2-05",
    level: "hsk2",
    no: "05",
    title: "Travel, Transport & Directions",
    zh: "旅游、交通与方位",
    homework: ["directions"],
    slides: [
      {
        kind: "intro",
        title: "Getting Around & Traveling",
        zh: "出行与问路",
        tip: "Today's goal: talk about trips abroad, taking the subway or bus, and giving clear directions.",
        teacher: "Use the classroom layout to physically point out 左边, 右边, 旁边, 门口.",
        items: []
      },
      {
        kind: "vocab",
        title: "Travel & Flights",
        zh: "旅游、出国与机场",
        tip: "机 (from 飞机) + 票 (ticket) = 机票 (plane ticket); 门 + 票 = 门票 (entrance ticket)!",
        teacher: "Ask: 你想去哪个外国旅游？",
        items: [
          ["旅游", "lǚyóu", "to travel"],
          ["外国 / 出国", "wàiguó / chūguó", "foreign country / go abroad"],
          ["飞 / 机场", "fēi / jīchǎng", "to fly / airport"],
          ["票 / 机票 / 门票", "piào / jīpiào / ménpiào", "ticket / plane ticket / entry ticket"]
        ]
      },
      {
        kind: "vocab",
        title: "City Transit",
        zh: "地铁、公交与打车",
        tip: "打车 (dǎchē) is the everyday phrase for hailing a taxi or ride-share.",
        teacher: "Ask: 你平时坐地铁还是坐公交车？",
        items: [
          ["站 / 车站", "zhàn / chēzhàn", "stop / station"],
          ["地铁", "dìtiě", "subway / metro"],
          ["公交车", "gōngjiāochē", "bus"],
          ["打车", "dǎchē", "to take a taxi"]
        ]
      },
      {
        kind: "vocab",
        title: "Roads, Distance & Walking",
        zh: "路、远近与离",
        tip: "Pattern: A 离 B 很近 / 很远 (A is close to / far from B).",
        teacher: "Practice: 我家离学校很近 / 很远。路上小心！",
        items: [
          ["路 / 路上", "lù / lùshang", "road / on the road"],
          ["走 / 走路", "zǒu / zǒulù", "to walk"],
          ["远 / 近", "yuǎn / jìn", "far / near"],
          ["离 / 往", "lí / wǎng", "away from / toward"]
        ]
      },
      {
        kind: "vocab",
        title: "Left, Right & Next To",
        zh: "左右与旁边",
        tip: "往左走 (go left), 往右走 (go right)!",
        teacher: "Have students raise their 左手 (left hand) and 右手 (right hand).",
        items: [
          ["左 / 左边", "zuǒ / zuǒbian", "left / left side"],
          ["右 / 右边", "yòu / yòubian", "right / right side"],
          ["旁边", "pángbiān", "side / beside"],
          ["前面 / 后面", "qiánmiàn / hòumiàn", "front / behind"]
        ]
      },
      {
        kind: "vocab",
        title: "Inside, Outside & Buildings",
        zh: "上下里外与门口",
        tip: "楼 (lóu) means both 'building' and 'floor' (一楼 = 1st floor).",
        teacher: "Ask: 我们在几楼？教室门口有什么？",
        items: [
          ["上面 / 下面", "shàngmiàn / xiàmiàn", "above / below"],
          ["里面 / 外面", "lǐmiàn / wàimiàn", "inside / outside"],
          ["门 / 门口", "mén / ménkǒu", "door / doorway"],
          ["楼", "lóu", "building / floor"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Notice A 离 B 很近 and 往左走!",
        teacher: "Read together with Pinyin, then hide Pinyin for character practice.",
        items: [
          ["车站离我家不远，走路十分钟就到。", "Chēzhàn lí wǒ jiā bù yuǎn, zǒulù shí fēnzhōng jiù dào.", "The station isn't far from my home—10 minutes on foot."],
          ["我们坐地铁去机场，机票我已经买好了。", "Wǒmen zuò dìtiě qù jīchǎng, jīpiào wǒ yǐjīng mǎi hǎo le.", "We're taking the subway to the airport; I already bought the plane tickets."],
          ["从大楼门口往右边走，旁边就是公交车站。", "Cóng dàlóu ménkǒu wǎng yòubian zǒu, pángbiān jiù shì gōngjiāo chēzhàn.", "Walk right from the building entrance; the bus stop is right beside it."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Asking Directions",
        zh: "情景对话：问路",
        tip: "Guide a classmate from the classroom door to the nearest station or cafe.",
        teacher: "Have pairs give directions to a real place near your class.",
        prompt: ["Your Turn", "请问，……怎么走？ / 往左走，在……旁边。", "Qǐngwèn,... zěnme zǒu? / Wǎng zuǒ zǒu, zài... pángbiān.", "Excuse me, how do I get to...? / Go left, it's next to..."],
        items: [
          ["请问，地铁站在哪儿？离这儿远吗？", "Qǐngwèn, dìtiězhàn zài nǎr? Lí zhèr yuǎn ma?", "Excuse me, where is the subway station? Is it far from here?", "A"],
          ["不远！你往左边走，前面那座楼旁边就是。", "Bù yuǎn! Nǐ wǎng zuǒbian zǒu, qiánmiàn nà zuò lóu pángbiān jiù shì.", "Not far! Walk left—it's right next to that building in front.", "B"],
          ["坐地铁去机场要多长时间？", "Zuò dìtiě qù jīchǎng yào duō cháng shíjiān?", "How long does it take to get to the airport by subway?", "A"],
          ["大概四十分钟，比打车快！路上小心！", "Dàgài sìshí fēnzhōng, bǐ dǎchē kuài! Lùshang xiǎoxīn!", "About 40 minutes, faster than a taxi! Safe travels!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk2-06",
    level: "hsk2",
    no: "06",
    title: "Directional Verbs & Daily Actions",
    zh: "趋向动词与日常动作",
    homework: ["daily-routine"],
    slides: [
      {
        kind: "intro",
        title: "Moving In, Out, Up & Down",
        zh: "来与去的方向感",
        tip: "Magic rule: add 来 (toward speaker) or 去 (away from speaker) after 出, 进, 上, 下, 回, 过!",
        teacher: "Stand near the door to act out 进来 (come in) vs 出去 (go out).",
        items: []
      },
      {
        kind: "vocab",
        title: "Out & In",
        zh: "出与进",
        tip: "出门 = leave the house/door; 出来 = come out (toward me); 出去 = go out (away from me).",
        teacher: "Use gestures toward/away from yourself as students say 出来/出去, 进来/进去.",
        items: [
          ["出 / 出门", "chū / chūmén", "to go out / leave home"],
          ["出来 / 出去", "chūlái / chūqù", "come out / go out"],
          ["进", "jìn", "to enter"],
          ["进来 / 进去", "jìnlái / jìnqù", "come in / go in"]
        ]
      },
      {
        kind: "vocab",
        title: "Up, Down, Over & Back",
        zh: "上下、过来与回来",
        tip: "Same pattern! 来 = toward me, 去 = away from me.",
        teacher: "Quick drill: call out 'come up!' → 上来, 'go back!' → 回去.",
        items: [
          ["上来 / 上去", "shànglái / shàngqù", "come up / go up"],
          ["下来 / 下去", "xiàlái / xiàqù", "come down / go down"],
          ["过来 / 过去", "guòlái / guòqù", "come over / go over"],
          ["回来 / 回去", "huílái / huíqù", "come back / go back"]
        ]
      },
      {
        kind: "vocab",
        title: "Getting Up, Holding & Waiting",
        zh: "起来、拿、送与等",
        tip: "送 (sòng) means 'give as a gift', 'deliver', OR 'see someone off'!",
        teacher: "Ask: 等一下！你拿什么呢？",
        items: [
          ["起来", "qǐlái", "to get up / stand up"],
          ["拿", "ná", "to take / hold"],
          ["送", "sòng", "to give / send / see off"],
          ["等", "děng", "to wait"]
        ]
      },
      {
        kind: "vocab",
        title: "Doing, Opening & Ordering",
        zh: "打、打开、动与点",
        tip: "打开 (dǎkāi) = open (a book, door, app); 点 (diǎn) = order food or light/tap.",
        teacher: "Say: 请大家打开书！ (Everyone, please open your books!)",
        items: [
          ["打", "dǎ", "to hit / play / make"],
          ["打开", "dǎkāi", "to open"],
          ["动", "dòng", "to move"],
          ["点", "diǎn", "to order / tap / light"]
        ]
      },
      {
        kind: "vocab",
        title: "Passing Time, Letting & Counters",
        zh: "过、让、坏与量词",
        tip: "让 (ràng) = let/allow/make; 间 (rooms), 条 (long/thin things), 次 (times/occasions).",
        teacher: "Contrast 过年 (celebrate New Year) with 过 (pass/cross).",
        items: [
          ["过 / 过年", "guò / guònián", "to pass / celebrate New Year"],
          ["让", "ràng", "to let / allow"],
          ["坏", "huài", "broken / bad"],
          ["间 / 条 / 次", "jiān / tiáo / cì", "MW: rooms / long things / times"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Pay attention to 来 vs 去 to picture where the speaker is standing!",
        teacher: "Read aloud together, then hide Pinyin.",
        items: [
          ["外边下雨了，快进来吧！", "Wàibiān xià yǔ le, kuài jìnlái ba!", "It's raining outside—hurry and come in!"],
          ["我拿一本书上去，一会儿就下来。", "Wǒ ná yì běn shū shàngqù, yíhuìr jiù xiàlái.", "I'll take a book upstairs and come right back down."],
          ["我的手机坏了，哥哥送了我一部新的。", "Wǒ de shǒujī huài le, gēge sòng le wǒ yí bù xīn de.", "My phone broke, so my older brother gave me a new one."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Visitors & Gifts",
        zh: "情景对话：朋友来家里",
        tip: "Act out welcoming a friend at the door!",
        teacher: "Have pairs stand up and act out greeting at the door.",
        prompt: ["Your Turn", "快进来！ / 等一下，我拿……给你。", "Kuài jìnlái! / Děng yíxià, wǒ ná... gěi nǐ.", "Come on in! / Wait a sec, I'll bring ... for you."],
        items: [
          ["你到门口了吗？快进来！", "Nǐ dào ménkǒu le ma? Kuài jìnlái!", "Are you at the door? Come on in!", "A"],
          ["来了！我给你送点儿水果过来。", "Lái le! Wǒ gěi nǐ sòng diǎnr shuǐguǒ guòlái.", "Coming! I brought some fruit over for you.", "B"],
          ["太客气了！我还没打开门呢，等我一下！", "Tài kèqi le! Wǒ hái méi dǎkāi mén ne, děng wǒ yíxià!", "You're too kind! I haven't opened the door yet, wait a sec!", "A"],
          ["没事，我等你好一会儿了，快过年了，祝你开心！", "Méishì, wǒ děng nǐ hǎo yíhuìr le, kuài guònián le, zhù nǐ kāixīn!", "No worries—New Year is almost here, wishing you joy!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk2-07",
    level: "hsk2",
    no: "07",
    title: "Shopping, Food, Nature & Online",
    zh: "购物、自然与生活",
    homework: ["food-drink"],
    slides: [
      {
        kind: "intro",
        title: "Town, Nature & Online Life",
        zh: "逛街、自然与上网",
        tip: "Today's goal: talk about malls, restaurants, hotels, weather, and going online.",
        teacher: "Point out that 花 (huā) has two common uses: noun 'flower' AND verb 'to spend (money/time)'.",
        items: []
      },
      {
        kind: "vocab",
        title: "Places to Spend Time",
        zh: "商场、饭馆与酒店",
        tip: "花钱 = spend money; 花时间 = spend time!",
        teacher: "Ask: 周末你喜欢去商场还是去饭馆？",
        items: [
          ["商场", "shāngchǎng", "shopping mall"],
          ["饭馆", "fànguǎn", "restaurant"],
          ["酒店", "jiǔdiàn", "hotel"],
          ["花", "huā", "to spend (money/time)"]
        ]
      },
      {
        kind: "vocab",
        title: "Food, Bed & Ten Thousand",
        zh: "肉、鱼、床与万",
        tip: "万 (wàn) = 10,000! (In Chinese, big numbers group by 4 zeros, not 3.)",
        teacher: "Practice: 一万 (10,000), 两万 (20,000).",
        items: [
          ["肉", "ròu", "meat"],
          ["鱼", "yú", "fish"],
          ["床", "chuáng", "bed"],
          ["万", "wàn", "ten thousand"]
        ]
      },
      {
        kind: "vocab",
        title: "Sky, Flowers & Birds",
        zh: "晴天、阴天与花鸟",
        tip: "晴 (qíng) has the sun radical 日; 阴 (yīn) is cloudy.",
        teacher: "Ask: 今天是晴天还是阴天？",
        items: [
          ["晴", "qíng", "sunny / clear"],
          ["阴", "yīn", "cloudy / overcast"],
          ["花", "huā", "flower"],
          ["鸟", "niǎo", "bird"]
        ]
      },
      {
        kind: "vocab",
        title: "Online Life & Hopes",
        zh: "上网、事情与希望",
        tip: "上网 = go online; 网上 = on the internet (网上买东西 = shop online).",
        teacher: "Ask: 你常在网上买东西吗？",
        items: [
          ["上网", "shàngwǎng", "to go online"],
          ["网上", "wǎngshang", "online"],
          ["事情", "shìqing", "matter / thing"],
          ["希望", "xīwàng", "to hope"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Notice the two meanings of 花 in sentence 1 and sentence 2!",
        teacher: "Have students translate each sentence with Pinyin off.",
        items: [
          ["今天是晴天，公园里的花很漂亮，也有很多鸟。", "Jīntiān shì qíngtiān, gōngyuán lǐ de huā hěn piàoliang, yě yǒu hěn duō niǎo.", "Today is sunny; the flowers in the park are beautiful and there are many birds."],
          ["我不喜欢去商场，我常在网上买东西，不花太多钱。", "Wǒ bù xǐhuan qù shāngchǎng, wǒ cháng zài wǎngshang mǎi dōngxi, bù huā tài duō qián.", "I don't like going to the mall; I often shop online without spending too much."],
          ["这家饭馆的鱼和肉都很好吃，我希望下次再来。", "Zhè jiā fànguǎn de yú hé ròu dōu hěn hǎochī, wǒ xīwàng xià cì zài lái.", "This restaurant's fish and meat are both delicious; I hope to come again next time."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Weekend Plans",
        zh: "情景对话：周末安排",
        tip: "Discuss whether to shop online or go to the mall and eat out!",
        teacher: "Pairs decide on a meal and an activity for the weekend.",
        prompt: ["Your Turn", "我希望…… / 你经常在网上……吗？", "Wǒ xīwàng... / Nǐ jīngcháng zài wǎngshang... ma?", "I hope... / Do you often ... online?"],
        items: [
          ["今天天气怎么样？是晴天吗？", "Jīntiān tiānqì zěnmeyàng? Shì qíngtiān ma?", "How's the weather today? Is it sunny?", "A"],
          ["今天有点儿阴，不过我们还是去商场吧！", "Jīntiān yǒudiǎnr yīn, búguò wǒmen háishi qù shāngchǎng ba!", "It's a bit cloudy today, but let's still go to the mall!", "B"],
          ["好啊，晚上去那家新饭馆吃鱼，听说不错。", "Hǎo a, wǎnshang qù nà jiā xīn fànguǎn chī yú, tīngshuō búcuò.", "Sounds good! Let's eat fish at that new restaurant tonight—heard it's good.", "A"],
          ["太好了！我还有很多事情想告诉你呢。", "Tài hǎo le! Wǒ hái yǒu hěn duō shìqing xiǎng gàosu nǐ ne.", "Awesome! I still have lots of things I want to tell you.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk2-08",
    level: "hsk2",
    no: "08",
    title: "Time, Comparisons & Storytelling",
    zh: "时间、比较与连词表达",
    homework: ["comparisons", "connectors", "le-guo"],
    slides: [
      {
        kind: "intro",
        title: "Connecting Your Ideas",
        zh: "让表达更自然流利",
        tip: "Today's goal: compare things, talk about past experiences, and connect sentences with 'because', 'so', and 'although'.",
        teacher: "This is the capstone HSK 2 deck—focus on smooth, multi-clause speaking!",
        items: []
      },
      {
        kind: "vocab",
        title: "Childhood & Weeks",
        zh: "周、小时与从小",
        tip: "从小 (cóngxiǎo) = 'from small' = since childhood!",
        teacher: "Ask: 你从小喜欢什么？",
        items: [
          ["周 / 时", "zhōu / shí", "week / time, moment"],
          ["小时候", "xiǎoshíhou", "childhood"],
          ["从", "cóng", "from"],
          ["从小", "cóngxiǎo", "since childhood"]
        ]
      },
      {
        kind: "vocab",
        title: "Frequency & Speed",
        zh: "已经、经常与快慢",
        tip: "快要……了 (kuàiyào... le) = 'about to happen soon'!",
        teacher: "Contrast 已经 (already) vs 经常 (often) vs 有时 (sometimes).",
        items: [
          ["已经", "yǐjīng", "already"],
          ["经常 / 有时", "jīngcháng / yǒushí", "often / sometimes"],
          ["一会儿 / 快要", "yíhuìr / kuàiyào", "a moment / soon, almost"],
          ["快 / 慢", "kuài / màn", "fast / slow"]
        ]
      },
      {
        kind: "vocab",
        title: "Comparing & Grouping",
        zh: "比、最、每与一起",
        tip: "Comparison pattern: A 比 B + Adjective (今天比昨天热).",
        teacher: "Have students make one 比 sentence comparing two things in class.",
        items: [
          ["比 / 最", "bǐ / zuì", "than (compare) / most"],
          ["每", "měi", "every / each"],
          ["一起", "yìqǐ", "together"],
          ["这样 / 这么", "zhèyàng / zhème", "like this / so"]
        ]
      },
      {
        kind: "vocab",
        title: "Ongoing, Experience & Manner",
        zh: "着、过、正与那样",
        tip: "Verb + 过 (guo) = 'have done before'; Verb + 着 (zhe) = ongoing state ('wearing/holding').",
        teacher: "Give examples: 我去过中国 (I've been to China); 他笑着说 (He smiled while speaking).",
        items: [
          ["那样 / 那么", "nàyàng / nàme", "like that / so"],
          ["就 / 正", "jiù / zhèng", "just, then / right, exactly"],
          ["着", "zhe", "ongoing state particle"],
          ["过", "guo", "past experience particle"]
        ]
      },
      {
        kind: "vocab",
        title: "Because, So & Although",
        zh: "因为、所以、虽然、但是",
        tip: "In Mandarin, 因为……所以…… and 虽然……但是…… work as pairs!",
        teacher: "Remind students: English doesn't say 'Although... but...', but Mandarin DOES!",
        items: [
          ["因为", "yīnwèi", "because"],
          ["所以", "suǒyǐ", "so / therefore"],
          ["虽然", "suīrán", "although"],
          ["但 / 但是", "dàn / dànshì", "but / however"]
        ]
      },
      {
        kind: "vocab",
        title: "Choices, Reasons & Modifiers",
        zh: "还是、为什么、跟与别",
        tip: "别 (bié) = 'Don't...!'; 得 (after verb) & 地 (before verb) link actions and manner.",
        teacher: "Quick check: 跟 (with), 为什么 (why), 可能 (maybe), 面 (side/aspect).",
        items: [
          ["还是 / 为什么", "háishi / wèi shénme", "or (question) / why"],
          ["跟 / 别", "gēn / bié", "with / don't"],
          ["得 / 地", "de / de", "degree particle / adverb particle"],
          ["可能 / 面", "kěnéng / miàn", "possible, maybe / side, aspect"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Read all 3 multi-clause sentences smoothly without Pinyin on the second pass!",
        teacher: "Celebrate finishing all 200 HSK 2 words!",
        items: [
          ["虽然汉语有点儿难，但是他从小就非常喜欢学。", "Suīrán Hànyǔ yǒudiǎnr nán, dànshì tā cóngxiǎo jiù fēicháng xǐhuan xué.", "Although Chinese is a little hard, he has loved studying it since childhood."],
          ["因为今天比昨天冷，所以我跟朋友一起喝热茶。", "Yīnwèi jīntiān bǐ zuótiān lěng, suǒyǐ wǒ gēn péngyou yìqǐ hē rè chá.", "Because today is colder than yesterday, I'm drinking hot tea with a friend."],
          ["我去过北京两次，每次都玩得很高兴！", "Wǒ qù guo Běijīng liǎng cì, měi cì dōu wán de hěn gāoxìng!", "I've been to Beijing twice, and every time I had a great time!"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Sharing Experiences",
        zh: "情景对话：聊经历与习惯",
        tip: "Tell a partner about something you've done before using 过 and 因为……所以……!",
        teacher: "Have pairs interview each other for 2 minutes using 为什么, 去过, and 经常.",
        prompt: ["Your Turn", "你去过……吗？ / 因为……，所以我……", "Nǐ qù guo... ma? / Yīnwèi..., suǒyǐ wǒ...", "Have you been to...? / Because..., so I..."],
        items: [
          ["你去过中国吗？", "Nǐ qù guo Zhōngguó ma?", "Have you ever been to China?", "A"],
          ["去过！我小时候跟爸爸妈妈一起去过一次。", "Qù guo! Wǒ xiǎoshíhou gēn bàba māma yìqǐ qù guo yí cì.", "Yes! When I was a kid I went once with my mom and dad.", "B"],
          ["你觉得那儿怎么样？", "Nǐ juéde nàr zěnmeyàng?", "What did you think of it there?", "A"],
          ["虽然人很多，但是菜比这儿的好吃，所以我经常想再去！", "Suīrán rén hěn duō, dànshì cài bǐ zhèr de hǎochī, suǒyǐ wǒ jīngcháng xiǎng zài qù!", "Although there were many people, the food was better than here, so I often want to go again!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk3-01",
    level: "hsk3",
    no: "01",
    title: "People, Roles & Personality",
    zh: "人物、称呼与性格",
    homework: ["greetings"],
    slides: [
      {
        kind: "intro",
        title: "Describing People & Roles",
        zh: "认识更多的人",
        tip: "Today's goal: talk about family, colleagues, neighbors, and describe someone's personality and appearance.",
        teacher: "Keep each 4-word slide calm—have students connect each new word to someone they know!",
        items: []
      },
      {
        kind: "vocab",
        title: "Family & Relatives",
        zh: "家人与亲戚",
        tip: "阿姨 and 叔叔 are also used politely for any adult around your parents' age!",
        teacher: "Ask: 你有几个阿姨和叔叔？",
        items: [
          ["阿姨", "āyí", "aunt"],
          ["叔叔", "shūshu", "uncle"],
          ["爱人 / 夫妻 / 结婚", "àiren / fūqī / jiéhūn", "spouse / couple / marry"],
          ["姐妹", "jiěmèi", "sisters"]
        ]
      },
      {
        kind: "vocab",
        title: "Neighbors, Colleagues & Guests",
        zh: "邻居、同事与客人",
        tip: "同 (same) + 事 (work/matter) = 同事 (colleague), just like 同学 (classmate)!",
        teacher: "Highlight the pattern: 同 + 学 / 事.",
        items: [
          ["邻居", "línjū", "neighbor"],
          ["同事", "tóngshì", "colleague"],
          ["经理", "jīnglǐ", "manager"],
          ["客人", "kèrén", "guest"]
        ]
      },
      {
        kind: "vocab",
        title: "Age & Groups of People",
        zh: "大人、老人与男女",
        tip: "别人 (biérén) = other people; 咱们 (zánmen) = 'we' (including the listener!).",
        teacher: "Contrast 我们 (we, exclusive or inclusive) vs 咱们 (we, always includes you!).",
        items: [
          ["大人 / 老人", "dàren / lǎorén", "adult / elderly person"],
          ["男人 / 女人", "nánrén / nǚrén", "man / woman"],
          ["男生 / 女生", "nánshēng / nǚshēng", "boy student / girl student"],
          ["别人 / 别的 / 其他", "biérén / biéde / qítā", "other people / other"]
        ]
      },
      {
        kind: "vocab",
        title: "Roles & Travelers",
        zh: "职业与人物",
        tip: "员 (yuán) is a common suffix for people with a job or role: 运动员 (athlete).",
        teacher: "Point out 留学 (study abroad) + 生 = 留学生 (overseas student).",
        items: [
          ["画家 / 司机", "huàjiā / sījī", "painter / driver"],
          ["运动员", "yùndòngyuán", "athlete"],
          ["游客 / 病人", "yóukè / bìngrén", "tourist / patient"],
          ["留学生 / 名人 / 来自", "liúxuéshēng / míngrén / láizì", "overseas student / celebrity / come from"]
        ]
      },
      {
        kind: "vocab",
        title: "Appearance & Age",
        zh: "外貌与年龄",
        tip: "矮 (ǎi) is 'short' in height; 短 (duǎn) is 'short' in length!",
        teacher: "Contrast 胖 (pàng, chubby/fat) and 瘦 (shòu, slim/thin).",
        items: [
          ["矮 / 胖 / 瘦", "ǎi / pàng / shòu", "short (height) / fat / thin"],
          ["年轻 / 老", "niánqīng / lǎo", "young / old"],
          ["聪明 / 可爱", "cōngmíng / kě'ài", "smart / lovely, cute"],
          ["咱们", "zánmen", "we (inclusive)"]
        ]
      },
      {
        kind: "vocab",
        title: "Character & Qualities",
        zh: "性格与品质",
        tip: "认真 (rènzhēn) = serious/earnest; 热情 (rèqíng) = warm/enthusiastic.",
        teacher: "Ask students to pick two words that describe their best friend.",
        items: [
          ["热情 / 认真 / 帮助", "rèqíng / rènzhēn / bāngzhù", "enthusiastic / serious / help"],
          ["努力", "nǔlì", "hardworking / work hard"],
          ["有名 / 特别", "yǒumíng / tèbié", "famous / special"],
          ["一般 / 重要", "yìbān / zhòngyào", "ordinary / important"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Read smoothly—hide Pinyin on the second pass!",
        teacher: "Have pairs read aloud to each other.",
        items: [
          ["我的新邻居是一位很热情的阿姨，大家都喜欢她。", "Wǒ de xīn línjū shì yí wèi hěn rèqíng de āyí, dàjiā dōu xǐhuan tā.", "My new neighbor is a very warm auntie; everyone likes her."],
          ["这个年轻的留学生学习很认真，也非常努力。", "Zhège niánqīng de liúxuéshēng xuéxí hěn rènzhēn, yě fēicháng nǔlì.", "This young overseas student studies earnestly and works very hard."],
          ["咱们经理虽然工作忙，但是对同事特别好。", "Zánmen jīnglǐ suīrán gōngzuò máng, dànshì duì tóngshì tèbié hǎo.", "Although our manager is busy, he's especially good to colleagues."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Talking About Someone",
        zh: "情景对话：聊朋友与同事",
        tip: "Describe a friend, neighbor, or colleague using 2–3 new adjectives!",
        teacher: "Pairs take turns describing someone they admire.",
        prompt: ["Your Turn", "他/她是一个……的人。", "Tā shì yí ge... de rén.", "He/She is a ... person."],
        items: [
          ["你认识新来的那位留学生吗？", "Nǐ rènshi xīn lái de nà wèi liúxuéshēng ma?", "Do you know that new overseas student?", "A"],
          ["认识！她很聪明，也很热情，还是一名运动员呢！", "Rènshi! Tā hěn cōngmíng, yě hěn rèqíng, hái shì yì míng yùndòngyuán ne!", "Yes! She's smart, warm, and even an athlete!", "B"],
          ["真的吗？难怪大家都想跟她做朋友。", "Zhēn de ma? Nánguài dàjiā dōu xiǎng gēn tā zuò péngyou.", "Really? No wonder everyone wants to be friends with her.", "A"],
          ["咱们周末请她和邻居一起来家里做客吧！", "Zánmen zhōumò qǐng tā hé línjū yìqǐ lái jiā lǐ zuòkè ba!", "Let's invite her and our neighbor over as guests this weekend!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk3-02",
    level: "hsk3",
    no: "02",
    title: "School, Study & Language",
    zh: "校园、学习与语言",
    homework: ["characters"],
    slides: [
      {
        kind: "intro",
        title: "Campus & Study Habits",
        zh: "校园生活与学习方法",
        tip: "Today's goal: talk about school subjects, taking notes, reviewing lessons, and improving your language level.",
        teacher: "Encourage students to use 复习 (review), 练习 (practice), and 提高 (improve)!",
        items: []
      },
      {
        kind: "vocab",
        title: "Campus & People",
        zh: "校园、年级与校长",
        tip: "长 (zhǎng) as a suffix means 'head/chief': 校长 = school principal!",
        teacher: "Review school progression: 小学 → 初中 → 高中 → 大学.",
        items: [
          ["班级 / 年级", "bānjí / niánjí", "class / grade"],
          ["初中 / 校园", "chūzhōng / xiàoyuán", "junior high / campus"],
          ["校长", "xiàozhǎng", "principal / headmaster"],
          ["图书馆", "túshūguǎn", "library"]
        ]
      },
      {
        kind: "vocab",
        title: "Books & Study Tools",
        zh: "课本、笔记与词典",
        tip: "黑板 (blackboard), 铅笔 (pencil), 词典/字典 (dictionary).",
        teacher: "Ask: 你用纸质词典还是手机查词？",
        items: [
          ["黑板 / 铅笔", "hēibǎn / qiānbǐ", "blackboard / pencil"],
          ["课本 / 课文", "kèběn / kèwén", "textbook / lesson text"],
          ["笔记 / 笔记本", "bǐjì / bǐjìběn", "notes / notebook"],
          ["词典 / 字典", "cídiǎn / zìdiǎn", "dictionary"]
        ]
      },
      {
        kind: "vocab",
        title: "Homework & Practice",
        zh: "作业、复习与成绩",
        tip: "复习 = review old material; 练习 = practice!",
        teacher: "Ask: 你每天复习多长时间？",
        items: [
          ["作业 / 成绩", "zuòyè / chéngjì", "homework / grade, score"],
          ["复习 / 练习 / 练", "fùxí / liànxí / liàn", "review / practice"],
          ["水平", "shuǐpíng", "level / standard"],
          ["难题 / 名单", "nántí / míngdān", "hard problem / name list"]
        ]
      },
      {
        kind: "vocab",
        title: "Subjects & Languages",
        zh: "科目与外语",
        tip: "文化 (culture), 历史 (history), 数学 (math), 体育 (PE).",
        teacher: "Ask: 你最喜欢什么课？体育还是历史？",
        items: [
          ["数学 / 历史", "shùxué / lìshǐ", "math / history"],
          ["体育 / 文化", "tǐyù / wénhuà", "PE / culture"],
          ["外语 / 语言", "wàiyǔ / yǔyán", "foreign language / language"],
          ["留学 / 学期 / 机会", "liúxué / xuéqī / jīhuì", "study abroad / semester / opportunity"]
        ]
      },
      {
        kind: "vocab",
        title: "Sentences, Pages & Dialogue",
        zh: "句、段、页与讲",
        tip: "Counters for reading: 一节课 (1 class), 一句话 (1 sentence), 一段话 (1 paragraph), 一页 (1 page).",
        teacher: "Practice: 请打开课本第十页，读第一段！",
        items: [
          ["放学", "fàngxué", "school is over"],
          ["节 / 句 / 句子", "jié / jù / jùzi", "MW: class / sentence"],
          ["段 / 页", "duàn / yè", "paragraph / page"],
          ["讲 / 回答 / 对话", "jiǎng / huídá / duìhuà", "speak / answer / dialogue"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Notice how 节, 页, and 段 organize a textbook!",
        teacher: "Read aloud together, then hide Pinyin.",
        items: [
          ["放学以后，我常去图书馆复习课文、写作业。", "Fàngxué yǐhòu, wǒ cháng qù túshūguǎn fùxí kèwén, xiě zuòyè.", "After school, I often go to the library to review texts and do homework."],
          ["遇到不懂的句子，我就用词典查一下，记在笔记本上。", "Yùdào bù dǒng de jùzi, wǒ jiù yòng cídiǎn chá yíxià, jì zài bǐjìběn shàng.", "When I meet a sentence I don't get, I check a dictionary and write it in my notebook."],
          ["多练习对话，你的外语水平一定会提高！", "Duō liànxí duìhuà, nǐ de wàiyǔ shuǐpíng yídìng huì tígāo!", "Practice dialogues more and your foreign language level will definitely improve!"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Study Tips",
        zh: "情景对话：学习方法",
        tip: "Share one study habit that helps you learn Mandarin.",
        teacher: "Pairs ask each other how they review new words.",
        prompt: ["Your Turn", "你每天怎么复习……？ / 我觉得多……很有用。", "Nǐ měitiān zěnme fùxí...? / Wǒ juéde duō... hěn yǒuyòng.", "How do you review...? / I think doing more ... is useful."],
        items: [
          ["这学期的数学和历史作业好多啊！", "Zhè xuéqī de shùxué hé lìshǐ zuòyè hǎo duō a!", "There's so much math and history homework this semester!", "A"],
          ["是啊，不过你笔记本上的笔记写得很清楚。", "Shì a, búguò nǐ bǐjìběn shàng de bǐjì xiě de hěn qīngchu.", "Yeah, though the notes in your notebook are written really clearly.", "B"],
          ["谢谢！放学后我们去图书馆一起复习吧。", "Xièxie! Fàngxué hòu wǒmen qù túshūguǎn yìqǐ fùxí ba.", "Thanks! Let's go to the library after school to review together.", "A"],
          ["好啊，有难题我们还能一起讨论、回答！", "Hǎo a, yǒu nántí wǒmen hái néng yìqǐ tǎolùn, huídá!", "Sounds good—if there are hard problems we can solve them together!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk3-03",
    level: "hsk3",
    no: "03",
    title: "Home, Clothes & Everyday Items",
    zh: "居家、衣物与生活用品",
    homework: ["daily-routine"],
    slides: [
      {
        kind: "intro",
        title: "Around the House",
        zh: "家、衣物与日常用品",
        tip: "Today's goal: talk about rooms, appliances, chores, clothes, and everyday objects.",
        teacher: "Group items visually: rooms → appliances → chores → clothes → tableware.",
        items: []
      },
      {
        kind: "vocab",
        title: "Houses & Spaces",
        zh: "房子、小区与办公室",
        tip: "小区 (xiǎoqū) is a residential apartment complex/community—very common in China!",
        teacher: "Ask: 你住的小区安静吗？",
        items: [
          ["房子 / 屋子 / 室", "fángzi / wūzi / shì", "house / room / room"],
          ["办公室 / 卫生间", "bàngōngshì / wèishēngjiān", "office / restroom"],
          ["小区 / 宾馆", "xiǎoqū / bīnguǎn", "residential area / hotel"],
          ["搬 / 搬家", "bān / bānjiā", "to move / move house"]
        ]
      },
      {
        kind: "vocab",
        title: "Furniture & Appliances",
        zh: "沙发、空调与冰箱",
        tip: "电 (electricity) + 梯 (ladder) = 电梯 (elevator)! 冰 (ice) + 箱 (box) = 冰箱 (fridge)!",
        teacher: "Have students guess the literal meaning of 冰箱 and 洗衣机.",
        items: [
          ["沙发 / 灯", "shāfā / dēng", "sofa / lamp, light"],
          ["空调 / 冰箱", "kōngtiáo / bīngxiāng", "AC / refrigerator"],
          ["洗衣机", "xǐyījī", "washing machine"],
          ["电梯 / 楼梯", "diàntī / lóutī", "elevator / stairs"]
        ]
      },
      {
        kind: "vocab",
        title: "Cleaning & Hygiene",
        zh: "打扫、干净与刷牙",
        tip: "打扫 (sweep/clean) vs 扫 (sweep); 洗澡 (take a shower/bath); 刷牙 (brush teeth).",
        teacher: "Mime 刷牙 and 打扫房间.",
        items: [
          ["打扫 / 扫", "dǎsǎo / sǎo", "to clean / to sweep"],
          ["干净 / 脏", "gānjìng / zāng", "clean / dirty"],
          ["洗澡", "xǐzǎo", "to take a bath/shower"],
          ["刷 / 牙 / 牙刷", "shuā / yá / yáshuā", "to brush / tooth / toothbrush"]
        ]
      },
      {
        kind: "vocab",
        title: "Clothes & Weather Gear",
        zh: "衣服与伞",
        tip: "短裤 = short pants (shorts); 大衣 = big coat (overcoat); 雨衣 = rain-coat!",
        teacher: "Note: 一双鞋 (a pair of shoes), 一把伞 (an umbrella).",
        items: [
          ["衬衫 / 上衣", "chènshān / shàngyī", "shirt / jacket, top"],
          ["大衣 / 短裤 / 裙子", "dàyī / duǎnkù / qúnzi", "coat / shorts / skirt"],
          ["鞋 / 黄色 / 蓝", "xié / huángsè / lán", "shoe / yellow / blue"],
          ["雨衣 / 伞", "yǔyī / sǎn", "raincoat / umbrella"]
        ]
      },
      {
        kind: "vocab",
        title: "Tableware & Containers",
        zh: "餐具与物品",
        tip: "All ending in 子 (zi): 盘子, 勺子, 筷子, 瓶子, 箱子!",
        teacher: "Practice: 一双筷子, 一个碗, 一瓶水.",
        items: [
          ["碗 / 盘子", "wǎn / pánzi", "bowl / plate"],
          ["勺子 / 筷子", "sháozi / kuàizi", "spoon / chopsticks"],
          ["瓶子 / 箱子", "píngzi / xiāngzi", "bottle / box, suitcase"],
          ["纸 / 报纸 / 旧", "zhǐ / bàozhǐ / jiù", "paper / newspaper / old (things)"]
        ]
      },
      {
        kind: "vocab",
        title: "Cards & Devices",
        zh: "卡与电子设备",
        tip: "电子书 (electronic-book = e-book); 耳机 (ear-machine = earphones).",
        teacher: "Ask: 你出门带信用卡还是银行卡？",
        items: [
          ["卡 / 银行卡 / 信用卡", "kǎ / yínhángkǎ / xìnyòngkǎ", "card / bank card / credit card"],
          ["耳机", "ěrjī", "earphones"],
          ["相机", "xiàngjī", "camera"],
          ["电子书", "diànzǐshū", "e-book"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud together and check comprehension.",
        items: [
          ["我们刚搬家，新小区很安静，屋子里有空调和冰箱。", "Wǒmen gāng bānjiā, xīn xiǎoqū hěn ānjìng, wūzi lǐ yǒu kōngtiáo hé bīngxiāng.", "We just moved; the new community is quiet and the room has AC and a fridge."],
          ["我把房间打扫得很干净，盘子和碗也洗好了。", "Wǒ bǎ fángjiān dǎsǎo de hěn gānjìng, pánzi hé wǎn yě xǐ hǎo le.", "I cleaned the room spotless, and washed the plates and bowls too."],
          ["外面下雨了，记得带伞，穿一件大衣再出门。", "Wàimiàn xià yǔ le, jìde dài sǎn, chuān yí jiàn dàyī zài chūmén.", "It's raining outside—remember to bring an umbrella and wear a coat before leaving."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Moving & Packing",
        zh: "情景对话：搬家与整理",
        tip: "Talk about your room or what you pack in your bag/suitcase!",
        teacher: "Pairs ask each other what's in their room or travel suitcase.",
        prompt: ["Your Turn", "你房间里有什么？ / 出门别忘了带……", "Nǐ fángjiān lǐ yǒu shénme? / Chūmén bié wàng le dài...", "What's in your room? / Don't forget to bring..."],
        items: [
          ["你的新房子真干净！刚打扫过吗？", "Nǐ de xīn fángzi zhēn gānjìng! Gāng dǎsǎo guo ma?", "Your new house is so clean! Did you just clean it?", "A"],
          ["对啊，昨天刚搬完家，洗衣机和冰箱都放好了。", "Duì a, zuótiān gāng bān wán jiā, xǐyījī hé bīngxiāng dōu fàng hǎo le.", "Yes! Just finished moving yesterday—washing machine and fridge are all set.", "B"],
          ["这件衬衫和那条裙子放哪个箱子里？", "Zhè jiàn chènshān hé nà tiáo qúnzi fàng nǎge xiāngzi lǐ?", "Which suitcase do this shirt and skirt go in?", "A"],
          ["放旁边那个大箱子吧，对了，别忘了拿你的牙刷和耳机！", "Fàng pángbiān nàge dà xiāngzi ba, duìle, bié wàng le ná nǐ de yáshuā hé ěrjī!", "Put them in that big suitcase beside you—oh, don't forget your toothbrush and earphones!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk3-04",
    level: "hsk3",
    no: "04",
    title: "Food, Drinks & Dining Out",
    zh: "饮食、菜单与请客",
    homework: ["food-drink"],
    slides: [
      {
        kind: "intro",
        title: "Ordering & Enjoying Food",
        zh: "餐厅点菜与味道",
        tip: "Today's goal: read a menu, describe hunger/fullness and flavors, order takeout, and treat a friend.",
        teacher: "Review 买/卖 vs 外卖 (wàimài, food delivery/takeout).",
        items: []
      },
      {
        kind: "vocab",
        title: "Hunger, Fullness & Taste",
        zh: "饿、饱、渴与尝",
        tip: "吃饱了 (I'm full!); 尝一尝 (have a taste!).",
        teacher: "Ask: 你现在饿不饿？口渴吗？",
        items: [
          ["饿 / 饱", "è / bǎo", "hungry / full"],
          ["渴", "kě", "thirsty"],
          ["尝", "cháng", "to taste"],
          ["甜 / 新鲜", "tián / xīnxiān", "sweet / fresh"]
        ]
      },
      {
        kind: "vocab",
        title: "Snacks & Dishes",
        zh: "菜单、鸡、蛋糕与糖",
        tip: "方便 (convenient) + 面 (noodles) = 方便面 (instant noodles)!",
        teacher: "Ask: 你喜欢吃冰激凌还是蛋糕？",
        items: [
          ["菜单 / 鸡", "càidān / jī", "menu / chicken"],
          ["方便面", "fāngbiànmiàn", "instant noodles"],
          ["蛋糕 / 糖", "dàngāo / táng", "cake / candy, sugar"],
          ["冰 / 冰激凌", "bīng / bīngjīlíng", "ice / ice cream"]
        ]
      },
      {
        kind: "vocab",
        title: "Drinks & Hospitality",
        zh: "饮料、外卖与请客",
        tip: "请客 (qǐngkè) = treat someone; 做客 (zuòkè) = be a guest!",
        teacher: "Practice: 今天我请客！ (My treat today!)",
        items: [
          ["饮料 / 矿泉水", "yǐnliào / kuàngquánshuǐ", "beverage / mineral water"],
          ["酒 / 啤酒", "jiǔ / píjiǔ", "alcohol / beer"],
          ["外卖", "wàimài", "takeout / delivery"],
          ["请客 / 做客 / 满意", "qǐngkè / zuòkè / mǎnyì", "treat / be a guest / satisfied"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Read smoothly—hide Pinyin on the second pass!",
        teacher: "Have students read aloud and check new food words.",
        items: [
          ["我饿了，也渴了，先点个外卖，再喝瓶矿泉水。", "Wǒ è le, yě kě le, xiān diǎn ge wàimài, zài hē píng kuàngquánshuǐ.", "I'm hungry and thirsty—I'll order takeout first and drink a bottle of mineral water."],
          ["服务员，请给我看一下菜单，我们想尝尝这里的菜。", "Fúwùyuán, qǐng gěi wǒ kàn yíxià càidān, wǒmen xiǎng chángchang zhèlǐ de cài.", "Waiter, please show me the menu; we'd like to taste the dishes here."],
          ["蛋糕很甜，水果也很新鲜，大家吃得很饱，非常满意！", "Dàngāo hěn tián, shuǐguǒ yě hěn xīnxiān, dàjiā chī de hěn bǎo, fēicháng mǎnyì!", "The cake is sweet and the fruit is fresh; everyone ate full and is very satisfied!"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Treating a Friend",
        zh: "情景对话：餐厅点菜",
        tip: "Roleplay ordering from a menu and offering to treat your partner!",
        teacher: "Pairs practice offering food/drinks and reacting politely.",
        prompt: ["Your Turn", "今天我请客！ / 你想喝点儿什么饮料？", "Jīntiān wǒ qǐngkè! / Nǐ xiǎng hē diǎnr shénme yǐnliào?", "My treat today! / What drink would you like?"],
        items: [
          ["欢迎光临！这是菜单，请随便看。", "Huānyíng guānglín! Zhè shì càidān, qǐng suíbiàn kàn.", "Welcome! Here's the menu, take your time.", "A"],
          ["今天我请客！你饿了吗？想吃什么？", "Jīntiān wǒ qǐngkè! Nǐ è le ma? Xiǎng chī shénme?", "My treat today! Are you hungry? What would you like?", "B"],
          ["太好了！我要一份鸡肉，再来一碗面和一瓶冰饮料。", "Tài hǎo le! Wǒ yào yí fèn jīròu, zài lái yì wǎn miàn hé yì píng bīng yǐnliào.", "Awesome! I'd like a chicken dish, a bowl of noodles, and an iced drink.", "A"],
          ["好，我还点了蛋糕和冰激凌，一定要吃饱！", "Hǎo, wǒ hái diǎn le dàngāo hé bīngjīlíng, yídìng yào chī bǎo!", "Great, I also ordered cake and ice cream—make sure you eat until full!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk3-05",
    level: "hsk3",
    no: "05",
    title: "City, Travel & Directions",
    zh: "城市、出行与东南西北",
    homework: ["directions"],
    slides: [
      {
        kind: "intro",
        title: "Navigating Cities & Compass",
        zh: "城市交通与方向",
        tip: "Today's goal: navigate streets and traffic lights, catch high-speed trains, and use compass directions.",
        teacher: "Note: Chinese compass order is 东-南-西-北 (East-South-West-North) and combines as 东北, 东南, 西北, 西南!",
        items: []
      },
      {
        kind: "vocab",
        title: "Cities, Maps & Passports",
        zh: "城市、地图与护照",
        tip: "地点 (specific location/spot) vs 地方 (general place/area).",
        teacher: "Ask: 出国旅游一定要带什么？(护照和行李!)",
        items: [
          ["城市 / 市 / 国家", "chéngshì / shì / guójiā", "city / city / country"],
          ["外地 / 地方 / 地点", "wàidì / dìfang / dìdiǎn", "out of town / place / location"],
          ["地图", "dìtú", "map"],
          ["护照 / 行李", "hùzhào / xíngli", "passport / luggage"]
        ]
      },
      {
        kind: "vocab",
        title: "Trains, Boats & Departure",
        zh: "高铁、船与出发",
        tip: "高铁 (gāotiě) = high-speed rail; 晚点 = delayed/late (for trains/flights).",
        teacher: "Point out the measure word for vehicles: 一辆汽车, 一辆自行车.",
        items: [
          ["出发 / 起飞", "chūfā / qǐfēi", "set out / take off"],
          ["高铁 / 船", "gāotiě / chuán", "high-speed rail / boat"],
          ["汽车 / 自行车 / 辆", "qìchē / zìxíngchē / liàng", "car / bicycle / MW: vehicles"],
          ["晚点 / 检票 / 接", "wǎndiǎn / jiǎnpiào / jiē", "delayed / check ticket / pick up"]
        ]
      },
      {
        kind: "vocab",
        title: "Compass Directions",
        zh: "东南西北",
        tip: "Chinese puts East/West BEFORE North/South: 东北 (NE), 东南 (SE), 西北 (NW), 西南 (SW)!",
        teacher: "Draw a quick compass on the board and elicit all 8 directions.",
        items: [
          ["东 / 东方", "dōng / dōngfāng", "east / the East"],
          ["南 / 南方", "nán / nánfāng", "south / the South"],
          ["西 / 西方", "xī / xīfāng", "west / the West"],
          ["北 / 北方", "běi / běifāng", "north / the North"]
        ]
      },
      {
        kind: "vocab",
        title: "Compound Directions & Streets",
        zh: "东北、马路与红绿灯",
        tip: "红绿灯 = red-green light (traffic light); 路口 = intersection.",
        teacher: "Practice: 在前面那个路口往东拐！",
        items: [
          ["东北 / 东南 / 西北 / 西南", "dōngběi / dōngnán / xīběi / xīnán", "NE / SE / NW / SW"],
          ["方向 / 街 / 马路", "fāngxiàng / jiē / mǎlù", "direction / street / road"],
          ["路边 / 路口", "lùbiān / lùkǒu", "roadside / intersection"],
          ["红绿灯 / 附近", "hóng-lǜdēng / fùjìn", "traffic light / nearby"]
        ]
      },
      {
        kind: "vocab",
        title: "Position & Movement",
        zh: "中间、向与离开",
        tip: "一直走 = go straight ahead! 到处 = everywhere.",
        teacher: "Contrast 经过 (pass by) vs 离开 (leave).",
        items: [
          ["中 / 中间", "zhōng / zhōngjiān", "middle / between"],
          ["面前 / 身边", "miànqián / shēnbiān", "in front of / by one's side"],
          ["离开 / 经过 / 向", "líkāi / jīngguò / xiàng", "leave / pass / toward"],
          ["一直 / 到处 / 过去", "yìzhí / dàochù / guòqù", "straight, always / everywhere / past"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Notice 一直往前走 and 红绿灯!",
        teacher: "Read aloud together, then hide Pinyin.",
        items: [
          ["我们明天坐高铁出发，我带好护照和行李去接你。", "Wǒmen míngtiān zuò gāotiě chūfā, wǒ dài hǎo hùzhào hé xíngli qù jiē nǐ.", "We set out by high-speed rail tomorrow; I'll bring my passport and luggage and pick you up."],
          ["沿着这条马路一直向东走，经过两个红绿灯就到了。", "Yánzhe zhè tiáo mǎlù yìzhí xiàng dōng zǒu, jīngguò liǎng ge hóng-lǜdēng jiù dào le.", "Go straight east along this road; pass two traffic lights and you're there."],
          ["北方冬天很冷，南方比较暖和，东西南北风景都不同。", "Běifāng dōngtiān hěn lěng, nánfāng bǐjiào nuǎnhuo, dōng xī nán běi fēngjǐng dōu bù tóng.", "The north is cold in winter, the south is milder; scenery differs in every direction."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Trip & Directions",
        zh: "情景对话：出行与指路",
        tip: "Give directions using 一直走, 红绿灯, and 路口!",
        teacher: "Pairs practice guiding each other to a landmark.",
        prompt: ["Your Turn", "一直往……走，经过红绿灯……", "Yìzhí wǎng... zǒu, jīngguò hóng-lǜdēng...", "Go straight toward..., pass the traffic light..."],
        items: [
          ["你这次去哪个城市旅游？", "Nǐ zhè cì qù nǎge chéngshì lǚyóu?", "Which city are you traveling to this time?", "A"],
          ["我去北方！高铁没晚点，我们马上检票。", "Wǒ qù běifāng! Gāotiě méi wǎndiǎn, wǒmen mǎshàng jiǎnpiào.", "I'm going north! The high-speed train isn't delayed; we're boarding soon.", "B"],
          ["那儿的宾馆离车站远吗？", "Nàr de bīnguǎn lí chēzhàn yuǎn ma?", "Is the hotel there far from the station?", "A"],
          ["不远，看地图，出站一直向北走，在路口旁边！", "Bù yuǎn, kàn dìtú, chūzhàn yìzhí xiàng běi zǒu, zài lùkǒu pángbiān!", "Not far—look at the map: exit the station, go straight north, right by the intersection!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk3-06",
    level: "hsk3",
    no: "06",
    title: "Nature, Seasons & Animals",
    zh: "自然、四季与动物",
    homework: ["tricky-sounds"],
    slides: [
      {
        kind: "intro",
        title: "Seasons, Outdoors & Wildlife",
        zh: "四季变化与大自然",
        tip: "Today's goal: talk about the four seasons, outdoor scenery, fruit, and animals.",
        teacher: "Review 天气 words alongside 春天, 夏天, 秋天, 冬天.",
        items: []
      },
      {
        kind: "vocab",
        title: "World & Environment",
        zh: "世界与环境",
        tip: "环境 (huánjìng) = environment / surroundings.",
        teacher: "Ask: 你觉得这里环境怎么样？",
        items: [
          ["世界 / 环境", "shìjiè / huánjìng", "world / environment"],
          ["太阳 / 月亮", "tàiyáng / yuèliang", "sun / moon"],
          ["风 / 刮", "fēng / guā", "wind / to blow (wind)"],
          ["凉快", "liángkuai", "cool (pleasant)"]
        ]
      },
      {
        kind: "vocab",
        title: "The Four Seasons",
        zh: "春夏秋冬",
        tip: "四季 = four seasons; 季 / 季节 = season.",
        teacher: "Ask: 你最喜欢哪个季节？为什么？",
        items: [
          ["季 / 季节 / 四季", "jì / jìjié / sìjì", "season / four seasons"],
          ["春天 / 夏天", "chūntiān / xiàtiān", "spring / summer"],
          ["秋天 / 冬天", "qiūtiān / dōngtiān", "autumn / winter"],
          ["开花", "kāihuā", "to bloom"]
        ]
      },
      {
        kind: "vocab",
        title: "Parks, Mountains & Water",
        zh: "公园、山与海",
        tip: "爬山 = climb a mountain (hiking)!",
        teacher: "Ask: 你喜欢去爬山还是去海边？",
        items: [
          ["公园 / 花园 / 园", "gōngyuán / huāyuán / yuán", "park / garden"],
          ["草 / 草地 / 树", "cǎo / cǎodì / shù", "grass / lawn / tree"],
          ["山 / 爬", "shān / pá", "mountain / to climb"],
          ["河 / 海 / 地", "hé / hǎi / dì", "river / sea / ground, earth"]
        ]
      },
      {
        kind: "vocab",
        title: "Animals & Fruit",
        zh: "动物与水果",
        tip: "养 (yǎng) = raise/keep (a pet or animal): 我家养了一只猫.",
        teacher: "Point out 大熊猫 (giant panda) literally means 'big bear-cat'!",
        items: [
          ["动物 / 动物园", "dòngwù / dòngwùyuán", "animal / zoo"],
          ["大熊猫", "dàxióngmāo", "giant panda"],
          ["马 / 牛 / 羊", "mǎ / niú / yáng", "horse / cow / sheep"],
          ["养 / 西瓜 / 香蕉", "yǎng / xīguā / xiāngjiāo", "raise / watermelon / banana"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students read aloud and describe their favorite season.",
        items: [
          ["春天花园里开花了，草地绿了，环境真好！", "Chūntiān huāyuán lǐ kāihuā le, cǎodì lǜ le, huánjìng zhēn hǎo!", "In spring the garden blooms, the grass turns green—what a lovely environment!"],
          ["秋天天气很凉快，我们常去爬山，看红叶。", "Qiūtiān tiānqì hěn liángkuai, wǒmen cháng qù páshān, kàn hóngyè.", "Autumn weather is cool; we often go hiking to see red leaves."],
          ["动物园里有很多可爱的动物，我最喜欢看大熊猫。", "Dòngwùyuán lǐ yǒu hěn duō kě'ài de dòngwù, wǒ zuì xǐhuan kàn dàxióngmāo.", "There are many cute animals in the zoo; I like watching giant pandas most."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Favorite Season",
        zh: "情景对话：四季与出游",
        tip: "Ask a partner which season they prefer and what they like doing outdoors.",
        teacher: "Pairs chat for 90 seconds about seasons and outdoor activities.",
        prompt: ["Your Turn", "你最喜欢哪个季节？ / 我喜欢在……去……", "Nǐ zuì xǐhuan nǎge jìjié? / Wǒ xǐhuan zài... qù...", "Which season do you like most? / In..., I like going to..."],
        items: [
          ["这四个季节里，你最喜欢哪个？", "Zhè sì ge jìjié lǐ, nǐ zuì xǐhuan nǎge?", "Out of the four seasons, which do you like most?", "A"],
          ["我最喜欢秋天！不冷也不热，风吹着很凉快。", "Wǒ zuì xǐhuan qiūtiān! Bù lěng yě bú rè, fēng chuī zhe hěn liángkuai.", "I like autumn most! Not cold or hot, and the breeze is cool.", "B"],
          ["周末天气好，我们去公园还是去爬山？", "Zhōumò tiānqì hǎo, wǒmen qù gōngyuán háishi qù páshān?", "The weather is nice this weekend—go to the park or go hiking?", "A"],
          ["去公园吧！我们带上西瓜和香蕉，坐在草地上晒太阳。", "Qù gōngyuán ba! Wǒmen dài shàng xīguā hé xiāngjiāo, zuò zài cǎodì shàng shài tàiyáng.", "Let's go to the park! We'll bring watermelon and bananas and sit on the grass in the sun.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk3-07",
    level: "hsk3",
    no: "07",
    title: "Health, Body & Feelings",
    zh: "健康、身体与情绪",
    homework: ["daily-routine"],
    slides: [
      {
        kind: "intro",
        title: "Body, Health & Emotions",
        zh: "关心健康与心情",
        tip: "Today's goal: talk about staying healthy, visiting a doctor, and expressing feelings like worry, relief, or anger.",
        teacher: "Highlight the 心 (heart) radical in 担心, 放心, 关心, 心里, 开心!",
        items: []
      },
      {
        kind: "vocab",
        title: "Health & Medical Care",
        zh: "健康、发烧与出院",
        tip: "住院 = stay in hospital; 出院 = be discharged from hospital!",
        teacher: "Practice: 多锻炼身体才健康！",
        items: [
          ["健康 / 锻炼", "jiànkāng / duànliàn", "healthy / to exercise"],
          ["感冒 / 发烧", "gǎnmào / fāshāo", "catch a cold / have a fever"],
          ["检查 / 照顾", "jiǎnchá / zhàogù", "to check / take care of"],
          ["住院 / 出院", "zhùyuàn / chūyuàn", "hospitalized / discharged"]
        ]
      },
      {
        kind: "vocab",
        title: "Face, Body & Voice",
        zh: "脸、腿、脚与声音",
        tip: "Credit: Hanyu Zhou for 脚 (foot)! 声 (sound/voice) + 音 = 声音 (sound).",
        teacher: "Point out 头发 (hair), 耳朵 (ears), 嘴 (mouth), 腿 (legs), 脚 (feet).",
        items: [
          ["脸 / 头发", "liǎn / tóufa", "face / hair"],
          ["耳朵 / 嘴", "ěrduo / zuǐ", "ear / mouth"],
          ["腿 / 脚 (Credit: Hanyu Zhou)", "tuǐ / jiǎo", "leg / foot"],
          ["声 / 声音", "shēng / shēngyīn", "sound / voice"]
        ]
      },
      {
        kind: "vocab",
        title: "Emotions & Peace of Mind",
        zh: "开心、担心与放心",
        tip: "担心 (worry) vs 放心 (feel at ease / don't worry!).",
        teacher: "Model: 别担心，你放心吧！",
        items: [
          ["开心 / 难过", "kāixīn / nánguò", "happy / sad"],
          ["担心 / 放心", "dānxīn / fàngxīn", "to worry / feel at ease"],
          ["害怕 / 怕", "hàipà / pà", "to be afraid / fear"],
          ["心里", "xīnlǐ", "in one's heart / mind"]
        ]
      },
      {
        kind: "vocab",
        title: "Urgency, Anger & Care",
        zh: "着急、生气与小心",
        tip: "生气 (get angry) is a separable verb: 生我的气 (angry at me), 别生气!",
        teacher: "Practice: 别着急，慢慢来！路上小心！",
        items: [
          ["着急 / 急", "zháojí / jí", "anxious / urgent"],
          ["生气", "shēngqì", "to get angry"],
          ["哭 / 感到", "kū / gǎndào", "to cry / to feel"],
          ["小心", "xiǎoxīn", "be careful"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students read aloud and identify all the 心-radical words.",
        items: [
          ["他昨天感冒发烧了，去医院检查了一下，不用住院。", "Tā zuótiān gǎnmào fāshāo le, qù yīyuàn jiǎnchá le yíxià, búyòng zhùyuàn.", "He caught a cold with a fever yesterday, got checked at the hospital, and didn't need to stay."],
          ["妈妈在医院照顾爷爷，爷爷下周就可以出院了，大家很开心！", "Māma zài yīyuàn zhàogù yéye, yéye xià zhōu jiù kěyǐ chūyuàn le, dàjiā hěn kāixīn!", "Mom is taking care of Grandpa at the hospital; he can leave next week—everyone is so happy!"],
          ["别着急，也别难过，心里有事就说出来，我们都很关心你。", "Bié zháojí, yě bié nánguò, xīnlǐ yǒu shì jiù shuō chūlái, wǒmen dōu hěn guānxīn nǐ.", "Don't be anxious or sad—if something's on your mind, say it; we all care about you."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Checking In",
        zh: "情景对话：安慰与关心",
        tip: "Reassure a friend who is worried or unwell!",
        teacher: "Pairs practice using 别担心, 放心吧, and 多锻炼.",
        prompt: ["Your Turn", "别担心，…… / 身体好点儿了吗？", "Bié dānxīn,... / Shēntǐ hǎo diǎnr le ma?", "Don't worry,... / Are you feeling better?"],
        items: [
          ["听说你前天感冒了，今天好点儿了吗？", "Tīngshuō nǐ qiántiān gǎnmào le, jīntiān hǎo diǎnr le ma?", "I heard you caught a cold the day before yesterday—feeling better today?", "A"],
          ["好多了，不发烧了，就是腿还有点儿累。", "Hǎo duō le, bù fāshāo le, jiùshì tuǐ hái yǒudiǎnr lèi.", "Much better, no more fever—just my legs are still a bit tired.", "B"],
          ["别着急上班，在家多休息，好好照顾自己。", "Bié zháojí shàngbān, zài jiā duō xiūxi, hǎohǎo zhàogù zìjǐ.", "Don't rush to work; rest more at home and take good care of yourself.", "A"],
          ["放心吧，等我健康了就和你一起去锻炼！", "Fàngxīn ba, děng wǒ jiànkāng le jiù gēn nǐ yìqǐ qù duànliàn!", "Don't worry—once I'm healthy, I'll go work out with you!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk3-08",
    level: "hsk3",
    no: "08",
    title: "Sports, Hobbies & Festivals",
    zh: "体育、娱乐与节日",
    homework: ["idioms"],
    slides: [
      {
        kind: "intro",
        title: "Games, Music & Celebrations",
        zh: "比赛、兴趣与假期",
        tip: "Today's goal: talk about sports matches, music, photos, holidays, and what you're interested in.",
        teacher: "Highlight 对……感兴趣 ('be interested in...')—one of the most useful HSK 3 patterns!",
        items: []
      },
      {
        kind: "vocab",
        title: "Sports Meet & Matches",
        zh: "比赛、羽毛球与网球",
        tip: "网 (net) + 球 = 网球 (tennis)! 羽毛 (feather) + 球 = 羽毛球 (badminton)!",
        teacher: "Ask: 你会打羽毛球还是网球？",
        items: [
          ["体育馆 / 球场", "tǐyùguǎn / qiúchǎng", "gymnasium / sports field"],
          ["运动会 / 比赛", "yùndònghuì / bǐsài", "sports meet / match"],
          ["得分 / 跳 / 骑", "défēn / tiào / qí", "to score / jump / ride"],
          ["羽毛球 / 网球", "yǔmáoqiú / wǎngqiú", "badminton / tennis"]
        ]
      },
      {
        kind: "vocab",
        title: "Music, Shows & Stories",
        zh: "音乐、节目与故事",
        tip: "表演 (perform), 节目 (show/program), 晚会 (evening party/gala).",
        teacher: "Ask: 你平时看新闻还是听音乐？",
        items: [
          ["音乐 / 节目", "yīnyuè / jiémù", "music / program, show"],
          ["晚会 / 表演", "wǎnhuì / biǎoyǎn", "evening party / perform"],
          ["故事 / 新闻", "gùshi / xīnwén", "story / news"],
          ["游戏", "yóuxì", "game"]
        ]
      },
      {
        kind: "vocab",
        title: "Photos & Interests",
        zh: "照相、兴趣与参加",
        tip: "Pattern: 我对 + [Topic] + 很感兴趣!",
        teacher: "Have each student complete: 我对……很感兴趣。",
        items: [
          ["照 / 照相 / 拍照", "zhào / zhàoxiàng / pāizhào", "shine / take a photo"],
          ["照片", "zhàopiàn", "photo"],
          ["兴趣 / 感兴趣 / 喜爱", "xìngqù / gǎn xìngqù / xǐ'ài", "interest / interested in / love"],
          ["参加", "cānjiā", "to join / attend"]
        ]
      },
      {
        kind: "vocab",
        title: "Holidays & Weekends",
        zh: "节日、假期与周末",
        tip: "放假 = school/work holiday starts; 休假 = take vacation/leave.",
        teacher: "Ask: 周末和假期你通常怎么过？",
        items: [
          ["节日 / 过节", "jiérì / guòjié", "festival / celebrate a festival"],
          ["新年", "xīnnián", "New Year"],
          ["假期 / 放假 / 休假", "jiàqī / fàngjià / xiūjià", "vacation / have a holiday"],
          ["周末 / 礼物", "zhōumò / lǐwù", "weekend / gift"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Notice 对……很感兴趣 and 参加!",
        teacher: "Hide Pinyin on the second pass.",
        items: [
          ["我对打羽毛球和网球都很感兴趣，周末常去体育馆。", "Wǒ duì dǎ yǔmáoqiú hé wǎngqiú dōu hěn gǎn xìngqù, zhōumò cháng qù tǐyùguǎn.", "I'm interested in both badminton and tennis, and often go to the gym on weekends."],
          ["学校的新年晚会上，同学们表演了很多有趣的节目。", "Xuéxiào de xīnnián wǎnhuì shàng, tóngxuémen biǎoyǎn le hěn duō yǒuqù de jiémù.", "At the school's New Year party, classmates performed many fun programs."],
          ["假期我们一家人一块儿骑自行车、拍照，玩得很开心。", "Jiàqī wǒmen yìjiārén yíkuàir qí zìxíngchē, pāizhào, wán de hěn kāixīn.", "During the holiday our family rode bikes and took photos together—had a blast!"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Interests & Weekends",
        zh: "情景对话：兴趣与节日",
        tip: "Ask a partner what they're interested in and what they do on holidays!",
        teacher: "Pairs interview each other using 对……感兴趣吗？",
        prompt: ["Your Turn", "你对……感兴趣吗？ / 我打算参加……", "Nǐ duì... gǎn xìngqù ma? / Wǒ dǎsuàn cānjiā...", "Are you interested in...? / I plan to join..."],
        items: [
          ["快放假了，你周末有什么打算？", "Kuài fàngjià le, nǐ zhōumò yǒu shénme dǎsuàn?", "Holiday is almost here—what are your weekend plans?", "A"],
          ["体育馆有一场羽毛球比赛，我想去参加！", "Tǐyùguǎn yǒu yì chǎng yǔmáoqiú bǐsài, wǒ xiǎng qù cānjiā!", "There's a badminton match at the gym; I want to join!", "B"],
          ["真棒！我对拍照很感兴趣，我去给你拍照片！", "Zhēn bàng! Wǒ duì pāizhào hěn gǎn xìngqù, wǒ qù gěi nǐ pāi zhàopiàn!", "Awesome! I'm really into photography—I'll go take photos for you!", "A"],
          ["太好了！比赛结束我们一起听音乐、过节吧！", "Tài hǎo le! Bǐsài jiéshù wǒmen yìqǐ tīng yīnyuè, guòjié ba!", "Great! After the match ends let's listen to music and celebrate together!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk3-09",
    level: "hsk3",
    no: "09",
    title: "Work, Plans & Communication",
    zh: "工作、计划与沟通",
    homework: ["connectors"],
    slides: [
      {
        kind: "intro",
        title: "Planning, Solving & Connecting",
        zh: "工作、变化与交流",
        tip: "Today's goal: discuss plans, solve problems, send emails, and express opinions clearly.",
        teacher: "These high-frequency verbs unlock fluent everyday and workplace Mandarin.",
        items: []
      },
      {
        kind: "vocab",
        title: "Plans, Methods & Solutions",
        zh: "打算、办法与解决",
        tip: "没办法 = 'no way / can't help it'; 解决问题 = solve a problem.",
        teacher: "Ask: 你有什么好办法？",
        items: [
          ["办 / 办法 / 方法", "bàn / bànfǎ / fāngfǎ", "handle / way, solution / method"],
          ["干 / 打算 / 决定", "gàn / dǎsuàn / juédìng", "do / plan / decide"],
          ["选 / 选择 / 要求", "xuǎn / xuǎnzé / yāoqiú", "choose / requirement"],
          ["解决 / 完成 / 提高 / 坚持", "jiějué / wánchéng / tígāo / jiānchí", "solve / complete / improve / persist"]
        ]
      },
      {
        kind: "vocab",
        title: "Change & Influence",
        zh: "变化、发展与影响",
        tip: "变 (change) → 变成 (turn into) → 变化 (change/variation).",
        teacher: "Give example: 这个城市变化很大！",
        items: [
          ["变 / 变成 / 变化", "biàn / biànchéng / biànhuà", "change / turn into"],
          ["发展 / 影响", "fāzhǎn / yǐngxiǎng", "develop / influence"],
          ["发生 / 发现", "fāshēng / fāxiàn", "happen / discover"],
          ["习惯", "xíguàn", "habit / be used to"]
        ]
      },
      {
        kind: "vocab",
        title: "Meetings & Office Life",
        zh: "开会、请假与服务",
        tip: "会 / 会议 (meeting) → 开会 (have a meeting); 请假 = ask for time off.",
        teacher: "Contrast 关机 (power off) vs 开机 (power on).",
        items: [
          ["会 / 会议 / 开会", "huì / huìyì / kāihuì", "meeting / have a meeting"],
          ["工作日 / 请假", "gōngzuòrì / qǐngjià", "workday / ask for leave"],
          ["服务 / 网站", "fúwù / wǎngzhàn", "service / website"],
          ["开机 / 关机 / 关", "kāijī / guānjī / guān", "power on / power off / close"]
        ]
      },
      {
        kind: "vocab",
        title: "Mail, Messages & Numbers",
        zh: "邮件、信与号码",
        tip: "发邮件 (send email), 收到信 (receive a letter). 封 (fēng) is the MW for letters!",
        teacher: "Contrast 收 / 收到 (receive physical/message) vs 受 / 受到 (receive praise/influence).",
        items: [
          ["邮件 / 邮箱", "yóujiàn / yóuxiāng", "email / mailbox"],
          ["信 / 封 / 号码", "xìn / fēng / hàomǎ", "letter / MW: letters / number"],
          ["发 / 收 / 收到", "fā / shōu / shōudào", "send / receive"],
          ["受 / 受到", "shòu / shòudào", "receive / be affected"]
        ]
      },
      {
        kind: "vocab",
        title: "Handling, Borrowing & Memory",
        zh: "放、借还、换与忘记",
        tip: "还 has two readings! hái = still; huán = return (还书 return a book).",
        teacher: "Drill: 借 (borrow) vs 还 (huán, return) vs 换 (exchange).",
        items: [
          ["放 / 带 / 用 / 有用", "fàng / dài / yòng / yǒuyòng", "put / bring / use / useful"],
          ["借 / 还 / 换", "jiè / huán / huàn", "borrow / return / exchange"],
          ["丢 / 记 / 忘记", "diū / jì / wàngjì", "lose / remember / forget"],
          ["试 / 查", "shì / chá", "try / check, look up"]
        ]
      },
      {
        kind: "vocab",
        title: "Understanding & Opinions",
        zh: "明白、认为与同意",
        tip: "以为 (yǐwéi) = 'mistakenly thought'! 认为 (rènwéi) = 'think/consider (opinion)'.",
        teacher: "Contrast 认为 (opinion) vs 以为 (thought wrong).",
        items: [
          ["了解 / 明白 / 清楚", "liǎojiě / míngbai / qīngchu", "understand / clear"],
          ["懂得 / 认得", "dǒngde / rènde", "understand / recognize"],
          ["认为 / 以为 / 相信", "rènwéi / yǐwéi / xiāngxìn", "consider / mistakenly think / believe"],
          ["同意 / 愿意", "tóngyì / yuànyì", "agree / willing"]
        ]
      },
      {
        kind: "vocab",
        title: "Chatting, Caring & Meeting",
        zh: "聊天、关心与遇见",
        tip: "关于 + topic ('regarding...'); 遇到 (encounter a problem/person); 见面 (meet up).",
        teacher: "Practice: 我们好久没见面了，一起聊天儿吧！",
        items: [
          ["聊 / 聊天儿 / 听说", "liáo / liáotiānr / tīngshuō", "chat / hear said"],
          ["关注 / 关心", "guānzhù / guānxīn", "follow / care about"],
          ["关系 / 有关 / 关于", "guānxì / yǒuguān / guānyú", "relationship / related / about"],
          ["遇到 / 遇见 / 见面", "yùdào / yùjiàn / jiànmiàn", "encounter / meet"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Notice the difference between 以为 ('thought, wrongly') and 认为 ('think/believe')!",
        teacher: "Hide Pinyin on the second pass.",
        items: [
          ["我收到你的邮件了，完全同意你的办法，马上开始办！", "Wǒ shōudào nǐ de yóujiàn le, wánquán tóngyì nǐ de bànfǎ, mǎshàng kāishǐ bàn!", "I received your email, fully agree with your solution, and will start right away!"],
          ["遇到难题的时候，别忘记向同事借好方法，大家一起解决。", "Yùdào nántí de shíhou, bié wàngjì xiàng tóngshì jiè hǎo fāngfǎ, dàjiā yìqǐ jiějué.", "When facing hard problems, don't forget to borrow good methods from colleagues and solve them together."],
          ["我原以为他请假了，后来才发现他在会议室开会呢。", "Wǒ yuán yǐwéi tā qǐngjià le, hòulái cái fāxiàn tā zài huìyìshì kāihuì ne.", "I thought he took leave, then later found out he was in a meeting."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Solving a Work Task",
        zh: "情景对话：开会与沟通",
        tip: "Discuss a plan or problem using 认为, 办法, and 同意!",
        teacher: "Pairs roleplay two colleagues planning a project or trip.",
        prompt: ["Your Turn", "你认为这个办法怎么样？ / 我同意，我们……", "Nǐ rènwéi zhège bànfǎ zěnmeyàng? / Wǒ tóngyì, wǒmen...", "What do you think of this solution? / I agree, let's..."],
        items: [
          ["明天上午的会议，你准备好了吗？", "Míngtiān shàngwǔ de huìyì, nǐ zhǔnbèi hǎo le ma?", "Are you ready for tomorrow morning's meeting?", "A"],
          ["差不多了！关于那个新网站，我发现了一个更好的方法。", "Chàbuduō le! Guānyú nàge xīn wǎngzhàn, wǒ fāxiàn le yí ge gèng hǎo de fāngfǎ.", "Almost! Regarding the new website, I found a better method.", "B"],
          ["真的吗？你发到我邮箱，我看看清楚。", "Zhēn de ma? Nǐ fā dào wǒ yóuxiāng, wǒ kànkan qīngchu.", "Really? Send it to my inbox so I can see clearly.", "A"],
          ["好，我马上发给你，相信大家都会同意的！", "Hǎo, wǒ mǎshàng fā gěi nǐ, xiāngxìn dàjiā dōu huì tóngyì de!", "Sure, sending it now—I believe everyone will agree!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk3-10",
    level: "hsk3",
    no: "10",
    title: "Time, Frequency & Sequence",
    zh: "时间顺序与频率",
    homework: ["le-guo"],
    slides: [
      {
        kind: "intro",
        title: "Telling Stories in Time",
        zh: "过去、现在与将来",
        tip: "Today's goal: place events accurately in time ('just now', 'before/after', 'finally', 'together').",
        teacher: "Timeline on the board: 前年 → 去年 → 今年 → 明年 → 后年!",
        items: []
      },
      {
        kind: "vocab",
        title: "Just Now & Past/Future Days",
        zh: "刚才、前天与后天",
        tip: "前天 (day before yesterday) ↔ 昨天 ↔ 今天 ↔ 明天 ↔ 后天 (day after tomorrow).",
        teacher: "Drill the 5-day and 5-year chains aloud!",
        items: [
          ["刚 / 刚才 / 刚刚", "gāng / gāngcái / gānggāng", "just / just now"],
          ["前天 / 前年", "qiántiān / qiánnián", "day before yesterday / 2 years ago"],
          ["后天 / 后年", "hòutiān / hòunián", "day after tomorrow / in 2 years"],
          ["以前 / 以后 / 后来", "yǐqián / yǐhòu / hòulái", "before / after / later"]
        ]
      },
      {
        kind: "vocab",
        title: "Duration & Habits",
        zh: "半天、刻、平时与总是",
        tip: "半天 literally = 'half a day', often used to mean 'a really long time' (等了半天!).",
        teacher: "Contrast 总是 (always) vs 平时 (usually).",
        items: [
          ["半天 / 刻", "bàntiān / kè", "half a day (ages) / quarter hour"],
          ["久 / 好久 / 不久", "jiǔ / hǎojiǔ / bùjiǔ", "long time / soon"],
          ["平时 / 常 / 常常 / 常见 / 常用", "píngshí / cháng / chángcháng / cháng jiàn / cháng yòng", "usually / often / common / commonly used"],
          ["总 / 总是", "zǒng / zǒngshì", "always"]
        ]
      },
      {
        kind: "vocab",
        title: "Sequence & Timing",
        zh: "先、然后、终于与才",
        tip: "才 (cái) before a verb highlights 'only then / later than expected'!",
        teacher: "Model: 我先复习，然后睡觉。他八点才来！",
        items: [
          ["先 / 然后", "xiān / ránhòu", "first / then"],
          ["马上 / 终于 / 才", "mǎshàng / zhōngyú / cái", "at once / finally / only then"],
          ["迟到 / 直到 / 最后", "chídào / zhídào / zuìhòu", "be late / until / finally"],
          ["最近 / 出生 / 生活", "zuìjìn / chūshēng / shēnghuó", "recently / be born / life"]
        ]
      },
      {
        kind: "vocab",
        title: "Together & Totals",
        zh: "一共、一块儿与一边",
        tip: "一边 A 一边 B = doing A and B at the same time (一边喝茶一边聊天儿)!",
        teacher: "Have students make an 一边……一边…… sentence.",
        items: [
          ["一共", "yígòng", "altogether"],
          ["一块儿", "yíkuàir", "together"],
          ["一边", "yìbiān", "at the same time"],
          ["又", "yòu", "again (past/repeated)"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Notice 先……然后…… and 一边……一边……!",
        teacher: "Hide Pinyin on the second pass.",
        items: [
          ["我刚才等了半天，他终于来了，我们一块儿出发吧！", "Wǒ gāngcái děng le bàntiān, tā zhōngyú lái le, wǒmen yíkuàir chūfā ba!", "I waited ages just now; he finally came—let's set out together!"],
          ["以前我常常迟到，后来养成了早起的好习惯，现在总是先到。", "Yǐqián wǒ chángcháng chídào, hòulái yǎngchéng le zǎoqǐ de hǎo xíguàn, xiànzài zǒngshì xiān dào.", "Before I was often late; later I formed the habit of waking early, and now I always arrive first."],
          ["我最近平时下班以后，一边听音乐一边做饭。", "Wǒ zuìjìn píngshí xiàbān yǐhòu, yìbiān tīng yīnyuè yìbiān zuò fàn.", "Lately on weekdays after work, I listen to music while cooking."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Telling a Short Story",
        zh: "情景对话：最近的生活",
        tip: "Share something you did recently using 先, 然后, and 终于!",
        teacher: "Pairs tell each other about their morning or weekend in 3 steps.",
        prompt: ["Your Turn", "我先……，然后……，最后终于……", "Wǒ xiān..., ránhòu..., zuìhòu zhōngyú...", "First I..., then..., and finally..."],
        items: [
          ["好久不见！你最近生活怎么样？", "Hǎojiǔ bújiàn! Nǐ zuìjìn shēnghuó zěnmeyàng?", "Long time no see! How's life been lately?", "A"],
          ["挺忙的！前天刚考完试，今天终于放假了。", "Tǐng máng de! Qiántiān gāng kǎo wán shì, jīntiān zhōngyú fàngjià le.", "Pretty busy! Just finished exams the day before yesterday, and finally on holiday today.", "B"],
          ["太好了！那我们明天一块儿去吃饭吧，很久没聊了。", "Tài hǎo le! Nà wǒmen míngtiān yíkuàir qù chīfàn ba, hěn jiǔ méi liáo le.", "Awesome! Let's eat together tomorrow—haven't chatted in ages.", "A"],
          ["行！我们一边吃饭一边聊，后天我还得去接阿姨呢。", "Xíng! Wǒmen yìbiān chīfàn yìbiān liáo, hòutiān wǒ hái děi qù jiē āyí ne.", "Deal! We'll eat and chat—the day after tomorrow I have to pick up my aunt.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk3-11",
    level: "hsk3",
    no: "11",
    title: "Grammar Power: 把, 被 & Connectors",
    zh: "把字句、被字句与关联词",
    homework: ["comparisons", "connectors"],
    slides: [
      {
        kind: "intro",
        title: "Speaking in Complete Thoughts",
        zh: "高级句型与逻辑连接",
        tip: "Today's goal: master 把 (disposal), 被 (passive), conditions (如果/只要), and 'not only... but also...'.",
        teacher: "Focus on one pattern per slide with concrete, memorable examples.",
        items: []
      },
      {
        kind: "vocab",
        title: "把, 被 & Getting",
        zh: "把、被与得到",
        tip: "把 moves the object before the verb (把书放在桌子上); 被 marks who did it (书被他借走了).",
        teacher: "Drill: 我把房间打扫干净了 vs 蛋糕被弟弟吃了.",
        items: [
          ["把", "bǎ", "object-fronting / MW: handles"],
          ["被", "bèi", "by (passive marker)"],
          ["得 / 得到 / 得分", "dé / dédào / défēn", "to get / obtain / score"],
          ["得 / 必须 / 该 / 应该", "děi / bìxū / gāi / yīnggāi", "must / must / should"]
        ]
      },
      {
        kind: "vocab",
        title: "Necessity & Permission",
        zh: "需要、不用与不行",
        tip: "不用 (búyòng) = 'no need to / don't have to' (often used to politely decline!).",
        teacher: "Practice: 不用谢！ / 迟到可不行！",
        items: [
          ["需要", "xūyào", "to need"],
          ["不用 / 不行 / 行", "búyòng / bùxíng / xíng", "need not / won't do / okay"],
          ["只能 / 只 / 只是", "zhǐ néng / zhǐ / zhǐshì", "can only / only / merely"]
        ]
      },
      {
        kind: "vocab",
        title: "Conditions: If & Only If",
        zh: "如果、只要与只有",
        tip: "如果……的话 = 'if...'; 只要 = 'as long as'; 只有……才…… = 'only if...'.",
        teacher: "Model: 如果明天晴天的话，我们就去爬山！",
        items: [
          ["如果 / 的话", "rúguǒ / dehuà", "if / if (clause end)"],
          ["只要 / 只有", "zhǐyào / zhǐyǒu", "as long as / only if"],
          ["不但 / 而且", "búdàn / érqiě", "not only / moreover"],
          ["或 / 或者", "huò / huòzhě", "or"]
        ]
      },
      {
        kind: "vocab",
        title: "Except, Purpose & Comparison",
        zh: "除了、为了与一样",
        tip: "除了……以外 = 'except / besides'; 为了 + goal = 'in order to...'.",
        teacher: "Practice: A 跟 B 一样 (A is the same as B); 根据 (according to).",
        items: [
          ["除了 / 以外", "chúle / yǐwài", "except / besides"],
          ["以上 / 以下", "yǐshàng / yǐxià", "above, more than / below, less than"],
          ["为了 / 为 / 根据 / 比如", "wèile / wèi / gēnjù / bǐrú", "in order to / for / according to / for example"],
          ["一样 / 不同", "yíyàng / bù tóng", "same / different"]
        ]
      },
      {
        kind: "vocab",
        title: "Degree, Resemblance & Certainty",
        zh: "比较、好像与一定",
        tip: "越来越 + adj = 'more and more...' (汉语越来越好!).",
        teacher: "Contrast 差不多 (almost/similar), 几乎 (almost), 大概 (probably).",
        items: [
          ["比较 / 更 / 越 / 极 / 挺", "bǐjiào / gèng / yuè / jí / tǐng", "quite / more / increasingly / extremely / quite"],
          ["像 / 好像 / 看来", "xiàng / hǎoxiàng / kànlái", "resemble / seem / it seems"],
          ["差不多 / 几乎 / 大概", "chàbuduō / jīhū / dàgài", "almost / nearly / probably"],
          ["当然 / 其实 / 一定", "dāngrán / qíshí / yídìng", "of course / actually / certainly"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Read these rich HSK 3 sentences aloud—hide Pinyin on the second pass!",
        teacher: "Ask students to spot 把, 被, 不但……而且……, and 除了……以外.",
        items: [
          ["为了提高汉语水平，除了上课以外，我们每天都应该多练习。", "Wèile tígāo Hànyǔ shuǐpíng, chúle shàngkè yǐwài, wǒmen měitiān dōu yīnggāi duō liànxí.", "To improve our Chinese, besides attending class, we should practice more every day."],
          ["这个办法不但简单，而且很有用，只要坚持就一定能做好！", "Zhège bànfǎ búdàn jiǎndān, érqiě hěn yǒuyòng, zhǐyào jiānchí jiù yídìng néng zuò hǎo!", "This method is not only simple, but also very useful—as long as you persist, you'll definitely do well!"],
          ["蛋糕差不多被弟弟吃完了，看来我只能再买一个了。", "Dàngāo chàbuduō bèi dìdi chī wán le, kànlái wǒ zhǐ néng zài mǎi yí ge le.", "The cake was almost all eaten by little brother; seems I can only buy another one."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Giving Advice",
        zh: "情景对话：讨论与建议",
        tip: "Give a friend advice using 如果……的话 and 不但……而且……!",
        teacher: "Pairs give each other advice on learning Chinese or staying healthy.",
        prompt: ["Your Turn", "如果……的话，只要……就……", "Rúguǒ... dehuà, zhǐyào... jiù...", "If..., as long as... then..."],
        items: [
          ["我的笔记本好像被别人拿错了，怎么办？", "Wǒ de bǐjìběn hǎoxiàng bèi biérén ná cuò le, zěnme bàn?", "My notebook seems to have been taken by mistake—what should I do?", "A"],
          ["别急！如果上面写了名字的话，一定能找回来。", "Bié jí! Rúguǒ shàngmiàn xiě le míngzi dehuà, yídìng néng zhǎo huílái.", "Don't panic! If your name is written on it, you'll definitely get it back.", "B"],
          ["其实除了笔记以外，里面还有我的银行卡！", "Qíshí chúle bǐjì yǐwài, lǐmiàn hái yǒu wǒ de yínhángkǎ!", "Actually, besides notes, my bank card is inside too!", "A"],
          ["那我们必须马上回教室看看，把东西找回来才行！", "Nà wǒmen bìxū mǎshàng huí jiàoshì kànkan, bǎ dōngxi zhǎo huílái cái xíng!", "Then we must go right back to the classroom and get your things back!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk3-12",
    level: "hsk3",
    no: "12",
    title: "Describing, Measuring & Nuance",
    zh: "形容、量词与日常表达",
    homework: ["measure-words", "de-de-de"],
    slides: [
      {
        kind: "intro",
        title: "Precision & Everyday Nuance",
        zh: "HSK 3 收官复习",
        tip: "Today's goal: wrap up the final HSK 3 adjectives, measure words, and practical everyday phrases!",
        teacher: "Celebrate with the class—completing this deck means they've covered all 500 HSK 3 words!",
        items: []
      },
      {
        kind: "vocab",
        title: "Comfort, Ease & Safety",
        zh: "安静、安全与方便",
        tip: "方便 (fāngbiàn) = convenient; 简单 (jiǎndān) = simple; 容易 (róngyì) = easy.",
        teacher: "Contrast 容易 (easy) vs 难 (difficult).",
        items: [
          ["安静 / 安全", "ānjìng / ānquán", "quiet / safe"],
          ["方便 / 简单", "fāngbiàn / jiǎndān", "convenient / simple"],
          ["容易 / 难", "róngyì / nán", "easy / difficult"],
          ["合适 / 奇怪 / 突然", "héshì / qíguài / tūrán", "suitable / strange / sudden"]
        ]
      },
      {
        kind: "vocab",
        title: "Quality, Size & Appearance",
        zh: "主要、大小与难看",
        tip: "难 + verb/sense = unpleasant: 难看 (ugly), 难听 (unpleasant to hear), 难过 (sad)!",
        teacher: "Compare 好 + sense (好看/好听) vs 难 + sense (难看/难听).",
        items: [
          ["主要 / 差", "zhǔyào / chà", "main / poor, lack"],
          ["难看 / 难听", "nánkàn / nántīng", "ugly / unpleasant to hear"],
          ["大小 / 身高", "dàxiǎo / shēngāo", "size / height"],
          ["好多", "hǎoduō", "many, a lot"]
        ]
      },
      {
        kind: "vocab",
        title: "Essential HSK 3 Counters",
        zh: "层、双、种与遍",
        tip: "遍 (biàn) counts reading/doing something from start to finish (请再读一遍!).",
        teacher: "Give examples: 三层楼, 一双鞋, 一种方法, 一张纸.",
        items: [
          ["层 / 双 / 种", "céng / shuāng / zhǒng", "floor / pair / kind"],
          ["遍 / 张", "biàn / zhāng", "time (whole action) / MW: flat"],
          ["公斤 / 斤 / 米", "gōngjīn / jīn / mǐ", "kg / 500g / meter"],
          ["毛 / 角", "máo / jiǎo", "10 cents (spoken / formal)"]
        ]
      },
      {
        kind: "vocab",
        title: "Actions & Useful Phrases",
        zh: "结束、注意与怎么办",
        tip: "怎么办？ = 'What should we do?'; 怎样 = 'how?'.",
        teacher: "Highlight 长 (zhǎng = grow) and 子 (noun suffix, e.g. 桌子).",
        items: [
          ["加 / 分开 / 结束", "jiā / fēnkāi / jiéshù", "add / separate / end"],
          ["不见 / 站 / 长", "bújiàn / zhàn / zhǎng", "disappear / stand / grow"],
          ["怎么办 / 怎样", "zěnme bàn / zěnyàng", "what to do / how"],
          ["注意 / 最好 / 子", "zhùyì / zuìhǎo / zi", "pay attention / had better / noun suffix"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Final HSK 3 reading check—hide Pinyin and read smoothly!",
        teacher: "Congratulate students on reading full HSK 3 paragraphs.",
        items: [
          ["这双鞋大小很合适，穿起来既舒服又方便，而且也不贵。", "Zhè shuāng xié dàxiǎo hěn héshì, chuān qǐlái jì shūfu yòu fāngbiàn, érqiě yě bú guì.", "This pair of shoes is the right size—comfortable and convenient to wear, and not expensive."],
          ["这条路虽然安静安全，但最好还是注意红绿灯，别着急。", "Zhè tiáo lù suīrán ānjìng ānquán, dàn zuìhǎo háishi zhùyì hóng-lǜdēng, bié zháojí.", "Although this road is quiet and safe, it's best to watch the traffic lights and not rush."],
          ["课程快结束了，请大家把主要句子再认真地读一遍！", "Kèchéng kuài jiéshù le, qǐng dàjiā bǎ zhǔyào jùzi zài rènzhēn de dú yíbiàn!", "The course is almost over—please read the main sentences carefully one more time!"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Wrap-Up & Shopping",
        zh: "情景对话：买鞋与总结",
        tip: "Practice picking the right size/kind and asking for advice!",
        teacher: "Have pairs roleplay buying shoes or wrapping up the HSK 3 course.",
        prompt: ["Your Turn", "这双大小合适吗？ / 最好……", "Zhè shuāng dàxiǎo héshì ma? / Zuìhǎo...", "Is this pair the right size? / It's best to..."],
        items: [
          ["老板，我想看看那种白色的鞋，有我的号吗？", "Lǎobǎn, wǒ xiǎng kànkan nà zhǒng báisè de xié, yǒu wǒ de hào ma?", "Boss, I'd like to see that kind of white shoes—do you have my size?", "A"],
          ["有！你试一下这双，穿起来特别轻、特别舒服。", "Yǒu! Nǐ shì yíxià zhè shuāng, chuān qǐlái tèbié qīng, tèbié shūfu.", "Yes! Try this pair—they feel super light and comfortable.", "B"],
          ["大小真合适！一共多少钱？", "Dàxiǎo zhēn héshì! Yígòng duōshao qián?", "The size is just right! How much altogether?", "A"],
          ["两百块五毛！现在买一双还送一双袜子呢。", "Liǎngbǎi kuài wǔ máo! Xiànzài mǎi yì shuāng hái sòng yì shuāng wàzi ne.", "200.50 yuan! Buy a pair now and get a pair of socks free.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk4-01",
    level: "hsk4",
    no: "01",
    title: "Family, People & Personality",
    zh: "家人、称呼与性格",
    homework: ["greetings"],
    slides: [
      {
        kind: "intro",
        title: "Describing People in Depth",
        zh: "人物与性格",
        tip: "Today's goal: talk about family generations, hometowns, and nuanced personality traits.",
        teacher: "Have students connect each personality adjective to a friend or movie character.",
        items: []
      },
      {
        kind: "vocab",
        title: "Parents & Generations",
        zh: "父母与祖孙",
        tip: "父亲/母亲 are more formal than 爸爸/妈妈; 父子 (father-son), 母女 (mother-daughter).",
        teacher: "Highlight 孙子 (grandson) and 孙女 (granddaughter).",
        items: [
          ["父母 / 父亲 / 母亲", "fùmǔ / fùqīn / mǔqīn", "parents / father / mother"],
          ["父子 / 父女 / 母子 / 母女", "fùzǐ / fùnǚ / mǔzǐ / mǔnǚ", "father-son / father-daughter / mother-son / mother-daughter"],
          ["孙子 / 孙女 / 兄弟", "sūnzi / sūnnǚ / xiōngdì", "grandson / granddaughter / brothers"],
          ["亲戚 / 家庭 / 家乡 / 老家", "qīnqi / jiātíng / jiāxiāng / lǎojiā", "relative / family / hometown"]
        ]
      },
      {
        kind: "vocab",
        title: "Stages of Life",
        zh: "年龄阶段与称呼",
        tip: "儿童 (child) → 少年 (teen) → 青年 (youth) → 中年 (middle-aged) → 老年 (elderly).",
        teacher: "Note 师傅 (shīfu) is a respectful way to address drivers, chefs, or skilled workers.",
        items: [
          ["儿童 / 少年 / 青年", "értóng / shàonián / qīngnián", "child / teenager / youth"],
          ["中年 / 老年 / 年龄", "zhōngnián / lǎonián / niánlíng", "middle age / elderly / age"],
          ["男士 / 男性 / 女性 / 姑娘 / 小伙子", "nánshì / nánxìng / nǚxìng / gūniang / xiǎohuǒzi", "gentleman / male / female / girl / young man"],
          ["房东 / 师傅", "fángdōng / shīfu", "landlord / master, skilled worker"]
        ]
      },
      {
        kind: "vocab",
        title: "Warm & Positive Traits",
        zh: "性格与优点",
        tip: "幽默 (yōumò) is a loanword from 'humor'!",
        teacher: "Ask: 你最欣赏朋友的哪个特点？",
        items: [
          ["诚实 / 礼貌 / 客气", "chéngshí / lǐmào / kèqi", "honest / polite / courteous"],
          ["活泼 / 幽默 / 帅", "huópō / yōumò / shuài", "lively / humorous / handsome"],
          ["勇敢 / 冷静 / 自信", "yǒnggǎn / lěngjìng / zìxìn", "brave / calm / confident"],
          ["耐心 / 细心 / 实在", "nàixīn / xìxīn / shízài", "patient / careful / reliable"]
        ]
      },
      {
        kind: "vocab",
        title: "Flaws & Temperament",
        zh: "性格细节",
        tip: "细心 (careful) ↔ 粗心 (careless)! 骄傲 can mean 'proud of' OR 'arrogant'.",
        teacher: "Contrast 害羞 (shy) vs 活泼 (lively).",
        items: [
          ["害羞 / 粗心 / 懒 / 笨", "hàixiū / cūxīn / lǎn / bèn", "shy / careless / lazy / foolish"],
          ["脾气 / 讨厌", "píqi / tǎoyàn", "temper / annoying, dislike"],
          ["骄傲 / 得意", "jiāo'ào / déyì", "proud / complacent"],
          ["厉害 / 优秀 / 友好", "lìhai / yōuxiù / yǒuhǎo", "impressive / excellent / friendly"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students read aloud and notice the contrasting character traits.",
        items: [
          ["我父亲年轻的时候在老家工作，性格既诚实又幽默。", "Wǒ fùqīn niánqīng de shíhou zài lǎojiā gōngzuò, xìnggé jì chéngshí yòu yōumò.", "When my father was young he worked in our hometown; he's both honest and humorous."],
          ["那个小伙子做事很细心，也很有耐心，从不粗心。", "Nàge xiǎohuǒzi zuòshì hěn xìxīn, yě hěn yǒu nàixīn, cóngbù cūxīn.", "That young man is careful and patient in his work, never careless."],
          ["无论遇到什么困难，保持冷静和自信是最重要的。", "Wúlùn yùdào shénme kùnnan, bǎochí lěngjìng hé zìxìn shì zuì zhòngyào de.", "No matter what difficulty you meet, staying calm and confident is most important."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Describing a Friend",
        zh: "情景对话：聊聊性格",
        tip: "Describe a family member or friend's personality!",
        teacher: "Pairs talk for 90 seconds using 既……又…… or 优点.",
        prompt: ["Your Turn", "我最喜欢他的地方是他很……", "Wǒ zuì xǐhuan tā de dìfang shì tā hěn...", "What I like most about them is they're..."],
        items: [
          ["你觉得新来的房东人怎么样？", "Nǐ juéde xīn lái de fángdōng rén zěnmeyàng?", "What do you think of the new landlord?", "A"],
          ["他脾气特别好，说话又礼貌又幽默，对我们很热情！", "Tā píqi tèbié hǎo, shuōhuà yòu lǐmào yòu yōumò, duì wǒmen hěn rèqíng!", "His temper is great—polite and humorous when speaking, and warm toward us!", "B"],
          ["那太好了，比我以前那个房东友好多了。", "Nà tài hǎo le, bǐ wǒ yǐqián nàge fángdōng yǒuhǎo duō le.", "That's great—much friendlier than my previous landlord.", "A"],
          ["是啊，而且他修理东西也很厉害，我们都很尊重他。", "Shì a, érqiě tā xiūlǐ dōngxi yě hěn lìhai, wǒmen dōu hěn zūnzhòng tā.", "Yes, and he's great at fixing things too—we all respect him.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk4-02",
    level: "hsk4",
    no: "02",
    title: "Education, Exams & Reading",
    zh: "教育、考试与阅读",
    homework: ["characters"],
    slides: [
      {
        kind: "intro",
        title: "University, Exams & Language",
        zh: "学习与深造",
        tip: "Today's goal: talk about degrees, exams, essays, and improving your Mandarin reading and speaking.",
        teacher: "Encourage students to use 流利 (fluent) and 语法 (grammar) in class.",
        items: []
      },
      {
        kind: "vocab",
        title: "Degrees & Campus",
        zh: "学院、本科与硕士",
        tip: "本科 (Bachelor's) → 硕士 (Master's) → 博士 (PhD)!",
        teacher: "Ask: 你想读硕士还是直接工作？",
        items: [
          ["教育 / 学院", "jiàoyù / xuéyuàn", "education / college, institute"],
          ["本科 / 硕士 / 博士", "běnkē / shuòshì / bóshì", "bachelor's / master's / PhD"],
          ["教师 / 教授 / 师生", "jiàoshī / jiàoshòu / shīshēng", "teacher / professor / teachers & students"],
          ["家长 / 毕业生 / 毕业", "jiāzhǎng / bìyèshēng / bìyè", "parent / graduate / graduate"]
        ]
      },
      {
        kind: "vocab",
        title: "Courses & Study Habits",
        zh: "课程、预习与自学",
        tip: "预习 (preview before class) ↔ 复习 (review after class); 自学 = teach yourself!",
        teacher: "Ask: 上课前你会预习吗？",
        items: [
          ["课堂 / 课程 / 功课", "kètáng / kèchéng / gōngkè", "classroom / curriculum / schoolwork"],
          ["期中 / 期末 / 学费", "qīzhōng / qīmò / xuéfèi", "midterm / final / tuition"],
          ["自习 / 自学 / 预习", "zìxí / zìxué / yùxí", "self-study / teach oneself / preview"],
          ["入学 / 科学 / 科技", "rùxué / kēxué / kējì", "enroll / science / sci-tech"]
        ]
      },
      {
        kind: "vocab",
        title: "Exams & Results",
        zh: "报考、笔试与分数",
        tip: "高考 (Gāokǎo) is China's national university entrance exam.",
        teacher: "Practice: 及格 / 合格 (pass/qualified), 奖学金 (scholarship).",
        items: [
          ["报考 / 报名", "bàokǎo / bàomíng", "apply for exam / sign up"],
          ["笔试 / 高考 / 考生", "bǐshì / gāokǎo / kǎoshēng", "written test / Gaokao / examinee"],
          ["试题 / 答案 / 分数", "shìtí / dá'àn / fēnshù", "test questions / answer / score"],
          ["合格 / 奖学金", "hégé / jiǎngxuéjīn", "qualified / scholarship"]
        ]
      },
      {
        kind: "vocab",
        title: "Language & Literature",
        zh: "普通话、口语与作文",
        tip: "普通话 (Pǔtōnghuà) is Standard Mandarin!",
        teacher: "Ask: 你觉得口语难还是写作难？",
        items: [
          ["知识 / 语法 / 词语", "zhīshi / yǔfǎ / cíyǔ", "knowledge / grammar / word, phrase"],
          ["普通话 / 口语 / 流利", "pǔtōnghuà / kǒuyǔ / liúlì", "Mandarin / spoken / fluent"],
          ["听力 / 阅读 / 翻译", "tīnglì / yuèdú / fānyì", "listening / reading / translate"],
          ["作文 / 日记 / 小说 / 杂志", "zuòwén / rìjì / xiǎoshuō / zázhì", "essay / diary / novel / magazine"]
        ]
      },
      {
        kind: "vocab",
        title: "Authors & Materials",
        zh: "作者、作品与资料",
        tip: "作家 = professional writer; 作者 = author of a specific piece.",
        teacher: "Review 材料 (materials/data) and 资料 (reference materials).",
        items: [
          ["读者 / 作者 / 作家", "dúzhě / zuòzhě / zuòjiā", "reader / author / writer"],
          ["作品 / 文字", "zuòpǐn / wénzì", "work, creation / writing, text"],
          ["资料 / 材料", "zīliào / cáiliào", "materials, data"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud together and check fluency.",
        items: [
          ["为了把普通话说流利，她每天坚持预习课文、练习口语。", "Wèile bǎ pǔtōnghuà shuō liúlì, tā měitiān jiānchí yùxí kèwén, liànxí kǒuyǔ.", "To speak Mandarin fluently, she persists in previewing texts and practicing speaking daily."],
          ["期末笔试的分数出来了，他的每门功课都合格，还拿了奖学金！", "Qīmò bǐshì de fēnshù chūlái le, tā de měi mén gōngkè dōu hégé, hái ná le jiǎngxuéjīn!", "Final written exam scores are out—he passed every course and even won a scholarship!"],
          ["这位著名作家的最新小说很有趣，读者们都很喜欢他的作品。", "Zhè wèi zhùmíng zuòjiā de zuìxīn xiǎoshuō hěn yǒuqù, dúzhěmen dōu hěn xǐhuan tā de zuòpǐn.", "This famous writer's latest novel is very interesting; readers love his works."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Preparing for Graduation",
        zh: "情景对话：毕业与学习",
        tip: "Talk about your study goals or favorite books!",
        teacher: "Pairs ask each other about reading habits and study goals.",
        prompt: ["Your Turn", "我最近在阅读…… / 我的目标是提高……", "Wǒ zuìjìn zài yuèdú... / Wǒ de mùbiāo shì tígāo...", "Lately I've been reading... / My goal is to improve..."],
        items: [
          ["下个月就要毕业了，你打算考硕士还是找工作？", "Xià ge yuè jiù yào bìyè le, nǐ dǎsuàn kǎo shuòshì háishi zhǎo gōngzuò?", "Graduating next month—do you plan to apply for a master's or find a job?", "A"],
          ["我已经报名考硕士了，这几周一直在准备笔试。", "Wǒ yǐjīng bàomíng kǎo shuòshì le, zhè jǐ zhōu yìzhí zài zhǔnbèi bǐshì.", "I already signed up for the master's exam and have been preparing for the written test.", "B"],
          ["你的语法和阅读这么好，肯定没问题！", "Nǐ de yǔfǎ hé yuèdú zhème hǎo, kěndìng méi wèntí!", "Your grammar and reading are so good—no problem at all!", "A"],
          ["谢谢鼓励！我还要多练练口语和翻译呢。", "Xièxie gǔlì! Wǒ hái yào duō liànlian kǒuyǔ hé fānyì ne.", "Thanks for the encouragement! I still need to practice speaking and translating more.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk4-03",
    level: "hsk4",
    no: "03",
    title: "Work, Office & Career",
    zh: "职场、办公与合作",
    homework: ["connectors"],
    slides: [
      {
        kind: "intro",
        title: "At Work & Planning Projects",
        zh: "工作与管理",
        tip: "Today's goal: talk about job applications, office tasks, teamwork, and achieving goals.",
        teacher: "Highlight 负责 (responsible for) and 安排 (arrange) for workplace fluency.",
        items: []
      },
      {
        kind: "vocab",
        title: "Careers & Hiring",
        zh: "职业、招聘与面试",
        tip: "招聘 (company hiring) ↔ 应聘 (candidate applying)!",
        teacher: "Practice: 我去参加面试 (I'm going to a job interview).",
        items: [
          ["职业 / 专业", "zhíyè / zhuānyè", "occupation / major, specialty"],
          ["招聘 / 应聘 / 面试", "zhāopìn / yìngpìn / miànshì", "recruit / apply / interview"],
          ["打工 / 加班 / 干活儿", "dǎgōng / jiābān / gànhuór", "work temp job / overtime / work"],
          ["工资 / 奖金", "gōngzī / jiǎngjīn", "salary / bonus"]
        ]
      },
      {
        kind: "vocab",
        title: "Departments & Handling Work",
        zh: "部门、办公与办理",
        tip: "办 builds 办公 (work), 办理 (process/handle), 办事 (handle matters)!",
        teacher: "Ask: 请问去哪个部门办理这个手续？",
        items: [
          ["单位 / 部门 / 工厂 / 工人", "dānwèi / bùmén / gōngchǎng / gōngrén", "unit / department / factory / worker"],
          ["办公 / 办理 / 办事", "bàngōng / bànlǐ / bànshì", "work / process / handle matters"],
          ["负责 / 负责人 / 管理", "fùzé / fùzérén / guǎnlǐ", "responsible / person in charge / manage"],
          ["出差", "chūchāi", "go on a business trip"]
        ]
      },
      {
        kind: "vocab",
        title: "Documents & Office Tools",
        zh: "打印、表格与文件",
        tip: "填写表格 = fill out a form!",
        teacher: "Model: 请把这份文件打印两份。",
        items: [
          ["文件 / 表格 / 填写", "wénjiàn / biǎogé / tiánxiě", "document / form / fill in"],
          ["打印 / 打印机 / 复印", "dǎyìn / dǎyìnjī / fùyìn", "print / printer / photocopy"],
          ["正式 / 通知", "zhèngshì / tōngzhī", "formal, official / notify, notice"],
          ["安排 / 计划", "ānpái / jìhuà", "arrange / plan"]
        ]
      },
      {
        kind: "vocab",
        title: "Goals, Ability & Results",
        zh: "能力、经验与成功",
        tip: "经历 = personal experience/what you went through; 经验 = accumulated work/life experience.",
        teacher: "Contrast 经验 (skill/know-how) vs 经历 (event experienced).",
        items: [
          ["能力 / 经验 / 经历", "nénglì / jīngyàn / jīnglì", "ability / experience"],
          ["目的 / 目标 / 任务 / 责任", "mùdì / mùbiāo / rènwu / zérèn", "purpose / goal / task / responsibility"],
          ["成功 / 失败", "chénggōng / shībài", "succeed / fail"],
          ["效果 / 作用", "xiàoguǒ / zuòyòng", "effect / role, function"]
        ]
      },
      {
        kind: "vocab",
        title: "Discussion & Advice",
        zh: "意见、建议与商量",
        tip: "商量 (shāngliang) = talk something over / consult with someone.",
        teacher: "Ask: 你对这个安排有什么意见或建议？",
        items: [
          ["意见 / 建议", "yìjiàn / jiànyì", "opinion / suggestion"],
          ["商量 / 讨论", "shāngliang / tǎolùn", "discuss, consult / discuss"],
          ["主意 / 教学 / 律师", "zhǔyi / jiàoxué / lǜshī", "idea / teaching / lawyer"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students read aloud with natural workplace pacing.",
        items: [
          ["王经理让我负责这次出差的安排，明天我会先打印好所有表格。", "Wáng jīnglǐ ràng wǒ fùzé zhè cì chūchāi de ānpái, míngtiān wǒ huì xiān dǎyìn hǎo suǒyǒu biǎogé.", "Manager Wang put me in charge of this business trip's arrangements; tomorrow I'll print all forms first."],
          ["虽然那次面试失败了，但是这次经历给了我很多宝贵的经验。", "Suīrán nà cì miànshì shībài le, dànshì zhè cì jīnglì gěi le wǒ hěn duō bǎoguì de jīngyàn.", "Although that interview failed, the experience gave me lots of valuable know-how."],
          ["遇到问题时，大家一起商量讨论，往往能找到更好的解决办法。", "Yùdào wèntí shí, dàjiā yìqǐ shāngliang tǎolùn, wǎngwǎng néng zhǎodào gèng hǎo de jiějué bànfǎ.", "When problems arise, consulting and discussing together often yields better solutions."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: At the Office",
        zh: "情景对话：面试与安排",
        tip: "Practice discussing a task or job interview!",
        teacher: "Pairs roleplay a manager and a team member.",
        prompt: ["Your Turn", "这件事由谁负责？ / 我建议我们……", "Zhè jiàn shì yóu shéi fùzé? / Wǒ jiànyì wǒmen...", "Who's in charge of this? / I suggest we..."],
        items: [
          ["明天新员工来报到，手续都办好了吗？", "Míngtiān xīn yuángōng lái bàodào, shǒuxù dōu bàn hǎo le ma?", "New staff check in tomorrow—are the procedures all handled?", "A"],
          ["差不多了！我刚才去打印了正式通知和表格。", "Chàbuduō le! Wǒ gāngcái qù dǎyìn le zhèngshì tōngzhī hé biǎogé.", "Almost! I just printed the official notice and forms.", "B"],
          ["太好了！那这次培训谁来负责安排？", "Tài hǎo le! Nà zhè cì péixùn shéi lái fùzé ānpái?", "Great! So who's in charge of arranging this training?", "A"],
          ["我经验比较丰富，交给我吧，保证按时完成任务！", "Wǒ jīngyàn bǐjiào fēngfù, jiāo gěi wǒ ba, bǎozhèng ànshí wánchéng rènwu!", "I have plenty of experience—leave it to me, guaranteed on time!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk4-04",
    level: "hsk4",
    no: "04",
    title: "Travel, Transport & Regions",
    zh: "旅行、交通与地理",
    homework: ["directions"],
    slides: [
      {
        kind: "intro",
        title: "Traveling Far & Wide",
        zh: "旅游与交通出行",
        tip: "Today's goal: handle airport security, transfers, traffic jams, and describe scenic spots and regions.",
        teacher: "Connect HSK 3 compass words with HSK 4 北部, 东部, 南部, 西部.",
        items: []
      },
      {
        kind: "vocab",
        title: "Trips, Visas & Hotels",
        zh: "旅行、签证与景点",
        tip: "景点 = specific scenic spot; 景区 = scenic area; 景色 / 美景 / 风景 = scenery.",
        teacher: "Ask: 出国前要去使馆办什么？(签证!)",
        items: [
          ["旅行 / 度假 / 导游", "lǚxíng / dùjià / dǎoyóu", "travel / vacation / tour guide"],
          ["旅馆 / 旅客 / 入住", "lǚguǎn / lǚkè / rùzhù", "hotel / traveler / check in"],
          ["签证 / 使馆", "qiānzhèng / shǐguǎn", "visa / embassy"],
          ["景点 / 景区 / 景色 / 美景 / 风景", "jǐngdiǎn / jǐngqū / jǐngsè / měijǐng / fēngjǐng", "scenic spot / area / scenery"]
        ]
      },
      {
        kind: "vocab",
        title: "Flights & Boarding",
        zh: "航班、安检与转机",
        tip: "安检 = security check; 登机 = board a plane; 转机 = transfer flights.",
        teacher: "Practice: 请提前两个小时到机场安检！",
        items: [
          ["航班 / 登机", "hángbān / dēngjī", "flight / board a plane"],
          ["安检 / 转机", "ānjiǎn / zhuǎnjī", "security check / transfer flights"],
          ["乘客 / 乘 / 乘坐", "chéngkè / chéng / chéngzuò", "passenger / ride, take"],
          ["动车 / 大巴 / 电动车", "dòngchē / dàbā / diàndòngchē", "bullet train / coach bus / e-bike"]
        ]
      },
      {
        kind: "vocab",
        title: "Roads, Parking & Traffic",
        zh: "公路、堵车与换乘",
        tip: "换乘 (transfer lines) works for subway and bus!",
        teacher: "Ask: 这里经常堵车吗？停车方便吗？",
        items: [
          ["公路 / 道路 / 街道 / 桥", "gōnglù / dàolù / jiēdào / qiáo", "highway / road / street / bridge"],
          ["十字路口 / 出口 / 入口", "shízì lùkǒu / chūkǒu / rùkǒu", "crossroads / exit / entrance"],
          ["车速 / 车位 / 停车 / 停车场", "chēsù / chēwèi / tíngchē / tíngchēchǎng", "speed / parking spot / park / lot"],
          ["加油站 / 堵车 / 换乘 / 出行", "jiāyóuzhàn / dǔchē / huànchéng / chūxíng", "gas station / traffic jam / transfer / travel"]
        ]
      },
      {
        kind: "vocab",
        title: "Places & Regions",
        zh: "城市、乡村与世界",
        tip: "市区 (downtown) ↔ 郊区 (suburbs); 城 (city) ↔ 村 / 农村 (village/countryside).",
        teacher: "Practice: 我喜欢去郊区或农村看风景。",
        items: [
          ["目的地 / 距离 / 路过", "mùdìdì / jùlí / lùguò", "destination / distance / pass by"],
          ["前方 / 前后 / 对面 / 周围", "qiánfāng / qiánhòu / duìmiàn / zhōuwéi", "ahead / around / opposite / surrounding"],
          ["市区 / 郊区 / 城 / 村 / 农村", "shìqū / jiāoqū / chéng / cūn / nóngcūn", "downtown / suburbs / city / village"],
          ["首都 / 亚洲 / 北部 / 东部 / 南部 / 西部", "shǒudū / Yàzhōu / běibù / dōngbù / nánbù / xībù", "capital / Asia / N / E / S / W parts"]
        ]
      },
      {
        kind: "vocab",
        title: "World & Society",
        zh: "国际、全球与社会",
        tip: "国籍 (guójí) = nationality; 国际 (guójì) = international.",
        teacher: "Compare 国际 (international) and 全球 (global).",
        items: [
          ["国际 / 国籍", "guójì / guójí", "international / nationality"],
          ["全球 / 社会", "quánqiú / shèhuì", "global / society"],
          ["民族 / 江 / 海洋", "mínzú / jiāng / hǎiyáng", "ethnic group / river / ocean"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud smoothly and picture the journey.",
        items: [
          ["我们的航班需要转机，所以要提前去机场办理登机和安检。", "Wǒmen de hángbān xūyào zhuǎnjī, suǒyǐ yào tíqián qù jīchǎng bànlǐ dēngjī hé ānjiǎn.", "Our flight requires a transfer, so we need to get to the airport early for check-in and security."],
          ["周末市区经常堵车，很多人喜欢开车去郊区或农村度假。", "Zhōumò shìqū jīngcháng dǔchē, hěn duō rén xǐhuan kāichē qù jiāoqū huò nóngcūn dùjià.", "Downtown often has traffic jams on weekends; many people like driving to the suburbs or countryside."],
          ["这个景区在国家的南部，周围都是美丽的风景，每年吸引很多国际旅客。", "Zhège jǐngqū zài guójiā de nánbù, zhōuwéi dōu shì měilì de fēngjǐng, měinián xīyǐn hěn duō guójì lǚkè.", "This scenic area is in the south, surrounded by beautiful scenery, attracting many international travelers yearly."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Planning a Trip",
        zh: "情景对话：旅游与换乘",
        tip: "Discuss a destination and how to get there!",
        teacher: "Pairs plan a short trip using 目的地, 乘坐, and 景区.",
        prompt: ["Your Turn", "这次旅行的目的地是…… / 我们乘坐……去。", "Zhè cì lǚxíng de mùdìdì shì... / Wǒmen chéngzuò... qù.", "This trip's destination is... / We're taking..."],
        items: [
          ["你这次度假的目的地是哪里？", "Nǐ zhè cì dùjià de mùdìdì shì nǎlǐ?", "Where is your destination for this vacation?", "A"],
          ["我打算坐动车去北部的一个古城看看风景。", "Wǒ dǎsuàn zuò dòngchē qù běibù de yí ge gǔchéng kànkan fēngjǐng.", "I plan to take the bullet train to an old town in the north to see the scenery.", "B"],
          ["那边离市区远吗？听说还要换乘大巴？", "Nàbiān lí shìqū yuǎn ma? Tīngshuō hái yào huànchéng dàbā?", "Is it far from downtown? Heard you also have to transfer to a coach bus?", "A"],
          ["对，出站对面就有大巴，大概一小时就到景区门口了！", "Duì, chūzhàn duìmiàn jiù yǒu dàbā, dàgài yì xiǎoshí jiù dào jǐngqū ménkǒu le!", "Yes, there's a bus right opposite the station exit—about an hour to the scenic area entrance!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk4-05",
    level: "hsk4",
    no: "05",
    title: "Home, Chores & Shopping",
    zh: "居家、日常与购物",
    homework: ["measure-words"],
    slides: [
      {
        kind: "intro",
        title: "Home Life & Smart Shopping",
        zh: "生活习惯与消费",
        tip: "Today's goal: talk about renting an apartment, household chores, clothing, prices, and discounts.",
        teacher: "Highlight 打折 (discount) and 结账 (pay the bill) for practical daily Mandarin.",
        items: []
      },
      {
        kind: "vocab",
        title: "Rooms & Home Items",
        zh: "客厅、厨房与日用品",
        tip: "大厅 = lobby/hall; 客厅 = living room; 厨房 = kitchen; 厕所 = restroom.",
        teacher: "Practice: 请把毛巾和牙膏放在厕所里。",
        items: [
          ["客厅 / 大厅 / 厨房 / 厕所", "kètīng / dàtīng / chúfáng / cèsuǒ", "living room / hall / kitchen / toilet"],
          ["窗 / 窗户 / 院子 / 家具", "chuāng / chuānghu / yuànzi / jiājù", "window / courtyard / furniture"],
          ["镜子 / 桶 / 毛巾 / 牙膏 / 纸巾", "jìngzi / tǒng / máojīn / yágāo / zhǐjīn", "mirror / bucket / towel / toothpaste / tissue"],
          ["袋子 / 盒子 / 背包 / 钥匙 / 密码", "dàizi / hézi / bēibāo / yàoshi / mìmǎ", "bag / box / backpack / key / password"]
        ]
      },
      {
        kind: "vocab",
        title: "Renting & Chores",
        zh: "房租、擦与整理",
        tip: "收拾 (shōushi) = tidy up / pack up!",
        teacher: "Ask: 你周末怎么收拾房间？",
        items: [
          ["房租 / 租 / 出租", "fángzū / zū / chūzū", "rent / to rent / rent out"],
          ["擦 / 收拾 / 整理", "cā / shōushi / zhěnglǐ", "wipe / tidy up / organize"],
          ["装 / 挂 / 扔", "zhuāng / guà / rēng", "pack, install / hang / throw"],
          ["垃圾 / 塑料 / 理发", "lājī / sùliào / lǐfà", "trash / plastic / haircut"]
        ]
      },
      {
        kind: "vocab",
        title: "Clothes & Accessories",
        zh: "穿戴与衣物",
        tip: "穿 = wear clothes/shoes; 戴 (dài) = wear accessories (glasses, hat, watch)!",
        teacher: "Contrast 穿 (coat/sweater/socks) vs 戴 (hat/glasses/watch).",
        items: [
          ["戴 / 脱", "dài / tuō", "wear (accessories) / take off"],
          ["毛衣 / 外套", "máoyī / wàitào", "sweater / coat, jacket"],
          ["皮鞋 / 袜子 / 帽子", "píxié / wàzi / màozi", "leather shoes / socks / hat"],
          ["表 / 眼镜", "biǎo / yǎnjìng", "watch / glasses"]
        ]
      },
      {
        kind: "vocab",
        title: "Shopping, Prices & Paying",
        zh: "购物、打折与结账",
        tip: "打折 (dǎzhé): 打八折 = 20% off (you pay 80%)!",
        teacher: "Explain Chinese discount numbers: 打七折 = 30% off!",
        items: [
          ["购物 / 逛 / 商品 / 牌子 / 牌", "gòuwù / guàng / shāngpǐn / páizi / pái", "shop / stroll / goods / brand"],
          ["价格 / 价钱 / 低价 / 高价", "jiàgé / jiàqián / dījià / gāojià", "price / low price / high price"],
          ["打折 / 免费 / 收费 / 质量 / 标准", "dǎzhé / miǎnfèi / shōufèi / zhìliàng / biāozhǔn", "discount / free / charge / quality / standard"],
          ["现金 / 零钱 / 零花钱 / 付 / 支付 / 购买 / 结账 / 赚 / 存", "xiànjīn / língqián / línghuāqián / fù / zhīfù / gòumǎi / jiézhàng / zhuàn / cún", "cash / change / pocket money / pay / buy / checkout / earn / save"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Notice 顺便 ('conveniently / while you're at it') and 麻烦!",
        teacher: "Hide Pinyin on the second pass.",
        items: [
          ["周末我把客厅和厨房擦干净，顺便把垃圾扔了。", "Zhōumò wǒ bǎ kètīng hé chúfáng cā gānjìng, shùnbiàn bǎ lājī rēng le.", "On the weekend I wiped the living room and kitchen clean, and took out the trash while at it."],
          ["这件外套质量很好，今天还打折，比平时的价格便宜不少。", "Zhè jiàn wàitào zhìliàng hěn hǎo, jīntiān hái dǎzhé, bǐ píngshí de jiàgé piányi bùshǎo.", "This jacket is great quality and on sale today—much cheaper than usual."],
          ["麻烦问一下，这里可以用手机支付吗，还是只能付现金？", "Máfan wèn yíxià, zhèlǐ kěyǐ yòng shǒujī zhīfù ma, háishi zhǐ néng fù xiànjīn?", "Excuse me, can I pay by phone here, or cash only?"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: At the Store",
        zh: "情景对话：逛街购物",
        tip: "Ask about brands, discounts, and payment!",
        teacher: "Pairs roleplay shopping for clothes.",
        prompt: ["Your Turn", "请问这个打折吗？ / 麻烦您，我想……", "Qǐngwèn zhège dǎzhé ma? / Máfan nín, wǒ xiǎng...", "Excuse me, is this on sale? / Could you please..."],
        items: [
          ["你好！这件毛衣和那顶帽子今天打折吗？", "Nǐ hǎo! Zhè jiàn máoyī hé nà dǐng màozi jīntiān dǎzhé ma?", "Hi! Are this sweater and that hat on sale today?", "A"],
          ["毛衣打八折，帽子免费送！这个牌子质量特别好。", "Máoyī dǎ bā zhé, màozi miǎnfèi sòng! Zhège páizi zhìliàng tèbié hǎo.", "The sweater is 20% off and the hat comes free! This brand is great quality.", "B"],
          ["太划算了！顺便帮我拿一个大袋子装起来吧。", "Tài huásuàn le! Shùnbiàn bāng wǒ ná yí ge dà dàizi zhuāng qǐlái ba.", "Such a good deal! Also grab me a big bag to pack them in.", "A"],
          ["好的，请到前面结账，现金或者扫码支付都可以。", "Hǎo de, qǐng dào qiánmiàn jiézhàng, xiànjīn huòzhě sǎomǎ zhīfù dōu kěyǐ.", "Sure, please check out up front—cash or scan-to-pay both work.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk4-06",
    level: "hsk4",
    no: "06",
    title: "Food, Flavors & Dining",
    zh: "美食、口味与聚餐",
    homework: ["food-drink"],
    slides: [
      {
        kind: "intro",
        title: "Flavors & Dining Together",
        zh: "酸甜苦辣咸",
        tip: "Today's goal: describe all five tastes, order meals and drinks, and toast with friends!",
        teacher: "Review the classic 5 tastes: 酸 (sour), 甜 (sweet), 苦 (bitter), 辣 (spicy), 咸 (salty).",
        items: []
      },
      {
        kind: "vocab",
        title: "Dining & Meals",
        zh: "餐厅、厨师与三餐",
        tip: "早餐/午餐/晚餐 are slightly more formal than 早饭/午饭/晚饭.",
        teacher: "Ask: 你平时吃快餐还是自己做中餐？",
        items: [
          ["餐厅 / 食堂 / 厨师", "cāntīng / shítáng / chúshī", "restaurant / cafeteria / chef"],
          ["美食 / 食品 / 食物", "měishí / shípǐn / shíwù", "delicious food / food"],
          ["早餐 / 午餐 / 晚餐", "zǎocān / wǔcān / wǎncān", "breakfast / lunch / dinner"],
          ["快餐 / 小吃 / 零食 / 中餐", "kuàicān / xiǎochī / língshí / zhōngcān", "fast food / snack / snacks / Chinese food"]
        ]
      },
      {
        kind: "vocab",
        title: "Snacks, Fruit & Drinks",
        zh: "点心、水果与饮品",
        tip: "西红柿 (xīhóngshì) = tomato; 酸奶 (suānnǎi) = 'sour milk' = yogurt!",
        teacher: "Ask: 喝果汁、汽水还是茶叶？",
        items: [
          ["饼干 / 馒头 / 巧克力 / 酸奶", "bǐnggān / mántou / qiǎokèlì / suānnǎi", "biscuit / steamed bun / chocolate / yogurt"],
          ["西红柿 / 葡萄", "xīhóngshì / pútao", "tomato / grape"],
          ["果汁 / 汽水 / 茶叶", "guǒzhī / qìshuǐ / cháyè", "juice / soda / tea leaves"],
          ["白酒 / 葡萄酒", "báijiǔ / pútaojiǔ", "liquor / wine"]
        ]
      },
      {
        kind: "vocab",
        title: "Tastes & Cooking",
        zh: "味道与烹饪",
        tip: "味道 (wèidào) = taste/flavor/smell; 香 (xiāng) = fragrant / smells delicious!",
        teacher: "Have students name a food that is 酸, 辣, 甜, 苦, or 咸.",
        items: [
          ["味道 / 味 / 汤 / 盐 / 油", "wèidào / wèi / tāng / yán / yóu", "flavor / soup / salt / oil"],
          ["酸 / 辣 / 苦 / 咸", "suān / là / kǔ / xián", "sour / spicy / bitter / salty"],
          ["香 / 鲜 / 烤 / 刀", "xiāng / xiān / kǎo / dāo", "fragrant / fresh / roast / knife"],
          ["干 / 熟 / 干杯 / 聚餐 / 顿 / 剩", "gān / shú / gānbēi / jùcān / dùn / shèng", "dry / ripe, cooked / cheers / dine together / MW: meal / left over"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud together and check tone accuracy on 酸, 辣, 咸, 香.",
        items: [
          ["这家餐厅的厨师很厉害，做的中餐味道又香又鲜！", "Zhè jiā cāntīng de chúshī hěn lìhai, zuò de zhōngcān wèidào yòu xiāng yòu xiān!", "This restaurant's chef is amazing—his Chinese dishes are fragrant and fresh!"],
          ["我不怎么能吃辣，麻烦少放点儿盐和油，再来一碗西红柿汤。", "Wǒ bù zěnme néng chī là, máfan shǎo fàng diǎnr yán hé yóu, zài lái yì wǎn xīhóngshì tāng.", "I can't handle much spice—please use less salt and oil, and add a bowl of tomato soup."],
          ["今天大家聚餐，为了庆祝成功，我们一起干杯！", "Jīntiān dàjiā jùcān, wèile qìngzhù chénggōng, wǒmen yìqǐ gānbēi!", "Everyone is dining together today—to celebrate our success, let's toast!"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Group Dinner",
        zh: "情景对话：聚餐点菜",
        tip: "Discuss tastes and order a meal together!",
        teacher: "Pairs talk about their favorite snacks and flavors.",
        prompt: ["Your Turn", "你喜欢吃……口味的吗？ / 干杯！", "Nǐ xǐhuan chī... kǒuwèi de ma? / Gānbēi!", "Do you like ... flavors? / Cheers!"],
        items: [
          ["好久没聚餐了，这顿我请客，大家随便点！", "Hǎojiǔ méi jùcān le, zhè dùn wǒ qǐngkè, dàjiā suíbiàn diǎn!", "Haven't dined together in ages—this meal's on me, order whatever you like!", "A"],
          ["谢谢！我想要烤鱼和西红柿汤，不知道辣不辣？", "Xièxie! Wǒ xiǎng yào kǎoyú hé xīhóngshì tāng, bù zhīdào là bú là?", "Thanks! I'd like grilled fish and tomato soup—wonder if it's spicy?", "B"],
          ["放心，味道不会太辣，我们再来点儿酸奶和果汁。", "Fàngxīn, wèidào bú huì tài là, wǒmen zài lái diǎnr suānnǎi hé guǒzhī.", "Don't worry, it won't be too spicy; let's also get yogurt and juice.", "A"],
          ["菜不够的话再点，别剩太多就好！来，干杯！", "Cài bú gòu dehuà zài diǎn, bié shèng tài duō jiù hǎo! Lái, gānbēi!", "If it's not enough we'll order more—just don't leave too much! Come on, cheers!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk4-07",
    level: "hsk4",
    no: "07",
    title: "Sports, Arts & Entertainment",
    zh: "健身、艺术与娱乐",
    homework: ["idioms"],
    slides: [
      {
        kind: "intro",
        title: "Sports, Music & Shows",
        zh: "运动、聚会与演出",
        tip: "Today's goal: talk about working out, ball games, concerts, operas, and celebrating together.",
        teacher: "Highlight 精彩 (brilliant/exciting) and 热闹 (lively/bustling).",
        items: []
      },
      {
        kind: "vocab",
        title: "Fitness & Team Sports",
        zh: "健身、排球与乒乓球",
        tip: "排球 = volleyball; 乒乓球 = ping-pong / table tennis; 队列/排队 = line up.",
        teacher: "Ask: 你喜欢去健身房还是在操场运动？",
        items: [
          ["健身 / 健身房 / 操场", "jiànshēn / jiànshēnfáng / cāochǎng", "work out / gym / playground"],
          ["排 / 排队 / 排球 / 乒乓球", "pái / páiduì / páiqiú / pīngpāngqiú", "row / queue / volleyball / ping-pong"],
          ["队 / 队员 / 队长 / 球队 / 球迷", "duì / duìyuán / duìzhǎng / qiúduì / qiúmí", "team / player / captain / ball team / fan"],
          ["教练 / 拍 / 动作 / 步 / 散步", "jiàoliàn / pāi / dòngzuò / bù / sànbù", "coach / pat, racket / move / step / stroll"]
        ]
      },
      {
        kind: "vocab",
        title: "Competitions & Winning",
        zh: "参赛、打败与获奖",
        tip: "赢 (win) ↔ 输 (lose); 打败 (defeat someone)!",
        teacher: "Practice: 我们队赢了，获得了第一名！",
        items: [
          ["参赛 / 大赛 / 竞争", "cānsài / dàsài / jìngzhēng", "compete / grand contest / compete"],
          ["打败 / 赢 / 赢得 / 输", "dǎbài / yíng / yíngdé / shū", "defeat / win / win / lose"],
          ["获奖 / 奖 / 精彩", "huòjiǎng / jiǎng / jīngcǎi", "win award / prize / brilliant"]
        ]
      },
      {
        kind: "vocab",
        title: "Parties & Performing Arts",
        zh: "聚会、钢琴与演出",
        tip: "弹 (tán) is the verb for playing stringed/keyboard instruments: 弹钢琴!",
        teacher: "Note: 京剧 (Beijing opera), 话剧 (stage play/drama), 电视剧 (TV drama).",
        items: [
          ["游玩 / 聚 / 聚会 / 庆祝 / 红包", "yóuwán / jù / jùhuì / qìngzhù / hóngbāo", "sightsee / gather / party / celebrate / red envelope"],
          ["艺术 / 钢琴 / 琴 / 弹", "yìshù / gāngqín / qín / tán", "art / piano / instrument / play"],
          ["歌声 / 歌手 / 演 / 演出 / 演员", "gēshēng / gēshǒu / yǎn / yǎnchū / yǎnyuán", "singing / singer / perform / show / actor"],
          ["京剧 / 话剧 / 电视剧 / 剧院", "jīngjù / huàjù / diànshìjù / jùyuàn", "Beijing opera / play / TV drama / theater"]
        ]
      },
      {
        kind: "vocab",
        title: "Media & Atmosphere",
        zh: "视频、观众与热闹",
        tip: "观众 = viewers/audience; 听众 = listeners!",
        teacher: "Ask: 你平时看视频还是听广播？",
        items: [
          ["播放 / 视频 / 广播 / 广告", "bōfàng / shìpín / guǎngbō / guǎnggào", "play / video / broadcast / ad"],
          ["观众 / 听众", "guānzhòng / tīngzhòng", "audience / listeners"],
          ["热闹 / 有趣 / 无聊 / 开玩笑", "rènao / yǒuqù / wúliáo / kāi wánxiào", "lively / interesting / boring / joke"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud together and check tone accuracy.",
        items: [
          ["昨晚的演出非常精彩，歌手一出场，剧院里的观众就热烈鼓掌。", "Zuówǎn de yǎnchū fēicháng jīngcǎi, gēshǒu yì chūchǎng, jùyuàn lǐ de guānzhòng jiù rèliè gǔzhǎng.", "Last night's show was brilliant—as soon as the singer appeared, the theater audience applauded warmly."],
          ["我们球队在这次大赛中打败了对手，赢得了冠军，教练特别高兴！", "Wǒmen qiúduì zài zhè cì dàsài zhōng dǎbài le duìshǒu, yíngdé le guànjūn, jiàoliàn tèbié gāoxìng!", "Our team defeated the opponent in this major contest and won the championship—our coach is thrilled!"],
          ["春节大家聚会庆祝，长辈给孩子们发红包，家里热闹极了！", "Chūnjié dàjiā jùhuì qìngzhù, zhǎngbèi gěi háizimen fā hóngbāo, jiā lǐ rènao jíle!", "At Spring Festival everyone gathers to celebrate, elders give kids red envelopes, and home is super lively!"]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Weekend Show or Match",
        zh: "情景对话：看演出与比赛",
        tip: "Invite a classmate to a game, concert, or movie!",
        teacher: "Pairs talk about a recent show or sports match they watched.",
        prompt: ["Your Turn", "你最近看过什么精彩的……？ / 我们去……吧！", "Nǐ zuìjìn kànguo shénme jīngcǎi de...? / Wǒmen qù... ba!", "What brilliant ... have you seen lately? / Let's go to..."],
        items: [
          ["听说剧院周末有一场话剧演出，你去吗？", "Tīngshuō jùyuàn zhōumò yǒu yì chǎng huàjù yǎnchū, nǐ qù ma?", "Heard there's a play at the theater this weekend—are you going?", "A"],
          ["想去！不过我周六上午得先去健身房，下午还要打排球。", "Xiǎng qù! Búguò wǒ zhōuliù shàngwǔ děi xiān qù jiànshēnfáng, xiàwǔ hái yào dǎ páiqiú.", "I'd love to! Though Saturday morning I have to hit the gym, and play volleyball in the afternoon.", "B"],
          ["没关系，演出晚上才开始！听说演员们都很厉害。", "Méiguānxi, yǎnchū wǎnshang cái kāishǐ! Tīngshuō yǎnyuánmen dōu hěn lìhai.", "No worries, the show starts in the evening! Heard the actors are awesome.", "A"],
          ["好啊，看完演出我们还能去散步、吃点儿美食！", "Hǎo a, kàn wán yǎnchū wǒmen hái néng qù sànbù, chī diǎnr měishí!", "Sounds great—after the show we can go for a walk and eat good food!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk4-08",
    level: "hsk4",
    no: "08",
    title: "Health, Body & Nature",
    zh: "健康、自然与环保",
    homework: ["tricky-sounds"],
    slides: [
      {
        kind: "intro",
        title: "Wellness & The Natural World",
        zh: "生命、气候与环保",
        tip: "Today's goal: talk about medical checkups, body parts, weather extremes, wildlife, and protecting the environment.",
        teacher: "Highlight 环保 (environmental protection) and 大自然 (nature).",
        items: []
      },
      {
        kind: "vocab",
        title: "Medical Checkups & Symptoms",
        zh: "体检、体温与打针",
        tip: "大夫 (dàifu) is a common spoken word for doctor in northern China!",
        teacher: "Practice: 我咳嗽、头痛，受不了了！",
        items: [
          ["大夫 / 护士", "dàifu / hùshi", "doctor / nurse"],
          ["体检 / 体温 / 体重", "tǐjiǎn / tǐwēn / tǐzhòng", "checkup / body temp / weight"],
          ["打针 / 咳 / 咳嗽", "dǎzhēn / ké / késou", "get a shot / cough"],
          ["受伤 / 头痛 / 痛 / 难受 / 受不了", "shòushāng / tóutòng / tòng / nánshòu / shòubuliǎo", "injured / headache / ache / unwell / unbearable"]
        ]
      },
      {
        kind: "vocab",
        title: "Body, Rest & Life",
        zh: "身体部位与作息",
        tip: "困 (kùn) = sleepy; 醒 (xǐng) = wake up; 躺 (tǎng) = lie down.",
        teacher: "Point out 鼻子 (nose), 胳膊 (arm), 肚子 (belly), 皮肤 (skin).",
        items: [
          ["肚子 / 鼻子 / 胳膊 / 皮肤", "dùzi / bízi / gēbo / pífū", "belly / nose / arm / skin"],
          ["血 / 汗 / 身 / 全身 / 力气", "xiě / hàn / shēn / quánshēn / lìqi", "blood / sweat / body / whole body / strength"],
          ["困 / 醒 / 躺", "kùn / xǐng / tǎng", "sleepy / wake up / lie down"],
          ["生命 / 死", "shēngmìng / sǐ", "life / die"]
        ]
      },
      {
        kind: "vocab",
        title: "Climate & Temperatures",
        zh: "气候、气温与冷暖",
        tip: "摄氏度 (shèshìdù) = °C! 零下十度 = -10°C!",
        teacher: "Ask: 你们老家冬天最低气温多少摄氏度？",
        items: [
          ["大自然 / 地球 / 阳光 / 空气", "dàzìrán / dìqiú / yángguāng / kōngqì", "nature / Earth / sunlight / air"],
          ["气候 / 气温 / 摄氏度 / 零下", "qìhòu / qìwēn / shèshìdù / líng xià", "climate / air temp / Celsius / below zero"],
          ["寒冷 / 凉 / 暖和", "hánlěng / liáng / nuǎnhuo", "frigid / cool / warm"],
          ["吹 / 云", "chuī / yún", "blow / cloud"]
        ]
      },
      {
        kind: "vocab",
        title: "Forests, Wildlife & Green Living",
        zh: "森林、动物与环保",
        tip: "种 (zhòng, 4th tone) = to plant; 种 (zhǒng, 3rd tone) = kind/type.",
        teacher: "Ask: 我们怎么保护大自然，减少污染？",
        items: [
          ["森林 / 树林 / 植物", "sēnlín / shùlín / zhíwù", "forest / woods / plant"],
          ["叶子 / 鲜花 / 种", "yèzi / xiānhuā / zhòng", "leaf / fresh flower / to plant"],
          ["熊 / 老虎", "xióng / lǎohǔ", "bear / tiger"],
          ["环保 / 污染", "huánbǎo / wūrǎn", "eco-friendly / pollution"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud together and check 摄氏度 and 环保.",
        items: [
          ["北方冬天非常寒冷，气温常常降到零下十摄氏度左右。", "Běifāng dōngtiān fēicháng hánlěng, qìwēn chángcháng jiàng dào líng xià shí shèshìdù zuǒyòu.", "Northern winters are frigid; temperatures often drop to around minus 10 degrees Celsius."],
          ["他有点儿咳嗽和头痛，大夫给他量了体温，说不用打针。", "Tā yǒudiǎnr késou hé tóutòng, dàifu gěi tā liáng le tǐwēn, shuō búyòng dǎzhēn.", "He had a cough and headache; the doctor took his temperature and said no shot was needed."],
          ["多植树造林、减少塑料污染，才能保护地球和美丽的森林。", "Duō zhíshù zàolín, jiǎnshǎo sùliào wūrǎn, cái néng bǎohù dìqiú hé měilì de sēnlín.", "Planting more trees and reducing plastic pollution is how we protect Earth and our forests."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: At the Clinic",
        zh: "情景对话：看大夫与体检",
        tip: "Describe symptoms and give health advice!",
        teacher: "Pairs roleplay a doctor/nurse and a patient.",
        prompt: ["Your Turn", "我有点儿…… / 大夫，我……", "Wǒ yǒudiǎnr... / Dàifu, wǒ...", "I feel a bit... / Doctor, I..."],
        items: [
          ["大夫，我从昨天开始就一直咳嗽，全身没有力气。", "Dàifu, wǒ cóng zuótiān kāishǐ jiù yìzhí késou, quánshēn méiyǒu lìqi.", "Doctor, I've been coughing since yesterday and have no strength in my body.", "A"],
          ["别紧张，我们先量一下体温，看看发不发烧。", "Bié jǐnzhāng, wǒmen xiān liáng yíxià tǐwēn, kànkan fā bù fāshāo.", "Don't worry—let's take your temperature first to check for fever.", "B"],
          ["我昨晚困得早，躺下却睡不着，真难受。", "Wǒ zuówǎn kùn de zǎo, tǎngxià què shuì bu zháo, zhēn nánshòu.", "I was sleepy early last night, yet couldn't sleep when lying down—awful.", "A"],
          ["只是天气太寒冷着凉了，不用打针，多喝水注意休息就好！", "Zhǐshì tiānqì tài hánlěng zháoliáng le, búyòng dǎzhēn, duō hē shuǐ zhùyì xiūxi jiù hǎo!", "It's just a chill from the freezing weather—no shot needed; drink water and rest!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk4-09",
    level: "hsk4",
    no: "09",
    title: "Emotions, Thoughts & Values",
    zh: "情感、想法与价值观",
    homework: ["idioms"],
    slides: [
      {
        kind: "intro",
        title: "Expressing Feelings & Opinions",
        zh: "心情、梦想与态度",
        tip: "Today's goal: express gratitude, apologies, dreams, doubts, and give constructive feedback.",
        teacher: "Notice how 感 (feeling) builds 感动, 感人, 感觉, 感受, 感情, 感谢!",
        items: []
      },
      {
        kind: "vocab",
        title: "Heart, Love & Gratitude",
        zh: "内心、爱情与感动",
        tip: "感动 = be moved/touched; 感人 = touching/moving (describing a story or movie)!",
        teacher: "Contrast 感动 (I am moved) vs 感人 (the film is touching).",
        items: [
          ["心 / 内心 / 心情", "xīn / nèixīn / xīnqíng", "heart / inner self / mood"],
          ["感情 / 爱情 / 爱心", "gǎnqíng / àiqíng / àixīn", "emotion / romance / compassion"],
          ["感 / 感动 / 感人 / 感觉 / 感受", "gǎn / gǎndòng / gǎnrén / gǎnjué / gǎnshòu", "sense / moved / touching / feel"],
          ["感谢 / 尊重 / 原谅", "gǎnxiè / zūnzhòng / yuánliàng", "thank / respect / forgive"]
        ]
      },
      {
        kind: "vocab",
        title: "Joy, Dreams & Happiness",
        zh: "兴奋、梦想与幸福",
        tip: "梦 = dream (sleeping); 梦想 = dream/aspiration (or 'to dream of').",
        teacher: "Ask: 你最大的梦想或理想是什么？",
        items: [
          ["激动 / 兴奋 / 愉快 / 幸福 / 美好", "jīdòng / xīngfèn / yúkuài / xìngfú / měihǎo", "excited / thrilled / pleasant / happy / wonderful"],
          ["梦 / 梦想 / 做梦 / 理想", "mèng / mèngxiǎng / zuòmèng / lǐxiǎng", "dream / aspiration / dream / ideal"],
          ["祝 / 祝贺", "zhù / zhùhè", "wish / congratulate"],
          ["表扬 / 鼓励", "biǎoyáng / gǔlì", "praise / encourage"]
        ]
      },
      {
        kind: "vocab",
        title: "Stress, Regret & Doubt",
        zh: "烦恼、紧张与后悔",
        tip: "抱歉 (bàoqiàn) is a sincere 'I'm sorry / apologetic'; 后悔 = regret doing something.",
        teacher: "Practice: 真抱歉！ / 别紧张！ / 我很后悔。",
        items: [
          ["伤心 / 失望 / 烦恼 / 烦", "shāngxīn / shīwàng / fánnǎo / fán", "sad / disappointed / worried / annoyed"],
          ["吃惊 / 紧张 / 抱歉", "chījīng / jǐnzhāng / bàoqiàn", "startled / nervous / apologetic"],
          ["后悔 / 怀疑 / 羡慕", "hòuhuǐ / huáiyí / xiànmù", "regret / doubt / envy, admire"],
          ["批评 / 辛苦 / 难忘", "pīpíng / xīnkǔ / nánwàng", "criticize / hard-working / unforgettable"]
        ]
      },
      {
        kind: "vocab",
        title: "Thinking, Judging & Attitude",
        zh: "态度、印象与判断",
        tip: "看法 (view/opinion on something) vs 想法 (idea/thought).",
        teacher: "Ask: 你对这件事有什么看法？",
        items: [
          ["态度 / 印象", "tàidù / yìnxiàng", "attitude / impression"],
          ["看法 / 想法 / 理解", "kànfǎ / xiǎngfǎ / lǐjiě", "view / thought / understand"],
          ["回忆 / 猜 / 判断 / 考虑", "huíyì / cāi / pànduàn / kǎolǜ", "recall / guess / judge / consider"],
          ["放弃 / 放松", "fàngqì / fàngsōng", "give up / relax"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students read aloud with feeling.",
        items: [
          ["这个真实的故事非常感人，大家听完以后都很感动。", "Zhège zhēnshí de gùshi fēicháng gǎnrén, dàjiā tīng wán yǐhòu dōu hěn gǎndòng.", "This true story is deeply touching; everyone was moved after hearing it."],
          ["只要不放弃梦想，保持积极的态度，再辛苦也值得！", "Zhǐyào bú fàngqì mèngxiǎng, bǎochí jījí de tàidù, zài xīnkǔ yě zhídé!", "As long as you don't give up your dream and keep a positive attitude, no matter how hard, it's worth it!"],
          ["真抱歉让你久等了，我刚才在考虑你的建议，现在完全理解了。", "Zhēn bàoqiàn ràng nǐ jiǔ děng le, wǒ gāngcái zài kǎolǜ nǐ de jiànyì, xiànzài wánquán lǐjiě le.", "So sorry to keep you waiting—I was considering your suggestion and now fully understand."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Encouraging a Friend",
        zh: "情景对话：鼓励与梦想",
        tip: "Encourage a classmate who feels nervous or disappointed!",
        teacher: "Pairs practice giving encouragement using 鼓励, 放松, and 相信.",
        prompt: ["Your Turn", "别紧张，…… / 我很羡慕你的……", "Bié jǐnzhāng,... / Wǒ hěn xiànmù nǐ de...", "Don't be nervous,... / I really admire your..."],
        items: [
          ["明天的演讲比赛我有点儿紧张，真怕自己失败。", "Míngtiān de yǎnjiǎng bǐsài wǒ yǒudiǎnr jǐnzhāng, zhēn pà zìjǐ shībài.", "I'm a bit nervous for tomorrow's speech contest—afraid I'll fail.", "A"],
          ["别紧张，放松点！你准备得这么认真，大家都会表扬你的。", "Bié jǐnzhāng, fàngsōng diǎn! Nǐ zhǔnbèi de zhème rènzhēn, dàjiā dōu huì biǎoyáng nǐ de.", "Don't be nervous, relax! You prepared so earnestly—everyone will praise you.", "B"],
          ["谢谢你的鼓励！这对我来说真是一次难忘的经历。", "Xièxie nǐ de gǔlì! Zhè duì wǒ lái shuō zhēn shì yí cì nánwàng de jīnglì.", "Thanks for the encouragement! This is truly an unforgettable experience for me.", "A"],
          ["加油！提前祝贺你取得好成绩！", "Jiāyóu! Tíqián zhùhè nǐ qǔdé hǎo chéngjì!", "You've got this! Congrats in advance on a great result!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk4-10",
    level: "hsk4",
    no: "10",
    title: "Internet, Media & Communication",
    zh: "网络、沟通与信息",
    homework: ["connectors"],
    slides: [
      {
        kind: "intro",
        title: "Digital Life & Clear Communication",
        zh: "线上线下与表达",
        tip: "Today's goal: talk about websites, messaging, deliveries, explaining, and politely refusing or accepting.",
        teacher: "Highlight 线上 (online) ↔ 线下 (offline) and 转发 (forward/share).",
        items: []
      },
      {
        kind: "vocab",
        title: "Internet, Links & Delivery",
        zh: "互联网、网购与快递",
        tip: "网购 = online shopping; 快递 = express delivery; 扫码 = scan QR code!",
        teacher: "Ask: 你常网购吗？快递一般几天到？",
        items: [
          ["互联网 / 网页 / 网址 / 网友", "hùliánwǎng / wǎngyè / wǎngzhǐ / wǎngyǒu", "Internet / webpage / URL / netizen"],
          ["线上 / 线下 / 网购", "xiànshàng / xiànxià / wǎnggòu", "online / offline / shop online"],
          ["短信 / 快递 / 寄", "duǎnxìn / kuàidì / jì", "text message / delivery / send"],
          ["扫码 / 信号 / 信息 / 消息", "sǎomǎ / xìnhào / xìnxī / xiāoxi", "scan code / signal / info / news"]
        ]
      },
      {
        kind: "vocab",
        title: "Greeting, Replying & Explaining",
        zh: "沟通与回应",
        tip: "打扰 (bother/interrupt): 不好意思，打扰一下！(Sorry to bother you!)",
        teacher: "Practice: 麻烦你解释一下 / 我得道歉 / 谢谢提醒!",
        items: [
          ["联系 / 交流 / 打招呼 / 打扰", "liánxì / jiāoliú / dǎ zhāohu / dǎrǎo", "contact / communicate / greet / bother"],
          ["回复 / 回信 / 道歉 / 解释", "huífù / huíxìn / dàoqiàn / jiěshì", "reply / write back / apologize / explain"],
          ["答应 / 答 / 拒绝", "dāying / dá / jùjué", "promise, agree / reply / refuse"],
          ["邀请 / 提醒 / 谈 / 误会", "yāoqǐng / tíxǐng / tán / wùhuì", "invite / remind / talk / misunderstand"]
        ]
      },
      {
        kind: "vocab",
        title: "Guides, Proof & IDs",
        zh: "说明、证明与证件",
        tip: "身份证 (shēnfènzhèng) = national ID card; 证件 = ID / credentials.",
        teacher: "Model: 请带好你的身份证和相关证件。",
        items: [
          ["记者 / 说法 / 说明 / 说明书", "jìzhě / shuōfǎ / shuōmíng / shuōmíngshū", "reporter / wording / explain / manual"],
          ["证明 / 证件 / 身份证 / 证", "zhèngmíng / zhèngjiàn / shēnfènzhèng / zhèng", "prove / ID papers / ID card / cert"],
          ["点名 / 列 / 举 / 举例", "diǎnmíng / liè / jǔ / jǔlì", "roll call / list / raise / give example"],
          ["转发", "zhuǎnfā", "forward / repost"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students read aloud and summarize each sentence.",
        items: [
          ["我给你发了短信和网址，收到以后请回复我一下，别误会我的意思。", "Wǒ gěi nǐ fā le duǎnxìn hé wǎngzhǐ, shōudào yǐhòu qǐng huífù wǒ yíxià, bié wùhuì wǒ de yìsi.", "I sent you a text and URL; please reply when you get it so you don't misunderstand me."],
          ["线上交流虽然方便，但线下见面谈一谈往往能解决更多问题。", "Xiànshàng jiāoliú suīrán fāngbiàn, dàn xiànxià jiànmiàn tán yì tán wǎngwǎng néng jiějué gèng duō wèntí.", "Although online communication is convenient, meeting offline to talk often solves more problems."],
          ["办理入住的时候，工作人员提醒我们必须出示身份证或有效证件。", "Bànlǐ rùzhù de shíhou, gōngzuò rényuán tíxǐng wǒmen bìxū chūshì shēnfènzhèng huò yǒuxiào zhèngjiàn.", "When checking in, staff reminded us we must show our ID card or valid credentials."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Clarifying a Message",
        zh: "情景对话：联系与解释",
        tip: "Practice politely following up on a message or invitation!",
        teacher: "Pairs roleplay clearing up a small misunderstanding.",
        prompt: ["Your Turn", "不好意思打扰一下，我想解释……", "Bù hǎoyìsi dǎrǎo yíxià, wǒ xiǎng jiěshì...", "Sorry to bother you, I'd like to explain..."],
        items: [
          ["不好意思打扰一下！你收到我昨天寄的快递了吗？", "Bù hǎoyìsi dǎrǎo yíxià! Nǐ shōudào wǒ zuótiān jì de kuàidì le ma?", "Sorry to bother you! Did you get the package I sent yesterday?", "A"],
          ["刚收到！我正想给你回信呢，里面还附了说明书，真细心！", "Gāng shōudào! Wǒ zhèng xiǎng gěi nǐ huíxìn ne, lǐmiàn hái fù le shuōmíngshū, zhēn xìxīn!", "Just got it! I was about to write back—you even included the manual, so thoughtful!", "B"],
          ["顺便提醒你，周六的聚会我邀请了几位新朋友。", "Shùnbiàn tíxǐng nǐ, zhōuliù de jùhuì wǒ yāoqǐng le jǐ wèi xīn péngyou.", "Just a reminder, I invited a few new friends to Saturday's gathering.", "A"],
          ["太好了！我马上把地址信息转发给他们！", "Tài hǎo le! Wǒ mǎshàng bǎ dìzhǐ xìnxī zhuǎnfā gěi tāmen!", "Awesome! I'll forward the address info to them right away!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk4-11",
    level: "hsk4",
    no: "11",
    title: "Core Actions & Daily Verbs",
    zh: "核心动词与日常行为",
    homework: ["le-guo"],
    slides: [
      {
        kind: "intro",
        title: "High-Frequency HSK 4 Verbs",
        zh: "动作与变化",
        tip: "Today's goal: master essential everyday verbs—guaranteeing, fixing, improving, speeding up, and adapting.",
        teacher: "Have students make quick 4-word phrases with each new verb.",
        items: []
      },
      {
        kind: "vocab",
        title: "Physical Actions",
        zh: "抱、背、敲与拉推",
        tip: "背 (bēi, 1st tone) = carry on back (背包 backpack); 背 (bèi, 4th tone) = back / recite.",
        teacher: "Mime 拉 (pull) vs 推 (push), 抬头 (look up) vs 点头 (nod).",
        items: [
          ["保护 / 保证 / 抱 / 背", "bǎohù / bǎozhèng / bào / bēi", "protect / guarantee / hug / carry on back"],
          ["敲 / 拉 / 推 / 抬", "qiāo / lā / tuī / tái", "knock / pull / push / lift"],
          ["抬头 / 点头 / 掉 / 落", "táitóu / diǎntóu / diào / luò", "look up / nod / drop / fall"],
          ["留 / 留下 / 闻 / 破 / 修 / 修理", "liú / liúxia / wén / pò / xiū / xiūlǐ", "stay / leave behind / smell / break / repair"]
        ]
      },
      {
        kind: "vocab",
        title: "Changing, Increasing & Reducing",
        zh: "加快、加强与减少",
        tip: "加 (add/increase) ↔ 减 (reduce) / 降 (lower): 加快/加强 vs 减轻/减少/降低!",
        teacher: "Drill the pairs: 加快, 加强, 减少, 降低, 降温, 增加, 增长.",
        items: [
          ["弄 / 改 / 改变 / 陪", "nòng / gǎi / gǎibiàn / péi", "handle / alter / change / accompany"],
          ["加快 / 加强 / 加入", "jiākuài / jiāqiáng / jiārù", "speed up / strengthen / join"],
          ["减 / 减轻 / 减少 / 降 / 降低 / 降价 / 降落 / 降温", "jiǎn / jiǎnqīng / jiǎnshǎo / jiàng / jiàngdī / jiàngjià / jiàngluò / jiàngwēn", "reduce / lighten / lower / drop price / land / cool"],
          ["增加 / 增长 / 积累", "zēngjiā / zēngzhǎng / jīlěi", "increase / grow / accumulate"]
        ]
      },
      {
        kind: "vocab",
        title: "Events, Time & Adapting",
        zh: "举办、适应与推迟",
        tip: "来得及 (can make it in time) ↔ 来不及 (too late / no time)!",
        teacher: "Practice: 别急，还来得及！ / 糟糕，来不及了！",
        items: [
          ["赶 / 赶快 / 赶紧 / 赶上 / 敢", "gǎn / gǎnkuài / gǎnjǐn / gǎnshàng / gǎn", "hurry / quickly / catch up / dare"],
          ["来得及 / 来不及", "láidejí / láibují", "in time / too late"],
          ["举办 / 举行 / 取消 / 推迟 / 推出", "jǔbàn / jǔxíng / qǔxiāo / tuīchí / tuīchū", "hold / convene / cancel / postpone / launch"],
          ["适合 / 适应 / 养成 / 值得 / 值", "shìhé / shìyìng / yǎngchéng / zhídé / zhí", "suit / adapt / cultivate / worth"]
        ]
      },
      {
        kind: "vocab",
        title: "Providing, Pointing & Summarizing",
        zh: "提供、指出与总结",
        tip: "提前 = ahead of time; 提出 = put forward; 提供 = provide; 提到 = mention!",
        teacher: "Highlight the 提 (tí) family and 指 (zhǐ = point).",
        items: [
          ["提 / 提出 / 提到 / 提供 / 提前", "tí / tíchū / tídào / tígōng / tíqián", "lift / propose / mention / provide / ahead"],
          ["停 / 停止 / 暂停 / 暂时", "tíng / tíngzhǐ / zàntíng / zànshí", "stop / halt / pause / temporary"],
          ["指 / 指出 / 重视 / 总结 / 作为", "zhǐ / zhǐchū / zhòngshì / zǒngjié / zuòwéi", "point / point out / value / summarize / serve as"],
          ["交 / 接受 / 进入 / 进行 / 禁止 / 使用 / 使", "jiāo / jiēshòu / jìnrù / jìnxíng / jìnzhǐ / shǐyòng / shǐ", "hand in / accept / enter / conduct / ban / use / make"]
        ]
      },
      {
        kind: "vocab",
        title: "More Useful Verbs",
        zh: "常见动作补充",
        tip: "着 (zháo) = catch/reach: 着火 (catch fire); 起到……作用 = play a ... role!",
        teacher: "Review 引起 (cause/arouse), 用来/用于 (used for), 允许 (allow).",
        items: [
          ["够 / 管 / 喊 / 活 / 活动", "gòu / guǎn / hǎn / huó / huódòng", "enough / manage / shout / live / activity"],
          ["流 / 流行 / 满 / 面对 / 失去", "liú / liúxíng / mǎn / miànduì / shīqù", "flow / popular / full / face / lose"],
          ["起到 / 取得 / 取 / 缺 / 缺少 / 入", "qǐdào / qǔdé / qǔ / quē / quēshǎo / rù", "play role / obtain / take / lack / enter"],
          ["上门 / 生 / 算 / 通过 / 引起 / 用来 / 用于 / 允许 / 着 / 着火 / 转", "shàngmén / shēng / suàn / tōngguò / yǐnqǐ / yònglái / yòngyú / yǔnxǔ / zháo / zháohuǒ / zhuǎn", "visit / grow / count / pass / cause / used for / allow / catch fire / turn"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud together and check tone accuracy.",
        items: [
          ["为了减轻工作压力，公司决定推迟会议，给大家提供更多休息时间。", "Wèile jiǎnqīng gōngzuò yālì, gōngsī juédìng tuīchí huìyì, gěi dàjiā tígōng gèng duō xiūxi shíjiān.", "To ease work pressure, the company decided to postpone the meeting and give everyone more rest."],
          ["只要养成按时预习的好习惯，你的口语水平一定会大大提高，完全来得及！", "Zhǐyào yǎngchéng ànshí yùxí de hǎo xíguàn, nǐ de kǒuyǔ shuǐpíng yídìng huì dàdà tígāo, wánquán láidejí!", "As long as you form the habit of previewing on time, your speaking will improve greatly—plenty of time!"],
          ["专家指出，多参加户外活动不仅能增强体质，还能让人更快适应新环境。", "Zhuānjiā zhǐchū, duō cānjiā hùwài huódòng bùjǐn néng zēngqiáng tǐzhì, hái néng ràng rén gèng kuài shìyìng xīn huánjìng.", "Experts point out that outdoor activities not only strengthen health, but also help people adapt faster."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Changing Plans",
        zh: "情景对话：调整安排",
        tip: "Practice postponing, canceling, or speeding up a plan!",
        teacher: "Pairs use 推迟, 来得及, and 提前.",
        prompt: ["Your Turn", "时间来得及吗？ / 我们提前……还是推迟……？", "Shíjiān láidejí ma? / Wǒmen tíqián... háishi tuīchí...?", "Is there enough time? / Should we move ... up or postpone...?"],
        items: [
          ["刚才收到通知，明天的活动因为降温可能会推迟。", "Gāngcái shōudào tōngzhī, míngtiān de huódòng yīnwèi jiàngwēn kěnéng huì tuīchí.", "Just got notice that tomorrow's event might be postponed due to the temperature drop.", "A"],
          ["啊，那不会取消吧？我还专门提前准备了材料呢。", "À, nà bú huì qǔxiāo ba? Wǒ hái zhuānmén tíqián zhǔnbèi le cáiliào ne.", "Oh, it won't be canceled, right? I specially prepared materials ahead of time.", "B"],
          ["放心，不会取消，只是改到下周举行，时间完全来得及。", "Fàngxīn, bú huì qǔxiāo, zhǐshì gǎi dào xià zhōu jǔxíng, shíjiān wánquán láidejí.", "Don't worry, not canceled—just moved to next week, plenty of time.", "A"],
          ["太好了！那我们刚好可以再仔细整理一下。", "Tài hǎo le! Nà wǒmen gānghǎo kěyǐ zài zǐxì zhěnglǐ yíxià.", "Great! Then we have just enough time to organize everything carefully.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk4-12",
    level: "hsk4",
    no: "12",
    title: "Logic, Time, Measure & Precision",
    zh: "逻辑、时间与精确表达",
    homework: ["comparisons", "connectors", "measure-words"],
    slides: [
      {
        kind: "intro",
        title: "Connecting Complex Ideas",
        zh: "HSK 4 逻辑与收官",
        tip: "Today's goal: master HSK 4 conjunctions, quantities, measure words, and nuanced adverbs.",
        teacher: "Celebrate with the class—completing this deck covers all 1,000 HSK 4 words!",
        items: []
      },
      {
        kind: "vocab",
        title: "HSK 4 Measure Words",
        zh: "常用量词",
        tip: "幅 (paintings), 棵 (trees), 篇 (essays), 首 (songs/poems), 座 (mountains/buildings/seats)!",
        teacher: "Drill: 一幅画, 一棵树, 一篇文章, 一首歌, 一座桥.",
        items: [
          ["倍 / 部 / 场 / 份 / 趟", "bèi / bù / chǎng / fèn / tàng", "times / part, MW: book / event / copy / trip"],
          ["幅 / 棵 / 篇 / 片 / 首", "fú / kē / piān / piàn / shǒu", "painting / tree / essay / slice / song"],
          ["台 / 项 / 座 / 组 / 列", "tái / xiàng / zuò / zǔ / liè", "machine / item / seat, building / group / row"],
          ["克 / 千克 / 公里 / 俩 / 两 / 秒 / 夜 / 夜晚 / 座位", "kè / qiānkè / gōnglǐ / liǎ / liǎng / miǎo / yè / yèwǎn / zuòwèi", "g / kg / km / both / MW / sec / night / seat"]
        ]
      },
      {
        kind: "vocab",
        title: "Quantities & Scope",
        zh: "数量与范围",
        tip: "绝大多数 = vast majority; 少数 = minority.",
        teacher: "Contrast 全部/所有 (all) vs 部分/少数 (part/minority).",
        items: [
          ["许多 / 大量 / 多数 / 少数 / 少量", "xǔduō / dàliàng / duōshù / shǎoshù / shǎoliàng", "many / large amount / majority / minority / small amount"],
          ["全部 / 全 / 全都 / 整个 / 整", "quánbù / quán / quándōu / zhěnggè / zhěng", "all / whole / entirely"],
          ["任何 / 所有 / 各 / 各地 / 各个 / 各位 / 各种", "rènhé / suǒyǒu / gè / gèdì / gègè / gèwèi / gèzhǒng", "any / all / each / everywhere / everyone / all kinds"],
          ["另 / 另外 / 此 / 此次 / 此外 / 一切", "lìng / lìngwài / cǐ / cǐ cì / cǐwài / yíqiè", "other / besides / this / this time / everything"]
        ]
      },
      {
        kind: "vocab",
        title: "Time & Frequency",
        zh: "时间与频率",
        tip: "从来 (from the past until now, often negative: 从来没去过) vs 往往 (usually/often).",
        teacher: "Contrast 原来 / 本来 ('originally / turns out').",
        items: [
          ["当时 / 目前 / 今后 / 将来 / 将要 / 将", "dāngshí / mùqián / jīnhòu / jiānglái / jiāngyào / jiāng", "then / currently / from now on / future / will"],
          ["之前 / 之后 / 之间 / 之中 / 底 / 底下 / 内", "zhīqián / zhīhòu / zhījiān / zhīzhōng / dǐ / dǐxia / nèi", "before / after / between / among / bottom / inside"],
          ["原来 / 本来 / 平常 / 偶尔 / 往往 / 老是", "yuánlái / běnlái / píngcháng / ǒu'ěr / wǎngwǎng / lǎoshì", "originally / usual / occasionally / often / always"],
          ["从来 / 从此 / 从中 / 接着 / 同时 / 再次 / 重新 / 重 / 首先 / 末 / 年底 / 日常 / 日期 / 日子 / 左右 / 永远 / 已", "cónglái / cóngcǐ / cóngzhōng / jiēzhe / tóngshí / zàicì / chóngxīn / chóng / shǒuxiān / mò / niándǐ / rìcháng / rìqī / rìzi / zuǒyòu / yǒngyuǎn / yǐ", "always / since then / next / meanwhile / again / first / end / daily / date / forever / already"]
        ]
      },
      {
        kind: "vocab",
        title: "Logic, Condition & Contrast",
        zh: "关联词与逻辑",
        tip: "既然 (since it's already true...) vs 如果/要是 (if...). 否则 = otherwise!",
        teacher: "Practice: 不仅……而且……, 不管……都……, 即使……也……",
        items: [
          ["按 / 按时 / 按照 / 对于 / 由 / 由于 / 因此 / 于是 / 与", "àn / ànshí / ànzhào / duìyú / yóu / yóuyú / yīncǐ / yúshì / yǔ", "press / on time / according to / regarding / due to / therefore / with"],
          ["并 / 并且 / 而 / 不过 / 然而 / 却 / 否则", "bìng / bìngqiě / ér / búguò / rán'ér / què / fǒuzé", "and / moreover / but / however / otherwise"],
          ["即使 / 既然 / 不管 / 不论 / 无论 / 要是 / 甚至 / 随着 / 再说", "jíshǐ / jìrán / bùguǎn / búlùn / wúlùn / yàoshi / shènzhì / suízhe / zàishuō", "even if / since / no matter / if / even / along with / besides"],
          ["不仅 / 不光 / 不必 / 不得不 / 不如 / 既 / 实际上 / 基本上 / 加上 / 是否 / 能否 / 能够 / 究竟 / 到底 / 难道 / 竟然 / 忽然 / 恐怕 / 也许 / 千万 / 大约 / 约 / 约会 / 等到 / 等", "bùjǐn / bùguāng / búbì / bùdébù / bùrú / jì / shíjìshàng / jīběnshàng / jiāshàng / shìfǒu / néng fǒu / nénggòu / jiūjìng / dàodǐ / nándào / jìngrán / hūrán / kǒngpà / yěxǔ / qiānwàn / dàyuē / yuē / yuēhuì / děngdào / děng", "not only / have to / not as good / actually / whether / after all / unexpectedly / perhaps / by all means / about / until / etc."]
        ]
      },
      {
        kind: "vocab",
        title: "Quality, Comparison & Nuance",
        zh: "对比、程度与细节",
        tip: "优点 (merit) ↔ 缺点 (defect); 好处 (benefit) ↔ 坏处 (harm).",
        teacher: "Review 真正/确实/肯定 (truly/certainly) and 详细 (detailed).",
        items: [
          ["好处 / 坏处 / 优点 / 缺点 / 区别 / 情况 / 特点 / 顺序 / 方式 / 方面 / 原因 / 结果 / 重点 / 内容 / 过程 / 条件", "hǎochù / huàichù / yōudiǎn / quēdiǎn / qūbié / qíngkuàng / tèdiǎn / shùnxù / fāngshì / fāngmiàn / yuányīn / jiéguǒ / zhòngdiǎn / nèiróng / guòchéng / tiáojiàn", "benefit / harm / merit / defect / difference / situation / feature / order / way / cause / result / key / content / process / condition"],
          ["法律 / 法 / 危险 / 复杂 / 丰富 / 多样 / 普遍 / 普通 / 正常 / 正确 / 真正 / 确实 / 肯定", "fǎlǜ / fǎ / wēixiǎn / fùzá / fēngfù / duōyàng / pǔbiàn / pǔtōng / zhèngcháng / zhèngquè / zhēnzhèng / quèshí / kěndìng", "law / danger / complex / rich / diverse / universal / ordinary / normal / correct / true / certainly"],
          ["完全 / 十分 / 更加 / 多么 / 稍微 / 稍 / 差点儿 / 大大 / 仅 / 仅仅 / 尽管 / 至少 / 共同 / 互相 / 同样 / 相同 / 相反 / 相比 / 相互 / 详细", "wánquán / shífēn / gèngjiā / duōme / shāowēi / shāo / chàdiǎnr / dàdà / jǐn / jǐnjǐn / jǐnguǎn / zhìshǎo / gòngtóng / hùxiāng / tóngyàng / xiāngtóng / xiāngfǎn / xiāngbǐ / xiānghù / xiángxì", "completely / very / more / how / slightly / almost / greatly / only / although / at least / mutual / same / opposite / detailed"],
          ["轻 / 轻松 / 严重 / 严格 / 粗 / 厚 / 亮 / 空 / 乱 / 棒 / 好笑 / 好好 / 假 / 迟 / 低 / 低于 / 高于 / 超过 / 高速 / 快速 / 美 / 美丽 / 样子 / 做法 / 当 / 自 / 者 / 之 / 啊 / 嗯 / 叫作 / 成为 / 分为 / 如同 / 一样 / 光 / 准 / 准确 / 准时 / 干 / 细 / 实在 / 不满 / 不便 / 不够 / 不过 / 基础 / 基本 / 基本上 / 关键", "qīng / qīngsōng / yánzhòng / yángé / cū / hòu / liàng / kōng / luàn / bàng / hǎoxiào / hǎohǎo / jiǎ / chí / dī / dīyú / gāoyú / chāoguò / gāosù / kuàisù / měi / měilì / yàngzi / zuòfǎ / dāng / zì / zhě / zhī / ā / ǹg / jiàozuò / chéngwéi / fēnwéi / rútóng / yíyàng / guāng / zhǔn / zhǔnquè / zhǔnshí / gān / xì / shízài / bùmǎn / búbiàn / búgòu / búguò / jīchǔ / jīběn / jīběnshàng / guānjiàn", "light / relaxed / serious / strict / thick / bright / messy / great / fake / late / low / exceed / fast / beautiful / practice / accurate / punctual / basic / key"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Final HSK 4 reading check—hide Pinyin and read smoothly!",
        teacher: "Congratulate students on completing all 1,000 HSK 4 words!",
        items: [
          ["既然我们已经了解了情况，就必须按照规定准时完成任务，否则会影响结果。", "Jìrán wǒmen yǐjīng liǎojiě le qíngkuàng, jiù bìxū ànzhào guīdìng zhǔnshí wánchéng rènwu, fǒuzé huì yǐngxiǎng jiéguǒ.", "Since we already understand the situation, we must follow the rules and finish on time, otherwise it affects the result."],
          ["无论过程多么复杂，只要大家互相支持、共同努力，最终肯定会成功！", "Wúlùn guòchéng duōme fùzá, zhǐyào dàjiā hùxiāng zhīchí, gòngtóng nǔlì, zuìzhōng kěndìng huì chénggōng!", "No matter how complex the process, as long as we support each other and work together, we'll succeed!"],
          ["实际上，学习语言的关键在于每天坚持积累，慢慢地你就会说得越来越流利。", "Shíjìshàng, xuéxí yǔyán de guānjiàn zàiyú měitiān jiānchí jīlěi, mànmàn de nǐ jiù huì shuō de yuèláiyuè liúlì.", "Actually, the key to learning a language lies in daily accumulation—gradually you'll speak more and more fluently."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Reflecting on Progress",
        zh: "情景对话：总结与展望",
        tip: "Reflect on what you've learned and share your next goal!",
        teacher: "Have pairs share one thing that surprised them (竟然) and one goal for HSK 5.",
        prompt: ["Your Turn", "既然……，今后我打算……", "Jìrán..., jīnhòu wǒ dǎsuàn...", "Since..., from now on I plan to..."],
        items: [
          ["时间过得真快，我们竟然把 HSK 4 的全部词汇都学完了！", "Shíjiān guò de zhēn kuài, wǒmen jìngrán bǎ HSK 4 de quánbù cíhuì dōu xué wán le!", "Time flies—we actually finished all of HSK 4 vocabulary!", "A"],
          ["是啊，我原来以为语法太复杂，实际上只要多用就容易多了。", "Shì a, wǒ yuánlái yǐwéi yǔfǎ tài fùzá, shíjìshàng zhǐyào duō yòng jiù róngyì duō le.", "Right! I originally thought grammar was too complex, but using it often makes it much easier.", "B"],
          ["今后你打算怎么继续提高？", "Jīnhòu nǐ dǎsuàn zěnme jìxù tígāo?", "How do you plan to keep improving from now on?", "A"],
          ["除了阅读小说和杂志以外，我还要多跟朋友用普通话交流！", "Chúle yuèdú xiǎoshuō hé zázhì yǐwài, wǒ hái yào duō gēn péngyou yòng pǔtōnghuà jiāoliú!", "Besides reading novels and magazines, I'll communicate more in Mandarin with friends!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk4-13",
    level: "hsk4",
    no: "13",
    title: "Society, Culture & Holidays",
    zh: "社会、假期与人际",
    homework: ["greetings"],
    slides: [
      {
        kind: "intro",
        title: "Culture, Vacations & Community",
        zh: "假日、社会与友情",
        tip: "Today's goal: talk about winter/summer breaks, Mooncakes, city life, economy, and friendship.",
        teacher: "Use these words to spark lively class discussions about holidays and city life.",
        items: []
      },
      {
        kind: "vocab",
        title: "Vacations & Daily Greetings",
        zh: "寒假、暑假与月饼",
        tip: "寒 (cold) + 假 = winter break; 暑 (hot) + 假 = summer break!",
        teacher: "Ask: 寒假和暑假你更喜欢哪个？",
        items: [
          ["寒假 / 暑假 / 假日 / 节假日", "hánjià / shǔjià / jiàrì / jiéjiàrì", "winter break / summer break / holiday / holidays"],
          ["月饼 / 早晨 / 晚安", "yuèbing / zǎochen / wǎn'ān", "mooncake / morning / good night"],
          ["人生 / 童年 / 一生", "rénshēng / tóngnián / yìshēng", "life / childhood / lifetime"],
          ["友情 / 友谊 / 浪漫 / 笑话", "yǒuqíng / yǒuyì / làngmàn / xiàohua", "friendship / romantic / joke"]
        ]
      },
      {
        kind: "vocab",
        title: "People & Roles in Town",
        zh: "警察、顾客与会员",
        tip: "交警 = 交通警察 (traffic police); 售票员 = ticket seller!",
        teacher: "Practice: 请问售票员，下一趟车几点？",
        items: [
          ["警察 / 交警 / 售票员", "jǐngchá / jiāojǐng / shòupiàoyuán", "police / traffic police / ticket seller"],
          ["顾客 / 会员 / 对方", "gùkè / huìyuán / duìfāng", "customer / member / counterpart"],
          ["研究生 / 院长 / 小组", "yánjiūshēng / yuànzhǎng / xiǎozǔ", "grad student / dean / small group"],
          ["性别 / 信心", "xìngbié / xìnxīn", "gender / confidence"]
        ]
      },
      {
        kind: "vocab",
        title: "Economy, Market & Environment",
        zh: "经济、市场与温度",
        tip: "省 (shěng) means 'province' AND 'to save (money/time)'!",
        teacher: "Highlight 温度 (temperature), 高温 (high temp), 低温 (low temp).",
        items: [
          ["经济 / 市场 / 生意 / 货", "jīngjì / shìchǎng / shēngyi / huò", "economy / market / business / goods"],
          ["费用 / 收入 / 省", "fèiyong / shōurù / shěng", "expense / income / province, save"],
          ["公共 / 世纪 / 功夫", "gōnggòng / shìjì / gōngfu", "public / century / kung fu, effort"],
          ["温度 / 高温 / 低温 / 土 / 星星 / 烟", "wēndù / gāowēn / dīwēn / tǔ / xīngxing / yān", "temp / high / low / soil / star / smoke"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud together and check pronunciation.",
        items: [
          ["节假日的时候，交警在十字路口指挥交通，非常辛苦。", "Jiéjiàrì de shíhou, jiāojǐng zài shízì lùkǒu zhǐhuī jiāotōng, fēicháng xīnkǔ.", "During holidays, traffic police direct traffic at intersections—very hard work."],
          ["暑假我们回老家看星星、吃月饼，回忆童年美好的日子。", "Shǔjià wǒmen huí lǎojiā kàn xīngxing, chī yuèbing, huíyì tóngnián měihǎo de rìzi.", "In summer break we go back to our hometown to watch stars, eat mooncakes, and recall childhood."],
          ["为了省钱，她申请了会员卡，买东西能省不少费用。", "Wèile shěngqián, tā shēnqǐng le huìyuánkǎ, mǎi dōngxi néng shěng bùshǎo fèiyong.", "To save money, she applied for a membership card and saves quite a bit."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Holiday Memories",
        zh: "情景对话：寒暑假与友情",
        tip: "Talk about a memorable holiday or friendship!",
        teacher: "Pairs share one childhood or holiday memory.",
        prompt: ["Your Turn", "我童年的时候，假期常……", "Wǒ tóngnián de shíhou, jiàqī cháng...", "In my childhood, during holidays I often..."],
        items: [
          ["你寒假打算怎么过？", "Nǐ hánjià dǎsuàn zěnme guò?", "How do you plan to spend winter break?", "A"],
          ["我想回老家跟老朋友聚聚，珍贵的友谊最难忘！", "Wǒ xiǎng huí lǎojiā gēn lǎo péngyou jùju, zhēnguì de yǒuyì zuì nánwàng!", "I want to go back to my hometown and catch up with old friends—precious friendships are unforgettable!", "B"],
          ["真好！晚上还能一起看看星星、讲讲笑话。", "Zhēn hǎo! Wǎnshang hái néng yìqǐ kànkan xīngxing, jiǎngjiang xiàohua.", "How nice! At night you can watch stars and tell jokes together.", "A"],
          ["是啊，祝你假期愉快，每天都有好心情！", "Shì a, zhù nǐ jiàqī yúkuài, měitiān dōu yǒu hǎo xīnqíng!", "Yes! Wishing you a pleasant holiday and a great mood every day!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk4-14",
    level: "hsk4",
    no: "14",
    title: "Research, Tech & Nuanced Actions",
    zh: "研究、动作与精细表达",
    homework: ["connectors"],
    slides: [
      {
        kind: "intro",
        title: "Final HSK 4 Toolkit",
        zh: "动作与逻辑补充",
        tip: "Today's goal: wrap up the final HSK 4 verbs, tech terms, and nuanced adverbs.",
        teacher: "Once this deck is complete, the class has covered 100% of HSK 4 (1,000 words)!",
        items: []
      },
      {
        kind: "vocab",
        title: "Searching, Research & Tech",
        zh: "查找、研究与技术",
        tip: "研究 (research/study); 技术 (technology/skill); 申请 (apply for).",
        teacher: "Ask: 你对什么研究感兴趣？",
        items: [
          ["参观 / 查看 / 查找 / 调查", "cānguān / chákàn / cházhǎo / diàochá", "visit / check / look up / investigate"],
          ["研究 / 技术 / 申请 / 时间表", "yánjiū / jìshù / shēnqǐng / shíjiānbiǎo", "research / tech / apply / schedule"],
          ["图片 / 演唱 / 观看 / 收听", "túpiàn / yǎnchàng / guānkàn / shōutīng", "picture / sing / watch / listen in"],
          ["便于 / 表示 / 表现 / 符合", "biànyú / biǎoshì / biǎoxiàn / fúhé", "convenient for / express / show / match"]
        ]
      },
      {
        kind: "vocab",
        title: "Events, Outcomes & Choices",
        zh: "产生、出现与错过",
        tip: "错过 (miss an opportunity/bus); 达到 (reach a goal/standard).",
        teacher: "Practice: 别错过这次机会！ / 符合标准。",
        items: [
          ["产生 / 出现 / 到来 / 达到", "chǎnshēng / chūxiàn / dàolái / dádào", "produce / appear / arrive / reach"],
          ["错过 / 错误 / 反对 / 估计", "cuòguò / cuòwù / fǎnduì / gūjì", "miss / mistake / oppose / estimate"],
          ["发出 / 发送 / 获取 / 订", "fāchū / fāsòng / huòqǔ / dìng", "issue / send / obtain / book"],
          ["浪费 / 节约 / 熟悉 / 远离", "làngfèi / jiéyuē / shúxi / yuǎnlí", "waste / save / familiar / stay away"]
        ]
      },
      {
        kind: "vocab",
        title: "Movement & State",
        zh: "待、倒、外出与下降",
        tip: "待 (dāi) = stay (在家待着); 倒 (dào) = pour/reverse/on the contrary.",
        teacher: "Contrast 外出 (go out) vs 在家待着 (stay at home).",
        items: [
          ["待 / 倒 / 外出 / 下降", "dāi / dào / wàichū / xiàjiàng", "stay / collapse, however / go out / drop"],
          ["不断 / 及时 / 故意 / 顺利", "búduàn / jíshí / gùyì / shùnlì", "continuously / timely / deliberately / smooth"],
          ["可惜 / 无法 / 少见 / 现有", "kěxī / wúfǎ / shǎojiàn / xiànyǒu", "pity / unable / rare / existing"],
          ["速度 / 人数 / 眼前 / 以内 / 有着", "sùdù / rénshù / yǎnqián / yǐnèi / yǒuzhe", "speed / headcount / before eyes / within / have"]
        ]
      },
      {
        kind: "vocab",
        title: "Connecting & Emphasizing",
        zh: "例如、尤其与只好",
        tip: "只好 (have no choice but to...); 正好 (just right / happen to).",
        teacher: "Practice: 我本来想出去，可惜下雨了，只好在家待着。",
        items: [
          ["例如 / 例子", "lìrú / lìzi", "for example / example"],
          ["其次 / 其中 / 月份", "qícì / qízhōng / yuèfèn", "secondly / among them / month"],
          ["仍 / 仍然 / 尤其", "réng / réngrán / yóuqí", "still / especially"],
          ["正好 / 只好", "zhènghǎo / zhǐhǎo", "just right / have to"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Celebrate reaching 1,000 / 1,000 HSK 4 words!",
        items: [
          ["科技不断发展，查找资料和发送信息的速度比以前快多了。", "Kējì búduàn fāzhǎn, cházhǎo zīliào hé fāsòng xìnxī de sùdù bǐ yǐqián kuài duō le.", "As technology continuously develops, searching data and sending info is much faster than before."],
          ["如果大家都节约用水、不浪费食物，生活环境一定会越来越好。", "Rúguǒ dàjiā dōu jiéyuē yòngshuǐ, bú làngfèi shíwù, shēnghuó huánjìng yídìng huì yuèláiyuè hǎo.", "If everyone saves water and doesn't waste food, our environment will definitely get better."],
          ["我本来想外出散步，可惜突然降温了，只好待在家里看书。", "Wǒ běnlái xiǎng wàichū sànbù, kěxī tūrán jiàngwēn le, zhǐhǎo dāi zài jiā lǐ kànshū.", "I originally wanted to go out for a walk, too bad it suddenly cooled down—had to stay home and read."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Wrapping Up HSK 4",
        zh: "情景对话：研究与收获",
        tip: "Talk about a topic you researched or a plan that changed!",
        teacher: "Pairs use 例如, 尤其, and 只好.",
        prompt: ["Your Turn", "我最近在研究……，其中尤其……", "Wǒ zuìjìn zài yánjiū..., qízhōng yóuqí...", "Lately I've been researching..., especially..."],
        items: [
          ["你对这个研究项目熟悉吗？", "Nǐ duì zhège yánjiū xiàngmù shúxi ma?", "Are you familiar with this research project?", "A"],
          ["还算熟悉！我们调查了很多例子，尤其是环保方面的数据。", "Hái suàn shúxi! Wǒmen diàochá le hěn duō lìzi, yóuqí shì huánbǎo fāngmiàn de shùjù.", "Fairly familiar! We investigated many examples, especially eco-data.", "B"],
          ["结果符合原来的估计吗？", "Jiéguǒ fúhé yuánlái de gūjì ma?", "Did the results match the original estimate?", "A"],
          ["完全符合！而且大家表现都很棒，顺利达到了目标！", "Wánquán fúhé! Érqiě dàjiā biǎoxiàn dōu hěn bàng, shùnlì dádào le mùbiāo!", "Completely! And everyone performed great, smoothly reaching our goal!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-01",
    level: "hsk5",
    no: "01",
    title: "Family, Generations & Relationships",
    zh: "家人、称呼与人际关系",
    homework: ["greetings"],
    slides: [
      {
        kind: "intro",
        title: "Family & Social Ties",
        zh: "家人与人际",
        tip: "Today's goal: talk naturally about extended family, marriage, and interpersonal relationships.",
        teacher: "Have students map their own family tree using 姥姥/姥爷 vs 外婆/外公.",
        items: []
      },
      {
        kind: "vocab",
        title: "Family & Kinship",
        zh: "家庭与亲属",
        tip: "姥姥/姥爷 (northern) and 外婆/外公 (southern) both mean maternal grandparents!",
        teacher: "Contrast 老公/老婆 (casual) with 夫妇 (formal, couple).",
        items: [
          ["夫妇 / 老公 / 老婆 / 太太", "fūfù / lǎogōng / lǎopo / tàitai", "couple / husband / wife / Mrs."],
          ["儿女 / 子女 / 宝贝 / 亲人", "érnǚ / zǐnǚ / bǎobèi / qīnrén", "sons & daughters / children / baby, treasure / family member"],
          ["姥姥 / 姥爷 / 外婆 / 外公", "lǎolao / lǎoye / wàipó / wàigōng", "maternal grandma / grandpa (north & south)"],
          ["大妈 / 大爷 / 男子 / 女子", "dàmā / dàyé / nánzǐ / nǚzǐ", "auntie / uncle / man / woman"]
        ]
      },
      {
        kind: "vocab",
        title: "Romance & Weddings",
        zh: "恋爱与婚礼",
        tip: "对象 can mean 'boyfriend/girlfriend' OR 'target/object' depending on context.",
        teacher: "Practice: 他们谈了三年恋爱，终于办婚礼了。",
        items: [
          ["恋爱 / 对象 / 失恋 / 离婚", "liàn'ài / duìxiàng / shīliàn / líhūn", "romance / partner / heartbreak / divorce"],
          ["婚礼 / 新郎 / 新娘 / 亲", "hūnlǐ / xīnláng / xīnniáng / qīn", "wedding / groom / bride / close, kiss"],
          ["亲爱 / 亲情 / 亲切 / 亲朋好友", "qīn'ài / qīnqíng / qīnqiè / qīnpéng-hǎoyǒu", "dear / family affection / cordial / friends & relatives"],
          ["纪念日 / 陪伴 / 拥抱 / 握手", "jìniànrì / péibàn / yōngbào / wòshǒu", "anniversary / accompany / embrace / shake hands"]
        ]
      },
      {
        kind: "vocab",
        title: "Social Circles & Etiquette",
        zh: "交往与礼节",
        tip: "彼此彼此 (bǐcǐ-bǐcǐ) = 'likewise / same to you'!",
        teacher: "Highlight 贵姓 (May I ask your surname?) and 光临 (welcome).",
        items: [
          ["相处 / 交往 / 互动 / 沟通", "xiāngchǔ / jiāowǎng / hùdòng / gōutōng", "get along / associate / interact / communicate"],
          ["伙伴 / 熟人 / 路人 / 他人", "huǒbàn / shúrén / lùrén / tārén", "partner / acquaintance / passerby / others"],
          ["嘉宾 / 主人 / 贵姓 / 光临", "jiābīn / zhǔrén / guìxìng / guānglín", "honored guest / host / your surname / honor with presence"],
          ["人际 / 彼此 / 同情 / 尊敬", "rénjì / bǐcǐ / tóngqíng / zūnjìng", "interpersonal / each other / sympathize / respect"]
        ]
      },
      {
        kind: "vocab",
        title: "People & Community",
        zh: "人群与称呼",
        tip: "老百姓 refers to ordinary everyday citizens.",
        teacher: "Ask: 你和邻居相处得怎么样？",
        items: [
          ["老百姓 / 市民 / 居民 / 人类", "lǎobǎixìng / shìmín / jūmín / rénlèi", "ordinary people / citizen / resident / humanity"],
          ["人民 / 大众 / 人口 / 人群", "rénmín / dàzhòng / rénkǒu / rénqún", "the people / the public / population / crowd"],
          ["人物 / 新人 / 成人 / 成年", "rénwù / xīnrén / chéngrén / chéngnián", "figure / newcomer / adult / come of age"],
          ["本人 / 自身 / 看望 / 分手", "běnrén / zìshēn / kànwàng / fēnshǒu", "oneself / self / visit / break up"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students read aloud and notice relationship verbs.",
        items: [
          ["婚礼那天，新郎和新娘的亲朋好友都来参加，现场特别热闹。", "Hūnlǐ nàtiān, xīnláng hé xīnniáng de qīnpéng-hǎoyǒu dōu lái cānjiā, xiànchǎng tèbié rènào.", "On the wedding day, the groom's and bride's friends and relatives all came—it was super lively."],
          ["朋友之间最重要的就是真诚沟通，彼此尊重、互相陪伴。", "Péngyou zhījiān zuì zhòngyào de jiùshì zhēnchéng gōutōng, bǐcǐ zūnzhòng, hùxiāng péibàn.", "The most important thing between friends is sincere communication, mutual respect, and companionship."],
          ["周末我常去外婆家看望她，和她一起聊聊天，感受浓浓的亲情。", "Zhōumò wǒ cháng qù wàipó jiā kànwàng tā, hé tā yìqǐ liáoliaotiān, gǎnshòu nóngnóng de qīnqíng.", "On weekends I often visit my grandma, chat with her, and feel warm family affection."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Catching Up",
        zh: "情景对话：老朋友相聚",
        tip: "Role-play catching up with an old acquaintance!",
        teacher: "Pairs use 彼此, 相处, and 纪念日.",
        prompt: ["Your Turn", "好久不见！你最近和家人相处得……", "Hǎojiǔ bújiàn! Nǐ zuìjìn hé jiārén xiāngchǔ de...", "Long time no see! Lately with your family..."],
        items: [
          ["好久不见！听说你上个月办婚礼了，恭喜恭喜！", "Hǎojiǔ bújiàn! Tīngshuō nǐ shàng ge yuè bàn hūnlǐ le, gōngxǐ gōngxǐ!", "Long time no see! Heard you had your wedding last month—congratulations!", "A"],
          ["谢谢！亲朋好友都来了，我和我爱人特别感动。", "Xièxie! Qīnpéng-hǎoyǒu dōu lái le, wǒ hé wǒ àirén tèbié gǎndòng.", "Thanks! Friends and family all came; my spouse and I were really moved.", "B"],
          ["你们性格这么合得来，平时相处一定很轻松吧？", "Nǐmen xìnggé zhème hédelái, píngshí xiāngchǔ yídìng hěn qīngsōng ba?", "You two match so well—getting along day-to-day must be easy?", "A"],
          ["是啊，我们彼此都很珍惜对方，有空一定来我家做客！", "Shì a, wǒmen bǐcǐ dōu hěn zhēnxī duìfāng, yǒukòng yídìng lái wǒ jiā zuòkè!", "Yes, we both cherish each other—definitely come visit us when you're free!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-02",
    level: "hsk5",
    no: "02",
    title: "Personality, Character & Emotions",
    zh: "性格、品质与情感",
    homework: ["connectors"],
    slides: [
      {
        kind: "intro",
        title: "Inner World & Character",
        zh: "情绪与性格",
        tip: "Today's goal: express complex feelings, attitudes, and moral qualities.",
        teacher: "Ask students to pick 3 adjectives that best describe themselves.",
        items: []
      },
      {
        kind: "vocab",
        title: "Virtues & Strengths",
        zh: "美德与优点",
        tip: "长处 (strength) ↔ 短处 (shortcoming); 虚心 (modest, open-minded).",
        teacher: "Contrast 勤奋 (diligent) with 勇敢/勇气 (courage).",
        items: [
          ["真诚 / 善良 / 勤奋 / 虚心", "zhēnchéng / shànliáng / qínfèn / xūxīn", "sincere / kind / diligent / modest"],
          ["乐观 / 积极 / 主动 / 专心", "lèguān / jījí / zhǔdòng / zhuānxīn", "optimistic / positive / proactive / focused"],
          ["坚强 / 勇敢 / 勇气 / 决心", "jiānqiáng / yǒnggǎn / yǒngqì / juéxīn", "strong / brave / courage / determination"],
          ["长处 / 短处 / 个性 / 智慧", "chángchù / duǎnchù / gèxìng / zhìhuì", "strength / weakness / personality / wisdom"]
        ]
      },
      {
        kind: "vocab",
        title: "Feelings & Moods",
        zh: "情绪与感受",
        tip: "舍不得 (hate to part with) vs 舍得 (willing to part with)!",
        teacher: "Practice: 我真舍不得离开这座城市。",
        items: [
          ["情绪 / 情感 / 心态 / 心理", "qíngxù / qínggǎn / xīntài / xīnlǐ", "mood / emotion / mindset / psychology"],
          ["惊喜 / 满足 / 舒适 / 温暖", "jīngxǐ / mǎnzú / shūshì / wēnnuǎn", "pleasant surprise / satisfied / comfortable / warm"],
          ["痛苦 / 遗憾 / 犹豫 / 紧张", "tòngkǔ / yíhàn / yóuyù / jǐnzhāng", "painful / regret / hesitant / nervous"],
          ["舍不得 / 舍得 / 在乎 / 想念", "shěbude / shěde / zàihu / xiǎngniàn", "hate to part with / willing to / care about / miss"]
        ]
      },
      {
        kind: "vocab",
        title: "Reactions & Expressions",
        zh: "表情与反应",
        tip: "叹气/唉 express sighs; 哎呀 expresses surprise!",
        teacher: "Have students act out 微笑, 沉默, and 低头.",
        items: [
          ["微笑 / 表情 / 脸色 / 目光", "wēixiào / biǎoqíng / liǎnsè / mùguāng", "smile / expression / complexion / gaze"],
          ["泪 / 泪水 / 眼泪 / 沉默", "lèi / lèishuǐ / yǎnlèi / chénmò", "tear / tears / tears / keep silent"],
          ["抱怨 / 骂 / 吵 / 闹", "bàoyuàn / mà / chǎo / nào", "complain / scold / noisy, quarrel / make noise"],
          ["安慰 / 鼓励 / 称赞 / 珍惜", "ānwèi / gǔlì / chēngzàn / zhēnxī", "comfort / encourage / praise / cherish"]
        ]
      },
      {
        kind: "vocab",
        title: "Attitudes & Traits",
        zh: "态度与性格细节",
        tip: "胆小 (timid) ↔ 大胆 (bold); 可靠 (reliable)!",
        teacher: "Note interjections: 哎 (āi), 哎呀 (āiyā), 唉 (ài), 哈 (hā), 哦 (ò), 呀 (yā).",
        items: [
          ["胆小 / 大胆 / 调皮 / 傻", "dǎnxiǎo / dàdǎn / tiáopí / shǎ", "timid / bold / naughty / foolish"],
          ["可靠 / 敏感 / 谨慎 / 严肃", "kěkào / mǐngǎn / jǐnshèn / yánsù", "reliable / sensitive / cautious / serious"],
          ["热情 / 热心 / 好奇 / 迷", "rèqíng / rèxīn / hàoqí / mí", "warm / warmhearted / curious / fascinated"],
          ["哎 / 哎呀 / 唉 / 哈 / 哦 / 呀", "āi / āiyā / ài / hā / ò / yā", "hey / oh my / alas / ha / oh / ah"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read with expressive tone for the emotional sentences.",
        items: [
          ["遇到困难的时候，保持乐观的心态比抱怨更有用。", "Yùdào kùnnan de shíhou, bǎochí lèguān de xīntài bǐ bàoyuàn gèng yǒuyòng.", "When facing difficulties, keeping an optimistic mindset is more useful than complaining."],
          ["她平时很谨慎，很少犹豫，大家觉得她非常可靠。", "Tā píngshí hěn jǐnshèn, hěn shǎo yóuyù, dàjiā juéde tā fēicháng kěkào.", "She is usually cautious and rarely hesitates; everyone finds her very reliable."],
          ["朋友安慰了我半天，我才终于露出了微笑。", "Péngyou ānwèi le wǒ bàntiān, wǒ cái zhōngyú lùchū le wēixiào.", "My friend comforted me for a long time before I finally cracked a smile."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Offering Comfort",
        zh: "情景对话：安慰朋友",
        tip: "Comfort a friend who missed an opportunity!",
        teacher: "Pairs use 遗憾, 安慰, and 乐观.",
        prompt: ["Your Turn", "别太遗憾了，你已经……", "Bié tài yíhàn le, nǐ yǐjīng...", "Don't feel too bad, you already..."],
        items: [
          ["唉，这次面试没通过，我心里有点儿难受。", "Ài, zhè cì miànshì méi tōngguò, wǒ xīnlǐ yǒudiǎnr nánshòu.", "Alas, I didn't pass this interview—I feel a bit down.", "A"],
          ["别灰心，你已经很努力了，一次失败不代表什么。", "Bié huīxīn, nǐ yǐjīng hěn nǔlì le, yí cì shībài bú dàibiǎo shénme.", "Don't lose heart—you already worked hard; one failure doesn't mean anything.", "B"],
          ["谢谢你安慰我，其实我只是有点儿遗憾。", "Xièxie nǐ ānwèi wǒ, qíshí wǒ zhǐshì yǒudiǎnr yíhàn.", "Thanks for comforting me—actually I just feel a bit regretful.", "A"],
          ["保持乐观的心态！下次再大胆一点儿，你一定行！", "Bǎochí lèguān de xīntài! Xià cì zài dàdǎn yìdiǎnr, nǐ yídìng xíng!", "Keep an optimistic mindset! Be a bit bolder next time—you've got this!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-03",
    level: "hsk5",
    no: "03",
    title: "Home, Housing & Daily Living",
    zh: "住房、家具与日常生活",
    homework: ["daily-routine"],
    slides: [
      {
        kind: "intro",
        title: "Home & Everyday Life",
        zh: "居住与日用",
        tip: "Today's goal: talk about apartments, appliances, household chores, and daily items.",
        teacher: "Ask students to describe their bedroom or apartment.",
        items: []
      },
      {
        kind: "vocab",
        title: "Housing & Neighborhood",
        zh: "房屋与社区",
        tip: "物业 (property management); 租金 (rent); 押金 (deposit).",
        teacher: "Practice: 租公寓的时候要交押金和租金。",
        items: [
          ["房屋 / 公寓 / 住房 / 宿舍", "fángwū / gōngyù / zhùfáng / sùshè", "house / apartment / housing / dorm"],
          ["卧室 / 书房 / 阳台 / 车库", "wòshì / shūfáng / yángtái / chēkù", "bedroom / study / balcony / garage"],
          ["社区 / 物业 / 租金 / 押金", "shèqū / wùyè / zūjīn / yājīn", "community / property mgmt / rent / deposit"],
          ["居住 / 住宿 / 住址 / 中介", "jūzhù / zhùsù / zhùzhǐ / zhōngjiè", "reside / lodge / address / agency"]
        ]
      },
      {
        kind: "vocab",
        title: "Furniture & Decor",
        zh: "家具与装修",
        tip: "装修 (renovate); 装饰 (decorate); 窗台 (windowsill).",
        teacher: "Contrast 装修 (big renovation) vs 装饰 (small decorations).",
        items: [
          ["柜子 / 书架 / 窗台 / 台阶", "guìzi / shūjià / chuāngtái / táijiē", "cabinet / bookshelf / windowsill / steps"],
          ["被子 / 床单 / 台灯 / 闹钟", "bèizi / chuángdān / táidēng / nàozhōng", "quilt / bedsheet / desk lamp / alarm clock"],
          ["墙 / 地面 / 玻璃 / 锁", "qiáng / dìmiàn / bōli / suǒ", "wall / floor / glass / lock"],
          ["装修 / 装饰 / 灯光 / 整齐", "zhuāngxiū / zhuāngshì / dēngguāng / zhěngqí", "renovate / decorate / lighting / neat"]
        ]
      },
      {
        kind: "vocab",
        title: "Appliances & Daily Items",
        zh: "家电与日用品",
        tip: "日用品 (daily necessities); 电池 (battery); 一次性 (disposable).",
        teacher: "Ask: 你买日用品一般去便利店还是网上？",
        items: [
          ["家电 / 电器 / 电池 / 电动", "jiādiàn / diànqì / diànchí / diàndòng", "home appliances / appliance / battery / electric"],
          ["日用品 / 物品 / 用品 / 一次性", "rìyòngpǐn / wùpǐn / yòngpǐn / yícìxìng", "daily necessities / item / supplies / disposable"],
          ["拖鞋 / 手套 / 围巾 / 西装 / 牛仔裤", "tuōxié / shǒutào / wéijīn / xīzhuāng / niúzǎikù", "slippers / gloves / scarf / suit / jeans"],
          ["剪刀 / 尺子 / 橡皮 / 盆 / 锅", "jiǎndāo / chǐzi / xiàngpí / pén / guō", "scissors / ruler / eraser / basin / pot"]
        ]
      },
      {
        kind: "vocab",
        title: "Chores & Everyday Actions",
        zh: "家务与日常动作",
        tip: "打扫卫生 / 做家务 / 维修 / 回收 (recycle)!",
        teacher: "Review 熬夜 (stay up late) and 睡眠 (sleep).",
        items: [
          ["家务 / 安装 / 维修 / 回收", "jiāwù / ānzhuāng / wéixiū / huíshōu", "chores / install / repair / recycle"],
          ["打扮 / 晒 / 叠 / 盖 / 贴", "dǎban / shài / dié / gài / tiē", "dress up / sun-dry / fold / cover / stick"],
          ["熬夜 / 睡眠 / 暗 / 灰", "áoyè / shuìmián / àn / huī", "stay up late / sleep / dark / dust, gray"],
          ["便利店 / 二手 / 口袋 / 铃", "biànlìdiàn / èrshǒu / kǒudai / líng", "convenience store / second-hand / pocket / bell"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud and check tones on 宿舍, 阳台, 押金.",
        items: [
          ["我通过中介租了一套带阳台的小公寓，小区环境和物业都很好。", "Wǒ tōngguò zhōngjiè zū le yí tào dài yángtái de xiǎo gōngyù, xiǎoqū huánjìng hé wùyè dōu hěn hǎo.", "I rented a small apartment with a balcony through an agency; the neighborhood and property management are great."],
          ["周末我把被子和床单拿到阳台上晒了晒，又把书架整理得很整齐。", "Zhōumò wǒ bǎ bèizi hé chuángdān nádào yángtái shàng shài le shài, yòu bǎ shūjià zhěnglǐ de hěn zhěngqí.", "On the weekend I aired out the quilt and sheets on the balcony and tidied the bookshelf neatly."],
          ["尽量少熬夜，保证充足的睡眠，第二天才能有精力做家务和工作。", "Jǐnliàng shǎo áoyè, bǎozhèng chōngzú de shuìmián, dì-èr tiān cái néng yǒu jīnglì zuò jiāwù hé gōngzuò.", "Try not to stay up late; ensure enough sleep so you have energy for chores and work the next day."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Renting an Apartment",
        zh: "情景对话：看房租房",
        tip: "Negotiate rent, deposit, and appliances with a landlord or agent!",
        teacher: "Pairs use 公寓, 押金, 租金, and 家电.",
        prompt: ["Your Turn", "请问这套公寓的租金和押金……", "Qǐngwèn zhè tào gōngyù de zūjīn hé yājīn...", "Excuse me, the rent and deposit for this apartment..."],
        items: [
          ["这套公寓刚装修过，家电都很齐全，采光也特别好！", "Zhè tào gōngyù gāng zhuāngxiū guo, jiādiàn dōu hěn qíquán, cǎiguāng yě tèbié hǎo!", "This apartment was just renovated—appliances are complete and the light is great!", "A"],
          ["确实很整齐！请问每月租金多少？押金怎么算？", "Quèshí hěn zhěngqí! Qǐngwèn měi yuè zūjīn duōshao? Yājīn zěnme suàn?", "It really is neat! How much is the monthly rent, and how is the deposit calculated?", "B"],
          ["租金三千五，押一付三，物业费也包含在内了。", "Zūjīn sānqiān wǔ, yā yī fù sān, wùyèfèi yě bāohán zài nèi le.", "Rent is 3,500, one month deposit plus three months rent; property fee is included.", "A"],
          ["好，如果电器以后需要维修，可以联系物业吗？", "Hǎo, rúguǒ diànqì yǐhòu xūyào wéixiū, kěyǐ liánxì wùyè ma?", "Great, if an appliance needs repair later, can I contact property management?", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-04",
    level: "hsk5",
    no: "04",
    title: "Food, Cooking & Dining Out",
    zh: "饮食、烹饪与餐饮",
    homework: ["food-drink"],
    slides: [
      {
        kind: "intro",
        title: "Flavors & Kitchen Skills",
        zh: "美味与烹饪",
        tip: "Today's goal: talk about ingredients, cooking methods, flavors, and dining experiences.",
        teacher: "Ask students what Chinese dishes they like to cook or order.",
        items: []
      },
      {
        kind: "vocab",
        title: "Ingredients & Staples",
        zh: "食材与主食",
        tip: "主食 = staple food (rice, noodles, bread); 粮食 = grain.",
        teacher: "Practice: 北方人爱吃面食，南方人爱吃大米。",
        items: [
          ["饮食 / 主食 / 粮食 / 大米", "yǐnshí / zhǔshí / liángshi / dàmǐ", "diet / staple food / grain / rice"],
          ["蔬菜 / 番茄 / 黄瓜 / 土豆 / 玉米", "shūcài / fānqié / huángguā / tǔdòu / yùmǐ", "vegetables / tomato / cucumber / potato / corn"],
          ["豆腐 / 豆浆 / 油条 / 饼 / 盒饭", "dòufu / dòujiāng / yóutiáo / bǐng / héfàn", "tofu / soy milk / fried dough / pancake / boxed meal"],
          ["梨 / 桃 / 橙子 / 橘子 / 海鲜", "lí / táo / chéngzi / júzi / hǎixiān", "pear / peach / orange / tangerine / seafood"]
        ]
      },
      {
        kind: "vocab",
        title: "Cooking & Utensils",
        zh: "烹饪与餐具",
        tip: "炒 (stir-fry), 煮 (boil), 炸 (deep-fry), 烧烤 (BBQ)!",
        teacher: "Highlight 吸管 (straw) and 叉子 (fork).",
        items: [
          ["炒 / 煮 / 炸 / 烧 / 烧烤", "chǎo / zhǔ / zhá / shāo / shāokǎo", "stir-fry / boil / deep-fry / roast / barbecue"],
          ["加热 / 冻 / 切 / 叉子 / 吸管", "jiārè / dòng / qiē / chāzi / xīguǎn", "heat up / freeze / cut / fork / straw"],
          ["开水 / 美味 / 甜品 / 点心 / 雪糕", "kāishuǐ / měiwèi / tiánpǐn / diǎnxin / xuěgāo", "boiled water / delicacy / dessert / snack / ice cream"],
          ["火锅 / 西餐 / 餐饮 / 打包", "huǒguō / xīcān / cānyǐn / dǎbāo", "hot pot / Western food / catering / pack takeout"]
        ]
      },
      {
        kind: "vocab",
        title: "Taste, Nutrition & Safety",
        zh: "口味、营养与保质",
        tip: "保质期 = shelf life / expiration date; 过期 = expired!",
        teacher: "Discuss 酸甜苦辣 (the four flavors / ups and downs of life).",
        items: [
          ["口味 / 酸甜苦辣 / 淡 / 浓 / 臭", "kǒuwèi / suān-tián-kǔ-là / dàn / nóng / chòu", "flavor / sour-sweet-bitter-spicy / bland / rich / smelly"],
          ["营养 / 热量 / 水分 / 含量 / 食用", "yíngyǎng / rèliàng / shuǐfèn / hánliàng / shíyòng", "nutrition / calories / moisture / content / edible"],
          ["保质期 / 过期 / 包装 / 成分", "bǎozhìqī / guòqī / bāozhuāng / chéngfèn", "shelf life / expired / packaging / ingredient"],
          ["农业 / 农民 / 收获 / 酒吧 / 年夜饭", "nóngyè / nóngmín / shōuhuò / jiǔbā / niányèfàn", "agriculture / farmer / harvest / bar / NYE dinner"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students read aloud and explain 保质期 vs 过期.",
        items: [
          ["买食物的时候一定要看看包装上的成分表和保质期，千万别吃过期的东西。", "Mǎi shíwù de shíhou yídìng yào kànkan bāozhuāng shàng de chéngfèn biǎo hé bǎozhìqī, qiānwàn bié chī guòqī de dōngxi.", "When buying food, always check the ingredients and expiration date on the package—never eat expired food."],
          ["早餐我喜欢喝一杯热豆浆、吃一根油条，中午再配点儿新鲜蔬菜。", "Zǎocān wǒ xǐhuan hē yì bēi rè dòujiāng, chī yì gēn yóutiáo, zhōngwǔ zài pèi diǎnr xīnxiān shūcài.", "For breakfast I like hot soy milk and a fried dough stick, and at lunch some fresh vegetables."],
          ["这家火锅店口味很浓，服务也很周到，吃不完还可以免费打包。", "Zhè jiā huǒguōdiàn kǒuwèi hěn nóng, fúwù yě hěn zhōudào, chībùwán hái kěyǐ miǎnfèi dǎbāo.", "This hot pot place has rich flavor and great service; if you can't finish, you can pack it up for free."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Ordering & Nutrition",
        zh: "情景对话：点菜与口味",
        tip: "Order a balanced meal and ask about flavors!",
        teacher: "Pairs use 口味, 营养, and 打包.",
        prompt: ["Your Turn", "我平时的口味比较……，所以喜欢……", "Wǒ píngshí de kǒuwèi bǐjiào..., suǒyǐ xǐhuan...", "My usual taste is rather..., so I like..."],
        items: [
          ["今晚想吃西餐还是吃火锅？", "Jīnwǎn xiǎng chī xīcān háishi chī huǒguō?", "Do you want Western food or hot pot tonight?", "A"],
          ["吃火锅吧！多点些蔬菜、豆腐和海鲜，营养又美味。", "Chī huǒguō ba! Duō diǎn xiē shūcài, dòufu hé hǎixiān, yíngyǎng yòu měiwèi.", "Let's have hot pot! Order more veggies, tofu, and seafood—nutritious and delicious.", "B"],
          ["你的口味比较清淡，那我们点个番茄锅底吧？", "Nǐ de kǒuwèi bǐjiào qīngdàn, nà wǒmen diǎn ge fānqié guōdǐ ba?", "Your taste is on the lighter side—shall we get a tomato soup base?", "A"],
          ["太好了！如果点多了，剩下的我们打包带回家。", "Tài hǎo le! Rúguǒ diǎn duō le, shèngxià de wǒmen dǎbāo dài huíjiā.", "Awesome! If we order too much, we'll pack up the leftovers to take home.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-05",
    level: "hsk5",
    no: "05",
    title: "Health, Medicine & Body",
    zh: "健康、医疗与身体",
    homework: ["daily-routine"],
    slides: [
      {
        kind: "intro",
        title: "Health & Medical Care",
        zh: "医疗与养生",
        tip: "Today's goal: describe symptoms, clinic visits, traditional Chinese medicine, and wellness.",
        teacher: "Review body parts and hospital procedures.",
        items: []
      },
      {
        kind: "vocab",
        title: "Body & Physical State",
        zh: "身体与状态",
        tip: "身材 (figure/build) vs 体力 (physical strength) vs 肌肉 (muscle).",
        teacher: "Practice: 减肥要靠运动和健康饮食。",
        items: [
          ["人体 / 身材 / 肌肉 / 胃", "réntǐ / shēncái / jīròu / wèi", "human body / figure / muscle / stomach"],
          ["背 / 手指 / 牙齿 / 眼 / 嘴巴", "bèi / shǒuzhǐ / yáchǐ / yǎn / zuǐba", "back / finger / tooth / eye / mouth"],
          ["腰 / 姿势 / 呼吸 / 汗水", "yāo / zīshì / hūxī / hànshuǐ", "waist / posture / breathe / sweat"],
          ["体力 / 精力 / 减肥 / 醉", "tǐlì / jīnglì / jiǎnféi / zuì", "physical strength / energy / lose weight / drunk"]
        ]
      },
      {
        kind: "vocab",
        title: "Illness & Symptoms",
        zh: "疾病与症状",
        tip: "过敏 (be allergic); 失眠 (insomnia); 着凉 (catch a chill).",
        teacher: "Contrast 病情 (condition of illness) vs 疾病 (disease).",
        items: [
          ["疾病 / 病情 / 流感 / 失眠", "jíbìng / bìngqíng / liúgǎn / shīmián", "disease / illness condition / flu / insomnia"],
          ["过敏 / 着凉 / 疼痛 / 伤", "guòmǐn / zháoliáng / téngtòng / shāng", "allergic / catch cold / painful / wound, injure"],
          ["伤害 / 危害 / 毛病 / 生命 / 命", "shānghài / wēihài / máobìng / shēngmìng / mìng", "harm / endanger / ailment, fault / life / life, fate"],
          ["忍 / 缓解 / 好转 / 恢复", "rěn / huǎnjiě / hǎozhuǎn / huīfù", "endure / alleviate / take turn for better / recover"]
        ]
      },
      {
        kind: "vocab",
        title: "Hospital, Doctors & TCM",
        zh: "就医与中医",
        tip: "挂号 (register for a doctor); 急诊 (ER); 门诊 (outpatient).",
        teacher: "Highlight 中医 (TCM doctor) and 中药 (Chinese herbal medicine).",
        items: [
          ["挂号 / 门诊 / 急诊 / 病房", "guàhào / ménzhěn / jízhěn / bìngfáng", "register / outpatient / emergency / hospital ward"],
          ["救护车 / 救 / 抢救 / 手术", "jiùhùchē / jiù / qiǎngjiù / shǒushù", "ambulance / rescue / emergency rescue / surgery"],
          ["诊断 / 治疗 / 治 / 预防", "zhěnduàn / zhìliáo / zhì / yùfáng", "diagnose / treat / cure / prevent"],
          ["药品 / 药物 / 中医 / 中药", "yàopǐn / yàowù / zhōngyī / zhōngyào", "medicine / medication / TCM / herbal medicine"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students read aloud and check 挂号, 诊断, 预防.",
        items: [
          ["最近换季容易着凉，大家要注意预防流感，去医院看病记得提前挂号。", "Zuìjìn huànjì róngyì zháoliáng, dàjiā yào zhùyì yùfáng liúgǎn, qù yīyuàn kànbìng jìde tíqián guàhào.", "It's easy to catch a cold during season changes; watch out for flu prevention and remember to register ahead at the hospital."],
          ["医生仔细诊断了他的病情，说只要按时吃药、注意休息，很快就会好转。", "Yīshēng zǐxì zhěnduàn le tā de bìngqíng, shuō zhǐyào ànshí chīyào, zhùyì xiūxi, hěn kuài jiù huì hǎozhuǎn.", "The doctor carefully diagnosed his condition and said as long as he takes medicine on time and rests, he'll recover soon."],
          ["工作再忙也不要忽视健康，保持正确的坐姿和规律的睡眠非常重要。", "Gōngzuò zài máng yě búyào hūshì jiànkāng, bǎochí zhèngquè de zuòzī hé guīlǜ de shuìmián fēicháng zhòngyào.", "No matter how busy work gets, don't neglect your health; good posture and regular sleep are vital."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: At the Clinic",
        zh: "情景对话：看门诊",
        tip: "Describe symptoms and ask about medicine!",
        teacher: "Pairs use 挂号, 过敏, and 缓解.",
        prompt: ["Your Turn", "大夫，我这几天有点儿……", "Dàifu, wǒ zhè jǐ tiān yǒudiǎnr...", "Doctor, these past few days I've been feeling a bit..."],
        items: [
          ["你好，请问你哪里不舒服？", "Nǐ hǎo, qǐngwèn nǐ nǎlǐ bù shūfu?", "Hello, where are you feeling unwell?", "A"],
          ["我最近总是失眠，而且胃也有点儿疼。", "Wǒ zuìjìn zǒngshì shīmián, érqiě wèi yě yǒudiǎnr téng.", "Lately I've been having insomnia, and my stomach hurts a bit too.", "B"],
          ["对什么药物过敏吗？平时是不是经常熬夜？", "Duì shénme yàowù guòmǐn ma? Píngshí shìbushì jīngcháng áoyè?", "Are you allergic to any medication? Do you often stay up late?", "A"],
          ["不过敏，就是工作压力大。我能吃点儿中药调理一下吗？", "Bù guòmǐn, jiùshì gōngzuò yālì dà. Wǒ néng chī diǎnr zhōngyào tiáolǐ yíxià ma?", "No allergies, just work stress. Can I take some herbal medicine to adjust?", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-06",
    level: "hsk5",
    no: "06",
    title: "Education, Research & Academic Life",
    zh: "教育、学术与研究",
    homework: ["connectors"],
    slides: [
      {
        kind: "intro",
        title: "Academic & Research Vocabulary",
        zh: "学习与科研",
        tip: "Today's goal: talk about university life, majors, experiments, and academic writing.",
        teacher: "Have students share their major or a topic they researched.",
        items: []
      },
      {
        kind: "vocab",
        title: "School, Levels & Credentials",
        zh: "学历、学科与校园",
        tip: "学分 (academic credit); 学历 (educational background); 录取 (be admitted).",
        teacher: "Contrast 幼儿园 (kindergarten) with 大学/研究生.",
        items: [
          ["幼儿园 / 学年 / 学期 / 学分", "yòu'éryuán / xuénián / xuéqī / xuéfēn", "kindergarten / academic year / semester / credit"],
          ["学科 / 学历 / 证书 / 录取", "xuékē / xuélì / zhèngshū / lùqǔ", "discipline / education background / certificate / admit"],
          ["初级 / 中级 / 高级 / 试卷", "chūjí / zhōngjí / gāojí / shìjuàn", "elementary / intermediate / advanced / exam paper"],
          ["及格 / 提问 / 教材 / 图书", "jígé / tíwèn / jiàocái / túshū", "pass exam / ask question / textbook / books"]
        ]
      },
      {
        kind: "vocab",
        title: "Language & Expression",
        zh: "语言与写作",
        tip: "词汇 (vocabulary); 拼音 (pinyin); 字母 (alphabet letter).",
        teacher: "Practice: 多念、多听录音可以提高发音。",
        items: [
          ["语文 / 词汇 / 读音 / 发音", "yǔwén / cíhuì / dúyīn / fāyīn", "Chinese lang & lit / vocabulary / pronunciation / pronounce"],
          ["拼音 / 字母 / 念 / 写作", "pīnyīn / zìmǔ / niàn / xiězuò", "pinyin / letter / read aloud / writing"],
          ["标题 / 题目 / 论文 / 电子版", "biāotí / tímù / lùnwén / diànzǐbǎn", "title / topic / thesis / electronic version"],
          ["图书 / 册 / 出版 / 记载", "túshū / cè / chūbǎn / jìzǎi", "books / volume (mw) / publish / record"]
        ]
      },
      {
        kind: "vocab",
        title: "Science, Labs & Scholarship",
        zh: "科研、实验与学术",
        tip: "科研 (scientific research); 实验 (experiment) vs 试验 (trial/test).",
        teacher: "Highlight 哲学 (philosophy), 物理 (physics), 化学 (chemistry), 地理 (geography).",
        items: [
          ["学术 / 学者 / 专家 / 科研", "xuéshù / xuézhě / zhuānjiā / kēyán", "scholarship / scholar / expert / scientific research"],
          ["研发 / 研制 / 实验 / 实验室", "yánfā / yánzhì / shíyàn / shíyànshì", "R&D / develop / experiment / laboratory"],
          ["试验 / 测 / 测试 / 调研", "shìyàn / cè / cèshì / diàoyán", "trial / measure / test / investigate"],
          ["物理 / 化学 / 地理 / 哲学", "wùlǐ / huàxué / dìlǐ / zhéxué", "physics / chemistry / geography / philosophy"]
        ]
      },
      {
        kind: "vocab",
        title: "Lectures, Training & Growth",
        zh: "讲座、培训与能力",
        tip: "培养 (cultivate/train a person/habit) vs 培训 (job/skills training).",
        teacher: "Ask: 你参加过哪些有趣的讲座？",
        items: [
          ["讲座 / 培训 / 培养 / 指导", "jiǎngzuò / péixùn / péiyǎng / zhǐdǎo", "lecture / training / cultivate / guide"],
          ["请教 / 咨询 / 参考 / 常识", "qǐngjiào / zīxún / cānkǎo / chángshí", "ask advice / consult / refer to / common knowledge"],
          ["本领 / 才 / 才能 / 技能", "běnlǐng / cái / cáinéng / jìnéng", "skill / talent / ability / skill"],
          ["理论 / 实践 / 实习 / 体会", "lǐlùn / shíjiàn / shíxí / tǐhuì", "theory / practice / intern / understand"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Discuss the difference between 理论 (theory) and 实践 (practice).",
        items: [
          ["写毕业论文的时候，我们需要参考很多学术资料，还要去实验室做实验。", "Xiě bìyè lùnwén de shíhou, wǒmen xūyào cānkǎo hěn duō xuéshù zīliào, hái yào qù shíyànshì zuò shíyàn.", "When writing a thesis, we must consult many academic sources and do experiments in the lab."],
          ["光有理论知识还不够，通过实习把学到的知识运用到实践中才更重要。", "Guāng yǒu lǐlùn zhīshi hái búgòu, tōngguò shíxí bǎ xuédào de zhīshi yùnyòng dào shíjiàn zhōng cái gèng zhòngyào.", "Theory alone isn't enough; applying knowledge into practice through internships matters more."],
          ["只要平时专心听讲、多做测试，期末考试及格完全没有问题。", "Zhǐyào píngshí zhuānxīn tīngjiǎng, duō zuò cèshì, qīmò kǎoshì jíge wánquán méiyǒu wèntí.", "As long as you listen attentively and practice tests, passing the final exam is no problem."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Writing a Paper",
        zh: "情景对话：请教论文",
        tip: "Ask a professor or classmate for advice on a research paper!",
        teacher: "Pairs use 请教, 论文, 参考, and 修改.",
        prompt: ["Your Turn", "老师，我想向您请教一下我的论文……", "Lǎoshī, wǒ xiǎng xiàng nín qǐngjiào yíxià wǒ de lùnwén...", "Professor, I'd like to ask your advice on my paper..."],
        items: [
          ["王教授，我的论文题目已经确定了，想请您指导一下。", "Wáng jiàoshòu, wǒ de lùnwén tímù yǐjīng quèdìng le, xiǎng qǐng nín zhǐdǎo yíxià.", "Prof. Wang, my thesis topic is set—could you give me some guidance?", "A"],
          ["很好！你先参考几本最新的教材，再把研究数据整理一下。", "Hěn hǎo! Nǐ xiān cānkǎo jǐ běn zuìxīn de jiàocái, zài bǎ yánjiū shùjù zhěnglǐ yíxià.", "Great! First consult a few recent textbooks, then organize your research data.", "B"],
          ["明白，下周周五前我把初稿发到您的邮箱，可以吗？", "Míngbai, xià zhōu zhōuwǔ qián wǒ bǎ chūgǎo fā dào nín de yóuxiāng, kěyǐ ma?", "Got it—can I send the first draft to your email before next Friday?", "A"],
          ["可以，只要理论结合实践，这篇论文一定会很出色！", "Kěyǐ, zhǐyào lǐlùn jiéhé shíjiàn, zhè piān lùnwén yídìng huì hěn chūsè!", "Sure, as long as theory meets practice, this paper will be outstanding!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-07",
    level: "hsk5",
    no: "07",
    title: "Workplace, Career & Management",
    zh: "职场、职业与管理",
    homework: ["connectors"],
    slides: [
      {
        kind: "intro",
        title: "Navigating the Workplace",
        zh: "职场与管理",
        tip: "Today's goal: talk about job hunting, office roles, meetings, and leadership.",
        teacher: "Have students role-play a short job interview.",
        items: []
      },
      {
        kind: "vocab",
        title: "Job Hunting & Hiring",
        zh: "求职与招聘",
        tip: "简历 (resume); 聘请 (hire); 辞职 / 离职 (resign); 失业 (unemployed).",
        teacher: "Practice: 投简历以后，我收到了面试通知。",
        items: [
          ["职场 / 就业 / 失业 / 简历", "zhíchǎng / jiùyè / shīyè / jiǎnlì", "workplace / employment / unemployed / resume"],
          ["聘请 / 试用 / 报到 / 资格", "pìnqǐng / shìyòng / bàodào / zīgé", "hire / probation / check in / qualification"],
          ["辞职 / 离职 / 退休 / 待遇", "cízhí / lízhí / tuìxiū / dàiyù", "resign / leave job / retire / pay & benefits"],
          ["事业 / 业务 / 工作 / 劳动", "shìyè / yèwù / gōngzuò / láodòng", "career / business work / work / labor"]
        ]
      },
      {
        kind: "vocab",
        title: "Roles & Professions",
        zh: "职位与行业",
        tip: "各行各业 (all trades and professions); 公务员 (civil servant).",
        teacher: "Contrast 老板 (boss), 领导 (leader), 主任 (director), 主席 (chairperson).",
        items: [
          ["老板 / 领导 / 主任 / 主席", "lǎobǎn / lǐngdǎo / zhǔrèn / zhǔxí", "boss / leader / director / chairperson"],
          ["职工 / 员工 / 秘书 / 工程师", "zhígōng / yuángōng / mìshū / gōngchéngshī", "staff / employee / secretary / engineer"],
          ["公务员 / 主持人 / 主持 / 行业", "gōngwùyuán / zhǔchírén / zhǔchí / hángyè", "civil servant / host / preside / industry"],
          ["各行各业 / 团队 / 队伍 / 能干", "gèháng-gèyè / tuánduì / duìwu / nénggàn", "all professions / team / ranks / capable"]
        ]
      },
      {
        kind: "vocab",
        title: "Office Tasks & Meetings",
        zh: "办公、会议与手续",
        tip: "召开 (convene a meeting); 出席 (attend); 签字/签名 (sign).",
        teacher: "Highlight 名片 (business card) and 名单/登记.",
        items: [
          ["大会 / 召开 / 出席 / 发言", "dàhuì / zhàokāi / chūxí / fāyán", "conference / convene / attend / speak"],
          ["报告 / 汇报 / 提交 / 批准", "bàogào / huìbào / tíjiāo / pīzhǔn", "report / report back / submit / approve"],
          ["签 / 签名 / 签字 / 签订", "qiān / qiānmíng / qiānzì / qiāndìng", "sign / signature / sign / conclude contract"],
          ["手续 / 登记 / 领取 / 名片", "shǒuxù / dēngjì / lǐngqǔ / míngpiàn", "formalities / register / collect / business card"]
        ]
      },
      {
        kind: "vocab",
        title: "Management & Teamwork",
        zh: "管理、合作与责任",
        tip: "担任 (hold a position); 承担 (bear responsibility); 配合 (cooperate).",
        teacher: "Practice: 大家齐心配合，效率就会提升。",
        items: [
          ["担任 / 承担 / 负担 / 配合", "dānrèn / chéngdān / fùdān / pèihé", "hold post / bear / burden / cooperate"],
          ["合作 / 联合 / 分配 / 调", "hézuò / liánhé / fēnpèi / diào", "cooperate / unite / allocate / transfer"],
          ["管理 / 执行 / 监督 / 领先", "guǎnlǐ / zhíxíng / jiāndū / lǐngxiān", "manage / execute / supervise / lead"],
          ["效率 / 高效 / 忙碌 / 从事", "xiàolǜ / gāoxiào / mánglù / cóngshì", "efficiency / efficient / busy / engage in"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Check tones on 招聘/聘请, 担任, 效率.",
        items: [
          ["他刚大学毕业就投了简历，因为专业知识扎实，很快就收到了录取通知。", "Tā gāng dàxué bìyè jiù tóu le jiǎnlì, yīnwèi zhuānyè zhīshi zhāshi, hěn kuài jiù shōudào le lùqǔ tōngzhī.", "Right after graduating, he sent his resume; with solid expertise, he quickly got an offer."],
          ["公司明天早上召开全体员工大会，请各部门主任提前做好报告。", "Gōngsī míngtiān zǎoshang zhàokāi quántǐ yuángōng dàhuì, qǐng gè bùmén zhǔrèn tíqián zuòhǎo bàogào.", "The company is convening an all-staff meeting tomorrow morning; department heads please prepare reports ahead."],
          ["只有团队成员紧密配合、主动承担责任，工作效率才能不断提升。", "Zhǐyào tuánduì chéngyuán jǐnmì pèihé, zhǔdòng chéngdān zérèn, gōngzuò xiàolǜ cái néng búduàn tíshēng.", "Only when team members cooperate closely and take responsibility can work efficiency keep rising."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Starting a New Job",
        zh: "情景对话：入职报到",
        tip: "Role-play checking in on your first day at a new company!",
        teacher: "Pairs use 报到, 手续, 领, and 配合.",
        prompt: ["Your Turn", "您好，我是今天来报到的新员工……", "Nínhǎo, wǒ shì jīntiān lái bàodào de xīn yuángōng...", "Hello, I'm the new employee checking in today..."],
        items: [
          ["你好，欢迎加入我们团队！请先在这里登记一下。", "Nǐ hǎo, huānyíng jiārù wǒmen tuánduì! Qǐng xiān zài zhèlǐ dēngjì yíxià.", "Hello, welcome to our team! Please register here first.", "A"],
          ["谢谢！请问入职手续办完后，我还需要提交什么材料吗？", "Xièxie! Qǐngwèn rùzhí shǒuxù bànwán hòu, wǒ hái xūyào tíjiāo shénme cáiliào ma?", "Thanks! After finishing onboarding formalities, do I need to submit any other materials?", "B"],
          ["不用了，这是你的工牌和办公用品，请签字领取。", "Búyòng le, zhè shì nǐ de gōngpái hé bàngōng yòngpǐn, qǐng qiānzì lǐngqǔ.", "No need—here's your badge and office supplies; please sign to collect them.", "A"],
          ["好的！以后在工作中还请大家多多指导和配合。", "Hǎo de! Yǐhòu zài gōngzuò zhōng hái qǐng dàjiā duōduō zhǐdǎo hé pèihé.", "Got it! Looking forward to everyone's guidance and cooperation at work.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-08",
    level: "hsk5",
    no: "08",
    title: "Business, Trade & Economics",
    zh: "商业、贸易与经济",
    homework: ["shopping"],
    slides: [
      {
        kind: "intro",
        title: "Commerce, Finance & Markets",
        zh: "商业与经济",
        tip: "Today's goal: discuss products, pricing, e-commerce, and business operations.",
        teacher: "Ask students about their online shopping habits.",
        items: []
      },
      {
        kind: "vocab",
        title: "Companies & Operations",
        zh: "企业与经营",
        tip: "创业 (start a business); 开业 (open for business); 营业 (be open/do business).",
        teacher: "Contrast 企业 (enterprise) vs 商家 (merchant) vs 商人 (businessperson).",
        items: [
          ["企业 / 总部 / 商家 / 商人", "qǐyè / zǒngbù / shāngjiā / shāngrén", "enterprise / HQ / business / merchant"],
          ["商业 / 商务 / 买卖 / 交易", "shāngyè / shāngwù / mǎimai / jiāoyì", "commerce / business / buying & selling / transaction"],
          ["创业 / 开业 / 营业 / 经营", "chuàngyè / kāiyè / yíngyè / jīngyíng", "start business / open / do business / manage"],
          ["工业 / 产业 / 工程 / 生产", "gōngyè / chǎnyè / gōngchéng / shēngchǎn", "industry / industry / engineering / produce"]
        ]
      },
      {
        kind: "vocab",
        title: "Products, Quality & Brands",
        zh: "产品、品牌与品质",
        tip: "名牌 (famous brand); 品质 (quality); 品种 (variety/breed).",
        teacher: "Practice: 这家公司注重产品品质和品牌形象。",
        items: [
          ["产品 / 产量 / 产 / 货物", "chǎnpǐn / chǎnliàng / chǎn / huòwù", "product / output / produce / goods"],
          ["品牌 / 名牌 / 品质 / 品种", "pǐnpái / míngpái / pǐnzhì / pǐnzhǒng", "brand / famous brand / quality / variety"],
          ["制造 / 制作 / 加工 / 配送", "zhìzào / zhìzuò / jiāgōng / pèisòng", "manufacture / produce / process / deliver"],
          ["出售 / 销售 / 销量 / 促销", "chūshòu / xiāoshòu / xiāoliàng / cùxiāo", "sell / sell / sales volume / promote sales"]
        ]
      },
      {
        kind: "vocab",
        title: "Money, Finance & Contracts",
        zh: "资金、价格与合同",
        tip: "汇率 (exchange rate); 存款 (deposit); 人民币 (RMB).",
        teacher: "Highlight 赔 (compensate/lose money), 亏 (suffer a loss), and 赚/挣 (earn).",
        items: [
          ["资金 / 成本 / 利润 / 利益", "zījīn / chéngběn / lìrùn / lìyì", "funds / cost / profit / benefit"],
          ["物价 / 售价 / 涨价 / 折扣", "wùjià / shòujià / zhǎngjià / zhékòu", "price level / selling price / price hike / discount"],
          ["人民币 / 汇率 / 存款 / 存放", "rénmínbì / huìlǜ / cúnkuǎn / cúnfàng", "RMB / exchange rate / deposit / store"],
          ["税 / 费 / 运费 / 合同 / 协议", "shuì / fèi / yùnfèi / hétóng / xiéyì", "tax / fee / shipping / contract / agreement"]
        ]
      },
      {
        kind: "vocab",
        title: "Customers, Service & Trade",
        zh: "客户、服务与贸易",
        tip: "电商 (e-commerce); 消费者 (consumer); 客服 (customer service).",
        teacher: "Review 优惠 (discount/preferential) and 好评 (good review).",
        items: [
          ["电商 / 消费 / 消费者 / 客户", "diànshāng / xiāofèi / xiāofèizhě / kèhù", "e-commerce / consume / consumer / client"],
          ["客服 / 优惠 / 好评 / 退还", "kèfú / yōuhuì / hǎopíng / tuìhuán", "customer service / discount / good review / refund"],
          ["进口 / 运输 / 运 / 海关", "jìnkǒu / yùnshū / yùn / hǎiguān", "import / transport / carry / customs"],
          ["欠 / 亏 / 赔 / 挣 / 富 / 富有 / 穷", "qiàn / kuī / péi / zhèng / fù / fùyǒu / qióng", "owe / lose / compensate / earn / rich / wealthy / poor"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud and check 折扣, 消费者, 利润.",
        items: [
          ["随着电商的发展，消费者在网上下单越来越方便，很多商家还提供免费配送。", "Suízhe diànshāng de fāzhǎn, xiāofèizhě zài wǎngshàng xiàdān yuèláiyuè fāngbiàn, hěn duō shāngjiā hái tígōng miǎnfèi pèisòng.", "As e-commerce develops, online ordering is ever easier, and many merchants even offer free delivery."],
          ["虽然这批进口产品的成本比较高，但因为品质优良，销量一直领先。", "Suīrán zhè pī jìnkǒu chǎnpǐn de chéngběn bǐjiào gāo, dàn yīnwèi pǐnzhì yōuliáng, xiāoliàng yìzhí lǐngxiān.", "Although this batch of imported products has high costs, due to great quality, sales lead the market."],
          ["签合同以前，双方应该仔细确认售价、运费和交货日期，避免以后产生误会。", "Qiān hétóng yǐqián, shuāngfāng yīnggāi zǐxì quèrèn shòujià, yùnfèi hé jiāohuò rìqī, bìmiǎn yǐhòu chǎnshēng wùhuì.", "Before signing a contract, both parties should confirm price, shipping, and delivery date to avoid misunderstandings."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Talking to Customer Service",
        zh: "情景对话：联系客服",
        tip: "Ask customer service about a discount, shipping fee, or refund!",
        teacher: "Pairs use 客服, 运费, 折扣, and 好评.",
        prompt: ["Your Turn", "你好，我想咨询一下这件商品的……", "Nǐ hǎo, wǒ xiǎng zīxún yíxià zhè jiàn shāngpǐn de...", "Hello, I'd like to ask about this product's..."],
        items: [
          ["您好，这里是品牌客服，请问有什么可以帮您？", "Nínhǎo, zhèlǐ shì pǐnpái kèfú, qǐngwèn yǒu shénme kěyǐ bāng nín?", "Hello, this is brand customer service—how may I help you?", "A"],
          ["我昨天在你们店下单了，想问一下今天有促销折扣吗？", "Wǒ zuótiān zài nǐmen diàn xiàdān le, xiǎng wèn yíxià jīntiān yǒu cùxiāo zhékòu ma?", "I ordered at your shop yesterday; are there any promo discounts today?", "B"],
          ["有的！满两百减三十，而且今天下单还免运费。", "Yǒu de! Mǎn liǎngbǎi jiǎn sānshí, érqiě jīntiān xiàdān hái miǎn yùnfèi.", "Yes! 30 off 200+, and orders today get free shipping too.", "A"],
          ["太优惠了！如果质量满意，我一定给你们五星好评！", "Tài yōuhuì le! Rúguǒ zhìliàng mǎnyì, wǒ yídìng gěi nǐmen wǔxīng hǎopíng!", "What a deal! If the quality is great, I'll definitely leave a 5-star review!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-09",
    level: "hsk5",
    no: "09",
    title: "Technology, Digital Life & Media",
    zh: "科技、网络与媒体",
    homework: ["connectors"],
    slides: [
      {
        kind: "intro",
        title: "Digital World & Modern Media",
        zh: "科技与媒体",
        tip: "Today's goal: talk about computers, apps, QR codes, live streaming, and news media.",
        teacher: "Ask students how many hours a day they look at screens.",
        items: []
      },
      {
        kind: "vocab",
        title: "Computers, Hardware & Software",
        zh: "电脑与软硬件",
        tip: "硬件 (hardware) ↔ 软件 (software); 键盘 (keyboard); 鼠标 (mouse).",
        teacher: "Practice: 我把数据输入计算机以后再保存。",
        items: [
          ["计算机 / 硬件 / 软件 / 智能", "jìsuànjī / yìngjiàn / ruǎnjiàn / zhìnéng", "computer / hardware / software / smart"],
          ["键盘 / 键 / 鼠标 / 屏幕", "jiànpán / jiàn / shǔbiāo / píngmù", "keyboard / key / mouse / screen"],
          ["机器 / 机器人 / 高科技 / 设备", "jīqì / jīqìrén / gāokējì / shèbèi", "machine / robot / high-tech / device"],
          ["程序 / 数据 / 输入 / 复制", "chéngxù / shùjù / shūrù / fùzhì", "program / data / input / copy"]
        ]
      },
      {
        kind: "vocab",
        title: "Internet, Apps & Accounts",
        zh: "网络与线上生活",
        tip: "二维码 (QR code); 点赞 (give a like); 充值 (top up).",
        teacher: "Highlight 注册 (register), 登录 (log in), 账号 (account ID), 账户 (account).",
        items: [
          ["网络 / 在线 / 平台 / 二维码", "wǎngluò / zàixiàn / píngtái / èrwéimǎ", "network / online / platform / QR code"],
          ["注册 / 登录 / 账号 / 账户", "zhùcè / dēnglù / zhànghào / zhànghù", "register / log in / account ID / account"],
          ["上传 / 下载 / 浏览 / 搜索 / 搜", "shàngchuán / xiàzài / liúlǎn / sōusuǒ / sōu", "upload / download / browse / search"],
          ["删除 / 删 / 点赞 / 留言 / 转发", "shānchú / shān / diǎnzàn / liúyán / zhuǎnfā", "delete / like / leave message / forward"]
        ]
      },
      {
        kind: "vocab",
        title: "Phones, Charging & Signals",
        zh: "手机与操作",
        tip: "占线 (phone line busy); 拨打 (dial); 话费 (phone bill).",
        teacher: "Practice: 手机没电了，快去充电！",
        items: [
          ["充电 / 充值 / 话费 / 拨打 / 占线", "chōngdiàn / chōngzhí / huàfèi / bōdǎ / zhànxiàn", "charge / top up / phone bill / dial / line busy"],
          ["操作 / 设置 / 升级 / 开通 / 发明", "cāozuò / shèzhì / shēngjí / kāitōng / fāmíng", "operate / set up / upgrade / open service / invent"],
          ["连接 / 录 / 录音 / 拍摄 / 画面", "liánjiē / lù / lùyīn / pāishè / huàmiàn", "connect / record / audio rec / shoot / screen, frame"],
          ["音量 / 响声 / 空间 / 系统", "yīnliàng / xiǎngshēng / kōngjiān / xìtǒng", "volume / sound / space / system"]
        ]
      },
      {
        kind: "vocab",
        title: "Media, News & Broadcasting",
        zh: "媒体、新闻与宣传",
        tip: "报道 (news report) vs 报到 (check in); 直播 (live stream).",
        teacher: "Discuss 媒体 (media) and 采访 (interview).",
        items: [
          ["媒体 / 电视台 / 直播 / 采访", "méitǐ / diànshìtái / zhíbō / cǎifǎng", "media / TV station / live stream / interview"],
          ["报道 / 发表 / 发布 / 公布", "bàodào / fābiǎo / fābù / gōngbù", "report / publish / release / announce"],
          ["宣布 / 宣传 / 传播 / 传递", "xuānbù / xuānchuán / chuánbō / chuándì", "declare / publicize / spread / transmit"],
          ["收看 / 纪录片 / 动画 / 影像", "shōukàn / jìlùpiàn / dònghuà / yǐngxiàng", "watch / documentary / animation / video, image"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud and check 报道 vs 报到, 账号 vs 账户.",
        items: [
          ["现在几乎每个人都会用手机扫二维码付款，还会看直播、给喜欢的内容点赞。", "Xiànzài jīhū měi ge rén dōu huì yòng shǒujī sǎo èrwéimǎ fùkuǎn, hái huì kàn zhíbō, gěi xǐhuan de nèiróng diǎnzàn.", "Nowadays almost everyone scans QR codes to pay, watches livestreams, and likes favorite content."],
          ["注册新账号的时候，别忘了设置一个可靠的密码，保护好自己的信息。", "Zhùcè xīn zhànghào de shíhou, bié wàng le shèzhì yí ge kěkào de mìmǎ, bǎohù hǎo zìjǐ de xìnxī.", "When registering a new account, don't forget to set a reliable password to protect your info."],
          ["如果系统提示需要升级，请先把重要数据备份，再点击下载安装。", "Rúguǒ xìtǒng tíshì xūyào shēngjí, qǐng xiān bǎ zhòngyào shùjù bèifèn, zài diǎnjī xiàzài ānzhuāng.", "If the system prompts an upgrade, back up important data first before downloading and installing."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Tech Troubleshooting",
        zh: "情景对话：软件升级",
        tip: "Help a friend register, log in, or download an app!",
        teacher: "Pairs use 注册, 登录, 下载, and 二维码.",
        prompt: ["Your Turn", "你先扫一下这个二维码，然后……", "Nǐ xiān sǎo yíxià zhège èrwéimǎ, ránhòu...", "First scan this QR code, then..."],
        items: [
          ["这个在线学习平台怎么登录啊？我试了半天没成功。", "Zhège zàixiàn xuéxí píngtái zěnme dēnglù a? Wǒ shì le bàntiān méi chénggōng.", "How do I log into this online learning platform? I tried for ages with no luck.", "A"],
          ["你先用手机扫这个二维码下载软件，再注册一个账号。", "Nǐ xiān yòng shǒujī sǎo zhège èrwéimǎ xiàzài ruǎnjiàn, zài zhùcè yí ge zhànghào.", "First scan this QR code to download the app, then register an account.", "B"],
          ["好，下载好了！咦，怎么屏幕不动了？", "Hǎo, xiàzài hǎo le! Yí, zěnme píngmù bú dòng le?", "Okay, downloaded! Huh, why is the screen frozen?", "A"],
          ["可能是网速慢，你刷新一下，或者重启再登录试试。", "Kěnéng shì wǎngsù màn, nǐ shuāxīn yíxià, huòzhě chóngqǐ zài dēnglù shìshi.", "Maybe slow Wi-Fi—refresh it or restart and log in again.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-10",
    level: "hsk5",
    no: "10",
    title: "Arts, Culture & Traditions",
    zh: "艺术、文化与传统",
    homework: ["idioms"],
    slides: [
      {
        kind: "intro",
        title: "Arts, Heritage & Literature",
        zh: "文化与艺术",
        tip: "Today's goal: talk about Chinese art, literature, film, museums, and traditional festivals.",
        teacher: "Ask students which traditional festival or art form they find most interesting.",
        items: []
      },
      {
        kind: "vocab",
        title: "Literature, Poetry & Classics",
        zh: "文学、诗歌与经典",
        tip: "文学 (literature); 诗 (poem); 诗人 (poet); 经典 (classic).",
        teacher: "Practice: 这首古诗流传了几千年，非常经典。",
        items: [
          ["文学 / 诗 / 诗人 / 经典", "wénxué / shī / shīrén / jīngdiǎn", "literature / poetry / poet / classic"],
          ["传说 / 神话 / 流传 / 创作", "chuánshuō / shénhuà / liúchuán / chuàngzuò", "legend / myth / spread down / create"],
          ["描述 / 讲述 / 象征 / 神秘", "miáoshù / jiǎngshù / xiàngzhēng / shénmì", "describe / narrate / symbolize / mysterious"],
          ["中华 / 中华民族 / 中外 / 古今", "Zhōnghuá / Zhōnghuá Mínzú / zhōngwài / gǔjīn", "China / Chinese nation / China & abroad / ancient & modern"]
        ]
      },
      {
        kind: "vocab",
        title: "Fine Arts, Calligraphy & Music",
        zh: "书画、摄影与音乐",
        tip: "国画 (traditional Chinese painting); 书法 (calligraphy); 毛笔 (writing brush).",
        teacher: "Highlight 美术 (fine arts) and 摄影 (photography).",
        items: [
          ["美术 / 国画 / 书法 / 毛笔", "měishù / guóhuà / shūfǎ / máobǐ", "fine arts / Chinese painting / calligraphy / brush"],
          ["图画 / 色彩 / 摄影 / 相册", "túhuà / sècǎi / shèyǐng / xiàngcè", "drawing / color / photography / photo album"],
          ["歌曲 / 歌词 / 鼓 / 鼓掌", "gēqǔ / gēcí / gǔ / gǔzhǎng", "song / lyrics / drum / applaud"],
          ["掌声 / 风格 / 优美 / 魅力", "zhǎngshēng / fēnggé / yōuměi / mèilì", "applause / style / graceful / charm"]
        ]
      },
      {
        kind: "vocab",
        title: "Theater, Film & Appreciation",
        zh: "戏剧、影视与欣赏",
        tip: "剧场 (theater); 舞台 (stage); 角色 (role/character); 导演 (director).",
        teacher: "Practice: 他的演技很生动，把角色演活了。",
        items: [
          ["戏 / 戏剧 / 剧场 / 舞台", "xì / xìjù / jùchǎng / wǔtái", "play / drama / theater / stage"],
          ["影视 / 影片 / 明星 / 导演", "yǐngshì / yǐngpiàn / míngxīng / dǎoyǎn", "film & TV / film / star / director"],
          ["角色 / 舞蹈 / 武术 / 娱乐", "juésè / wǔdǎo / wǔshù / yúlè", "role / dance / martial arts / entertainment"],
          ["欣赏 / 赏 / 动人 / 生动", "xīnshǎng / shǎng / dòngrén / shēngdòng", "appreciate / admire / touching / vivid"]
        ]
      },
      {
        kind: "vocab",
        title: "Traditions, History & Festivals",
        zh: "传统、历史与节日",
        tip: "生肖 (Chinese zodiac); 除夕 (New Year's Eve); 压岁钱 (lucky money).",
        teacher: "Ask: 你的生肖是什么？春节你们怎么过？",
        items: [
          ["传统 / 风俗 / 生肖 / 龙", "chuántǒng / fēngsú / shēngxiào / lóng", "tradition / custom / Chinese zodiac / dragon"],
          ["除夕 / 元旦 / 国庆 / 压岁钱", "chúxī / Yuándàn / guóqìng / yāsuìqián", "NYE / New Year's Day / National Day / lucky money"],
          ["古 / 古代 / 古老 / 博物馆", "gǔ / gǔdài / gǔlǎo / bówùguǎn", "ancient / ancient times / ancient / museum"],
          ["胡同 / 福 / 纪念 / 丰富多彩", "hútòng / fú / jìniàn / fēngfù-duōcǎi", "alley / blessing / commemorate / rich & colorful"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud and notice cultural terms like 胡同, 国画, 博物馆.",
        items: [
          ["北京的胡同非常有特色，在那里可以感受到古老的传统文化和风俗。", "Běijīng de hútòng fēicháng yǒu tèsè, zài nàlǐ kěyǐ gǎnshòudào gǔlǎo de chuántǒng wénhuà hé fēngsú.", "Beijing's hutongs are very distinctive; there you can feel ancient traditional culture and customs."],
          ["周末我去了博物馆，欣赏了很多古代的国画和书法作品，收获很大。", "Zhōumò wǒ qù le bówùguǎn, xīnshǎng le hěn duō gǔdài de guóhuà hé shūfǎ zuòpǐn, shōuhuò hěn dà.", "On the weekend I visited the museum, admired many ancient Chinese paintings and calligraphy, and learned a lot."],
          ["除夕夜全家人一起吃年夜饭、发压岁钱，这是中华民族最温暖的传统之一。", "Chúxīyè quánjiā rén yìqǐ chī niányèfàn, fā yāsuìqián, zhè shì Zhōnghuá Mínzú zuì wēnnuǎn de chuántǒng zhī yī.", "On NYE the whole family eats reunion dinner and gives lucky money—one of the warmest traditions."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Visiting a Museum",
        zh: "情景对话：逛博物馆",
        tip: "Talk about an art exhibition, film, or cultural site you visited!",
        teacher: "Pairs use 博物馆, 欣赏, 风格, and 魅力.",
        prompt: ["Your Turn", "上次我去博物馆看到了……，它的风格很……", "Shàng cì wǒ qù bówùguǎn kàndào le..., tā de fēnggé hěn...", "Last time I went to the museum I saw..., its style was..."],
        items: [
          ["你最近看过那部关于中国书法的纪录片吗？", "Nǐ zuìjìn kànguo nà bù guānyú Zhōngguó shūfǎ de jìlùpiàn ma?", "Have you seen that documentary about Chinese calligraphy lately?", "A"],
          ["看过了！画面特别优美，让我真正体会到了毛笔字的魅力。", "Kànguo le! Huàmiàn tèbié yōuměi, ràng wǒ zhēnzhèng tǐhuì dào le máobǐzì de mèilì.", "Yes! The visuals were so graceful—it really made me feel the charm of brush calligraphy.", "B"],
          ["听说博物馆这周末有个古代国画展览，你想一起去欣赏吗？", "Tīngshuō bówùguǎn zhè zhōumò yǒu ge gǔdài guóhuà zhǎnlǎn, nǐ xiǎng yìqǐ qù xīnshǎng ma?", "Heard the museum has an ancient Chinese painting exhibition this weekend—want to go see it?", "A"],
          ["太好了，我一直对传统艺术很感兴趣，我们周六上午去吧！", "Tài hǎo le, wǒ yìzhí duì chuántǒng yìshù hěn gǎn xìngqù, wǒmen zhōuliù shàngwǔ qù ba!", "Awesome, I've always been interested in traditional art—let's go Saturday morning!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-11",
    level: "hsk5",
    no: "11",
    title: "Travel, Transport & Safety",
    zh: "出行、交通与安全",
    homework: ["directions"],
    slides: [
      {
        kind: "intro",
        title: "Getting Around & Staying Safe",
        zh: "交通与出行安全",
        tip: "Today's goal: talk about driving, trains, flights, travel itineraries, and road safety.",
        teacher: "Ask students how they commute and what safety rules matter most.",
        items: []
      },
      {
        kind: "vocab",
        title: "Driving & Vehicles",
        zh: "驾驶与车辆",
        tip: "安全带 (seatbelt); 驾照 (driver's license); 超速 (speeding).",
        teacher: "Practice: 上车一定要系好安全带，不要超速！",
        items: [
          ["车辆 / 车主 / 驾驶 / 驾照", "chēliàng / chēzhǔ / jiàshǐ / jiàzhào", "vehicle / car owner / drive / driver's license"],
          ["安全带 / 系 / 汽油 / 车祸", "ānquándài / jì / qìyóu / chēhuò", "seatbelt / fasten / gasoline / car accident"],
          ["超速 / 堵 / 撞 / 行驶", "chāosù / dǔ / zhuàng / xíngshǐ", "speeding / traffic jam / collide / travel, drive"],
          ["行人 / 步行 / 往返 / 沿", "xíngrén / bùxíng / wǎngfǎn / yán", "pedestrian / walk / round trip / along"]
        ]
      },
      {
        kind: "vocab",
        title: "Trains, Flights & Routes",
        zh: "铁路、航班与路线",
        tip: "站台 (platform); 车厢 (train carriage); 乘务员 (crew/attendant).",
        teacher: "Highlight 登 (board), 飞行员 (pilot), 时差 (jet lag/time diff).",
        items: [
          ["列车 / 铁路 / 站台 / 车厢", "lièchē / tiělù / zhàntái / chēxiāng", "train / railway / platform / carriage"],
          ["乘务员 / 飞行 / 飞行员 / 登", "chéngwùyuán / fēixíng / fēixíngyuán / dēng", "attendant / fly / pilot / board"],
          ["路线 / 线路 / 交通 / 通行", "lùxiàn / xiànlù / jiāotōng / tōngxíng", "route / line / traffic / pass through"],
          ["时差 / 到达 / 返回 / 前往", "shíchā / dàodá / fǎnhuí / qiánwǎng", "time diff / arrive / return / head to"]
        ]
      },
      {
        kind: "vocab",
        title: "Tourism & Trips",
        zh: "旅行与行程",
        tip: "一路顺风 = bon voyage! 旅行社 (travel agency); 预订 (book).",
        teacher: "Practice: 请问去机场的路线怎么走？",
        items: [
          ["旅行社 / 游览 / 行程 / 预订", "lǚxíngshè / yóulǎn / xíngchéng / yùdìng", "travel agency / tour / itinerary / book"],
          ["预约 / 特产 / 邮局 / 邮寄", "yùyuē / tèchǎn / yóujú / yóujì", "reserve / local specialty / post office / mail"],
          ["邮票 / 信封 / 迷路 / 一路", "yóupiào / xìnfēng / mílù / yílù", "stamp / envelope / get lost / all the way"],
          ["一路顺风 / 平安 / 海外 / 非洲 / 欧洲", "yílù-shùnfēng / píng'ān / hǎiwài / Fēizhōu / Ōuzhōu", "bon voyage / safe / overseas / Africa / Europe"]
        ]
      },
      {
        kind: "vocab",
        title: "Accidents & Safety",
        zh: "事故、报警与保险",
        tip: "事故 (accident); 报警 (call police); 保险 (insurance); 损失 (loss).",
        teacher: "Contrast 意外 (unexpected/accident) vs 事故 (traffic/work accident).",
        items: [
          ["事故 / 意外 / 报警 / 派出所", "shìgù / yìwài / bàojǐng / pàichūsuǒ", "accident / unexpected / call police / police station"],
          ["保安 / 保险 / 紧急 / 现场", "bǎo'ān / bǎoxiǎn / jǐnjí / xiànchǎng", "security guard / insurance / urgent / scene"],
          ["破坏 / 损害 / 损失 / 摔", "pòhuài / sǔnhài / sǔnshī / shuāi", "destroy / damage / loss / fall"],
          ["逃 / 躲 / 保护 / 防止", "táo / duǒ / bǎohù / fángzhǐ", "flee / hide / protect / prevent"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students read aloud and check 安全带, 乘务员, 一路顺风.",
        items: [
          ["开车上路前必须带好驾照、系上安全带，千万不能超速行驶，以免发生车祸。", "Kāichē shànglù qián bìxū dài hǎo jiàzhào, jì shàng ānquándài, qiānwàn bù néng chāosù xíngshǐ, yǐmiǎn fāshēng chēhuò.", "Before driving, bring your license and fasten your seatbelt; never speed so as to avoid accidents."],
          ["我们坐的这趟列车非常准时，车厢里干净又舒适，乘务员也很热情。", "Wǒmen zuò de zhè tàng lièchē fēicháng zhǔnshí, chēxiāng lǐ gānjìng yòu shūshì, chéngwùyuán yě hěn rèqíng.", "This train we took is very punctual; the carriage is clean and comfortable, and the crew is warm."],
          ["去海外旅行以前，记得提前通过旅行社预订行程，并买好旅游保险。", "Qù hǎiwài lǚxíng yǐqián, jìde tíqián tōngguò lǚxíngshè yùdìng xíngchéng, bìng mǎihǎo lǚyóu bǎoxiǎn.", "Before traveling overseas, remember to book your itinerary with an agency and buy travel insurance."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: At the Train Station",
        zh: "情景对话：乘车出行",
        tip: "Ask an attendant about your train carriage, platform, and schedule!",
        teacher: "Pairs use 站台, 车厢, 乘务员, and 一路顺风.",
        prompt: ["Your Turn", "请问去……的列车在几号站台……", "Qǐngwèn qù... de lièchē zài jǐ hào zhàntái...", "Excuse me, which platform is the train to..."],
        items: [
          ["请问乘务员，开往上海的列车在几号站台候车？", "Qǐngwèn chéngwùyuán, kāiwǎng Shànghǎi de lièchē zài jǐ hào zhàntái hòuchē?", "Excuse me attendant, which platform for the train to Shanghai?", "A"],
          ["在五号站台，您的车厢在中间位置，顺着指示牌往前走就行。", "Zài wǔ hào zhàntái, nín de chēxiāng zài zhōngjiān wèizhì, shùnzhe zhǐshìpái wǎng qián zǒu jiùxíng.", "Platform 5—your carriage is in the middle; just follow the signs straight ahead.", "B"],
          ["谢谢！大概几点能到达上海呢？", "Xièxie! Dàgài jǐ diǎn néng dàodá Shànghǎi ne?", "Thanks! Around what time will it arrive in Shanghai?", "A"],
          ["下午三点半左右准时到达，祝您一路顺风！", "Xiàwǔ sān diǎn bàn zuǒyòu zhǔnshí dàodá, zhù nín yílù-shùnfēng!", "Arriving on time around 3:30 PM—have a safe trip!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-12",
    level: "hsk5",
    no: "12",
    title: "Nature, Weather & Environment",
    zh: "自然、天气与环境",
    homework: ["weather"],
    slides: [
      {
        kind: "intro",
        title: "Earth, Climate & Wildlife",
        zh: "自然与环境",
        tip: "Today's goal: talk about wildlife, plants, landscapes, weather events, and nature.",
        teacher: "Ask students what natural landscapes they love most.",
        items: []
      },
      {
        kind: "vocab",
        title: "Animals & Insects",
        zh: "动物与昆虫",
        tip: "宠物 (pet); 翅膀 (wing); 尾巴 (tail).",
        teacher: "Practice: 蝴蝶的翅膀五颜六色，真好看！",
        items: [
          ["大象 / 猴子 / 兔子 / 猪 / 鸭子", "dàxiàng / hóuzi / tùzi / zhū / yāzi", "elephant / monkey / rabbit / pig / duck"],
          ["蛇 / 蝴蝶 / 虫子 / 昆虫 / 宠物", "shé / húdié / chóngzi / kūnchóng / chǒngwù", "snake / butterfly / bug / insect / pet"],
          ["翅膀 / 尾巴 / 生物 / 匹", "chìbǎng / wěiba / shēngwù / pǐ", "wing / tail / organism / measure word for horses"],
          ["生长 / 生存 / 喂 / 咬", "shēngzhǎng / shēngcún / wèi / yǎo", "grow / survive / feed / bite"]
        ]
      },
      {
        kind: "vocab",
        title: "Plants, Wood & Harvest",
        zh: "植物、树木与自然物",
        tip: "根 (root); 种子 (seed); 果实 (fruit); 竹子 (bamboo).",
        teacher: "Highlight measure words: 朵 (flowers/clouds), 棵/颗 (small round things), 束 (bunches).",
        items: [
          ["树木 / 竹子 / 玫瑰 / 种子 / 果实", "shùmù / zhúzi / méigui / zhǒngzi / guǒshí", "trees / bamboo / rose / seed / fruit"],
          ["种植 / 浇 / 摘 / 根 / 木头", "zhòngzhí / jiāo / zhāi / gēn / mùtou", "plant / water / pick / root / wood"],
          ["石头 / 沙子 / 沙漠 / 陆地 / 土地", "shítou / shāzi / shāmò / lùdì / tǔdì", "stone / sand / desert / land / soil, land"],
          ["朵 / 颗 / 束 / 黄金 / 五颜六色", "duǒ / kē / shù / huángjīn / wǔyán-liùsè", "mw flower / mw round / mw bunch / gold / colorful"]
        ]
      },
      {
        kind: "vocab",
        title: "Landscapes & Geography",
        zh: "地理与景观",
        tip: "山区 (mountain area); 河流 (river); 湖 (lake); 池 (pond).",
        teacher: "Practice: 这条河流穿过山区，流入大海。",
        items: [
          ["山区 / 洞 / 河流 / 湖 / 池", "shānqū / dòng / héliú / hú / chí", "mountain area / cave / river / lake / pond"],
          ["天空 / 天上 / 空中 / 地下 / 区域", "tiānkōng / tiānshàng / kōngzhōng / dìxià / qūyù", "sky / in the sky / aerial / underground / region"],
          ["地区 / 省份 / 省会 / 县 / 城区", "dìqū / shěngfèn / shěnghuì / xiàn / chéngqū", "region / province / provincial capital / county / urban"],
          ["乡 / 乡村 / 故乡 / 本地 / 当地", "xiāng / xiāngcūn / gùxiāng / běndì / dāngdì", "village / countryside / hometown / local / local"]
        ]
      },
      {
        kind: "vocab",
        title: "Weather & Natural Events",
        zh: "天气、灾害与资源",
        tip: "暴雨 (rainstorm); 雾 (fog); 地震 (earthquake); 升温 (warm up).",
        teacher: "Highlight 预报 (forecast) and 资源 (resources).",
        items: [
          ["暴雨 / 雨水 / 降水 / 雾", "bàoyǔ / yǔshuǐ / jiàngshuǐ / wù", "rainstorm / rainwater / precipitation / fog"],
          ["升温 / 地震 / 预报 / 燃烧", "shēngwēn / dìzhèn / yùbào / ránshāo", "heat up / earthquake / forecast / burn"],
          ["光线 / 光明 / 资源 / 节省", "guāngxiàn / guāngmíng / zīyuán / jiéshěng", "light ray / bright / resources / save"],
          ["户外 / 傍晚 / 半夜 / 洒 / 滑", "hùwài / bàngwǎn / bànyè / sǎ / huá", "outdoors / dusk / midnight / sprinkle / slippery"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud and check tones on 暴雨, 雾, 资源.",
        items: [
          ["天气预报说今晚有暴雨，山区地面比较滑，大家尽量减少户外活动。", "Tiānqì yùbào shuō jīnwǎn yǒu bàoyǔ, shānqū dìmiàn bǐjiào huá, dàjiā jǐnliàng jiǎnshǎo hùwài huódòng.", "The weather forecast says heavy rain tonight; mountain ground is slippery, so limit outdoor activities."],
          ["春天到了，乡村的树木长出了新叶子，各种花朵五颜六色，非常美丽。", "Chūntiān dào le, xiāngcūn de shùmù zhǎngchū le xīn yèzi, gèzhǒng huāduǒ wǔyán-liùsè, fēicháng měilì.", "Spring has come; countryside trees sprouted new leaves and flowers of all colors look lovely."],
          ["地球上的自然资源是有限的，我们每个人都应该爱护环境、节省水电。", "Dìqiú shàng de zìrán zīyuán shì yǒuxiàn de, wǒmen měi ge rén dōu yīnggāi àihù huánjìng, jiéshěng shuǐdiàn.", "Earth's natural resources are limited; each of us should care for the environment and save water and power."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Weekend Hike & Weather",
        zh: "情景对话：户外与天气",
        tip: "Discuss weather forecasts and outdoor plans!",
        teacher: "Pairs use 预报, 户外, 暴雨, and 雾.",
        prompt: ["Your Turn", "天气预报说这周末……，所以我想……", "Tiānqì yùbào shuō zhè zhōumò..., suǒyǐ wǒ xiǎng...", "The forecast says this weekend..., so I want to..."],
        items: [
          ["这周末想去山区爬山吗？听说那里的湖和竹林特别美。", "Zhè zhōumò xiǎng qù shānqū páshān ma? Tīngshuō nàlǐ de hú hé zhúlín tèbié měi.", "Want to hike in the mountains this weekend? Heard the lake and bamboo forest are gorgeous.", "A"],
          ["我看了天气预报，周六早上可能有大雾，下午还会降水。", "Wǒ kàn le tiānqì yùbào, zhōuliù zǎoshang kěnéng yǒu dàwù, xiàwǔ hái huì jiàngshuǐ.", "I checked the forecast—Saturday morning might have heavy fog and afternoon rain.", "B"],
          ["啊，那地面太滑了，去户外确实不太安全。", "A, nà dìmiàn tài huá le, qù hùwài quèshí bú tài ānquán.", "Ah, then the ground will be too slippery—going outdoors isn't very safe.", "A"],
          ["不如改天吧，等天气好转了，我们再去欣赏自然风光！", "Bùrú gǎitiān ba, děng tiānqì hǎozhuǎn le, wǒmen zài qù xīnshǎng zìrán fēngguāng!", "Let's go another day when the weather clears up to enjoy the scenery!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-13",
    level: "hsk5",
    no: "13",
    title: "Society, Law & Public Life",
    zh: "社会、法律与公共事务",
    homework: ["connectors"],
    slides: [
      {
        kind: "intro",
        title: "Civics, Rules & Community",
        zh: "社会与法律",
        tip: "Today's goal: discuss laws, public institutions, rights, duties, and social issues.",
        teacher: "Have students contrast 权利 (rights) and 义务 (duties).",
        items: []
      },
      {
        kind: "vocab",
        title: "Government & Institutions",
        zh: "政府、机构与制度",
        tip: "政府 (government); 制度 (system/institution); 制定/制订 (formulate).",
        teacher: "Practice: 政府制定了新的规定。",
        items: [
          ["政府 / 政治 / 总统 / 制度", "zhèngfǔ / zhèngzhì / zǒngtǒng / zhìdù", "government / politics / president / system"],
          ["机构 / 组织 / 设立 / 成立", "jīgòu / zǔzhī / shèlì / chénglì", "institution / organization / establish / set up"],
          ["制定 / 制订 / 实施 / 实行", "zhìdìng / zhìdìng / shíshī / shíxíng", "formulate / work out / implement / carry out"],
          ["措施 / 政策 / 公开 / 普及", "cuòshī / zhèngcè / gōngkāi / pǔjí", "measure / policy / public / popularize"]
        ]
      },
      {
        kind: "vocab",
        title: "Law, Courts & Justice",
        zh: "法律、法院与公平",
        tip: "合法 (legal) ↔ 违法 (illegal); 违反 (violate).",
        teacher: "Highlight 罚款 (fine), 证据 (evidence), 法院 (court).",
        items: [
          ["法院 / 合法 / 违法 / 违反", "fǎyuàn / héfǎ / wéifǎ / wéifǎn", "court / legal / illegal / violate"],
          ["罚 / 罚款 / 证据 / 骗", "fá / fákuǎn / zhèngjù / piàn", "punish / fine / evidence / cheat, deceive"],
          ["公平 / 合理 / 规则 / 遵守", "gōngpíng / hélǐ / guīzé / zūnshǒu", "fair / reasonable / rule / obey"],
          ["敌人 / 威胁 / 打击 / 阻止", "dírén / wēixié / dǎjī / zǔzhǐ", "enemy / threaten / crack down / prevent"]
        ]
      },
      {
        kind: "vocab",
        title: "Rights, Duties & Volunteering",
        zh: "权利、义务与公益",
        tip: "志愿者 (volunteer); 捐 (donate); 贡献 (contribute).",
        teacher: "Ask: 你当过志愿者吗？",
        items: [
          ["权利 / 义务 / 权 / 自由", "quánlì / yìwù / quán / zìyóu", "right / duty / authority / freedom"],
          ["志愿者 / 捐 / 赠送 / 赠", "zhìyuànzhě / juān / zèngsòng / zèng", "volunteer / donate / present gift / give"],
          ["贡献 / 爱护 / 建设 / 建造", "gòngxiàn / àihù / jiànshè / jiànzào", "contribute / cherish / construct / build"],
          ["公共 / 设施 / 集体 / 群体", "gōnggòng / shèshī / jítǐ / qúntǐ", "public / facilities / collective / group"]
        ]
      },
      {
        kind: "vocab",
        title: "Public Events & Identity",
        zh: "身份、事件与时代",
        tip: "身份 (identity); 事件 (incident/event); 时代 (era); 年代 (decade).",
        teacher: "Note suffix 族 (ethnic group / social group, e.g. 上班族).",
        items: [
          ["身份 / 地位 / 资格 / 族", "shēnfèn / dìwèi / zīgé / zú", "identity / status / qualification / ethnic group"],
          ["事件 / 事实 / 现象 / 现状", "shìjiàn / shìshí / xiànxiàng / xiànzhuàng", "incident / fact / phenomenon / current situation"],
          ["时代 / 年代 / 时期 / 周年", "shídài / niándài / shíqī / zhōunián", "era / decade / period / anniversary"],
          ["代表 / 象征 / 独立 / 统一", "dàibiǎo / xiàngzhēng / dúlì / tǒngyī", "represent / symbolize / independent / unify"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud and check tones on 权利, 义务, 志愿者.",
        items: [
          ["每个公民都有享受权利和履行义务的责任，也应该自觉遵守社会规则。", "Měi ge gōngmín dōu yǒu xiǎngshòu quánlì hé lǚxíng yìwù de zérèn, yě yīnggāi zìjué zūnshǒu shèhuì guīzé.", "Every citizen has both rights and duties, and should consciously obey social rules."],
          ["为了改善社区的公共设施，政府制定了一系列新措施，还组织了志愿者活动。", "Wèile gǎishàn shèqū de gōnggòng shèshī, zhèngfǔ zhìdìng le yí xìliè xīn cuòshī, hái zǔzhī le zhìyuànzhě huódòng.", "To improve community facilities, the government made new measures and organized volunteer events."],
          ["只要违反了交通规则，就会受到相应的罚款，这是为了保护大家的安全。", "Zhǐyào wéifǎn le jiāotōng guīzé, jiù huì shòudào xiāngyìng de fákuǎn, zhè shì wèile bǎohù dàjiā de ānquán.", "Whenever traffic rules are violated, a fine follows—this protects everyone's safety."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Community Volunteering",
        zh: "情景对话：社区志愿者",
        tip: "Discuss joining a community volunteer event!",
        teacher: "Pairs use 志愿者, 社区, 义务, and 贡献.",
        prompt: ["Your Turn", "这周末社区组织了……，我想……", "Zhè zhōumò shèqū zǔzhī le..., wǒ xiǎng...", "This weekend the community organized..., I'd like to..."],
        items: [
          ["听说我们社区这周末要举办环保宣传活动，你参加吗？", "Tīngshuō wǒmen shèqū zhè zhōumò yào jǔbàn huánbǎo xuānchuán huódòng, nǐ cānjiā ma?", "Heard our community is hosting an eco-awareness event this weekend—are you joining?", "A"],
          ["当然参加！我已经报名当志愿者了，大家一起出份力。", "Dāngrán cānjiā! Wǒ yǐjīng bàomíng dāng zhìyuànzhě le, dàjiā yìqǐ chū fèn lì.", "Of course! I already signed up as a volunteer—let's all pitch in.", "B"],
          ["真棒！爱护公共设施和环境本来就是我们每个居民的义务。", "Zhēn bàng! Àihù gōnggòng shèshī hé huánjìng běnlái jiùshì wǒmen měi ge jūmín de yìwù.", "Awesome! Caring for public facilities and the environment is every resident's duty.", "A"],
          ["没错，每个人做一点儿小贡献，社区就会变得更加温暖！", "Méicuò, měi ge rén zuò yìdiǎnr xiǎo gòngxiàn, shèqū jiù huì biànde gèngjiā wēnnuǎn!", "Right, if everyone makes a small contribution, the community becomes warmer!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-14",
    level: "hsk5",
    no: "14",
    title: "Sports, Competitions & Leisure",
    zh: "体育、比赛与休闲",
    homework: ["hobbies"],
    slides: [
      {
        kind: "intro",
        title: "Games, Training & Free Time",
        zh: "体育与休闲",
        tip: "Today's goal: talk about sports events, scores, referees, training, and leisure.",
        teacher: "Ask students what sports they watch or play.",
        items: []
      },
      {
        kind: "vocab",
        title: "Matches, Arenas & Scores",
        zh: "赛场、比分与胜负",
        tip: "开幕式 (opening ceremony) ↔ 闭幕式 (closing ceremony); 冠军 (champion).",
        teacher: "Practice: 决赛的比分非常接近，太激烈了！",
        items: [
          ["赛场 / 跑道 / 开幕式 / 闭幕式", "sàichǎng / pǎodào / kāimùshì / bìmùshì", "arena / track / opening ceremony / closing ceremony"],
          ["开幕 / 决赛 / 比分 / 冠军", "kāimù / juésài / bǐfēn / guànjūn", "open ceremony / final match / score / champion"],
          ["选手 / 对手 / 裁判 / 纪录", "xuǎnshǒu / duìshǒu / cáipàn / jìlù", "contestant / opponent / referee / record"],
          ["胜 / 胜利 / 争 / 争取", "shèng / shènglì / zhēng / zhēngqǔ", "win / victory / contend / strive for"]
        ]
      },
      {
        kind: "vocab",
        title: "Training, Athletics & Effort",
        zh: "训练、田径与拼搏",
        tip: "跳高 (high jump) & 跳远 (long jump); 拼 (go all out); 奋斗 (strive).",
        teacher: "Highlight 锻炼/训练 (train) and 激烈 (intense/fierce).",
        items: [
          ["跳高 / 跳远 / 训练 / 激烈", "tiàogāo / tiàoyuǎn / xùnliàn / jīliè", "high jump / long jump / train / fierce"],
          ["拼 / 奋斗 / 全力 / 抓紧", "pīn / fèndòu / quánlì / zhuājǐn", "go all out / strive / full strength / grasp firmly"],
          ["冲 / 抢 / 追 / 投", "chōng / qiǎng / zhuī / tóu", "rush / grab / chase / throw"],
          ["摇 / 挥 / 摸 / 握 / 伸", "yáo / huī / mō / wò / shēn", "shake / wave / touch / hold / stretch"]
        ]
      },
      {
        kind: "vocab",
        title: "Leisure, Hobbies & Rest",
        zh: "休闲、乐趣与业余",
        tip: "休闲 (leisure/relax); 业余 (amateur/spare time); 闲 (idle/free).",
        teacher: "Ask: 你业余时间有什么爱好？",
        items: [
          ["休闲 / 业余 / 乐趣 / 闲", "xiūxián / yèyú / lèqù / xián", "leisure / spare-time / delight / free, idle"],
          ["气球 / 扇子 / 玩具 / 展览", "qìqiú / shànzi / wánjù / zhǎnlǎn", "balloon / fan / toy / exhibition"],
          ["展出 / 展示 / 举办 / 参与", "zhǎnchū / zhǎnshì / jǔbàn / cānyù", "exhibit / display / host / participate"],
          ["热烈 / 享受 / 欢呼 / 庆祝", "rèliè / xiǎngshòu / huānhū / qìngzhù", "enthusiastic / enjoy / cheer / celebrate"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud and check 开幕式, 冠军, 业余.",
        items: [
          ["昨晚的足球决赛特别激烈，双方选手都很拼，直到最后一分钟才分出胜负。", "Zuówǎn de zúqiú juésài tèbié jīliè, shuāngfāng xuǎnshǒu dōu hěn pīn, zhídào zuìhòu yì fēnzhōng cái fēnchū shèngfù.", "Last night's soccer final was super intense; both teams went all out until the last minute."],
          ["虽然他是业余选手，但平时训练非常刻苦，最后居然拿到了冠军！", "Suīrán tā shì yèyú xuǎnshǒu, dàn píngshí xùnliàn fēicháng kèkǔ, zuìhòu jūrán nádào le guànjūn!", "Though he's an amateur player, he trained hard and unexpectedly won the championship!"],
          ["我业余时间喜欢去户外跑跑步，既能锻炼身体，又能放松心情、享受乐趣。", "Wǒ yèyú shíjiān xǐhuan qù hùwài pǎopǎobù, jì néng duànliàn shēntǐ, yòu néng fàngsōng xīnqíng, xiǎngshòu lèqù.", "In my spare time I like jogging outdoors—it both builds fitness and relaxes my mood."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Watching the Finals",
        zh: "情景对话：看决赛",
        tip: "Talk about a thrilling match or sports competition!",
        teacher: "Pairs use 决赛, 比分, 裁判, and 冠军.",
        prompt: ["Your Turn", "昨天的决赛太精彩了，比分……", "Zuótiān de juésài tài jīngcǎi le, bǐfēn...", "Yesterday's final was thrilling, the score..."],
        items: [
          ["你昨晚看那场篮球决赛了吗？现场气氛简直太热烈了！", "Nǐ zuówǎn kàn nà chǎng lánqiú juésài le ma? Xiànchǎng qìfēn jiǎnzhí tài rèliè le!", "Did you watch that basketball final last night? The atmosphere was electric!", "A"],
          ["看了！双方实力很接近，比分一直追得很紧。", "Kàn le! Shuāngfāng shílì hěn jiējìn, bǐfēn yìzhí zhuī de hěn jǐn.", "Yes! Both sides were evenly matched, and the score stayed super close.", "B"],
          ["最后时刻那个球，我以为犯规了，幸好裁判判得非常公平！", "Zuìhòu shíkè nàge qiú, wǒ yǐwéi fànguī le, xìnghǎo cáipàn pàn de fēicháng gōngpíng!", "That last-second play—I thought it was a foul, luckily the referee called it fairly!", "A"],
          ["是啊，他们拼了全力才拿到冠军，全场掌声不断！", "Shì a, tāmen pīn le quánlì cái nádào guànjūn, quánchǎng zhǎngshēng búduàn!", "Yes, they gave everything to win the championship, and the crowd applauded nonstop!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-15",
    level: "hsk5",
    no: "15",
    title: "Thinking, Logic & Communication",
    zh: "思维、逻辑与表达",
    homework: ["connectors"],
    slides: [
      {
        kind: "intro",
        title: "Reasoning, Debating & Persuading",
        zh: "思维与表达",
        tip: "Today's goal: present viewpoints, analyze causes, persuade others, and clarify ideas.",
        teacher: "Have students practice 依据 (based on) and 观点 (viewpoint).",
        items: []
      },
      {
        kind: "vocab",
        title: "Thinking & Analysis",
        zh: "思考、分析与逻辑",
        tip: "客观 (objective) ↔ 主观 (subjective); 逻辑 (logic); 概念 (concept).",
        teacher: "Practice: 我们要客观地分析问题，不要太主观。",
        items: [
          ["思考 / 思维 / 思想 / 逻辑", "sīkǎo / sīwéi / sīxiǎng / luójí", "think / thinking / thought / logic"],
          ["分析 / 概括 / 综合 / 对比", "fēnxī / gàikuò / zōnghé / duìbǐ", "analyze / summarize / synthesize / contrast"],
          ["客观 / 主观 / 观点 / 观念", "kèguān / zhǔguān / guāndiǎn / guānniàn", "objective / subjective / viewpoint / concept"],
          ["概念 / 本质 / 规律 / 道理", "gàiniàn / běnzhì / guīlǜ / dàolǐ", "concept / essence / law, pattern / principle"]
        ]
      },
      {
        kind: "vocab",
        title: "Evidence, Reasons & Conclusions",
        zh: "依据、理由与结论",
        tip: "依据 (basis/according to); 结论 (conclusion); 理由 (reason).",
        teacher: "Highlight 导致 (lead to), 造成 (cause), 意味着 (mean/imply).",
        items: [
          ["依据 / 理由 / 结论 / 原因", "yījù / lǐyóu / jiélùn / yuányīn", "basis / reason / conclusion / cause"],
          ["导致 / 造成 / 使得 / 意味着", "dǎozhì / zàochéng / shǐde / yìwèizhe", "lead to / cause / make / mean, imply"],
          ["反映 / 反应 / 表明 / 体现", "fǎnyìng / fǎnyìng / biǎomíng / tǐxiàn", "reflect / react / indicate / embody"],
          ["疑问 / 矛盾 / 差别 / 差距", "yíwèn / máodùn / chābié / chājù", "doubt / contradiction / difference / disparity"]
        ]
      },
      {
        kind: "vocab",
        title: "Speaking & Persuading",
        zh: "表达、劝说与态度",
        tip: "说服 (persuade) vs 劝 (advise/persuade); 承认 (admit) ↔ 否认 (deny).",
        teacher: "Practice: 我好不容易才说服他赞成这个方案。",
        items: [
          ["表达 / 谈话 / 讲话 / 语气", "biǎodá / tánhuà / jiǎnghuà / yǔqì", "express / converse / speech / tone of voice"],
          ["强调 / 提起 / 转告 / 询问", "qiángdiào / tíqǐ / zhuǎngào / xúnwèn", "emphasize / mention / pass on message / inquire"],
          ["劝 / 说服 / 鼓励 / 赞成", "quàn / shuōfú / gǔlì / zànchéng", "persuade / convince / encourage / approve"],
          ["承认 / 否认 / 否定 / 反对", "chéngrèn / fǒurèn / fǒudìng / fǎnduì", "admit / deny / negate / oppose"]
        ]
      },
      {
        kind: "vocab",
        title: "Clarity & Understanding",
        zh: "明确、信任与记忆",
        tip: "明确 (explicit/clarify); 模糊 (vague); 印象 / 记忆 (memory).",
        teacher: "Review 比喻 (metaphor) and 话题 (topic).",
        items: [
          ["明确 / 明显 / 模糊 / 表面", "míngquè / míngxiǎn / móhu / biǎomiàn", "clear / obvious / vague / surface"],
          ["信任 / 相信 / 认 / 确定 / 确认", "xìnrèn / xiāngxìn / rèn / quèdìng / quèrèn", "trust / believe / recognize / determine / confirm"],
          ["记忆 / 印象 / 意识 / 想象", "jìyì / yìnxiàng / yìshí / xiǎngxiàng", "memory / impression / realize / imagine"],
          ["话题 / 比喻 / 评价 / 评", "huàtí / bǐyù / píngjià / píng", "topic / metaphor / evaluate / judge"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Discuss 客观 vs 主观 and 反映 vs 反应.",
        items: [
          ["讨论问题时，我们应该依据事实进行客观分析，不能只凭主观印象下结论。", "Tǎolùn wèntí shí, wǒmen yīnggāi yījù shìshí jìnxíng kèguān fēnxī, bù néng zhǐ píng zhǔguān yìnxiàng xià jiélùn.", "When discussing issues, we should analyze objectively based on facts, not jump to conclusions from impressions."],
          ["他的演讲逻辑非常清晰，而且用了很多生动的比喻，很快就说服了大家。", "Tā de yǎnjiǎng luójí fēicháng qīngxī, érqiě yòng le hěn duō shēngdòng de bǐyù, hěn kuài jiù shuōfú le dàjiā.", "His speech was super logical and used vivid metaphors, quickly convincing everyone."],
          ["这个方案还有些模糊的地方，我们需要进一步沟通确认，再作出最终决定。", "Zhège fāng'àn hái yǒu xiē móhu de dìfang, wǒmen xūyào jìnyíbù gōutōng quèrèn, zài zuòchū zuìzhōng juédìng.", "This plan still has vague parts; we need further communication to confirm before deciding."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Debating a Plan",
        zh: "情景对话：讨论方案",
        tip: "Express a viewpoint, give a reason, and reach agreement!",
        teacher: "Pairs use 观点, 客观, 依据, and 赞成.",
        prompt: ["Your Turn", "从客观的角度来看，我认为……", "Cóng kèguān de jiǎodù lái kàn, wǒ rènwéi...", "From an objective angle, I think..."],
        items: [
          ["关于下季度的推广方案，你的观点是什么？", "Guānyú xià jìdù de tuīguǎng fāng'àn, nǐ de guāndiǎn shì shénme?", "What's your viewpoint on next quarter's promotion plan?", "A"],
          ["我个人很赞成线上线下结合，但预算问题还得明确一下。", "Wǒ gèrén hěn zànchéng xiànshàng xiànxià jiéhé, dàn yùsuàn wèntí hái děi míngquè yíxià.", "I personally endorse combining online and offline, though the budget still needs clarifying.", "B"],
          ["对，你这个理由很客观！我们依据去年的销售数据来调整吧。", "Duì, nǐ zhège lǐyóu hěn kèguān! Wǒmen yījù qùnián de xiāoshòu shùjù lái tiáozhěng ba.", "Right, your reason is very objective! Let's adjust based on last year's sales data.", "A"],
          ["好主意，这样大家的意见就完全一致了！", "Hǎo zhǔyi, zhèyàng dàjiā de yìjiàn jiù wánquán yízhì le!", "Good idea—that way everyone's opinion is completely aligned!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-16",
    level: "hsk5",
    no: "16",
    title: "Planning, Action & Problem-Solving",
    zh: "计划、行动与解决问题",
    homework: ["connectors"],
    slides: [
      {
        kind: "intro",
        title: "Plans, Methods & Execution",
        zh: "计划与行动",
        tip: "Today's goal: talk about strategies, overcoming obstacles, and taking decisive action.",
        teacher: "Have students share how they solve a tough problem step by step.",
        items: []
      },
      {
        kind: "vocab",
        title: "Plans, Methods & Choices",
        zh: "方案、手段与选择",
        tip: "方案 (plan/scheme); 手段 (means/method); 挑 / 挑选 (select).",
        teacher: "Practice: 我们要采取有效措施，克服困难。",
        items: [
          ["方案 / 模式 / 手段 / 用途", "fāng'àn / móshì / shǒuduàn / yòngtú", "plan / mode / means / purpose"],
          ["采取 / 采用 / 利用 / 运用", "cǎiqǔ / cǎiyòng / lìyòng / yùnyòng", "adopt / adopt / utilize / apply"],
          ["挑 / 挑选 / 约定 / 安排", "tiāo / tiāoxuǎn / yuēdìng / ānpái", "pick / select / agree on / arrange"],
          ["处理 / 处 / 应对 / 把握", "chǔlǐ / chǔ / yìngduì / bǎwò", "handle / manage / deal with / grasp"]
        ]
      },
      {
        kind: "vocab",
        title: "Starting, Effort & Overcoming",
        zh: "行动、克服与突破",
        tip: "克服 (overcome); 难度 (difficulty level); 敢于 (dare to).",
        teacher: "Contrast 动手 (start doing) vs 行动 (take action).",
        items: [
          ["行动 / 动手 / 发起 / 开展", "xíngdòng / dòngshǒu / fāqǐ / kāizhǎn", "action / start work / initiate / carry out"],
          ["克服 / 挑战 / 敢于 / 尽力", "kèfú / tiǎozhàn / gǎnyú / jìnlì", "overcome / challenge / dare to / do one's best"],
          ["难度 / 艰难 / 艰苦 / 没法儿", "nándù / jiānnán / jiānkǔ / méifǎr", "difficulty / hard / arduous / no way"],
          ["难以 / 无奈 / 彻底 / 抓", "nányǐ / wúnài / chèdǐ / zhuā", "hard to / helpless / thorough / grab, catch"]
        ]
      },
      {
        kind: "vocab",
        title: "Results, Success & Mistakes",
        zh: "成果、失误与改进",
        tip: "成果 / 成就 (achievement); 失误 (mistake); 改进 / 改善 (improve).",
        teacher: "Highlight 达成 (reach an agreement/goal) and 确保 (ensure).",
        items: [
          ["成果 / 成就 / 达成 / 确保", "chéngguǒ / chéngjiù / dáchéng / quèbǎo", "achievement / accomplishment / reach / ensure"],
          ["失误 / 后果 / 糟糕 / 糟", "shīwù / hòuguǒ / zāogāo / zāo", "mistake / consequence / terrible / bad"],
          ["改正 / 改进 / 改善 / 修改", "gǎizhèng / gǎijìn / gǎishàn / xiūgǎi", "correct / improve / improve / modify"],
          ["完善 / 避免 / 控制 / 发挥", "wánshàn / bìmiǎn / kòngzhì / fāhuī", "perfect / avoid / control / bring into play"]
        ]
      },
      {
        kind: "vocab",
        title: "Everyday Action Verbs",
        zh: "常用动作词",
        tip: "拆 (dismantle/open); 插 (insert); 藏 (hide); 寻找 (look for).",
        teacher: "Drill pairs: 拆开包裹, 插入电脑, 寻找机会.",
        items: [
          ["拆 / 插 / 藏 / 寻找 / 找", "chāi / chā / cáng / xúnzhǎo / zhǎo", "dismantle / insert / hide / look for"],
          ["打听 / 打断 / 打破 / 催 / 扶", "dǎting / dǎduàn / dǎpò / cuī / fú", "ask about / interrupt / break / urge / support"],
          ["递 / 捡 / 剪 / 扔 / 丢", "dì / jiǎn / jiǎn / rēng / diū", "hand over / pick up / cut / throw / lose"],
          ["丢失 / 漏 / 碎 / 断 / 靠", "diūshī / lòu / suì / duàn / kào", "lose / leak / smash / break / lean, rely"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud and check 采取, 克服, 达成.",
        items: [
          ["虽然这个项目的难度很大，但只要我们采取正确的方法，就一定能克服困难。", "Suīrán zhège xiàngmù de nándù hěn dà, dàn zhǐyào wǒmen cǎiqǔ zhèngquè de fāngfǎ, jiù yídìng néng kèfú kùnnan.", "Although this project is very difficult, if we adopt the right method we can overcome it."],
          ["遇到失误不要慌张，先分析后果，再及时修改方案，避免犯同样的错误。", "Yùdào shīwù búyào huāngzhāng, xiān fēnxī hòuguǒ, zài jíshí xiūgǎi fāng'àn, bìmiǎn fàn tóngyàng de cuòwù.", "Don't panic when mistakes happen—analyze consequences first, then revise the plan to avoid repeating them."],
          ["双方经过反复沟通，终于在昨晚达成了协议，确保下个月顺利启动项目。", "Shuāngfāng jīngguò fǎnfù gōutōng, zhōngyú zài zuówǎn dáchéng le xiéyì, quèbǎo xià ge yuè shùnlì qǐdòng xiàngmù.", "After repeated talks, both sides reached an agreement last night to ensure next month's smooth launch."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Solving a Delay",
        zh: "情景对话：解决问题",
        tip: "Discuss a problem at work or school and propose a fix!",
        teacher: "Pairs use 难度, 措施, 完善, and 确保.",
        prompt: ["Your Turn", "虽然遇到了一点儿难度，但我们可以……", "Suīrán yùdào le yìdiǎnr nándù, dàn wǒmen kěyǐ...", "Although we hit a bit of difficulty, we can..."],
        items: [
          ["糟糕！原定的方案出了点儿小失误，可能赶不上进度了。", "Zāogāo! Yuándìng de fāng'àn chū le diǎnr xiǎo shīwù, kěnéng gǎnbúshàng jìndù le.", "Oh no! The original plan had a small slip-up and might fall behind schedule.", "A"],
          ["别急，我们马上开会处理，先看看问题出在哪个环节。", "Bié jí, wǒmen mǎshàng kāihuì chǔlǐ, xiān kànkan wèntí chū zài nǎge huánjié.", "Don't panic—let's meet right away to handle it and see which link had the issue.", "B"],
          ["好，我觉得应该采取更高效的办法，同时调整人员分配。", "Hǎo, wǒ juéde yīnggāi cǎiqǔ gèng gāoxiào de bànfǎ, tóngshí tiáozhěng rényuán fēnpèi.", "Right, I think we should adopt a more efficient method and adjust staff allocation.", "A"],
          ["同意！只要大家抓紧时间配合，一定能确保按时完成！", "Tóngyì! Zhǐyào dàjiā zhuājǐn shíjiān pèihé, yídìng néng quèbǎo ànshí wánchéng!", "Agreed! As long as everyone works closely on time, we'll definitely finish on schedule!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-17",
    level: "hsk5",
    no: "17",
    title: "Change, Development & Trends",
    zh: "变化、发展与趋势",
    homework: ["connectors"],
    slides: [
      {
        kind: "intro",
        title: "Growth, Reform & Trends",
        zh: "变化与发展",
        tip: "Today's goal: describe social, economic, and personal change over time.",
        teacher: "Ask students how their city or daily life has changed in the last 10 years.",
        items: []
      },
      {
        kind: "vocab",
        title: "Change & Transformation",
        zh: "变化与转变",
        tip: "变动 (fluctuate/change); 转变 (transform); 改革 (reform).",
        teacher: "Practice: 近年来，人们的生活方式发生了很大转变。",
        items: [
          ["变动 / 转变 / 改革 / 现代化", "biàndòng / zhuǎnbiàn / gǎigé / xiàndàihuà", "change / transform / reform / modernize"],
          ["创新 / 创造 / 进步 / 发达", "chuàngxīn / chuàngzào / jìnbù / fādá", "innovate / create / progress / developed"],
          ["繁荣 / 成长 / 成熟 / 完善", "fánróng / chéngzhǎng / chéngshú / wánshàn", "prosperous / grow up / mature / perfect"],
          ["化 / 化作 / 形成 / 构成", "huà / huàzuò / xíngchéng / gòuchéng", "-ize (suffix) / turn into / form / constitute"]
        ]
      },
      {
        kind: "vocab",
        title: "Expansion & Reduction",
        zh: "增长、扩大与缩小",
        tip: "上升 / 上涨 (rise); 扩大 (expand) ↔ 缩小 (shrink); 缩短 (shorten).",
        teacher: "Contrast 增 / 增进 / 增强 (increase/enhance) with 缩短 / 缩小.",
        items: [
          ["升 / 上升 / 上涨 / 涨", "shēng / shàngshēng / shàngzhǎng / zhǎng", "rise / go up / surge / rise"],
          ["增 / 增进 / 增强 / 扩大", "zēng / zēngjìn / zēngqiáng / kuòdà", "increase / enhance / strengthen / expand"],
          ["加快 / 加速 / 加深 / 延长", "jiākuài / jiāsù / jiāshēn / yáncháng", "speed up / accelerate / deepen / extend"],
          ["缩短 / 缩小 / 下降 / 降低", "suōduǎn / suōxiǎo / xiàjiàng / jiàngdī", "shorten / shrink / drop / lower"]
        ]
      },
      {
        kind: "vocab",
        title: "Trends, Momentum & Stability",
        zh: "趋势、推动与稳定",
        tip: "趋势 (trend); 推动 / 推进 / 带动 (drive forward); 稳定 (stable).",
        teacher: "Highlight 保持 (maintain), 维持 (keep), 保留 (retain), 持续 (continue).",
        items: [
          ["趋势 / 推动 / 推进 / 带动", "qūshì / tuīdòng / tuījìn / dàidòng", "trend / promote / advance / drive"],
          ["促进 / 促使 / 有助于 / 稳定", "cùjìn / cùshǐ / yǒuzhùyú / wěndìng", "promote / urge / contribute to / stable"],
          ["保持 / 保存 / 保留 / 维持", "bǎochí / bǎocún / bǎoliú / wéichí", "maintain / preserve / retain / sustain"],
          ["持续 / 连续 / 逐步 / 逐渐", "chíxù / liánxù / zhúbù / zhújiàn", "continue / continuous / step by step / gradually"]
        ]
      },
      {
        kind: "vocab",
        title: "States, Origins & Futures",
        zh: "状态、来源与前途",
        tip: "存在 (exist); 消失 (disappear); 来源 (source); 前途 (future prospects).",
        teacher: "Review 未来 (future) and 现状 (current state).",
        items: [
          ["存在 / 消失 / 出现 / 产生", "cúnzài / xiāoshī / chūxiàn / chǎnshēng", "exist / disappear / appear / produce"],
          ["来源 / 出自 / 在于 / 属于", "láiyuán / chūzì / zàiyú / shǔyú", "source / come from / lie in / belong to"],
          ["未来 / 前途 / 发展 / 阶段", "wèilái / qiántú / fāzhǎn / jiēduàn", "future / prospect / develop / stage"],
          ["状况 / 状态 / 形势 / 局面", "zhuàngkuàng / zhuàngtài / xíngshì / júmiàn", "condition / state / situation / situation"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud and notice 趋势, 逐步, 促进.",
        items: [
          ["随着科技不断创新，绿色能源正逐步成为未来发展的重要趋势。", "Suízhe kējì búduàn chuàngxīn, lǜsè néngyuán zhèng zhúbù chéngwéi wèilái fāzhǎn de zhòngyào qūshì.", "With continuous tech innovation, green energy is gradually becoming a major future trend."],
          ["这项改革措施有助于缩短城乡差距，促进当地经济稳定增长。", "Zhè xiàng gǎigé cuòshī yǒuzhùyú suōduǎn chéngxiāng chājù, cùjìn dāngdì jīngjì wěndìng zēngzhǎng.", "This reform measure helps narrow the urban-rural gap and promotes stable local economic growth."],
          ["虽然社会在不断变化，但那些珍贵的传统文化依然被很好地保存了下来。", "Suīrán shèhuì zài búduàn biànhuà, dàn nàxiē zhēnguì de chuántǒng wénhuà yīrán bèi hěn hǎo de bǎocún le xiàlái.", "Though society keeps changing, those precious traditions are still very well preserved."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: City Changes",
        zh: "情景对话：城市变化",
        tip: "Compare how life or your city has changed over recent years!",
        teacher: "Pairs use 近年来, 趋势, 发达, and 改善.",
        prompt: ["Your Turn", "近年来我们城市最大的变化就是……", "Jìnnián lái wǒmen chéngshì zuì dà de biànhuà jiùshì...", "In recent years our city's biggest change is..."],
        items: [
          ["几年没回来，这里的变化真大，高楼大厦越来越多！", "Jǐ nián méi huílái, zhèlǐ de biànhuà zhēn dà, gāolóu dàshà yuèláiyuè duō!", "Haven't been back in years—so much has changed, more and more skyscrapers!", "A"],
          ["是啊，近年来城市交通越来越发达，居民生活条件也改善了不少。", "Shì a, jìnnián lái chéngshì jiāotōng yuèláiyuè fādá, jūmín shēnghuó tiáojiàn yě gǎishàn le bùshǎo.", "Yes, urban transit has gotten ever more developed, and living conditions improved a lot.", "B"],
          ["而且我发现街头的小公园也多了，大家环保意识增强了。", "Érqiě wǒ fāxiàn jiētóu de xiǎo gōngyuán yě duō le, dàjiā huánbǎo yìshí zēngqiáng le.", "And I noticed more pocket parks—everyone's eco-awareness has grown.", "A"],
          ["对，绿色环保就是未来的大趋势，城市发展得越来越好了！", "Duì, lǜsè huánbǎo jiùshì wèilái de dà qūshì, chéngshì fāzhǎn de yuèláiyuè hǎo le!", "Right, green eco-friendliness is the big future trend—the city is thriving!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-18",
    level: "hsk5",
    no: "18",
    title: "Time, Sequence & Frequency",
    zh: "时间、顺序与频率",
    homework: ["connectors"],
    slides: [
      {
        kind: "intro",
        title: "Time Expressions & Pacing",
        zh: "时间与顺序",
        tip: "Today's goal: master HSK 5 time nouns, sequence markers, and urgency adverbs.",
        teacher: "Practice distinguishing 立即/立刻 vs 尽快 vs 及时.",
        items: []
      },
      {
        kind: "vocab",
        title: "Past, Present & Future",
        zh: "过去、现在与将来",
        tip: "曾经 / 曾 (once/ever); 从前 (formerly); 当年 (in those years); 如今 (nowadays).",
        teacher: "Practice: 如今的科技比从前先进多了。",
        items: [
          ["曾经 / 曾 / 从前 / 当年", "céngjīng / céng / cóngqián / dāngnián", "once / once / formerly / those years"],
          ["最初 / 早期 / 初期 / 近代", "zuìchū / zǎoqī / chūqī / jìndài", "at first / early stage / initial / modern times"],
          ["如今 / 当前 / 今日 / 近日", "rújīn / dāngqián / jīnrì / jìnrì", "nowadays / current / today / recent days"],
          ["近期 / 近年来 / 至今 / 以来", "jìnqī / jìnnián lái / zhìjīn / yǐlái", "recent period / in recent years / up to now / since"]
        ]
      },
      {
        kind: "vocab",
        title: "Points & Spans of Time",
        zh: "时刻、期间与期限",
        tip: "短期 (short-term) ↔ 长期 (long-term); 中期 (mid-term); 季度 (quarter).",
        teacher: "Highlight 到期 (expire) and 永久/长久 (long-lasting).",
        items: [
          ["时刻 / 期间 / 短期 / 中期 / 长期", "shíkè / qījiān / duǎnqī / zhōngqī / chángqī", "moment / period / short-term / mid-term / long-term"],
          ["长久 / 长远 / 久远 / 永久", "chángjiǔ / chángyuǎn / jiǔyuǎn / yǒngjiǔ", "long-lasting / far-reaching / age-old / permanent"],
          ["季度 / 年初 / 年代 / 日历", "jìdù / niánchū / niándài / rìlì", "quarter / start of year / decade / calendar"],
          ["夜间 / 深夜 / 傍晚 / 半夜 / 到期", "yèjiān / shēnyè / bàngwǎn / bànyè / dàoqī", "nighttime / late night / dusk / midnight / expire"]
        ]
      },
      {
        kind: "vocab",
        title: "Sequence & Transitions",
        zh: "顺序与前后",
        tip: "此前 (before this) ↔ 此后 (after this); 先后 (successively); 随后 (afterward).",
        teacher: "Contrast 事先 (in advance) with 临时 (temporary/last-minute).",
        items: [
          ["此前 / 此后 / 此时 / 随后", "cǐqián / cǐhòu / cǐshí / suíhòu", "before this / after this / at this moment / afterward"],
          ["先后 / 陆续 / 排列 / 始终", "xiānhòu / lùxù / páiliè / shǐzhōng", "one after another / successively / arrange / always"],
          ["事先 / 临时 / 定期 / 随时", "shìxiān / línshí / dìngqī / suíshí", "in advance / temporary / regular / at any time"],
          ["早已 / 早晚 / 改天 / 一旦", "zǎoyǐ / zǎowǎn / gǎitiān / yídàn", "long ago / sooner or later / another day / once"]
        ]
      },
      {
        kind: "vocab",
        title: "Speed, Urgency & Frequency",
        zh: "速度、紧迫与频率",
        tip: "立即 / 立刻 (immediately); 即将 (about to); 急忙 (hurriedly); 迅速 (rapid).",
        teacher: "Practice: 比赛即将开始，请大家迅速入场。",
        items: [
          ["立即 / 立刻 / 即将 / 尽快", "lìjí / lìkè / jíjiāng / jǐnkuài", "immediately / immediately / about to / ASAP"],
          ["急忙 / 急需 / 迅速 / 缓慢", "jímáng / jíxū / xùnsù / huǎnmàn", "hurriedly / urgently need / rapid / slow"],
          ["时常 / 反复 / 重复 / 从不", "shícháng / fǎnfù / chóngfù / cóng bù", "often / repeatedly / repeat / never"],
          ["停留 / 等待 / 等候 / 熬", "tíngliú / děngdài / děnghòu / áo", "stay / wait / wait / endure"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud and notice sequence markers 此前, 随后, 陆续.",
        items: [
          ["会议即将开始，嘉宾们已经陆续到场，工作人员正在进行最后的确认。", "Huìyì jíjiāng kāishǐ, jiābīnmen yǐjīng lùxù dàochǎng, gōngzuò rényuán zhèngzài jìnxíng zuìhòu de quèrèn.", "The meeting is about to start; guests are arriving one after another while staff make final checks."],
          ["如果临时有事去不了，请提前跟老师请假，不要等快开始了才急忙发消息。", "Rúguǒ línshí yǒushì qùbuliǎo, qǐng tíqián gēn lǎoshī qǐngjià, búyào děng kuài kāishǐ le cái jímáng fā xiāoxi.", "If something comes up last-minute, ask the teacher for leave ahead—don't text hurriedly right before."],
          ["从长期来看，每天坚持学习二十分钟，比考前临时熬夜有效得多。", "Cóng chángqī lái kàn, měitiān jiānchí xuéxí èrshí fēnzhōng, bǐ kǎoqián línshí áoyè yǒuxiào de duō.", "In the long run, studying 20 minutes daily is far more effective than cramming overnight before an exam."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Scheduling & Deadlines",
        zh: "情景对话：时间安排",
        tip: "Discuss deadlines, schedules, and urgent tasks!",
        teacher: "Pairs use 即将, 到期, 尽快, and 定期.",
        prompt: ["Your Turn", "这个项目下周就要到期了，我们得尽快……", "Zhège xiàngmù xià zhōu jiùyào dàoqī le, wǒmen děi jǐnkuài...", "This project is due next week, we need to ASAP..."],
        items: [
          ["小李，咱们和客户签的合同是不是快到期了？", "Xiǎo Lǐ, zánmen hé kèhù qiān de hétóng shìbushì kuài dàoqī le?", "Xiao Li, is our contract with the client about to expire?", "A"],
          ["对，下周五到期，我早已把续签文件准备好了。", "Duì, xià zhōuwǔ dàoqī, wǒ zǎoyǐ bǎ xùqiān wénjiàn zhǔnbèi hǎo le.", "Yes, next Friday—I prepared the renewal documents long ago.", "B"],
          ["太好了！那你尽快发给对方确认，免得临时出问题。", "Tài hǎo le! Nà nǐ jǐnkuài fāgěi duìfāng quèrèn, miǎnde línshí chū wèntí.", "Great! Send them ASAP to confirm so no last-minute issues pop up.", "A"],
          ["明白，我立刻就发，随后再电话跟进一下！", "Míngbai, wǒ lìkè jiù fā, suíhòu zài diànhuà gēnjìn yíxià!", "Got it, I'll send it immediately and follow up by phone afterward!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-19",
    level: "hsk5",
    no: "19",
    title: "Space, Quantity & Measurement",
    zh: "空间、数量与度量",
    homework: ["numbers"],
    slides: [
      {
        kind: "intro",
        title: "Dimensions, Space & Numbers",
        zh: "空间与数量",
        tip: "Today's goal: describe size, weight, area, proportion, and HSK 5 measure words.",
        teacher: "Practice comparing quantities using 比例, 大于, 小于, and 等于.",
        items: []
      },
      {
        kind: "vocab",
        title: "Dimensions, Shapes & Positions",
        zh: "尺寸、形状与方位",
        tip: "长度 (length), 宽度 (width), 厚度 (thickness), 深度 (depth), 高度 (height), 重量 (weight)!",
        teacher: "Notice the pattern: adj + 度 = abstract dimension noun!",
        items: [
          ["长度 / 宽度 / 厚度 / 深度 / 高度", "chángdù / kuāndù / hòudù / shēndù / gāodù", "length / width / thickness / depth / height"],
          ["重量 / 面积 / 体积 / 规模 / 范围", "zhòngliàng / miànjī / tǐjī / guīmó / fànwéi", "weight / area / volume / scale / scope"],
          ["圆 / 方 / 弯 / 直 / 斜 / 窄 / 宽 / 浅", "yuán / fāng / wān / zhí / xié / zhǎi / kuān / qiǎn", "round / square / curved / straight / slanted / narrow / wide / shallow"],
          ["内部 / 外部 / 里头 / 四处 / 四周 / 当中", "nèibù / wàibù / lǐtou / sìchù / sìzhōu / dāngzhōng", "interior / exterior / inside / everywhere / around / middle"]
        ]
      },
      {
        kind: "vocab",
        title: "Positions & Directions",
        zh: "位置与方向",
        tip: "背后 (behind); 位于 (be located at); 面向 (face toward); 朝 (toward).",
        teacher: "Practice: 图书馆位于学校中心，面向广场。",
        items: [
          ["位置 / 中心 / 背后 / 上下", "wèizhì / zhōngxīn / bèihòu / shàngxià", "location / center / behind / up & down"],
          ["位于 / 靠近 / 接近 / 距", "wèiyú / kàojìn / jiējìn / jù", "located at / near / close to / distance from"],
          ["面向 / 朝 / 向上 / 深入", "miànxiàng / cháo / xiàngshàng / shēnrù", "face toward / toward / upward / go deep into"],
          ["角度 / 广场 / 场所 / 处 / 所", "jiǎodù / guǎngchǎng / chǎngsuǒ / chù / suǒ", "angle / plaza / venue / place / place, mw"]
        ]
      },
      {
        kind: "vocab",
        title: "Quantity, Math & Ratios",
        zh: "数量、比例与计算",
        tip: "亿 (100 million); 比例 (ratio); 平均 (average); 统计 (statistics).",
        teacher: "Drill: 三加五等于八；十大于五。",
        items: [
          ["亿 / 总共 / 总数 / 总体 / 整体", "yì / zǒnggòng / zǒngshù / zǒngtǐ / zhěngtǐ", "100M / altogether / total / overall / entirety"],
          ["比例 / 平均 / 平衡 / 统计 / 计算", "bǐlì / píngjūn / pínghéng / tǒngjì / jìsuàn", "ratio / average / balance / tally / calculate"],
          ["大于 / 小于 / 等于 / 充足 / 足够", "dàyú / xiǎoyú / děngyú / chōngzú / zúgòu", "greater than / less than / equal to / ample / enough"],
          ["不足 / 缺乏 / 有限 / 无限 / 无数 / 众多", "bùzú / quēfá / yǒuxiàn / wúxiàn / wúshù / zhòngduō", "insufficient / lack / limited / infinite / countless / numerous"]
        ]
      },
      {
        kind: "vocab",
        title: "HSK 5 Measure Words",
        zh: "常用量词",
        tip: "批 (batch), 副 (pair/set), 套 (set), 届 (session/term), 阵 (burst/period).",
        teacher: "Practice matching each measure word with a noun!",
        items: [
          ["批 / 大批 / 堆 / 群 / 伙", "pī / dàpī / duī / qún / huǒ", "batch / large batch / pile / group / gang"],
          ["副 / 套 / 届 / 阵 / 集", "fù / tào / jiè / zhèn / jí", "pair, set / set / session / burst / episode"],
          ["行 / 级 / 类 / 支 / 根", "háng / jí / lèi / zhī / gēn", "line, row / level / category / mw stick / mw long"],
          ["吨 / 厘米 / 度 / 岁 / 首次", "dūn / límǐ / dù / suì / shǒucì", "ton / centimeter / degree / year / first time"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud and check tones on 比例, 面积, 厘米.",
        items: [
          ["这个广场位于市中心，总面积超过五万平方米，四周种满了高大的树木。", "Zhège guǎngchǎng wèiyú shì zhōngxīn, zǒng miànjī chāoguò wǔwàn píngfāngmǐ, sìzhōu zhòngmǎn le gāodà de shùmù.", "This plaza is located in the city center; its total area exceeds 50,000 sqm, surrounded by tall trees."],
          ["根据统计数据，今年参加比赛的选手人数众多，平均年龄只有二十二岁。", "Gēnjù tǒngjì shùjù, jīnnián cānjiā bǐsài de xuǎnshǒu rénshù zhòngduō, píngjūn niánlíng zhǐyǒu èrshí'èr suì.", "According to statistics, contestants are numerous this year, with an average age of only 22."],
          ["这批货物的总重量将近两吨，我们需要安排一辆大型货车来运输。", "Zhè pī huòwù de zǒng zhòngliàng jiāngjìn liǎng dūn, wǒmen xūyào ānpái yí liàng dàxíng huòchē lái yùnshū.", "This batch of goods weighs nearly two tons; we need to arrange a large truck for transport."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Measuring & Comparing",
        zh: "情景对话：尺寸与空间",
        tip: "Measure a room or piece of furniture and compare sizes!",
        teacher: "Pairs use 长度, 宽度, 面积, and 厘米.",
        prompt: ["Your Turn", "这个房间长度……，宽度……", "Zhège fángjiān chángdù..., kuāndù...", "This room's length is..., width is..."],
        items: [
          ["你觉得这个书架放在卧室里合适吗？", "Nǐ juéde zhège shūjià fàng zài wòshì lǐ héshì ma?", "Do you think this bookshelf fits in the bedroom?", "A"],
          ["我用尺子量了一下，高度两米，宽度八十厘米，应该放得下。", "Wǒ yòng chǐzi liáng le yíxià, gāodù liǎng mǐ, kuāndù bāshí límǐ, yīnggāi fàngdexià.", "I measured with a ruler—2m high, 80cm wide—it should fit.", "B"],
          ["那书房呢？书房面积更大，空间也更充足。", "Nà shūfáng ne? Shūfáng miànjī gèng dà, kōngjiān yě gèng chōngzú.", "What about the study? Its area is larger with more space.", "A"],
          ["好主意！放书房里，整体看起来更整齐、更协调！", "Hǎo zhǔyi! Fàng shūfáng lǐ, zhěngtǐ kàn qǐlái gèng zhěngqí, gèng xiétiáo!", "Good idea! In the study, the whole room will look neater and better balanced!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-20",
    level: "hsk5",
    no: "20",
    title: "Grammar, Connectors & Nuanced Modifiers",
    zh: "连词、副词与精细修饰",
    homework: ["connectors"],
    slides: [
      {
        kind: "intro",
        title: "Mastering HSK 5 Connectors & Nuance",
        zh: "高级连词与副词",
        tip: "Today's goal: polish your speaking and writing with HSK 5 conjunctions, adverbs, and modifiers.",
        teacher: "Once this deck is complete, the class has covered 100% of HSK 5 (1,600 words)!",
        items: []
      },
      {
        kind: "vocab",
        title: "Logical Conjunctions",
        zh: "逻辑连词",
        tip: "从而 (thus); 因而 (therefore); 不然 (otherwise); 哪怕 (even if).",
        teacher: "Practice: 哪怕再难，我们也要坚持下去。",
        items: [
          ["从而 / 因而 / 总之 / 以及", "cóng'ér / yīn'ér / zǒngzhī / yǐjí", "thus / therefore / in short / as well as"],
          ["不然 / 要不 / 要不是 / 假如", "bùrán / yàobù / yàobúshì / jiǎrú", "otherwise / or else / if not for / if"],
          ["哪怕 / 万一 / 或是 / 还是", "nǎpà / wànyī / huòshì / háishi", "even if / just in case / or / or"],
          ["可见 / 如 / 如同 / 如下", "kějiàn / rú / rútóng / rúxià", "obviously / like / just like / as follows"]
        ]
      },
      {
        kind: "vocab",
        title: "Modal & Degree Adverbs",
        zh: "语气与程度副词",
        tip: "毕竟 (after all); 居然 (unexpectedly); 果然 (indeed); 简直 (simply).",
        teacher: "Contrast 的确 (indeed) vs 居然 (unexpectedly) vs 果然 (as expected).",
        items: [
          ["毕竟 / 居然 / 果然 / 的确", "bìjìng / jūrán / guǒrán / díquè", "after all / unexpectedly / as expected / indeed"],
          ["简直 / 极其 / 过于 / 过度 / 过分", "jiǎnzhí / jíqí / guòyú / guòdù / guòfèn", "simply / extremely / too / excessive / over the top"],
          ["反而 / 反正 / 依然 / 通常", "fǎn'ér / fǎnzhèng / yīrán / tōngcháng", "instead / anyway / still / usually"],
          ["或许 / 说不定 / 仿佛 / 似乎 / 似的", "huòxǔ / shuōbudìng / fǎngfú / sìhū / shìde", "perhaps / maybe / as if / seem / like"]
        ]
      },
      {
        kind: "vocab",
        title: "Scope, Manner & Precision",
        zh: "方式、范围与精细词",
        tip: "独自 / 单独 (alone); 亲自 (personally); 悄悄 (quietly); 随手 (conveniently).",
        teacher: "Highlight 尽量 (do one's best) and 轻易 (easily).",
        items: [
          ["独自 / 单独 / 亲自 / 悄悄", "dúzì / dāndú / qīnzì / qiāoqiāo", "by oneself / alone / personally / quietly"],
          ["随手 / 随意 / 分别 / 各自", "suíshǒu / suíyì / fēnbié / gèzì", "conveniently / casually / respectively / each"],
          ["尽量 / 轻易 / 几乎 / 相当 / 较", "jǐnliàng / qīngyì / jīhū / xiāngdāng / jiào", "as much as possible / easily / almost / quite / comparatively"],
          ["格外 / 绝对 / 全面 / 单一 / 唯一", "géwài / juéduì / quánmiàn / dānyī / wéiyī", "especially / absolute / comprehensive / single / only"]
        ]
      },
      {
        kind: "vocab",
        title: "Core Adjectives & Function Words",
        zh: "核心形容词与虚词",
        tip: "独特 (unique); 优秀 / 出色 (outstanding); 恰当 / 适当 (appropriate).",
        teacher: "Review 紫 (purple), 红 (red), 黑 (black), 白 (white), 青 (blue-green), 薄 (thin), 湿 (wet).",
        items: [
          ["独特 / 出色 / 最佳 / 良好 / 了不起", "dútè / chūsè / zuìjiā / liánghǎo / liǎobuqǐ", "unique / outstanding / best / good / amazing"],
          ["适当 / 适用 / 实用 / 明显 / 正常", "shìdàng / shìyòng / shíyòng / míngxiǎn / zhèngcháng", "appropriate / applicable / practical / obvious / normal"],
          ["必然 / 必要 / 必需 / 偶然 / 罕见", "bìrán / bìyào / bìxū / ǒurán / hǎnjiàn", "inevitable / necessary / essential / accidental / rare"],
          ["便 / 其 / 某 / 自从 / 据 / 凭 / 以", "biàn / qí / mǒu / zìcóng / jù / píng / yǐ", "then / its / certain / since / according to / rely on / with"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Celebrate reaching 1,600 / 1,600 HSK 5 words!",
        items: [
          ["虽然学汉语的难度不小，但只要方法得当、坚持练习，就能取得明显的进步。", "Suīrán xué Hànyǔ de nándù bù xiǎo, dàn zhǐyào fāngfǎ dédàng, jiānchí liànxí, jiù néng qǔdé míngxiǎn de jìnbù.", "Though learning Chinese isn't easy, with the right method and steady practice you'll make clear progress."],
          ["他这次演讲准备得极其充分，语言既地道又幽默，果然赢得了全场的掌声。", "Tā zhè cì yǎnjiǎng zhǔnbèi de jíqí chōngfèn, yǔyán jì dìdào yòu yōumò, guǒrán yíngdé le quánchǎng de zhǎngshēng.", "He prepared his speech thoroughly—natural and humorous—and indeed won everyone's applause."],
          ["哪怕遇到再大的挑战，我们也要相信自己，毕竟努力从来不会白费。", "Nǎpà yùdào zài dà de tiǎozhàn, wǒmen yě yào xiāngxìn zìjǐ, bìjìng nǔlì cónglái búhuì báifèi.", "Even when facing huge challenges, believe in yourself—after all, hard work is never wasted."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Wrapping Up HSK 5",
        zh: "情景对话：五级毕业",
        tip: "Use 毕竟, 居然, 从而, and 收获 to reflect on your Chinese progress!",
        teacher: "Pairs talk for 2 minutes using HSK 5 connectors.",
        prompt: ["Your Turn", "回想这一年的学习，我居然……", "Huíxiǎng zhè yì nián de xuéxí, wǒ jūrán...", "Looking back on this year's study, I unexpectedly..."],
        items: [
          ["没想到我们居然把全部五级词汇都学完了！", "Méi xiǎngdào wǒmen jūrán bǎ quánbù wǔ jí cíhuì dōu xuéwán le!", "Didn't expect we'd actually finish all HSK 5 vocabulary!", "A"],
          ["是啊！毕竟每天都在坚持阅读和练习，进步确实很明显。", "Shì a! Bìjìng měitiān dōu zài jiānchí yuèdú hé liànxí, jìnbù quèshí hěn míngxiǎn.", "Yes! After all we practiced reading daily, so the progress is really obvious.", "B"],
          ["以前看中文报道总觉得很难，如今几乎都能看懂了。", "Yǐqián kàn Zhōngwén bàodào zǒng juéde hěn nán, rújīn jīhū dōu néng kàndǒng le.", "Before, Chinese news felt so hard; nowadays I can understand almost all of it.", "A"],
          ["总之，只要继续保持这个好习惯，六级也一定没问题！", "Zǒngzhī, zhǐyào jìxù bǎochí zhège hǎo xíguàn, liù jí yě yídìng méi wèntí!", "In short, keep up this good habit and HSK 6 will be no problem either!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-21",
    level: "hsk5",
    no: "21",
    title: "Skills, Design & Creation",
    zh: "技能、设计与创造",
    homework: ["connectors"],
    slides: [
      {
        kind: "intro",
        title: "Design, Craft & Capability",
        zh: "设计与能力",
        tip: "Today's goal: talk about design, craftsmanship, skills, advantages, and innovation.",
        teacher: "Ask students what skill they are most skilled at (擅长 / 熟练).",
        items: []
      },
      {
        kind: "vocab",
        title: "Design, Style & Structure",
        zh: "设计、外观与结构",
        tip: "外观 (exterior appearance); 外形 (shape); 样式 (style/pattern); 结构 (structure).",
        teacher: "Practice: 这款新手机的外观设计非常讲究。",
        items: [
          ["设计 / 外观 / 外形 / 样式", "shèjì / wàiguān / wàixíng / yàngshì", "design / exterior / shape / style"],
          ["结构 / 组成 / 组合 / 单元", "jiégòu / zǔchéng / zǔhé / dānyuán", "structure / compose / combine / unit"],
          ["建筑 / 修建 / 工艺 / 手工", "jiànzhù / xiūjiàn / gōngyì / shǒugōng", "architecture / construct / craft / handmade"],
          ["彩色 / 灰色 / 丑 / 完美 / 完整", "cǎisè / huīsè / chǒu / wánměi / wánzhěng", "color / gray / ugly / perfect / complete"]
        ]
      },
      {
        kind: "vocab",
        title: "Skills, Talent & Strengths",
        zh: "才干、熟练与优势",
        tip: "擅长 / 善于 (be good at); 熟练 (proficient); 灵活 (flexible).",
        teacher: "Highlight 人才 (talent), 人力 (manpower), 人工 (manual/artificial).",
        items: [
          ["擅长 / 善于 / 熟练 / 灵活", "shàncháng / shànyú / shúliàn / línghuó", "good at / skilled in / proficient / flexible"],
          ["人才 / 人力 / 人工 / 力量", "réncái / rénlì / réngōng / lìliàng", "talent / manpower / manual, artificial / strength"],
          ["优势 / 优质 / 高档 / 讲究", "yōushì / yōuzhì / gāodàng / jiǎngjiu", "advantage / high quality / upscale / exquisite"],
          ["工具 / 功能 / 用法 / 用户", "gōngjù / gōngnéng / yòngfǎ / yònghù", "tool / function / usage / user"]
        ]
      },
      {
        kind: "vocab",
        title: "Development, Updates & Quality",
        zh: "开发、更新与价值",
        tip: "开发 (develop); 开放 (open); 更新 (update); 更换 (replace).",
        teacher: "Practice: 我们引进了新型技术，提升了产品价值。",
        items: [
          ["开发 / 开放 / 更新 / 更换", "kāifā / kāifàng / gēngxīn / gēnghuàn", "develop / open / update / replace"],
          ["新型 / 小型 / 全新 / 价值", "xīnxíng / xiǎoxíng / quánxīn / jiàzhí", "new type / compact / brand new / value"],
          ["引进 / 印刷 / 自动 / 应用", "yǐnjìn / yìnshuā / zìdòng / yìngyòng", "introduce / print / automatic / apply"],
          ["宝贵 / 知名 / 品牌 / 标志", "bǎoguì / zhīmíng / pǐnpái / biāozhì", "precious / well-known / brand / symbol"]
        ]
      },
      {
        kind: "vocab",
        title: "Work, Projects & Effort",
        zh: "投入、尝试与实现",
        tip: "投入 (invest/put into); 尝试 (attempt); 实现 (realize/achieve).",
        teacher: "Contrast 付出 (pay/give effort) vs 收获 (reap).",
        items: [
          ["尝试 / 投入 / 付出 / 实现", "chángshì / tóurù / fùchū / shíxiàn", "attempt / invest / give effort / realize"],
          ["建立 / 展开 / 展现 / 掌握", "jiànlì / zhǎnkāi / zhǎnxiàn / zhǎngwò", "establish / unfold / reveal / master"],
          ["推荐 / 提倡 / 奖励 / 信用", "tuījiàn / tíchàng / jiǎnglì / xìnyòng", "recommend / advocate / reward / credit"],
          ["需求 / 问卷 / 收集 / 记录", "xūqiú / wènjuàn / shōují / jìlù", "demand / questionnaire / collect / record"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud and check tones on 擅长, 熟练, 外观.",
        items: [
          ["这款新型设备不仅外观精美、结构完整，而且操作非常灵活，很受用户欢迎。", "Zhè kuǎn xīnxíng shèbèi bùjǐn wàiguān jīngměi, jiégòu wánzhěng, érqiě cāozuò fēicháng línghuó, hěn shòu yònghù huānyíng.", "This new device not only looks sleek and well-built, it's also flexible to operate and popular with users."],
          ["为了解市场需求，团队通过问卷收集了大量数据，并据此更新了产品功能。", "Wèile liǎojiě shìchǎng xūqiú, tuánduì tōngguò wènjuàn shōují le dàliàng shùjù, bìng jùcǐ gēngxīn le chǎnpǐn gōngnéng.", "To understand market demand, the team collected data via surveys and updated product features."],
          ["他在软件开发领域经验丰富，熟练掌握多种工具，是公司宝贵的人才。", "Tā zài ruǎnjiàn kāifā lǐngyù jīngyàn fēngfù, shúliàn zhǎngwò duōzhǒng gōngjù, shì gōngsī bǎoguì de réncái.", "He's experienced in software dev, proficient in many tools, and a valuable talent at the firm."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Product Design",
        zh: "情景对话：新产品设计",
        tip: "Discuss a product's exterior, features, and target users!",
        teacher: "Pairs use 外观, 功能, 优势, and 用户.",
        prompt: ["Your Turn", "我觉得这款产品的优势在于它的外观和……", "Wǒ juéde zhè kuǎn chǎnpǐn de yōushì zàiyú tā de wàiguān hé...", "I think this product's advantage lies in its look and..."],
        items: [
          ["你觉得我们新开发的小型设备外观怎么样？", "Nǐ juéde wǒmen xīn kāifā de xiǎoxíng shèbèi wàiguān zěnmeyàng?", "What do you think of our newly developed compact device's exterior?", "A"],
          ["外形很时尚，而且结构非常紧凑，整体功能也很实用。", "Wàixíng hěn shíshàng, érqiě jiégòu fēicháng jǐncòu, zhěngtǐ gōngnéng yě hěn shíyòng.", "The shape is stylish, the structure is compact, and its features are practical.", "B"],
          ["如果能再加入自动更新功能，用户的体验一定会更好！", "Rúguǒ néng zài jiārù zìdòng gēngxīn gōngnéng, yònghù de tǐyàn yídìng huì gèng hǎo!", "If we add auto-update too, the user experience will be even better!", "A"],
          ["好建议！这正是我们的核心优势，明天就展开测试！", "Hǎo jiànyì! Zhè zhèngshì wǒmen de héxīn yōushì, míngtiān jiù zhǎnkāi cèshì!", "Great suggestion! That's our core advantage—let's start testing tomorrow!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-22",
    level: "hsk5",
    no: "22",
    title: "People, Life Events & Everyday Actions",
    zh: "人物、经历与日常行为",
    homework: ["daily-routine"],
    slides: [
      {
        kind: "intro",
        title: "Daily Life, Encounters & Actions",
        zh: "生活点滴与行为",
        tip: "Today's goal: talk about people, life moments, social encounters, and everyday actions.",
        teacher: "Have students make sentences with 碰见 (run into) and 告别 (say goodbye).",
        items: []
      },
      {
        kind: "vocab",
        title: "People, Clothing & Life",
        zh: "人物、服饰与生活",
        tip: "妇女 (women); 小姐 (Miss); 领带 (necktie); 服装 (clothing).",
        teacher: "Note 去世 (pass away, polite/formal) and 命运 (destiny/fate).",
        items: [
          ["妇女 / 小姐 / 一代 / 年纪", "fùnǚ / xiǎojiě / yídài / niánjì", "woman / Miss / generation / age"],
          ["服装 / 领带 / 大脑 / 医学", "fúzhuāng / lǐngdài / dànǎo / yīxué", "clothing / necktie / brain / medicine"],
          ["命运 / 运气 / 好运 / 去世", "mìngyùn / yùnqi / hǎoyùn / qùshì", "destiny / luck / good luck / pass away"],
          ["夜市 / 饮食 / 吸收 / 消化", "yèshì / yǐnshí / xīshōu / xiāohuà", "night market / diet / absorb / digest"]
        ]
      },
      {
        kind: "vocab",
        title: "Social Encounters & Hosting",
        zh: "见面、接待与分享",
        tip: "碰见 (bump into); 接待 (receive guests); 合影 (group photo).",
        teacher: "Practice: 我在夜市碰见了老同学，还一起合了影。",
        items: [
          ["碰 / 碰见 / 迎接 / 告别", "pèng / pèngjiàn / yíngjiē / gàobié", "touch, bump / run into / greet / say goodbye"],
          ["访问 / 接待 / 接收 / 在场", "fǎngwèn / jiēdài / jiēshōu / zàichǎng", "visit / host / receive / be present"],
          ["接触 / 分享 / 共享 / 合影", "jiēchù / fēnxiǎng / gòngxiǎng / héyǐng", "contact / share / share together / group photo"],
          ["对待 / 热爱 / 追求 / 体验", "duìdài / rè'ài / zhuīqiú / tǐyàn", "treat / love deeply / pursue / experience"]
        ]
      },
      {
        kind: "vocab",
        title: "Actions & Movement",
        zh: "移动与动作",
        tip: "移 / 移动 (move); 绕 (go around); 行走 (walk); 脚步 (footsteps).",
        teacher: "Drill: 倒 (fall/collapse), 翻 (flip), 滚 (roll), 挡 (block).",
        items: [
          ["移 / 移动 / 绕 / 行走 / 脚步", "yí / yídòng / rào / xíngzǒu / jiǎobù", "move / move / circle / walk / footstep"],
          ["前进 / 前来 / 退出 / 抽", "qiánjìn / qiánlái / tuìchū / chōu", "advance / come forward / exit / pull out, smoke"],
          ["倒 / 翻 / 滚 / 挡 / 隔", "dǎo / fān / gǔn / dǎng / gé", "fall / flip / roll / block / separate"],
          ["关闭 / 固定 / 填 / 挤 / 集合", "guānbì / gùdìng / tián / jǐ / jíhé", "close / fasten / fill / crowd / gather"]
        ]
      },
      {
        kind: "vocab",
        title: "Everyday Situations & Expressions",
        zh: "日常表达与状态",
        tip: "不要紧 (doesn't matter); 没关系; 连忙 (hurriedly); 静 / 平静 (calm).",
        teacher: "Highlight 花费 (spend), 代替 (replace), 替 (on behalf of).",
        items: [
          ["不要紧 / 不幸 / 幸运 / 奇迹", "búyàojǐn / búxìng / xìngyùn / qíjì", "not matter / unfortunate / lucky / miracle"],
          ["连忙 / 渐渐 / 平静 / 静", "liánmáng / jiànjiàn / píngjìng / jìng", "hurriedly / gradually / calm / quiet"],
          ["花费 / 代替 / 替 / 交换", "huāfèi / dàitì / tì / jiāohuàn", "spend / replace / substitute / exchange"],
          ["私人 / 陌生 / 疯狂 / 怪", "sīrén / mòshēng / fēngkuáng / guài", "private / unfamiliar / crazy / strange, blame"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud and notice 碰见, 连忙, 共享.",
        items: [
          ["昨晚我去逛夜市的时候，居然碰见了几年没见的老朋友，我们连忙拍了张合影。", "Zuówǎn wǒ qù guàng yèshì de shíhou, jūrán pèngjiàn le jǐ nián méi jiàn de lǎo péngyou, wǒmen liánmáng pāi le zhāng héyǐng.", "Last night at the night market I unexpectedly bumped into an old friend and we quickly took a photo."],
          ["虽然这只是件小事，但不要紧，大家平心静气地沟通一下就好了。", "Suīrán zhè zhǐshì jiàn xiǎoshì, dàn búyàojǐn, dàjiā píngxīnjìngqì de gōutōng yíxià jiù hǎo le.", "Though it's a small matter, it doesn't matter—just talk it through calmly."],
          ["每个人都有自己的生活方式，我们应该尊重他人私人空间，友好地对待彼此。", "Měi ge rén dōu yǒu zìjǐ de shēnghuó fāngshì, wǒmen yīnggāi zūnzhòng tārén sīrén kōngjiān, yǒuhǎo de duìdài bǐcǐ.", "Everyone has their own lifestyle; we should respect private space and treat each other kindly."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Running Into a Friend",
        zh: "情景对话：街头偶遇",
        tip: "Role-play bumping into a friend and inviting them to an event!",
        teacher: "Pairs use 碰见, 告别, 合影, and 体验.",
        prompt: ["Your Turn", "真巧！没想到在这里碰见你，你最近……", "Zhēn qiǎo! Méi xiǎngdào zài zhèlǐ pèngjiàn nǐ, nǐ zuìjìn...", "What a coincidence! Didn't expect to bump into you here..."],
        items: [
          ["哎呀，真巧！没想到在这条街上碰见你了！", "Āiyā, zhēn qiǎo! Méi xiǎngdào zài zhè tiáo jiē shàng pèngjiàn nǐ le!", "Oh my, what a coincidence! Didn't expect to bump into you on this street!", "A"],
          ["是啊！我刚去逛完夜市，买了不少小吃，你要不要一起尝尝？", "Shì a! Wǒ gāng qù guàngwán yèshì, mǎi le bùshǎo xiǎochī, nǐ yào búyào yìqǐ chángchang?", "Right! I just finished at the night market and bought snacks—want to share some?", "B"],
          ["好啊，咱们好久没聚了！来，先用手机拍张合影留念！", "Hǎo a, zánmen hǎojiǔ méi jù le! Lái, xiān yòng shǒujī pāi zhāng héyǐng liúniàn!", "Sure, we haven't hung out in ages! Let's take a group photo first!", "A"],
          ["没问题！拍完照咱们找个安静的地方慢慢聊。", "Méi wèntí! Pāiwán zhào zánmen zhǎo ge ānjìng de dìfang mànmàn liáo.", "No problem! After the photo let's find a quiet spot to chat.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk5-23",
    level: "hsk5",
    no: "23",
    title: "Abstract Concepts, Qualities & Relations",
    zh: "概念、特征与逻辑关系",
    homework: ["connectors"],
    slides: [
      {
        kind: "intro",
        title: "Precision, Categories & Nuance",
        zh: "概念与特征",
        tip: "Today's goal: master HSK 5 abstract nouns, modifiers, and relational verbs.",
        teacher: "Once this deck is complete, all 1,600 HSK 5 words are 100% covered!",
        items: []
      },
      {
        kind: "vocab",
        title: "Qualities, Characteristics & Scale",
        zh: "特征、性质与规模",
        tip: "特征 (feature); 性质 (nature); 特殊 (special); 特有 (distinctive).",
        teacher: "Contrast 重大 (major) vs 轻重 (importance/severity).",
        items: [
          ["特征 / 特有 / 特殊 / 性质", "tèzhēng / tèyǒu / tèshū / xìngzhì", "feature / distinctive / special / nature"],
          ["重大 / 巨大 / 广大 / 广泛", "zhòngdà / jùdà / guǎngdà / guǎngfàn", "major / huge / vast / widespread"],
          ["深厚 / 深刻 / 深远 / 强烈 / 强度", "shēnhòu / shēnkè / shēnyuǎn / qiángliè / qiángdù", "deep / profound / far-reaching / intense / intensity"],
          ["强大 / 弱 / 轻重 / 精神", "qiángdà / ruò / qīngzhòng / jīngshen", "powerful / weak / importance / spirit, lively"]
        ]
      },
      {
        kind: "vocab",
        title: "Categories, Identity & Status",
        zh: "种类、称谓与关联",
        tip: "包括 (include); 含有 (contain); 相关 (related); 无关 (unrelated).",
        teacher: "Practice: 当成 / 当作 / 看作 / 视为 all mean 'regard A as B'!",
        items: [
          ["种类 / 类型 / 类似 / 相似 / 同一", "zhǒnglèi / lèixíng / lèisì / xiāngsì / tóngyī", "kind / type / similar / alike / identical"],
          ["包括 / 含有 / 补充 / 其余", "bāokuò / hányǒu / bǔchōng / qíyú", "include / contain / supplement / the rest"],
          ["相关 / 相对 / 无关 / 密切", "xiāngguān / xiāngduì / wúguān / mìqiè", "related / relative / unrelated / close"],
          ["称为 / 当成 / 当作 / 看作 / 视为", "chēngwéi / dàngchéng / dàngzuò / kànzuò / shìwéi", "be called / treat as / regard as / view as"]
        ]
      },
      {
        kind: "vocab",
        title: "Conditions, Effects & Evaluation",
        zh: "条件、影响与评价",
        tip: "有利 (advantageous) ↔ 不利 (unfavorable); 有益 (beneficial) ↔ 有害 (harmful).",
        teacher: "Highlight 有力 (powerful), 无效 (invalid), 不符 (not match), 不良 (bad).",
        items: [
          ["有利 / 有益 / 有力 / 不利 / 有害", "yǒulì / yǒuyì / yǒulì / búlì / yǒu hài", "favorable / beneficial / powerful / unfavorable / harmful"],
          ["不良 / 不符 / 无效 / 不得了 / 可怕", "bùliáng / bùfú / wúxiào / bùdéliǎo / kěpà", "harmful / not match / invalid / terrible / frightening"],
          ["真实 / 现实 / 显然 / 显得 / 显示", "zhēnshí / xiànshí / xiǎnrán / xiǎnde / xiǎnshì", "real / reality / obvious / appear / show"],
          ["面临 / 处于 / 围绕 / 针对 / 凭借 / 依靠", "miànlín / chǔyú / wéirào / zhēnduì / píngjiè / yīkào", "face / be in / revolve around / target / rely on"]
        ]
      },
      {
        kind: "vocab",
        title: "Logic, Degree & Key Nouns",
        zh: "核心名词与关联词",
        tip: "刺激 (stimulate); 观察 (observe); 集中 (concentrate); 预测 / 预计 (predict/estimate).",
        teacher: "Review 既然/由此, 应当 (should), 据说 (reportedly), 难得 (rare).",
        items: [
          ["观察 / 刺激 / 集中 / 限制", "guānchá / cìjī / jízhōng / xiànzhì", "observe / stimulate / concentrate / limit"],
          ["预测 / 预计 / 期待 / 愿望", "yùcè / yùjì / qīdài / yuànwàng", "predict / estimate / expect / wish"],
          ["意义 / 因素 / 原则 / 背景 / 物质", "yìyì / yīnsù / yuánzé / bèijǐng / wùzhì", "meaning / factor / principle / background / matter"],
          ["如此 / 如何 / 由此 / 应当 / 据说 / 难得", "rúcǐ / rúhé / yóu cǐ / yīngdāng / jùshuō / nándé", "such / how / thus / should / reportedly / rare"]
        ]
      },
      {
        kind: "vocab",
        title: "Final Checklist Words",
        zh: "补充词汇",
        tip: "甲 (first) / 乙 (second); 领域 (domain); 大事 (major event).",
        teacher: "Quickly review these final high-frequency HSK 5 terms!",
        items: [
          ["甲 / 乙 / 领域 / 主题", "jiǎ / yǐ / lǐngyù / zhǔtí", "first / second / domain / theme"],
          ["大事 / 事物 / 名称 / 语音", "dàshì / shìwù / míngchēng / yǔyīn", "major event / thing / designation / voice"],
          ["大多 / 大力 / 个别 / 根本", "dàduō / dàlì / gèbié / gēnběn", "mostly / vigorously / individual / fundamental"],
          ["长途 / 超级 / 超出 / 整整 / 纷纷 / 令", "chángtú / chāojí / chāochū / zhěngzhěng / fēnfēn / lìng", "long-distance / super / exceed / whole / one after another / order"],
          ["具备 / 具有 / 拥有 / 原有 / 具体 / 形式", "jùbèi / jùyǒu / yōngyǒu / yuán yǒu / jùtǐ / xíngshì", "possess / have / own / original / concrete / form"],
          ["分布 / 分类 / 分离 / 充满 / 承受 / 风险", "fēnbù / fēnlèi / fēnlí / chōngmǎn / chéngshòu / fēngxiǎn", "distribute / classify / separate / full of / bear / risk"],
          ["突出 / 伟大 / 悠久 / 消极 / 秘密 / 正如", "tūchū / wěidà / yōujiǔ / xiāojí / mìmì / zhèngrú", "outstanding / great / age-old / negative / secret / just like"],
          ["刚好 / 搞 / 请求 / 用力", "gānghǎo / gǎo / qǐngqiú / yònglì", "just right / do / request / exert effort"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud and celebrate 100% HSK 5 vocabulary coverage!",
        items: [
          ["据专家预测，这项深远的技术改革将对社会各个领域产生重大而有利的影响。", "Jù zhuānjiā yùcè, zhè xiàng shēnyuǎn de jìshù gǎigé jiāng duì shèhuì gège lǐngyù chǎnshēng zhòngdà ér yǒulì de yǐngxiǎng.", "Experts predict this far-reaching tech reform will have a major, favorable impact across all fields."],
          ["无论面临多么复杂的现实，我们都应当坚持原则，集中精力做好眼前的每一件事。", "Wúlùn miànlín duōme fùzá de xiànshí, wǒmen dōu yīngdāng jiānchí yuánzé, jízhōng jīnglì zuòhǎo yǎnqián de měi yí jiàn shì.", "No matter how complex reality is, we should stick to principles and focus on each task at hand."],
          ["他总是把朋友的事当作自己的大事来办，这样真诚的朋友实在非常难得。", "Tā zǒngshì bǎ péngyou de shì dàngzuò zìjǐ de dàshì lái bàn, zhèyàng zhēnchéng de péngyou shízài fēicháng nándé.", "He always treats friends' matters as his own major affairs—such a sincere friend is truly rare."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Deep Discussion",
        zh: "情景对话：深度交流",
        tip: "Use 意义, 因素, 原则, and 期待 in a short discussion!",
        teacher: "Pairs talk for 2 minutes about a meaningful goal.",
        prompt: ["Your Turn", "对我来说，这件事最大的意义在于……", "Duì wǒ lái shuō, zhè jiàn shì zuì dà de yìyì zàiyú...", "For me, the biggest meaning of this lies in..."],
        items: [
          ["你觉得决定一个项目成功最关键的因素是什么？", "Nǐ juéde juédìng yí ge xiàngmù chénggōng zuì guānjiàn de yīnsù shì shénme?", "What do you think is the key factor deciding a project's success?", "A"],
          ["我认为首先是明确的目标，其次是团队的密切配合，两者缺一不可。", "Wǒ rènwéi shǒuxiān shì míngquè de mùbiāo, qícì shì tuánduì de mìqiè pèihé, liǎngzhě quēyībùkě.", "First a clear goal, second close team cooperation—both are indispensable.", "B"],
          ["说得太深刻了！而且在这个过程中，坚持原则也很重要。", "Shuō de tài shēnkè le! Érqiě zài zhège guòchéng zhōng, jiānchí yuánzé yě hěn zhòngyào.", "So profound! And sticking to principles during the process matters too.", "A"],
          ["没错！只要方向正确，大家就一定能实现共同的愿望！", "Méicuò! Zhǐyào fāngxiàng zhèngquè, dàjiā jiù yídìng néng shíxiàn gòngtóng de yuànwàng!", "Right! As long as the direction is right, everyone can achieve their shared wish!", "B"]
        ]
      }
    ]
  }
];
