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
  }
];
