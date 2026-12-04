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
  },
{
    id: "hsk6-01",
    level: "hsk6",
    no: "01",
    title: "People, Family & Social Relationships",
    zh: "人物、家庭与社交关系",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "People, Family & Social Ties",
        zh: "人物、家庭与社交",
        tip: "Today's goal: talk fluently about extended family roles, marriage milestones, and social circles.",
        teacher: "Have students distinguish maternal vs. paternal relatives (舅舅/姨 vs. 姑姑/侄子) and 嫁 vs. 娶.",
        items: []
      },
      {
        kind: "vocab",
        title: "Family & Relatives",
        zh: "亲属与辈分",
        tip: "姑姑 (father's sister) vs. 姨 (mother's sister); 侄子 (brother's son) vs. 外甥 (sister's son).",
        teacher: "Ask students to introduce three relatives using 长辈, 亲属, and 家属.",
        items: [
          ["长辈 / 后代 / 后人", "zhǎngbèi / hòudài / hòurén", "elder generation / descendants / later generations"],
          ["亲属 / 家属 / 媳妇", "qīnshǔ / jiāshǔ / xífu", "relative / family member / daughter-in-law"],
          ["姑姑 / 舅舅 / 姨", "gūgu / jiùjiu / yí", "paternal aunt / maternal uncle / maternal aunt"],
          ["侄子 / 外甥 / 老太太", "zhízi / wàisheng / lǎotàitai", "nephew (brother's) / nephew (sister's) / old lady"]
        ]
      },
      {
        kind: "vocab",
        title: "Marriage, Care & Youth",
        zh: "婚姻、关爱与青春",
        tip: "嫁 is used when a woman marries into a family (她嫁给了他); 娶 is when a man takes a wife (他娶了她).",
        teacher: "Contrast 关爱 (active loving care) and 关怀 (thoughtful concern, often from elders or leaders).",
        items: [
          ["婚姻 / 求婚 / 订婚", "hūnyīn / qiúhūn / dìnghūn", "marriage / propose marriage / get engaged"],
          ["嫁 / 娶 / 夫人", "jià / qǔ / fūrén", "marry (woman) / marry (man) / wife, madam"],
          ["亲密 / 团圆 / 关爱", "qīnmì / tuányuán / guān'ài", "close, intimate / reunite / care for"],
          ["关怀 / 顾 / 青春", "guānhuái / gù / qīngchūn", "show concern / look after / youth"]
        ]
      },
      {
        kind: "vocab",
        title: "Life Stages, Roles & Identity",
        zh: "人生阶段与人物角色",
        tip: "师父 is a respectful term for a master of a craft or martial art (paired with 徒弟, apprentice).",
        teacher: "Highlight 未成年人 (minor) in legal or social news contexts, and 个体 (individual).",
        items: [
          ["婴儿 / 娃娃 / 少儿 / 未成年人", "yīng'ér / wáwa / shào'ér / wèichéngniánrén", "baby / doll, baby / children / minor"],
          ["王子 / 公主 / 盲人", "wángzǐ / gōngzhǔ / mángrén", "prince / princess / blind person"],
          ["师父 / 徒弟 / 大师", "shīfu / túdì / dàshī", "master / apprentice / grand master"],
          ["高手 / 人士 / 个体", "gāoshǒu / rénshì / gètǐ", "expert / public figure / individual"]
        ]
      },
      {
        kind: "vocab",
        title: "Social Interaction & Community",
        zh: "社交、往来与群体",
        tip: "打交道 is a separable verb-object phrase: 跟陌生人打交道 (deal with strangers).",
        teacher: "Note 人家 can mean 'other people', or colloquially 'I/me' depending on tone.",
        items: [
          ["拜访 / 陪同 / 互助", "bàifǎng / péitóng / hùzhù", "call on, visit / accompany / mutual aid"],
          ["打交道 / 交际 / 来往", "dǎ jiāodao / jiāojì / láiwǎng", "deal with / socialize / come and go"],
          ["往来 / 同伴 / 大伙儿", "wǎnglái / tóngbàn / dàhuǒr", "have dealings / companion / everyone"],
          ["众人 / 人家 / 自我", "zhòngrén / rénjia / zìwǒ", "the crowd / other people / oneself"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Read once with Pinyin for accuracy, then read again focusing only on the characters.",
        teacher: "Have students underline the relationship nouns and verbs in each sentence.",
        items: [
          ["春节快到了，大伙儿都盼着回家和长辈、亲属团圆，互相拜访。", "Chūnjié kuài dào le, dàhuǒr dōu pànzhe huíjiā hé zhǎngbèi, qīnshǔ tuányuán, hùxiāng bàifǎng.", "Spring Festival is almost here; everyone looks forward to returning home to reunite with elders and relatives and visit one another."],
          ["在工作中经常和不同行业的人士打交道，能提高我们的交际能力。", "Zài gōngzuò zhōng jīngcháng hé bùtóng hángyè de rénshì dǎ jiāodao, néng tígāo wǒmen de jiāojì nénglì.", "Frequently dealing with people from different industries at work can improve our social skills."],
          ["师父不仅教给徒弟专业本领，还像家人一样关爱和照顾他们的生活。", "Shīfu bùjǐn jiāogěi túdì zhuānyè běnlǐng, hái xiàng jiārén yíyàng guān'ài hé zhàogù tāmen de shēnghuó.", "The master not only teaches apprentices professional skills, but also cares for and looks after their lives like family."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Family News",
        zh: "情景对话：聊聊家里的喜事",
        tip: "Practice using 订婚, 拜访, and 长辈 naturally in conversation.",
        teacher: "Have pairs role-play catching up on family celebrations.",
        prompt: ["Your Turn", "听说你表哥最近订婚了，长辈们一定……", "Tīngshuō nǐ biǎogē zuìjìn dìnghūn le, zhǎngbèimen yídìng...", "I heard your cousin got engaged recently; the elders must..."],
        items: [
          ["听说你表哥上个月求婚成功，已经订婚了，真的吗？", "Tīngshuō nǐ biǎogē shàng ge yuè qiúhūn chénggōng, yǐjīng dìnghūn le, zhēnde ma?", "I heard your cousin's proposal succeeded last month and he's already engaged—is that true?", "A"],
          ["是真的！姑姑、舅舅和姨都特别高兴，家里像过节一样热闹。", "Shì zhēnde! Gūgu, jiùjiu hé yí dōu tèbié gāoxìng, jiālǐ xiàng guòjié yíyàng rènào.", "It's true! My aunts and uncle are all thrilled; home feels as lively as a holiday.", "B"],
          ["两家平时来往多吗？长辈们相处得怎么样？", "Liǎng jiā píngshí láiwǎng duō ma? Zhǎngbèimen xiāngchǔ de zěnmeyàng?", "Do the two families visit each other often? How do the elders get along?", "A"],
          ["经常互相拜访呢，大伙儿彼此关爱，特别亲密。", "Jīngcháng hùxiāng bàifǎng ne, dàhuǒr bǐcǐ guān'ài, tèbié qīnmì.", "They visit each other often; everyone cares for one another and is super close.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-02",
    level: "hsk6",
    no: "02",
    title: "Character, Virtues & Personal Qualities",
    zh: "品格、美德与个人素质",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Character & Personal Virtues",
        zh: "品格与个人素质",
        tip: "Today's goal: describe moral character, work ethic, willpower, and interpersonal demeanor precisely.",
        teacher: "Have students pick three virtues they value most in a friend or colleague.",
        items: []
      },
      {
        kind: "vocab",
        title: "Morality, Integrity & Honor",
        zh: "道德、诚信与荣誉",
        tip: "老实 means honest and well-behaved, though in casual speech it can sometimes imply naive or overly passive.",
        teacher: "Contrast 朴素 (simple, frugal in lifestyle/dress) with 高尚 (noble in character).",
        items: [
          ["道德 / 诚信 / 公正 / 高尚", "dàodé / chéngxìn / gōngzhèng / gāoshàng", "morality / honest & trustworthy / fair & just / noble"],
          ["奉献 / 榜样 / 荣誉 / 英雄", "fèngxiàn / bǎngyàng / róngyù / yīngxióng", "dedicate / role model / honor / hero"],
          ["老实 / 朴素 / 素质", "lǎoshi / pǔsù / sùzhì", "honest / simple & plain / personal caliber"]
        ]
      },
      {
        kind: "vocab",
        title: "Talent, Diligence & Self-Discipline",
        zh: "才能、勤奋与自律",
        tip: "才华 often refers to literary or artistic talent, while 才能 covers general capability.",
        teacher: "Distinguish 用功 (studying hard) from 用心 (doing something attentively/with heart).",
        items: [
          ["才华 / 才能 / 特长 / 天才", "cáihuá / cáinéng / tècháng / tiāncái", "talent / ability / strong point / genius"],
          ["杰出 / 上进 / 勤劳", "jiéchū / shàngjìn / qínláo", "outstanding / eager to improve / hardworking"],
          ["用功 / 用心 / 自律", "yònggōng / yòngxīn / zìlǜ", "diligent / attentive / self-disciplined"]
        ]
      },
      {
        kind: "vocab",
        title: "Resolve, Grit & Attention to Detail",
        zh: "意志、果断与细致",
        tip: "干脆 means decisive/straightforward as an adjective, or 'simply/just' as an adverb.",
        teacher: "Contrast 精心 / 细致 (meticulous, careful) against 马虎 (careless, sloppy).",
        items: [
          ["坚定 / 坚决 / 顽强 / 勇于", "jiāndìng / jiānjué / wánqiáng / yǒngyú", "steadfast / resolute / tenacious / brave enough to"],
          ["干脆 / 踏实 / 狠", "gāncuì / tāshi / hěn", "decisive / steady & grounded / fierce, ruthless"],
          ["精心 / 细致 / 马虎", "jīngxīn / xìzhì / mǎhu", "meticulous / thorough / careless"]
        ]
      },
      {
        kind: "vocab",
        title: "Temperament & Demeanor",
        zh: "气质、温和与待人",
        tip: "大方 means generous with money/time OR poised and natural in manner (opposite of 小气, stingy).",
        teacher: "Contrast 温和 (mild weather or gentle temper) with 温柔 (tender, soft-spoken).",
        items: [
          ["气质 / 谦虚 / 大方", "qìzhì / qiānxū / dàfang", "temperament / modest / generous, poised"],
          ["好客 / 周到 / 小气", "hàokè / zhōudào / xiǎoqi", "hospitable / thoughtful / stingy"],
          ["温和 / 温柔 / 单纯", "wēnhé / wēnróu / dānchún", "mild, gentle / tender / pure, simple"],
          ["天真 / 听话 / 淘气", "tiānzhēn / tīnghuà / táoqì", "naive, innocent / obedient / naughty"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Pay attention to how adjectives pair into four-character rhythms like 踏实肯干 or 谦虚大方.",
        teacher: "Ask students which quality in the sentences best describes someone they admire.",
        items: [
          ["她虽然才华横溢，但平时非常谦虚朴素，做事也极其踏实细致。", "Tā suīrán cáihuá héngyì, dàn píngshí fēicháng qiānxū pǔsù, zuòshì yě jíqí tāshi xìzhì.", "Although she is brimming with talent, she is very modest and unpretentious, and extremely grounded and thorough in her work."],
          ["面对困难，我们要保持坚定的信念，发扬顽强拼搏的精神，决不能马虎。", "Miànduì kùnnan, wǒmen yào bǎochí jiāndìng de xìnniàn, fāyáng wánqiáng pīnbó de jīngshén, jué bù néng mǎhu.", "Facing difficulties, we must maintain firm conviction, show indomitable fighting spirit, and never be careless."],
          ["真正高尚的品质，不仅体现在个人荣誉上，更体现在为社会无私奉献的精神里。", "Zhēnzhèng gāoshàng de pǐnzhì, bùjǐn tǐxiàn zài gèrén róngyù shàng, gèng tǐxiàn zài wèi shèhuì wúsī fèngxiàn de jīngshén lǐ.", "Truly noble character is reflected not only in personal honor, but even more in a spirit of selfless dedication to society."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Recommending a Colleague",
        zh: "情景对话：推荐优秀同事",
        tip: "Use 踏实, 细致, and 周到 to give strong professional praise.",
        teacher: "Pairs take turns describing an ideal teammate using at least four adjectives from Deck 02.",
        prompt: ["Your Turn", "我觉得小王特别适合这个项目，因为他……", "Wǒ juéde Xiǎo Wáng tèbié shìhé zhège xiàngmù, yīnwèi tā...", "I think Xiao Wang is especially suited for this project because he..."],
        items: [
          ["这次的项目负责人，你心目中有合适的人选吗？", "Zhècì de xiàngmù fùzérén, nǐ xīnmù zhōng yǒu héshì de rénxuǎn ma?", "Do you have a suitable candidate in mind to lead this project?", "A"],
          ["我推荐林敏。她不仅才能出众，而且做事特别踏实、细致。", "Wǒ tuījiàn Lín Mǐn. Tā bùjǐn cáinéng chūzhòng, érqiě zuòshì tèbié tāshi, xìzhì.", "I recommend Lin Min. Not only is she exceptionally capable, she's also very steady and meticulous.", "B"],
          ["听说她对团队也很周到，从不马虎，大家都很信服她。", "Tīngshuō tā duì tuánduì yě hěn zhōudào, cóngbù mǎhu, dàjiā dōu hěn xìnfú tā.", "I heard she's also very considerate toward the team and never sloppy—everyone respects her.", "A"],
          ["没错，她还很谦虚上进，是大家学习的榜样，我们干脆就定她吧！", "Méicuò, tā hái hěn qiānxū shàngjìn, shì dàjiā xuéxí de bǎngyàng, wǒmen gāncuì jiù dìng tā ba!", "Right, and she's modest and driven—a role model for all. Let's just pick her!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-03",
    level: "hsk6",
    no: "03",
    title: "Emotions, Attitudes & Inner Feelings",
    zh: "情绪、态度与内心感受",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Emotions & Inner Attitudes",
        zh: "情绪与态度",
        tip: "Today's goal: express subtle emotional states, interpersonal attitudes, and inner hopes with HSK 6 precision.",
        teacher: "Highlight the rich '看' compound verbs (看待/看好/看重/看得起/看不起).",
        items: []
      },
      {
        kind: "vocab",
        title: "Joy, Inspiration & Admiration",
        zh: "欢乐、鼓舞与敬佩",
        tip: "痛快 means thoroughly delighted/satisfying (玩得真痛快) or straightforward.",
        teacher: "Distinguish 崇拜 (idolize/worship) from 佩服 (admire someone's skill or character).",
        items: [
          ["欢乐 / 痛快 / 笑容", "huānlè / tòngkuài / xiàoróng", "joyful / delighted / smile"],
          ["鼓舞 / 激发 / 激情", "gǔwǔ / jīfā / jīqíng", "inspire / stimulate / passion"],
          ["打动 / 感激 / 好感", "dǎdòng / gǎnjī / hǎogǎn", "move emotionally / be grateful / favorable impression"],
          ["崇拜 / 佩服 / 赞赏", "chóngbài / pèifú / zànshǎng", "worship, idolize / admire / appreciate"]
        ]
      },
      {
        kind: "vocab",
        title: "Longing, Memories & Heart",
        zh: "渴望、怀念与内心",
        tip: "怀念 is for past times, places, or people no longer here; 思念 is missing loved ones far away.",
        teacher: "Notice how 心 compounds build abstract emotional nouns: 心愿, 心底, 心灵.",
        items: [
          ["渴望 / 盼望 / 期望", "kěwàng / pànwàng / qīwàng", "long for / look forward to / expect"],
          ["向往 / 怀念 / 思念", "xiàngwǎng / huáiniàn / sīniàn", "yearn for / cherish memory / miss"],
          ["心愿 / 欲望 / 趣味", "xīnyuàn / yùwàng / qùwèi", "wish, desire / desire / delight, interest"],
          ["心爱 / 心底 / 心灵", "xīn'ài / xīndǐ / xīnlíng", "beloved / bottom of heart / heart, soul"]
        ]
      },
      {
        kind: "vocab",
        title: "Sadness, Worry & Anxiety",
        zh: "悲伤、担忧与焦虑",
        tip: "孤独 emphasizes feeling alone/isolated in spirit; 寂寞 emphasizes feeling bored/lonesome without company.",
        teacher: "Practice: 别为这点小事发愁 (Don't worry about such a small matter).",
        items: [
          ["悲伤 / 悲观 / 沉重 / 灰心", "bēishāng / bēiguān / chénzhòng / huīxīn", "sad / pessimistic / heavy-hearted / discouraged"],
          ["绝望 / 孤独 / 寂寞", "juéwàng / gūdú / jìmò", "despair / lonely / lonesome"],
          ["愁 / 发愁 / 担忧", "chóu / fāchóu / dānyōu", "worry / feel anxious / be worried"],
          ["不安 / 焦虑 / 恐惧", "bù'ān / jiāolǜ / kǒngjù", "uneasy / anxious / fearful"]
        ]
      },
      {
        kind: "vocab",
        title: "Anger, Hurt & Sudden Feelings",
        zh: "愤怒、委屈与尴尬",
        tip: "委屈 means feeling wronged or unfairly treated (受委屈); 心疼 means feeling pained for someone you care about.",
        teacher: "Note 吓 (xià) in spoken Chinese: 吓了我一跳 (scared me!).",
        items: [
          ["愤怒 / 恨 / 吓", "fènnù / hèn / xià", "angry / hate / frighten"],
          ["委屈 / 心疼 / 可怜", "wěiqu / xīnténg / kělián", "feel wronged / feel distressed for / pitiful, pity"],
          ["尴尬 / 呆 / 冲动", "gāngà / dāi / chōngdòng", "awkward / blank, dazed / impulsive"],
          ["急切 / 不耐烦 / 惊讶", "jíqiè / bú nàifán / jīngyà", "eager / impatient / surprised"]
        ]
      },
      {
        kind: "vocab",
        title: "Attitudes, Evaluation & Endurance",
        zh: "态度、看重与信任",
        tip: "看中 (take a fancy to / select) and 看重 (value / regard as important) share the exact same pronunciation kànzhòng!",
        teacher: "Contrast 看得起 (think highly of) with 看不起 (look down upon).",
        items: [
          ["看待 / 看好 / 看中 / 看重", "kàndài / kànhǎo / kànzhòng / kànzhòng", "regard / be optimistic about / take a fancy to / value"],
          ["看得起 / 看不起 / 嫌", "kàndeqǐ / kànbuqǐ / xián", "think highly of / look down on / dislike, mind"],
          ["认同 / 信赖 / 信念", "rèntóng / xìnlài / xìnniàn", "identify with / trust / faith, belief"],
          ["疑惑 / 忍受 / 勉强", "yíhuò / rěnshòu / miǎnqiǎng", "doubt / endure / reluctant, force"]
        ]
      },
      {
        kind: "vocab",
        title: "Willingness, Indifference & Mood",
        zh: "意愿、态度与气氛",
        tip: "无所谓 means 'indifferent / doesn't matter to me'; 在意 means 'to care about / mind'.",
        teacher: "Practice: 我非常乐于帮助大家 (I am very happy to help everyone).",
        items: [
          ["肯 / 乐于 / 自愿", "kěn / lèyú / zìyuàn", "be willing / happy to / volunteer"],
          ["被动 / 不顾 / 为难", "bèidòng / búgù / wéinán", "passive / disregard / feel awkward"],
          ["无所谓 / 在意 / 自豪", "wúsuǒwèi / zàiyì / zìháo", "indifferent / care about / proud"],
          ["倾向 / 感想 / 气氛", "qīngxiàng / gǎnxiǎng / qìfēn", "tendency / impression / atmosphere"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Focus on emotional nuance—notice how cause and feeling connect in complex sentences.",
        teacher: "Have students identify whether each sentence expresses positive, negative, or mixed emotions.",
        items: [
          ["在异国他乡感到孤独和寂寞时，家人的鼓励总能让我重新激发前进的激情。", "Zài yìguó-tāxiāng gǎndào gūdú hé jìmò shí, jiārén de gǔlì zǒng néng ràng wǒ chóngxīn jīfā qiánjìn de jīqíng.", "When I feel lonely in a foreign land, my family's encouragement always rekindles my passion to move forward."],
          ["他虽然受了不少委屈，却从不灰心，始终带着坚定的信念克服困难。", "Tā suīrán shòu le bùshǎo wěiqu, què cóngbù huīxīn, shǐzhōng dàizhe jiāndìng de xìnniàn kèfú kùnnan.", "Although he suffered quite a few grievances, he never lost heart and always overcame difficulties with firm conviction."],
          ["老师真诚的赞赏深深打动了她，让她对未来的学习充满了自豪与向往。", "Lǎoshī zhēnchéng de zànshǎng shēnshēn dǎdòng le tā, ràng tā duì wèilái de xuéxí chōngmǎn le zìháo yǔ xiàngwǎng.", "The teacher's sincere appreciation deeply moved her, filling her with pride and longing for her future studies."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Comforting a Friend",
        zh: "情景对话：安慰焦虑的朋友",
        tip: "Practice using 焦虑, 灰心, and 看好 to encourage someone.",
        teacher: "Pairs role-play giving emotional support before a big exam or interview.",
        prompt: ["Your Turn", "别这么焦虑，我们大家都很看好你……", "Bié zhème jiāolǜ, wǒmen dàjiā dōu hěn kànhǎo nǐ...", "Don't be so anxious; we all have high hopes for you..."],
        items: [
          ["你今天看起来心情有点沉重，是不是还在为面试的事发愁？", "Nǐ jīntiān kànqǐlái xīnqíng yǒudiǎn chénzhòng, shìbushì hái zài wèi miànshì de shì fāchóu?", "You look a bit heavy-hearted today—are you still worrying about the interview?", "A"],
          ["是啊，最近特别焦虑，总怕自己表现不好，心里很不安。", "Shì a, zuìjìn tèbié jiāolǜ, zǒng pà zìjǐ biǎoxiàn bù hǎo, xīnlǐ hěn bù'ān.", "Yeah, I've been really anxious lately, always afraid I won't perform well—I feel very uneasy.", "B"],
          ["别灰心！你能力这么强，大家都很看好你，别太在意一时的压力。", "Bié huīxīn! Nǐ nénglì zhème qiáng, dàjiā dōu hěn kànhǎo nǐ, bié tài zàiyì yìshí de yālì.", "Don't lose heart! You're so capable; everyone is rooting for you—don't mind temporary pressure too much.", "A"],
          ["听你这么说我痛快多了，谢谢你的鼓舞，我一定会全力以赴！", "Tīng nǐ zhème shuō wǒ tòngkuài duō le, xièxie nǐ de gǔwǔ, wǒ yídìng huì quánlì yǐfù!", "Hearing you say that makes me feel much better! Thanks for the encouragement—I'll give it my all!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-04",
    level: "hsk6",
    no: "04",
    title: "Thinking, Reasoning & Decision-Making",
    zh: "思维、推理与决策",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Thinking, Reasoning & Decisions",
        zh: "思维、推理与决策",
        tip: "Today's goal: build academic and workplace fluency for analyzing ideas, evaluating evidence, and making decisions.",
        teacher: "Point out verb-noun pairs like 假设, 设想, 评估, and 决策.",
        items: []
      },
      {
        kind: "vocab",
        title: "Mind, Reason & Essence",
        zh: "头脑、理性与实质",
        tip: "要点 (key points) vs. 要素 (essential elements/factors) vs. 前提 (premise/prerequisite).",
        teacher: "Practice: 透过现象看实质 (See the essence through surface phenomena).",
        items: [
          ["头脑 / 智力 / 本能", "tóunǎo / zhìlì / běnnéng", "mind, brains / intelligence / instinct"],
          ["理 / 理念 / 理性", "lǐ / lǐniàn / lǐxìng", "reason, logic / concept / rational"],
          ["抽象 / 内涵 / 实质", "chōuxiàng / nèihán / shízhì", "abstract / connotation / essence"],
          ["要点 / 要素 / 前提", "yàodiǎn / yàosù / qiántí", "key point / essential factor / premise"]
        ]
      },
      {
        kind: "vocab",
        title: "Recognition, Insight & Focus",
        zh: "认知、辨别与启发",
        tip: "启发 (inspire, enlighten) is often used with 给/受到: 这本书给了我很大启发.",
        teacher: "Contrast 眼光 (vision, taste, judgment) with 焦点 (focal point of discussion).",
        items: [
          ["认知 / 识 / 识别", "rènzhī / shí / shíbié", "cognition, recognize / know / distinguish"],
          ["区分 / 类别 / 线索", "qūfēn / lèibié / xiànsuǒ", "differentiate / category / clue"],
          ["焦点 / 眼光 / 心目", "jiāodiǎn / yǎnguāng / xīnmù", "focus / vision, judgment / mind's eye"],
          ["启发 / 启示 / 联想", "qǐfā / qǐshì / liánxiǎng", "inspire / enlightenment / associate"]
        ]
      },
      {
        kind: "vocab",
        title: "Guessing, Hypotheses & Doubt",
        zh: "猜测、预料与质疑",
        tip: "料2 (liào, verb 'to anticipate/expect', as in 没料到) is distinct from 材料 (material).",
        teacher: "Distinguish 猜测 (casual guess) from 推测 (reasoned inference based on clues).",
        items: [
          ["猜测 / 推测 / 料2", "cāicè / tuīcè / liào", "guess / speculate, infer / anticipate"],
          ["预料 / 预期 / 假设", "yùliào / yùqī / jiǎshè", "predict / expect / suppose, hypothesis"],
          ["幻想 / 设想 / 试图", "huànxiǎng / shèxiǎng / shìtú", "fantasize / conceive / attempt"],
          ["质疑 / 误 / 误解", "zhìyí / wù / wùjiě", "question, doubt / mistake / misunderstand"]
        ]
      },
      {
        kind: "vocab",
        title: "Evaluation, Verification & Reflection",
        zh: "评估、证实与反思",
        tip: "采纳 means to adopt a suggestion or proposal (采纳意见); 认可 means to approve/acknowledge.",
        teacher: "Contrast 反思 (deep self-reflection on mistakes/lessons) with 回顾 (looking back/reviewing history).",
        items: [
          ["衡量 / 评估 / 鉴定", "héngliáng / pínggū / jiàndìng", "weigh, measure / evaluate / appraise"],
          ["筛选 / 采纳 / 认可", "shāixuǎn / cǎinà / rènkě", "screen, filter / adopt / approve"],
          ["认定 / 证实 / 公认", "rèndìng / zhèngshí / gōngrèn", "conclude / verify, confirm / widely recognized"],
          ["反思 / 回顾 / 真相", "fǎnsī / huígù / zhēnxiàng", "reflect / look back / truth"]
        ]
      },
      {
        kind: "vocab",
        title: "Strategy, Perspective & Decisions",
        zh: "思路、立场与决策",
        tip: "清醒 can mean sober (not drunk) or clear-headed/rational (保持清醒的头脑).",
        teacher: "Practice: 换个思路想问题 (Think about the problem from a new angle).",
        items: [
          ["思路 / 动机 / 立场 / 专注", "sīlù / dòngjī / lìchǎng / zhuānzhù", "train of thought / motive / standpoint / focused"],
          ["解读 / 借鉴 / 寻求 / 途径", "jiědú / jièjiàn / xúnqiú / tújìng", "interpret / draw lessons from / seek / channel, way"],
          ["决策 / 忽略 / 清醒", "juécè / hūlüè / qīngxǐng", "decision-making / overlook / clear-headed"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Watch how logical connectors link reasoning steps from hypothesis to decision.",
        teacher: "Have students summarize each sentence's core argument in five words or fewer.",
        items: [
          ["做重大决策之前，我们必须保持清醒的头脑，全面评估各种要素，不能忽略任何细节。", "Zuò zhòngdà juécè zhīqián, wǒmen bìxū bǎochí qīngxǐng de tóunǎo, quánmiàn pínggū gèzhǒng yàosù, bù néng hūlüè rènhé xìjié.", "Before making major decisions, we must keep a clear head, thoroughly evaluate every factor, and not overlook any detail."],
          ["事实已经证实了之前的推测，这让我们更加深刻地反思自己的认知误区。", "Shìshí yǐjīng zhèngshí le zhīqián de tuīcè, zhè ràng wǒmen gèngjiā shēnkè de fǎnsī zìjǐ de rènzhī wùqū.", "The facts have confirmed our earlier inference, prompting us to reflect more deeply on our cognitive blind spots."],
          ["借鉴别人的成功经验能启发新思路，帮助我们寻求解决问题的有效途径。", "Jièjiàn biérén de chénggōng jīngyàn néng qǐfā xīn sīlù, bāngzhù wǒmen xúnqiú jiějué wèntí de yǒuxiào tújìng.", "Drawing lessons from others' successes can inspire new lines of thought and help us find effective ways to solve problems."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Evaluating a Proposal",
        zh: "情景对话：评估新方案",
        tip: "Use 评估, 立场, and 采纳 to discuss ideas objectively.",
        teacher: "Have pairs debate two options using 衡量, 前提, and 预期.",
        prompt: ["Your Turn", "从长远来看，我觉得我们应该先评估……", "Cóng chángyuǎn lái kàn, wǒ juéde wǒmen yīnggāi xiān pínggū...", "In the long run, I think we should first evaluate..."],
        items: [
          ["关于下季度的方案，大家的焦点主要集中在哪里？", "Guānyú xià jìdù de fāng'àn, dàjiā de jiāodiǎn zhǔyào jízhōng zài nǎlǐ?", "Regarding next quarter's proposal, where is everyone's focus mainly centered?", "A"],
          ["主要在于怎么衡量成本和预期效果，不少人对预算提出了质疑。", "Zhǔyào zàiyú zěnme héngliáng chéngběn hé yùqī xiàoguǒ, bùshǎo rén duì yùsuàn tíchū le zhìyí.", "Mainly on how to weigh costs against expected results; quite a few people questioned the budget.", "B"],
          ["这确实是个关键前提。我们可以借鉴去年的经验，再筛选一下要点。", "Zhè quèshí shì ge guānjiàn qiántí. Wǒmen kěyǐ jièjiàn qùnián de jīngyàn, zài shāixuǎn yíxià yàodiǎn.", "That's indeed a key premise. We can draw on last year's experience and filter the key points.", "A"],
          ["好主意！等评估结果出来，咱们再决定是否采纳这个方案。", "Hǎo zhǔyi! Děng pínggū jiéguǒ chūlái, zánmen zài juédìng shìfǒu cǎinà zhège fāng'àn.", "Good idea! Once the evaluation results are out, we'll decide whether to adopt this plan.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-05",
    level: "hsk6",
    no: "05",
    title: "Communication, Speech & Expression",
    zh: "沟通、言语与表达",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Communication & Expression",
        zh: "沟通与表达",
        tip: "Today's goal: master formal and informal verbs of speaking, explaining, debating, praising, and giving feedback.",
        teacher: "Draw attention to register differences: 谈论/探讨 (formal discussion) vs. 逗/算了 (casual speech).",
        items: []
      },
      {
        kind: "vocab",
        title: "Dialogue, Listening & Contact",
        zh: "交谈、倾听与联络",
        tip: "通信 (exchanging letters/messages; telecom) vs. 通讯 (news dispatch / communication technology).",
        teacher: "Contrast 听取 (officially solicit and listen to opinions/reports) with 倾听 (listen attentively).",
        items: [
          ["交谈 / 会见 / 当面", "jiāotán / huìjiàn / dāngmiàn", "converse / meet formally / face to face"],
          ["倾听 / 听取 / 得知", "qīngtīng / tīngqǔ / dézhī", "listen attentively / listen to / learn of"],
          ["答复 / 传达 / 反馈", "dáfù / chuándá / fǎnkuì", "reply / convey, pass on / give feedback"],
          ["通话 / 通信 / 通讯", "tōnghuà / tōngxìn / tōngxùn", "phone call / correspond / telecommunications"]
        ]
      },
      {
        kind: "vocab",
        title: "Explaining, Describing & Writing",
        zh: "讲解、描写与书写",
        tip: "解答 (answer questions/puzzles) vs. 讲解 (teach/explain concepts) vs. 解说 (narrate/commentate).",
        teacher: "Practice distinguishing 叙述 (narrate events) and 描绘 / 描写 (paint a vivid picture/describe).",
        items: [
          ["讲解 / 解答 / 解说", "jiǎngjiě / jiědá / jiěshuō", "explain / answer, solve / narrate, commentate"],
          ["简介 / 叙述 / 描绘", "jiǎnjiè / xùshù / miáohuì", "brief intro / narrate / depict"],
          ["描写 / 比方 / 朗读", "miáoxiě / bǐfang / lǎngdú", "describe / analogy / read aloud"],
          ["书写 / 书面 / 母语", "shūxiě / shūmiàn / mǔyǔ", "write / in writing / mother tongue"]
        ]
      },
      {
        kind: "vocab",
        title: "Discussion, Debate & Agreement",
        zh: "讨论、争论与承诺",
        tip: "热议 (heated public discussion) is very common in media headlines (引发网友热议).",
        teacher: "Contrast 探讨 (explore a topic deeply together) with 争论 (argue/debate opposing sides).",
        items: [
          ["谈论 / 探讨 / 议论", "tánlùn / tàntǎo / yìlùn", "talk about / deliberate / comment on"],
          ["热议 / 评论 / 论坛", "rèyì / pínglùn / lùntán", "heated discussion / comment / forum"],
          ["争论 / 谈判 / 主张", "zhēnglùn / tánpàn / zhǔzhāng", "debate / negotiate / advocate"],
          ["赞同 / 征求 / 承诺", "zàntóng / zhēngqiú / chéngnuò", "agree with / solicit / promise"]
        ]
      },
      {
        kind: "vocab",
        title: "Notices, Titles & Meaning",
        zh: "公告、称呼与含义",
        tip: "启事 (notice/announcement, e.g. 寻物启事) is distinct from 启示 (enlightenment) in Deck 04!",
        teacher: "Highlight 称呼 (how you address someone) vs. 称号 (an honorary title) vs. 称作 (be called).",
        items: [
          ["公告 / 公开 / 启事 / 口号", "gōnggào / gōngkāi / qǐshì / kǒuhào", "announcement / make public / notice / slogan"],
          ["称号 / 称呼 / 称作 / 命名", "chēnghào / chēnghu / chēngzuò / mìngmíng", "title / address as / be called / name"],
          ["含义 / 符号 / 口头", "hányì / fúhào / kǒutóu", "meaning / symbol / oral, verbal"]
        ]
      },
      {
        kind: "vocab",
        title: "Praise, Hints & Warnings",
        zh: "夸奖、暗示与指责",
        tip: "祝福 (bless / wish well for an occasion) and 祝愿 (express sincere good wishes for the future) are close synonyms.",
        teacher: "Contrast 暗示 (subtle hint) with 提示 (clear prompt/reminder) and 透露 (leak/reveal information).",
        items: [
          ["夸 / 夸奖 / 祝福 / 祝愿", "kuā / kuājiǎng / zhùfú / zhùyuàn", "praise / commend / bless / wish well"],
          ["暗示 / 提示 / 透露 / 实话", "ànshì / tíshì / tòulù / shíhuà", "hint / prompt / reveal / the truth"],
          ["警告 / 指责 / 投诉", "jǐnggào / zhǐzé / tóusù", "warn / criticize, accuse / complain"]
        ]
      },
      {
        kind: "vocab",
        title: "Tone, Gestures & Spoken Interjections",
        zh: "语气、手势与日常表达",
        tip: "算了 (forget it / let it go) is one of the most useful spoken phrases for dropping a minor issue.",
        teacher: "Have students practice natural intonation for 嘿 (hey!), 哇 (wow!), and 声调 (tones).",
        items: [
          ["嘲笑 / 逗 / 认错 / 求", "cháoxiào / dòu / rèncuò / qiú", "mock / tease / admit mistake / beg, request"],
          ["言语 / 声调 / 手势 / 热线", "yányǔ / shēngdiào / shǒushì / rèxiàn", "speech / tone / gesture / hotline"],
          ["嘿 / 哇 / 算了", "hēi / wā / suànle", "hey / wow / forget it"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Notice how communication verbs pair with prepositions like 向, 对, and 跟.",
        teacher: "Ask students to read the third sentence aloud with clear 声调 and natural pacing.",
        items: [
          ["公司公开征求员工意见后，及时听取了大家的反馈，并在公告中作出了答复。", "Gōngsī gōngkāi zhēngqiú yuángōng yìjiàn hòu, jíshí tīngqǔ le dàjiā de fǎnkuì, bìng zài gōnggào zhōng zuòchū le dáfù.", "After publicly soliciting employee opinions, the company promptly listened to everyone's feedback and replied in an announcement."],
          ["当面交谈时，除了言语表达，适当的眼神和手势也能传达真诚的含义。", "Dāngmiàn jiāotán shí, chúle yányǔ biǎodá, shìdàng de yǎnshén hé shǒushì yě néng chuándá zhēnchéng de hányì.", "During face-to-face conversation, besides verbal expression, appropriate eye contact and gestures can also convey sincere meaning."],
          ["不要随意嘲笑或指责别人，多倾听、多夸奖，才能让沟通变得更有温度。", "Búyào suíyì cháoxiào huò zhǐzé biérén, duō qīngtīng, duō kuājiǎng, cái néng ràng gōutōng biànde gèng yǒu wēndù.", "Don't casually mock or criticize others; listening more and praising more makes communication warmer."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Sharing Good News & Advice",
        zh: "情景对话：沟通反馈",
        tip: "Use 透露, 反馈, and 祝愿 in a realistic workplace chat.",
        teacher: "Pairs role-play sharing news about a public announcement or product launch.",
        prompt: ["Your Turn", "我刚得知一个好消息，网上对咱们的……", "Wǒ gāng dézhī yí ge hǎo xiāoxi, wǎngshàng duì zánmen de...", "I just learned some good news—online feedback about our..."],
        items: [
          ["嘿，我刚从客服热线得知，新产品的反馈在论坛上引发热议了！", "Hēi, wǒ gāng cóng kèfú rèxiàn dézhī, xīn chǎnpǐn de fǎnkuì zài lùntán shàng yǐnfā rèyì le!", "Hey, I just learned from the customer hotline that feedback on the new product sparked heated discussion on the forum!", "A"],
          ["哇，真的吗？大家主要是夸奖，还是有投诉或质疑？", "Wā, zhēnde ma? Dàjiā zhǔyào shì kuājiǎng, háishì yǒu tóusù huò zhìyí?", "Wow, really? Are people mostly praising it, or are there complaints or doubts?", "B"],
          ["说实话，大部分网友都赞同咱们的理念，只有少数人希望把使用说明写得更清楚。", "Shuō shíhuà, dàbùfen wǎngyǒu dōu zàntóng zánmen de lǐniàn, zhǐyǒu shǎoshù rén xīwàng bǎ shǐyòng shuōmíng xiě de gèng qīngchu.", "To tell the truth, most netizens agree with our concept; only a few want the instructions written more clearly.", "A"],
          ["那我们明天就公开答复，再做个简短的解说视频，祝愿销量越来越好！", "Nà wǒmen míngtiān jiù gōngkāi dáfù, zài zuò ge jiǎnduǎn de jiěshuō shìpín, zhùyuàn xiāoliàng yuèláiyuè hǎo!", "Then let's publish an open reply tomorrow and make a brief explainer video—here's wishing sales keep rising!", "B"]
        ]
      }
    ]
  },
{
    id: "hsk6-06",
    level: "hsk6",
    no: "06",
    title: "Work, Career & Workplace Operations",
    zh: "职场、工作与办公流程",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Careers & Daily Operations",
        zh: "求职与办公实务",
        tip: "Today's goal: talk fluently about job hunting, workplace roles, and daily office workflows.",
        teacher: "Have students compare their own job duties using 职责, 岗位, and 流程.",
        items: []
      },
      {
        kind: "vocab",
        title: "Careers, Positions & Hiring",
        zh: "求职、职位与招聘",
        tip: "同行 means both 'same profession' (tóngháng) and 'travel together' (tóngxíng).",
        teacher: "Practice distinguishing 求职 (apply for a job) and 录用 (officially hire).",
        items: [
          ["白领 / 职员 / 同行 / 顾问", "báilǐng / zhíyuán / tóngháng / gùwèn", "white-collar / staff / peer / consultant"],
          ["求职 / 招 / 招收 / 录用", "qiúzhí / zhāo / zhāoshōu / lùyòng", "job hunt / recruit / hire / employ"],
          ["从业 / 兼职 / 岗位 / 职位", "cóngyè / jiānzhí / gǎngwèi / zhíwèi", "work in field / part-time / post / position"]
        ]
      },
      {
        kind: "vocab",
        title: "Roles, Duties & Collaboration",
        zh: "职责、人事与协助",
        tip: "助理 is usually an official title (Executive Assistant), while 助手 is a general helper.",
        teacher: "Ask: 你在工作中经常需要协助哪些同事？",
        items: [
          ["职务 / 职责 / 人事 / 劳动力", "zhíwù / zhízé / rénshì / láodònglì", "job duties / responsibility / HR / workforce"],
          ["助理 / 助手 / 辅助 / 协助", "zhùlǐ / zhùshǒu / fǔzhù / xiézhù", "assistant / helper / auxiliary / assist"],
          ["值班 / 打卡 / 薪水 / 机遇", "zhíbān / dǎkǎ / xīnshui / jīyù", "on duty / clock in / salary / opportunity"]
        ]
      },
      {
        kind: "vocab",
        title: "Processes, Documents & Office Tasks",
        zh: "流程、文档与事务",
        tip: "流程 covers overall business workflow, while 工序 refers to manufacturing steps.",
        teacher: "Review office nouns: 文档, 档案, 附件, and 传真.",
        items: [
          ["流程 / 工序 / 步骤 / 进度", "liúchéng / gōngxù / bùzhòu / jìndù", "workflow / work process / step / progress"],
          ["事务 / 事项 / 文档 / 档案", "shìwù / shìxiàng / wéndàng / dàng'àn", "affairs / item / document / archive"],
          ["附件 / 传真 / 印 / 查询", "fùjiàn / chuánzhēn / yìn / cháxún", "attachment / fax / stamp, print / look up"]
        ]
      },
      {
        kind: "vocab",
        title: "Execution, Evaluation & Effort",
        zh: "汇报、考核与实干",
        tip: "下功夫 (xià gōngfu) is a separable verb phrase: 下了很大功夫.",
        teacher: "Contrast 技巧 (skillful technique) with 手法 (method or artistic/tactical approach).",
        items: [
          ["汇报 / 考核 / 修订 / 延期", "huìbào / kǎohé / xiūdìng / yánqī", "report / appraise / revise / postpone"],
          ["备用 / 制 / 种地 / 繁忙", "bèiyòng / zhì / zhòngdì / fánmáng", "backup / manufacture / farm / busy"],
          ["技巧 / 手法 / 出力 / 下功夫", "jìqiǎo / shǒufǎ / chūlì / xià gōngfu", "skill / technique / exert effort / work hard"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students read aloud and identify the workplace collocations.",
        items: [
          ["自从走上新的管理岗位后，她每天工作都非常繁忙，但依然按时向部门汇报项目进度。", "Zìcóng zǒushàng xīn de guǎnlǐ gǎngwèi hòu, tā měitiān gōngzuò dōu fēicháng fánmáng, dàn yīrán ànshí xiàng bùmén huìbào xiàngmù jìndù.", "Since taking on her new management post, she has been swamped daily, yet still reports project progress on time."],
          ["为了顺利通过年底的人事考核，这位年轻职员在提升专业技巧上没少下功夫。", "Wèile shùnlì tōngguò niándǐ de rénshì kǎohé, zhè wèi niánqīng zhíyuán zài tíshēng zhuānyè jìqiǎo shàng méi shǎo xià gōngfu.", "To pass the year-end HR appraisal smoothly, this young staff member put great effort into honing professional skills."],
          ["请各位求职者先仔细阅读招聘流程，并将个人简历作为附件发送到人事部邮箱。", "Qǐng gèwèi qiúzhízhě xiān zǐxì yuèdú zhāopìn liúchéng, bìng jiāng gèrén jiǎnlì zuòwéi fùjiàn fāsòng dào rénshìbù yóuxiāng.", "Applicants, please read the hiring workflow carefully first and send your resume as an attachment to HR."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Onboarding a New Hire",
        zh: "情景对话：新员工入职",
        tip: "Role-play an HR coordinator briefing a newly hired assistant!",
        teacher: "Pairs use 打卡, 岗位, 职责, and 文档.",
        prompt: ["Your Turn", "你好，欢迎加入我们团队！今天我先给你介绍一下……", "Nǐhǎo, huānyíng jiārù wǒmen tuánduì! Jīntiān wǒ xiān gěi nǐ jièshào yíxià...", "Hello, welcome to our team! Today let me first introduce..."],
        items: [
          ["王助理，欢迎正式入职！这是你的工牌，每天早上九点前记得打卡。", "Wáng zhùlǐ, huānyíng zhèngshì rùzhí! Zhè shì nǐ de gōngpái, měitiān zǎoshang jiǔ diǎn qián jìde dǎkǎ.", "Assistant Wang, welcome aboard! Here is your badge—remember to clock in before 9 a.m. daily.", "A"],
          ["谢谢您！我已经把入职档案和相关附件都交给人事部了，接下来我的主要职责是什么？", "Xièxie nín! Wǒ yǐjīng bǎ rùzhí dàng'àn hé xiāngguān fùjiàn dōu jiāo gěi rénshìbù le, jiēxiàlái wǒ de zhǔyào zhízé shì shénme?", "Thank you! I already turned in my onboarding file and attachments to HR—what are my main duties next?", "B"],
          ["你主要协助顾问整理客户文档、查询资料，并跟进各个项目的进度。", "Nǐ zhǔyào xiézhù gùwèn zhěnglǐ kèhù wéndàng, cháxún zīliào, bìng gēnjìn gège xiàngmù de jìndù.", "You will mainly assist the consultant in organizing client documents, looking up data, and tracking project progress.", "A"],
          ["明白！我会尽快熟悉工作流程，多向各位同行前辈学习。", "Míngbai! Wǒ huì jǐnkuài shúxī gōngzuò liúchéng, duō xiàng gèwèi tóngháng qiánbèi xuéxí.", "Understood! I will learn the workflow quickly and learn from experienced peers.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-07",
    level: "hsk6",
    no: "07",
    title: "Leadership, Management & Organization",
    zh: "领导、管理与组织建设",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Strategic Leadership & Governance",
        zh: "管理智慧与团队领导",
        tip: "Today's goal: master formal verbs and nouns for organizational leadership and decision-making.",
        teacher: "Have students brainstorm how a CEO uses 规划, 激励, and 机制 to run a company.",
        items: []
      },
      {
        kind: "vocab",
        title: "Founding, Building & Planning",
        zh: "创办、规划与筹备",
        tip: "创办 focuses on starting a business/school; 创立 emphasizes creating a brand, theory, or system.",
        teacher: "Practice collocations: 打造品牌, 确立目标, 筹备会议.",
        items: [
          ["创办 / 创建 / 创立 / 打造", "chuàngbàn / chuàngjiàn / chuànglì / dǎzào", "found / create / establish / build"],
          ["确立 / 树立 / 策划 / 策略", "quèlì / shùlì / cèhuà / cèlüè", "establish / set up / plan / strategy"],
          ["规划 / 筹备 / 布置 / 承办", "guīhuà / chóubèi / bùzhì / chéngbàn", "plan / prepare / arrange / undertake"]
        ]
      },
      {
        kind: "vocab",
        title: "Hierarchy, Leadership & Authority",
        zh: "高层、指挥与授权",
        tip: "带领 is everyday 'lead a team'; 率领 is more formal ('lead troops/delegation').",
        teacher: "Note that 副 (deputy/vice-) precedes titles: 副总裁, 副主管.",
        items: [
          ["总裁 / 主管 / 上级 / 高层", "zǒngcái / zhǔguǎn / shàngjí / gāocéng", "CEO / supervisor / superior / top leadership"],
          ["副 / 协会 / 团体 / 指挥", "fù / xiéhuì / tuántǐ / zhǐhuī", "deputy / association / group / command"],
          ["主导 / 带领 / 率领 / 率先", "zhǔdǎo / dàilǐng / shuàilǐng / shuàixiān", "lead / guide / command / take the lead"]
        ]
      },
      {
        kind: "vocab",
        title: "Execution, Mobilization & Coordination",
        zh: "推行、分工与协调",
        tip: "调动 can mean 'transfer personnel' OR 'mobilize enthusiasm' (调动积极性).",
        teacher: "Ask: 在大型项目中，各部门如何明确分工并保持协调？",
        items: [
          ["推行 / 发动 / 调动 / 引导", "tuīxíng / fādòng / diàodòng / yǐndǎo", "implement / launch / mobilize / guide"],
          ["分工 / 划分 / 分级 / 协调", "fēngōng / huàfēn / fēnjí / xiétiáo", "divide work / partition / classify / coordinate"],
          ["委托 / 指定 / 配备 / 发放", "wěituō / zhǐdìng / pèibèi / fāfàng", "entrust / designate / equip / distribute"]
        ]
      },
      {
        kind: "vocab",
        title: "Selection, Motivation & Teamwork",
        zh: "选拔、激励与团结",
        tip: "评选 = evaluate and choose; 入选 = be selected into a list/team.",
        teacher: "Highlight 履行职责 (fulfill duties) and 激励机制 (incentive mechanism).",
        items: [
          ["用人 / 选拔 / 评选 / 入选", "yòngrén / xuǎnbá / píngxuǎn / rùxuǎn", "employ talent / select / choose / be selected"],
          ["名额 / 优先 / 激励 / 号召", "míng'é / yōuxiān / jīlì / hàozhào", "quota / priority / motivate / call upon"],
          ["团结 / 主办 / 履行 / 许可", "tuánjié / zhǔbàn / lǚxíng / xǔkě", "unite / host / fulfill / permit"]
        ]
      },
      {
        kind: "vocab",
        title: "Governance, Rules & Compliance",
        zh: "制度、监督与纪律",
        tip: "规范 works as noun ('norm'), adjective ('standardized'), and verb ('to regulate').",
        teacher: "Contrast 监督 (supervise/oversee) with 约束 (restrain/bind).",
        items: [
          ["体系 / 机制 / 规范 / 纪律", "tǐxì / jīzhì / guīfàn / jìlǜ", "system / mechanism / standard / discipline"],
          ["监督 / 维护 / 约束 / 撤回", "jiāndū / wéihù / yuēshù / chèhuí", "supervise / uphold / restrain / withdraw"],
          ["命令 / 指示 / 服 / 服从", "mìnglìng / zhǐshì / fú / fúcóng", "order / instruct / obey / comply"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud and notice the formal four-character verb-object pairs.",
        items: [
          ["总裁在高层会议上强调，公司必须建立更完善的激励机制，才能充分调动员工的积极性。", "Zǒngcái zài gāocéng huìyì shàng qiángdiào, gōngsī bìxū jiànlì gèng wánshàn de jīlì jīzhì, cáinéng chōngfèn diàodòng yuángōng de jījíxìng.", "At the executive meeting, the CEO stressed that the company must build a sounder incentive mechanism to fully motivate staff."],
          ["为了承办这次全国行业协会的年度大会，筹备小组提前三个月就开始规划和协调各项工作。", "Wèile chéngbàn zhè cì quánguó hángyè xiéhuì de niándù dàhuì, chóubèi xiǎozǔ tíqián sān ge yuè jiù kāishǐ guīhuà hé xiétiáo gèxiàng gōngzuò.", "To host the national industry association's annual conference, the prep team began planning and coordinating three months ahead."],
          ["优秀的领导者不仅要善于用人和选拔人才，更要率先遵守团队纪律、维护制度规范。", "Yōuxiù de lǐngdǎozhě bùjǐn yào shànyú yòngrén hé xuǎnbá réncái, gèng yào shuàixiān zūnshǒu tuánduì jìlǜ, wéihù zhìdù guīfàn.", "Outstanding leaders must not only excel at deploying and selecting talent, but also take the lead in upholding discipline and standards."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Launching a New Strategy",
        zh: "情景对话：推进新策略",
        tip: "Role-play an executive and a department director discussing a new rollout!",
        teacher: "Pairs use 推行, 分工, 协调, and 监督.",
        prompt: ["Your Turn", "关于下个季度的新策略，我想听听你的……", "Guānyú xià ge jìdù de xīn cèlüè, wǒ xiǎng tīngting nǐ de...", "Regarding next quarter's new strategy, I'd like to hear your..."],
        items: [
          ["陈主管，总部决定下个月正式推行新的管理体系，你们部门做好筹备了吗？", "Chén zhǔguǎn, zǒngbù juédìng xià ge yuè zhèngshì tuīxíng xīn de guǎnlǐ tǐxì, nǐmen bùmén zuòhǎo chóubèi le ma?", "Director Chen, HQ has decided to roll out the new management system next month—is your team ready?", "A"],
          ["已经准备好了！我昨天带领团队明确了分工，并指定专人负责各小组之间的协调。", "Yǐjīng zhǔnbèi hǎo le! Wǒ zuótiān dàilǐng tuánduì míngquè le fēngōng, bìng zhǐdìng zhuānrén fùzé gè xiǎozǔ zhījiān de xiétiáo.", "We're ready! Yesterday I led the team in clarifying division of labor and appointed leads to coordinate across groups.", "B"],
          ["很好！在推行过程中，一定要注意倾听一线员工的反馈，同时做好进度监督。", "Hěn hǎo! Zài tuīxíng guòchéng zhōng, yídìng yào zhùyì qīngtīng yíxiàn yuángōng de fǎnkuì, tóngshí zuòhǎo jìndù jiāndū.", "Great! During the rollout, be sure to listen to frontline feedback and closely supervise progress.", "A"],
          ["放心吧，王副总裁！我们一定认真履行职责，确保新策略顺利落地。", "Fàngxīn ba, Wáng fù zǒngcái! Wǒmen yídìng rènzhēn lǚxíng zhízé, quèbǎo xīn cèlüè shùnlì luòdì.", "Rest assured, VP Wang! We will diligently fulfill our duties and ensure the new strategy lands smoothly.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-08",
    level: "hsk6",
    no: "08",
    title: "Business, Finance, Trade & Economics",
    zh: "商业、金融与贸易经济",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Markets, Commerce & Capital",
        zh: "经商理财与市场贸易",
        tip: "Today's goal: build rich fluency across manufacturing, retail, banking, and investment.",
        teacher: "Have students group words they use as consumers vs. words used by investors.",
        items: []
      },
      {
        kind: "vocab",
        title: "Commerce, Production & Supply",
        zh: "产业、生产与供应",
        tip: "业 attaches to nouns to name industries: 金融业, 制造业, 零售业.",
        teacher: "Distinguish 厂家 (factory/maker) from 厂商 (manufacturer/vendor).",
        items: [
          ["业 / 集团 / 厂商 / 厂家", "yè / jítuán / chǎngshāng / chǎngjiā", "industry / corporation / company / manufacturer"],
          ["产出 / 产地 / 国产 / 制品", "chǎnchū / chǎndì / guóchǎn / zhìpǐn", "output / origin / domestic / product"],
          ["农产品 / 原材料 / 原料 / 仓库", "nóngchǎnpǐn / yuáncáiliào / yuánliào / cāngkù", "farm goods / raw materials / material / warehouse"],
          ["供给 / 供应 / 现货", "gōngjǐ / gōngyìng / xiànhuò", "supply / provide / spot goods"]
        ]
      },
      {
        kind: "vocab",
        title: "Retail, Trade & Marketing",
        zh: "零售、贸易与营销",
        tip: "性价比 (xìngjiàbǐ) = performance-to-price ratio, one of China's favorite consumer terms!",
        teacher: "Contrast 推销 (push/promote sales) with 畅销 (sell like hotcakes).",
        items: [
          ["经商 / 开设 / 店铺 / 百货", "jīngshāng / kāishè / diànpù / bǎihuò", "do business / open / shop / department store"],
          ["贸易 / 博览会 / 参展 / 商标", "màoyì / bólǎnhuì / cānzhǎn / shāngbiāo", "trade / expo / exhibit / trademark"],
          ["渠道 / 代理 / 推销 / 畅销", "qúdào / dàilǐ / tuīxiāo / chàngxiāo", "channel / represent / promote sales / sell well"],
          ["定制 / 定价 / 性价比", "dìngzhì / dìngjià / xìngjiàbǐ", "customize / set price / value for money"]
        ]
      },
      {
        kind: "vocab",
        title: "Orders, Transactions & Services",
        zh: "订单、交易与售后",
        tip: "补偿 is general compensation/making up a loss; 赔偿 specifically means paying damages.",
        teacher: "Practice real-world phrases: 开发票, 申请退税, 享保修.",
        items: [
          ["采购 / 下单 / 订单 / 成交", "cǎigòu / xiàdān / dìngdān / chéngjiāo", "procure / place order / order / close deal"],
          ["发票 / 账单 / 券 / 实惠", "fāpiào / zhàngdān / quàn / shíhuì", "invoice / bill / coupon / good value"],
          ["保修 / 补偿 / 赔偿", "bǎoxiū / bǔcháng / péicháng", "warranty / compensate / indemnify"],
          ["补贴 / 免税 / 退税", "bǔtiē / miǎnshuì / tuìshuì", "subsidy / tax-free / tax refund"]
        ]
      },
      {
        kind: "vocab",
        title: "Money, Banking & Accounting",
        zh: "货币、银行与财务",
        tip: "款 (kuǎn) is both 'a sum of money' (贷款, 汇款) and a classifier for product models!",
        teacher: "Note the tone difference: 会计 is pronounced kuàijì (not huìjì).",
        items: [
          ["金融 / 财务 / 会计 / 货币", "jīnróng / cáiwù / kuàijì / huòbì", "finance / financial affairs / accountant / currency"],
          ["金钱 / 金子 / 金额 / 款", "jīnqián / jīnzi / jīn'é / kuǎn", "money / gold / amount / sum of money"],
          ["储蓄 / 余额 / 贷款", "chǔxù / yú'é / dàikuǎn", "savings / balance / loan"],
          ["利息 / 汇 / 汇款", "lìxī / huì / huìkuǎn", "interest / remit / wire money"]
        ]
      },
      {
        kind: "vocab",
        title: "Investment, Stocks & Wealth",
        zh: "投资、股市与资产",
        tip: "Careful: 财务 (cáiwù) = finance/accounts, whereas 财物 (cáiwù) = property/valuables!",
        teacher: "Ask: 你认为普通人应该如何理性理财？",
        items: [
          ["投资 / 基金 / 股票 / 股市", "tóuzī / jījīn / gǔpiào / gǔshì", "invest / fund / stock / stock market"],
          ["炒股 / 上市 / 发行 / 理财", "chǎogǔ / shàngshì / fāxíng / lǐcái", "trade stocks / go public / issue / manage wealth"],
          ["资本 / 资产 / 财产", "zīběn / zīchǎn / cáichǎn", "capital / assets / property"],
          ["财物 / 财富 / 富裕", "cáiwù / cáifù / fùyù", "belongings / wealth / wealthy"]
        ]
      },
      {
        kind: "vocab",
        title: "Operations, Revenue & Risk",
        zh: "运营、收支与风险",
        tip: "倒闭 emphasizes shutting down operations; 破产 emphasizes legal bankruptcy.",
        teacher: "Practice: 降低成本, 提高收益, 避免亏损.",
        items: [
          ["运营 / 持有 / 占有 / 收购", "yùnyíng / chíyǒu / zhànyǒu / shōugòu", "operate / hold / possess / acquire"],
          ["收取 / 收益 / 回报 / 支出", "shōuqǔ / shōuyì / huíbào / zhīchū", "collect / profit / return / expenditure"],
          ["分期 / 转让 / 代价", "fēnqī / zhuǎnràng / dàijià", "installment / transfer / cost, price"],
          ["亏损 / 倒闭 / 破产", "kuīsǔn / dǎobì / pòchǎn", "lose money / close down / go bankrupt"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students read aloud and summarize each sentence's economic takeaway.",
        items: [
          ["这款国产智能家电凭借极高的性价比，在国际博览会上一经展出就格外畅销。", "Zhè kuǎn guóchǎn zhìnéng jiādiàn píngjiè jí gāo de xìngjiàbǐ, zài guójì bólǎnhuì shàng yì jīng zhǎnchū jiù géwài chàngxiāo.", "With its outstanding value for money, this domestic smart appliance sold briskly as soon as it debuted at the international expo."],
          ["由于原材料价格上涨加上运营成本过高，那家老牌厂家连续三年亏损，最终无奈破产。", "Yóuyú yuáncáiliào jiàgé shàngzhǎng jiāshàng yùnyíng chéngběn guò gāo, nà jiā lǎopái chǎngjiā liánxù sān nián kuīsǔn, zuìzhōng wúnài pòchǎn.", "Due to rising raw material prices and excessive operating costs, that veteran manufacturer lost money for three straight years and went bankrupt."],
          ["金融专家建议大家合理分配储蓄与投资比例，不要把全部资金盲目投入股市。", "Jīnróng zhuānjiā jiànyì dàjiā hélǐ fēnpèi chǔxù yǔ tóuzī bǐlì, búyào bǎ quánbù zījīn mángmù tóurù gǔshì.", "Financial experts advise balancing savings and investments wisely instead of pouring all capital blindly into the stock market."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Negotiating a Trade Order",
        zh: "情景对话：商务采购洽谈",
        tip: "Role-play a buyer and a supplier negotiating price, invoice, and warranty!",
        teacher: "Pairs use 采购, 现货, 性价比, and 保修.",
        prompt: ["Your Turn", "林总，我们看过贵公司的样品，对这批货……", "Lín zǒng, wǒmen kànguo guì gōngsī de yàngpǐn, duì zhè pī huò...", "Director Lin, we've reviewed your company's samples, and for this batch..."],
        items: [
          ["林总，贵公司的产品性价比很高，我们打算先采购五千件，请问仓库有现货吗？", "Lín zǒng, guì gōngsī de chǎnpǐn xìngjiàbǐ hěn gāo, wǒmen dǎsuàn xiān cǎigòu wǔqiān jiàn, qǐngwèn cāngkù yǒu xiànhuò ma?", "Director Lin, your product offers great value—we plan to buy 5,000 units first. Do you have stock in the warehouse?", "A"],
          ["有的，只要今天下单，我们三天内就能安排发货，并且提供两年免费保修。", "Yǒu de, zhǐyào jīntiān xiàdān, wǒmen sān tiān nèi jiù néng ānpái fāhuò, bìngqiě tígōng liǎng nián miǎnfèi bǎoxiū.", "Yes! If you place the order today, we can ship within three days and provide a two-year free warranty.", "B"],
          ["太好了！另外，这批订单需要开具正式发票，货款可以分两期汇款吗？", "Tài hǎo le! Lìngwài, zhè pī dìngdān xūyào kāijù zhèngshì fāpiào, huòkuǎn kěyǐ fēn liǎng qī huìkuǎn ma?", "Great! Also, we need an official invoice for this order—can we wire the payment in two installments?", "A"],
          ["没问题，我们马上让财务拟定合同，祝咱们合作愉快、顺利成交！", "Méi wèntí, wǒmen mǎshàng ràng cáiwù nǐdìng hétong, zhù zánmen hézuò yúkuài, shùnlì chéngjiāo!", "No problem—we'll have finance draft the contract right away. Here's to a smooth deal and great partnership!", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-09",
    level: "hsk6",
    no: "09",
    title: "Law, Politics, Government & Public Policy",
    zh: "法律、政治与公共政策",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Civic Life, Law & Governance",
        zh: "法治社会与国际视野",
        tip: "Today's goal: discuss public policy, legal regulations, civic rights, and international affairs.",
        teacher: "Have students connect 政策, 保障, and 福利 to real-life public services.",
        items: []
      },
      {
        kind: "vocab",
        title: "State, Officials & Diplomacy",
        zh: "国家、官员与外交",
        tip: "官方 means 'official (government-sanctioned)'; 局 (jú) means 'bureau/office' or 'situation'.",
        teacher: "Review civic vocabulary: 公安, 联合国, 外交.",
        items: [
          ["官方 / 官 / 官员 / 大臣", "guānfāng / guān / guānyuán / dàchén", "official / official / government official / minister"],
          ["总理 / 国王 / 大使 / 联合国", "zǒnglǐ / guówáng / dàshǐ / Liánhéguó", "prime minister / king / ambassador / United Nations"],
          ["外交 / 局 / 州", "wàijiāo / jú / zhōu", "diplomacy / bureau / state, prefecture"],
          ["国旗 / 国歌 / 国情", "guóqí / guógē / guóqíng", "national flag / national anthem / national conditions"]
        ]
      },
      {
        kind: "vocab",
        title: "Politics, Policy & Public Values",
        zh: "政治、政策与公民权利",
        tip: "政策 = government/organizational policy; 保障 = guarantee/protect rights or livelihoods.",
        teacher: "Ask: 政府推出新政策时，怎样才能更好地保障公民的隐私与福利？",
        items: [
          ["民主 / 平等 / 正义 / 和平", "mínzhǔ / píngděng / zhèngyì / hépíng", "democracy / equal / justice / peace"],
          ["公民 / 投票 / 当选", "gōngmín / tóupiào / dāngxuǎn", "citizen / vote / be elected"],
          ["政策 / 治理 / 保障", "zhèngcè / zhìlǐ / bǎozhàng", "policy / govern / guarantee"],
          ["福利 / 公 / 隐私", "fúlì / gōng / yǐnsī", "welfare / public, fair / privacy"]
        ]
      },
      {
        kind: "vocab",
        title: "Law, Enforcement & Justice",
        zh: "法律、秩序与处罚",
        tip: "处罚 is administrative/disciplinary punishment; 惩罚 is broader moral or legal punishment.",
        teacher: "Practice: 严格遵守法规, 严禁违规操作, 追究责任.",
        items: [
          ["法定 / 法规 / 法官 / 秩序", "fǎdìng / fǎguī / fǎguān / zhìxù", "statutory / laws / judge / order"],
          ["公安 / 严禁 / 不许", "gōng'ān / yánjìn / bùxǔ", "public security / strictly prohibit / not allowed"],
          ["违规 / 犯 / 罪", "wéiguī / fàn / zuì", "violate rule / commit crime / crime, guilt"],
          ["惩罚 / 处罚 / 追究", "chéngfá / chǔfá / zhuījiū", "punish / penalize / hold accountable"]
        ]
      },
      {
        kind: "vocab",
        title: "Power, Military & Historical Change",
        zh: "权力、军事与变革",
        tip: "Don't confuse 权力 (power/authority) with 权利 (rights, HSK 5) — same pronunciation quánlì!",
        teacher: "Contrast 撤销 (cancel an order/policy/post) with 撤回 (withdraw a proposal/statement).",
        items: [
          ["权力 / 势力 / 革命 / 解放", "quánlì / shìlì / gémìng / jiěfàng", "authority / power, influence / revolution / liberate"],
          ["军队 / 部队 / 军人", "jūnduì / bùduì / jūnrén", "army / troops / soldier"],
          ["将军 / 士兵 / 兵", "jiāngjūn / shìbīng / bīng", "general / soldier / soldier"],
          ["枪 / 牢 / 撤销", "qiāng / láo / chèxiāo", "gun / prison / abolish, cancel"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students read aloud and note formal legal and diplomatic phrasing.",
        items: [
          ["新出台的法规明确规定，任何机构都严禁收集或泄露公民的个人隐私，违者将被依法追究责任。", "Xīn chūtái de fǎguī míngquè guīdìng, rènhé jīgòu dōu yánjìn shōují huò xièlòu gōngmín de gèrén yǐnsī, wéizhě jiāng bèi yīfǎ zhuījiū zérèn.", "Newly enacted regulations clearly stipulate that all institutions are strictly barred from collecting or leaking citizen privacy, or face legal accountability."],
          ["在联合国大会上，各国大使围绕维护世界和平、促进平等发展等议题展开了深入讨论。", "Zài Liánhéguó dàhuì shàng, gèguó dàshǐ wéirào wéihù shìjiè hépíng, cùjìn píngděng fāzhǎn děng yìtí zhǎnkāi le shēnrù tǎolùn.", "At the UN General Assembly, ambassadors held in-depth discussions on upholding world peace and promoting equal development."],
          ["当地政府根据实际国情制定了更加合理的社会福利政策，有效保障了民众的基本生活。", "Dāngdì zhèngfǔ gēnjù shíjì guóqíng zhìdìng le gèngjiā hélǐ de shèhuì fúlì zhèngcè, yǒuxiào bǎozhàng le mínzhòng de jīběn shēnghuó.", "Local authorities crafted more sensible welfare policies based on national conditions, effectively safeguarding citizens' basic livelihoods."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Discussing a New City Policy",
        zh: "情景对话：公共政策讨论",
        tip: "Role-play two citizens discussing a newly announced traffic and privacy regulation!",
        teacher: "Pairs use 政策, 秩序, 保障, and 严禁.",
        prompt: ["Your Turn", "你看到今天官方发布的最新政策了吗？我觉得……", "Nǐ kàndào jīntiān guānfāng fābù de zuìxīn zhèngcè le ma? Wǒ juéde...", "Did you see the latest policy officially released today? I think..."],
        items: [
          ["你看到今天官方发布的新法规了吗？市中心以后严禁电动车违规穿行了。", "Nǐ kàndào jīntiān guānfāng fābù de xīn fǎguī le ma? Shìzhōngxīn yǐhòu yánjìn diàndòngchē wéiguī chuānxíng le.", "Did you see the new regulation officially issued today? E-bikes are now strictly barred from weaving illegally downtown.", "A"],
          ["看到了！我觉得这项政策很有必要，能更好地维护交通秩序、保障行人安全。", "Kàndào le! Wǒ juéde zhè xiàng zhèngcè hěn yǒu bìyào, néng gènghǎo de wéihù jiāotōng zhìxù, bǎozhàng xíngrén ānquán.", "Yes! I think this policy is very necessary—it better maintains traffic order and protects pedestrian safety.", "B"],
          ["没错，而且听说还会加大处罚力度，让所有人真正把规则牢记在心。", "Méicuò, érqiě tīngshuō hái huì jiādà chǔfá lìdù, ràng suǒyǒu rén zhēnzhèng bǎ guīzé láojì zài xīn.", "Right, and I hear penalties will be toughened so everyone truly keeps the rules in mind.", "A"],
          ["希望执法过程也能做到公平公正，同时注意保护市民的隐私。", "Xīwàng zhífǎ guòchéng yě néng zuòdào gōngpíng gōngzhèng, tóngshí zhùyì bǎohù shìmín de yǐnsī.", "Hopefully enforcement will be fair and just while also protecting citizens' privacy.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-10",
    level: "hsk6",
    no: "10",
    title: "Society, Culture, History & Set Expressions",
    zh: "社会、文化与成语表达",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Heritage, Community & Idioms",
        zh: "文化传承与经典成语",
        tip: "Today's goal: talk richly about Chinese history, folk customs, public welfare, and essential idioms.",
        teacher: "Have students pick two idioms from Slide 5 and weave them into a mini-story.",
        items: []
      },
      {
        kind: "vocab",
        title: "History, Heritage & Landmarks",
        zh: "历史、朝代与文物",
        tip: "古迹 refers to historic sites/monuments; 遗址 refers to archaeological ruins.",
        teacher: "Ask: 你参观过哪些印象深刻的古代遗址或国宝级文物？",
        items: [
          ["朝代 / 皇帝 / 古人 / 祖先", "cháodài / huángdì / gǔrén / zǔxiān", "dynasty / emperor / ancients / ancestors"],
          ["古迹 / 遗址 / 文物 / 国宝", "gǔjì / yízhǐ / wénwù / guóbǎo", "historic site / ruins / cultural relic / national treasure"],
          ["瓷器 / 剑 / 箭", "cíqì / jiàn / jiàn", "porcelain / sword / arrow"],
          ["祖国 / 本土 / 天下", "zǔguó / běntǔ / tiānxià", "motherland / native land / the world"]
        ]
      },
      {
        kind: "vocab",
        title: "Culture, Tradition & Ceremonies",
        zh: "文化、习俗与礼仪",
        tip: "传承 = inherit and pass down to future generations; 相传 = legend/tradition has it.",
        teacher: "Practice talking about New Year traditions using 拜年, 灯笼, and 习俗.",
        items: [
          ["文明 / 遗产 / 传承 / 继承", "wénmíng / yíchǎn / chuánchéng / jìchéng", "civilization / heritage / pass down / inherit"],
          ["相传 / 民间 / 民俗", "xiāngchuán / mínjiān / mínsú", "hand down / folk / folk custom"],
          ["习俗 / 方言 / 灯笼", "xísú / fāngyán / dēnglong", "custom / dialect / lantern"],
          ["典礼 / 仪式 / 拜年", "diǎnlǐ / yíshì / bàinián", "ceremony / rite / New Year visit"]
        ]
      },
      {
        kind: "vocab",
        title: "Beliefs, Etiquette & Social Life",
        zh: "礼数、声望与生活",
        tip: "规矩 means 'rules/customs' as a noun and 'well-behaved/proper' as an adjective.",
        teacher: "Compare 热门 (popular topic/major) with 热点 (current hot-button issue).",
        items: [
          ["规矩 / 场合 / 面子 / 名气", "guīju / chǎnghé / miànzi / míngqi", "rules / occasion / face / fame"],
          ["喜事 / 吉祥 / 神", "xǐshì / jíxiáng / shén", "happy event / auspicious / god, spirit"],
          ["主流 / 潮流 / 热门", "zhǔliú / cháoliú / rèmén", "mainstream / trend / popular"],
          ["热点 / 成语 / 和谐", "rèdiǎn / chéngyǔ / héxié", "hot spot / idiom / harmonious"]
        ]
      },
      {
        kind: "vocab",
        title: "Public Welfare, Society & Demographics",
        zh: "社会、公益与民生",
        tip: "捐款 = donate money specifically; 捐赠 = donate money, books, supplies, or organs.",
        teacher: "Discuss community care using 公益, 养老院, and 贫困.",
        items: [
          ["社 / 公众 / 民众", "shè / gōngzhòng / mínzhòng", "society / the public / populace"],
          ["群众 / 外界 / 移民", "qúnzhòng / wàijiè / yímín", "the masses / outside world / immigrate"],
          ["公益 / 捐款 / 捐赠", "gōngyì / juānkuǎn / juānzèng", "public welfare / donate money / donate"],
          ["贫困 / 养老 / 养老院", "pínkùn / yǎnglǎo / yǎnglǎoyuàn", "poor / elder care / nursing home"]
        ]
      },
      {
        kind: "vocab",
        title: "HSK 6 Idioms & Set Expressions",
        zh: "成语与固定搭配",
        tip: "众所周知 and 至关重要 are super high-frequency connectors in HSK 6 essays!",
        teacher: "Have students drill tone changes in 一帆风顺 (yìfān) and 一模一样 (yìmú).",
        items: [
          ["众所周知 / 至关重要 / 一帆风顺 / 一模一样", "zhòngsuǒzhōuzhī / zhìguān-zhòngyào / yìfān-fēngshùn / yìmú-yíyàng", "well known / crucial / smooth sailing / identical"],
          ["成千上万 / 千家万户 / 家家户户", "chéngqiān-shàngwàn / qiānjiā-wànhù / jiājiāhùhù", "tens of thousands / countless homes / every household"],
          ["人山人海 / 衣食住行 / 方方面面", "rénshān-rénhǎi / yī-shí-zhù-xíng / fāngfāngmiànmiàn", "sea of people / basic necessities / all aspects"],
          ["多才多艺 / 大吃一惊 / 自言自语", "duōcái-duōyì / dàchī-yìjīng / zìyán-zìyǔ", "versatile / greatly surprised / talk to oneself"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud and notice how idioms add rhythm and authority to formal prose.",
        items: [
          ["众所周知，保护历史遗址与珍贵文物，对于传承民族文明和本土文化至关重要。", "Zhòngsuǒzhōuzhī, bǎohù lìshǐ yízhǐ yǔ zhēnguì wénwù, duìyú chuánchéng mínzú wénmíng hé běntǔ wénhuà zhìguān-zhòngyào.", "As everyone knows, protecting historic ruins and precious relics is crucial to passing down civilization and local culture."],
          ["春节期间，家家户户挂起吉祥的红灯笼，庙会上人山人海，充满浓浓的民俗风情。", "Chūnjié qījiān, jiājiāhùhù guàqǐ jíxiáng de hóng dēnglong, miàohuì shàng rénshān-rénhǎi, chōngmǎn nóngnóng de mínsú fēngqíng.", "During Spring Festival, every household hangs auspicious red lanterns, and temple fairs teem with crowds and folk charm."],
          ["这位多才多艺的艺术家不仅名气很大，还长期积极参与公益事业，向贫困地区捐赠了大量资金。", "Zhè wèi duōcái-duōyì de yìshùjiā bùjǐn míngqi hěn dà, hái chángqī jījí cānyù gōngyì shìyè, xiàng pínkùn dìqū juānzèng le dàliàng zījīn.", "This versatile artist is not only renowned, but also actively supports public welfare and has donated generously to poor areas."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Visiting a Cultural Fair",
        zh: "情景对话：非遗文化展",
        tip: "Role-play two friends marveling at folk crafts and New Year traditions at a museum fair!",
        teacher: "Pairs use 遗产, 传承, 人山人海, and 大吃一惊.",
        prompt: ["Your Turn", "今天的传统文化展真热闹，你最感兴趣的是……", "Jīntiān de chuántǒng wénhuà zhǎn zhēn rènào, nǐ zuì gǎn xìngqù de shì...", "Today's traditional culture fair is so lively—what interests you most is..."],
        items: [
          ["今天的民俗文化节真是人山人海！你看那边展出的古代瓷器，做工实在太精妙了。", "Jīntiān de mínsú wénhuàjié zhēnshì rénshān-rénhǎi! Nǐ kàn nàbiān zhǎnchū de gǔdài cíqì, zuògōng shízài tài jīngmiào le.", "Today's folk culture festival is a sea of people! Look at the ancient porcelain over there—the craftsmanship is exquisite.", "A"],
          ["是啊，听说那些烧制手艺是从好几个朝代前相传下来的，至今依然被认真传承着。", "Shì a, tīngshuō nàxiē shāozhì shǒuyì shì cóng hǎojǐ ge cháodài qián xiāngchuán xiàlái de, zhìjīn yīrán bèi rènzhēn chuánchéng zhe.", "Yes, I heard those firing techniques were handed down from several dynasties ago and are still faithfully preserved today.", "B"],
          ["最让我大吃一惊的是，现场还有不少年轻人在用各地的方言表演民间故事。", "Zuì ràng wǒ dàchī-yìjīng de shì, xiànchǎng hái yǒu bùshǎo niánqīngrén zài yòng gèdì de fāngyán biǎoyǎn mínjiān gùshi.", "What amazed me most is seeing so many young people performing folk tales in regional dialects right here.", "A"],
          ["这样既能留住宝贵的文化遗产，也能让传统习俗跟上现代生活的潮流！", "Zhèyàng jì néng liúzhù bǎoguì de wénhuà yíchǎn, yě néng ràng chuántǒng xísú gēnshàng xiàndài shēnghuó de cháoliú!", "That way we both preserve precious cultural heritage and help traditional customs keep up with modern trends!", "B"]
        ]
      }
    ]
  },
{
    id: "hsk6-11",
    level: "hsk6",
    no: "11",
    title: "Education, Research & Academic Study",
    zh: "教育、科研与学术研究",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Academic Life & Inquiry",
        zh: "求学与科研",
        tip: "Today's goal: discuss university coursework, mentorship, and academic research fluently.",
        teacher: "Have students share their favorite 科目 (subject) and whether they preferred 文科 or 理科.",
        items: []
      },
      {
        kind: "vocab",
        title: "Schooling, Courses & Enrollment",
        zh: "学业、课程与招生",
        tip: "必修 (compulsory) vs 选修 (elective); 专科 (associate/specialty) vs 学位 (academic degree).",
        teacher: "Practice: 他在大学就读时选修了不少理科科目。",
        items: [
          ["就读 / 念书 / 升学 / 招生", "jiùdú / niànshū / shēngxué / zhāoshēng", "attend school / study / advance in school / recruit students"],
          ["初等 / 专科 / 学位 / 学员", "chūděng / zhuānkē / xuéwèi / xuéyuán", "elementary / junior college / academic degree / trainee, student"],
          ["科目 / 必修 / 选修 / 科", "kēmù / bìxiū / xuǎnxiū / kē", "subject / compulsory course / elective / field of study"],
          ["文科 / 理科 / 夏令营", "wénkē / lǐkē / xiàlìngyíng", "liberal arts / sciences / summer camp"]
        ]
      },
      {
        kind: "vocab",
        title: "Teaching, Guidance & Study Habits",
        zh: "教学、辅导与治学",
        tip: "补课 makes up a missed class; 补习 is extra tutoring outside regular school.",
        teacher: "Contrast 教训 (serious lesson/scolding) with 传授 (impart knowledge/skills).",
        items: [
          ["导师 / 传授 / 辅导 / 示范", "dǎoshī / chuánshòu / fǔdǎo / shìfàn", "mentor / impart / tutor / demonstrate"],
          ["补课 / 补习 / 抄 / 教训", "bǔkè / bǔxí / chāo / jiàoxùn", "make up class / take extra lessons / copy / lesson, lecture"],
          ["好学 / 入门 / 精通 / 学问", "hàoxué / rùmén / jīngtōng / xuéwen", "eager to learn / get started / master / knowledge"],
          ["钢笔 / 文具 / 音节", "gāngbǐ / wénjù / yīnjié", "fountain pen / stationery / syllable"]
        ]
      },
      {
        kind: "vocab",
        title: "Research, Inquiry & Literature",
        zh: "科研、探索与文献",
        tip: "课题 is a research project/topic; 专题 is a focused special topic.",
        teacher: "Have students trace a research workflow: 搜集文献 -> 研讨课题 -> 考察验证.",
        items: [
          ["课题 / 专题 / 学会 / 研讨", "kètí / zhuāntí / xuéhuì / yántǎo", "research topic / special topic / learned society / discuss"],
          ["探索 / 考察 / 考古 / 验证", "tànsuǒ / kǎochá / kǎogǔ / yànzhèng", "explore / investigate / archaeology / verify"],
          ["定义 / 案例 / 搜集 / 文献", "dìngyì / ànlì / sōují / wénxiàn", "define, definition / case study / collect / literature"],
          ["书籍 / 目录 / 图表", "shūjí / mùlù / túbiǎo", "books / catalog, contents / chart, diagram"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Read once with Pinyin, then cover Pinyin and read at natural speed.",
        teacher: "Ask students to identify the research verbs in each sentence.",
        items: [
          ["为了完成这个研究课题，导师带我们搜集了大量文献，并结合具体案例进行深入研讨。", "Wèile wánchéng zhège yánjiū kètí, dǎoshī dài wǒmen sōují le dàliàng wénxiàn, bìng jiéhé jùtǐ ànlì jìnxíng shēnrù yántǎo.", "To finish this research topic, our mentor led us in gathering literature and discussing concrete cases."],
          ["无论文科还是理科，想要真正精通一门学问，都不能只靠死记硬背，而要不断探索和验证。", "Wúlùn wénkē háishì lǐkē, xiǎngyào zhēnzhèng jīngtōng yì mén xuéwen, dōu bù néng zhǐ kào sǐjì-yìngbèi, ér yào búduàn tànsuǒ hé yànzhèng.", "Whether in humanities or sciences, mastering a field requires continuous exploration and verification, not rote memorization."],
          ["这本入门书籍不仅目录清晰，还附有详细图表，非常适合好学的学员自主学习。", "Zhè běn rùmén shūjí bùjǐn mùlù qīngxī, hái fùyǒu xiángxì túbiǎo, fēicháng shìhé hàoxué de xuéyuán zìzhǔ xuéxí.", "This introductory book has a clear table of contents and detailed charts, ideal for eager self-learners."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Choosing a Research Topic",
        zh: "情景对话：商讨研究课题",
        tip: "Use 导师, 文献, 必修, and 验证 in your role-play!",
        teacher: "Have pairs play an advisor and a grad student planning a thesis.",
        prompt: ["Your Turn", "导师，关于这个专题的文献我已经……", "Dǎoshī, guānyú zhège zhuāntí de wénxiàn wǒ yǐjīng...", "Advisor, regarding the literature for this special topic, I have already..."],
        items: [
          ["老师，这学期我除了必修科目外，还想跟您一起做一个专题研究。", "Lǎoshī, zhè xuéqī wǒ chúle bìxiū kēmù wài, hái xiǎng gēn nín yìqǐ zuò yí ge zhuāntí yánjiū.", "Professor, besides my compulsory courses this term, I'd like to do a special-topic study with you.", "A"],
          ["好啊！你这么好学，可以先去搜集相关文献，再选定一个具体课题。", "Hǎo a! Nǐ zhème hàoxué, kěyǐ xiān qù sōují xiāngguān wénxiàn, zài xuǎndìng yí ge jùtǐ kètí.", "Great! Since you're so eager to learn, start by gathering related literature and choosing a specific topic.", "B"],
          ["我打算先做实地考察，再用图表把数据整理出来，方便进一步验证。", "Wǒ dǎsuàn xiān zuò shídì kǎochá, zài yòng túbiǎo bǎ shùjù zhěnglǐ chūlái, fāngbiàn jìnyíbù yànzhèng.", "I plan to do fieldwork first, then organize data with charts to make further verification easier.", "A"],
          ["思路很清晰！下周学会研讨前，我再给你做一次详细辅导。", "Sīlù hěn qīngxī! Xiàzhōu xuéhuì yántǎo qián, wǒ zài gěi nǐ zuò yí cì xiángxì fǔdǎo.", "Clear plan! Before next week's institute seminar, I'll give you a detailed tutoring session.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-12",
    level: "hsk6",
    no: "12",
    title: "Science, Technology & Innovation",
    zh: "科技、能源与创新",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Tech, Energy & Discovery",
        zh: "科技创新与科学探索",
        tip: "Today's goal: talk accurately about digital tools, physics/chemistry terms, and clean energy.",
        teacher: "Ask students how 人工智能 and 数字化 have changed their daily routines.",
        items: []
      },
      {
        kind: "vocab",
        title: "Digital World, AI & Connectivity",
        zh: "数字、网络与人工智能",
        tip: "流量 means both internet data allowance and traffic/flow rate.",
        teacher: "Contrast 联网 (connect to network) with 链接 (hyperlink/connect).",
        items: [
          ["人工智能 / 数字化 / 高新技术 / 创意", "réngōng zhìnéng / shùzìhuà / gāoxīn-jìshù / chuàngyì", "artificial intelligence / digitize / high-tech / creativity"],
          ["网 / 联网 / 下线 / 浏览器", "wǎng / liánwǎng / xiàxiàn / liúlǎnqì", "network / go online / go offline / browser"],
          ["点击 / 链接 / 流量 / 多媒体", "diǎnjī / liànjiē / liúliàng / duōméitǐ", "click / link / data traffic / multimedia"],
          ["传输 / 存储 / 输出 / 扫描", "chuánshū / cúnchǔ / shūchū / sǎomiáo", "transmit / store / output / scan"]
        ]
      },
      {
        kind: "vocab",
        title: "Hardware, Devices & Engineering",
        zh: "设备、构造与工程",
        tip: "模拟 (simulate) vs 模型 (physical/data model) vs 型号 (product model number).",
        teacher: "Practice: 这台新仪器已经申请了国家专利。",
        items: [
          ["仪器 / 装备 / 机械 / 型号", "yíqì / zhuāngbèi / jīxiè / xínghào", "instrument / equipment / machinery / model number"],
          ["摄像头 / 话筒 / 图像 / 定位", "shèxiàngtóu / huàtǒng / túxiàng / dìngwèi", "camera / microphone / image / locate, position"],
          ["构造 / 模型 / 模拟 / 对接", "gòuzào / móxíng / mónǐ / duìjiē", "construct / model / simulate / dock, link up"],
          ["专利 / 科普 / 原理", "zhuānlì / kēpǔ / yuánlǐ", "patent / science popularization / principle"]
        ]
      },
      {
        kind: "vocab",
        title: "Physics, Chemistry & Matter",
        zh: "物理、化学与物质",
        tip: "Three states of matter: 固体 (solid), 液体 (liquid), 气体 (gas).",
        teacher: "Highlight 常温 (room temperature) and 提取 (extract a substance/data).",
        items: [
          ["物体 / 固体 / 液体 / 气体", "wùtǐ / gùtǐ / yètǐ / qìtǐ", "object / solid / liquid / gas"],
          ["元素 / 金属 / 氧气 / 酒精", "yuánsù / jīnshǔ / yǎngqì / jiǔjīng", "element / metal / oxygen / alcohol"],
          ["合成 / 提取 / 有机 / 常温", "héchéng / tíqǔ / yǒujī / chángwēn", "synthesize / extract / organic / room temperature"],
          ["发光 / 概率 / 基因", "fāguāng / gàilǜ / jīyīn", "emit light / probability / gene"]
        ]
      },
      {
        kind: "vocab",
        title: "Energy, Testing & Space Exploration",
        zh: "能源、检测与太空",
        tip: "监测 (continuous monitoring) vs 检测 (testing/detection) vs 检验 (inspection/verification).",
        teacher: "Discuss why 新能源 like 太阳能 are crucial today.",
        items: [
          ["能源 / 能量 / 新能源 / 太阳能", "néngyuán / néngliàng / xīnnéngyuán / tàiyángnéng", "energy source / energy / new energy / solar energy"],
          ["电力 / 电源 / 发电 / 燃料", "diànlì / diànyuán / fādiàn / ránliào", "electricity / power source / generate power / fuel"],
          ["监测 / 检测 / 检验", "jiāncè / jiǎncè / jiǎnyàn", "monitor / test / inspect"],
          ["进化 / 太空 / 天文", "jìnhuà / tàikōng / tiānwén", "evolve / outer space / astronomy"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Pay attention to technical collocations like 传输数据 and 监测系统.",
        teacher: "Have students summarize each sentence in 10 Chinese characters or fewer.",
        items: [
          ["随着高新技术的不断发展，人工智能和多媒体设备已经深入到日常生活的方方面面。", "Suízhe gāoxīn-jìshù de búduàn fāzhǎn, réngōng zhìnéng hé duōméitǐ shèbèi yǐjīng shēnrù dào rìcháng shēnghuó de fāngfāng-miànmiàn.", "With continuous advances in high-tech, AI and multimedia devices have entered every aspect of daily life."],
          ["为了保障太空任务顺利对接，科研人员利用计算机模型进行了上千次模拟检测。", "Wèile bǎozhàng tàikōng rènwu shùnlì duìjiē, kēyán rényuán lìyòng jìsuànjī móxíng jìnxíng le shàngqiān cì mónǐ jiǎncè.", "To ensure smooth space docking, researchers ran thousands of simulated tests using computer models."],
          ["大力开发太阳能等新能源，不仅可以提供稳定电力，还能大幅减少传统燃料的消耗。", "Dàlì kāifā tàiyángnéng děng xīnnéngyuán, bùjǐn kěyǐ tígōng wěndìng diànlì, hái néng dàfú jiǎnshǎo chuántǒng ránliào de xiāohào.", "Developing solar and other new energy provides stable electricity and sharply cuts traditional fuel consumption."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Testing a New Prototype",
        zh: "情景对话：新设备测试",
        tip: "Use 型号, 专利, 电源, and 监测 in a tech lab role-play!",
        teacher: "Have pairs act out two engineers inspecting a new device.",
        prompt: ["Your Turn", "这台新型号仪器的原理主要是……", "Zhè tái xīn xínghào yíqì de yuánlǐ zhǔyào shì...", "The principle of this new model instrument is mainly..."],
        items: [
          ["这台最新型号的监测仪器已经联网，你可以点击链接查看实时图像。", "Zhè tái zuìxīn xínghào de jiāncè yíqì yǐjīng liánwǎng, nǐ kěyǐ diǎnjī liànjiē chákàn shíshí túxiàng.", "This newest monitoring instrument is online; click the link to view live images.", "A"],
          ["太好了！它的传输速度比以前快多了，存储空间也很大。", "Tài hǎo le! Tā de chuánshū sùdù bǐ yǐqián kuài duō le, cúnchǔ kōngjiān yě hěn dà.", "Awesome! Its transmission speed is much faster than before, and storage is huge.", "B"],
          ["因为我们改进了内部构造，还给电源部分配了太阳能备用装置。", "Yīnwèi wǒmen gǎijìn le nèibù gòuzào, hái gěi diànyuán bùfen pèi le tàiyángnéng bèiyòng zhuāngzhì.", "Because we improved the internal structure and added a solar backup to the power source.", "A"],
          ["真是很有创意的设计！检验合格后就可以正式申请专利了。", "Zhēnshì hěn yǒu chuàngyì de shèjì! Jiǎnyàn hégé hòu jiù kěyǐ zhèngshì shēnqǐng zhuānlì le.", "What a creative design! Once it passes inspection, we can apply for a patent.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-13",
    level: "hsk6",
    no: "13",
    title: "Medicine, Health & The Human Body",
    zh: "医疗、健康与人体",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "The Body, Medicine & Wellness",
        zh: "人体结构、疾病与保健",
        tip: "Today's goal: describe symptoms precisely, name organs and departments, and discuss healthy living.",
        teacher: "Remind students to distinguish 视觉/听觉/味觉 (senses) from 视力 (eyesight).",
        items: []
      },
      {
        kind: "vocab",
        title: "Head, Face & External Body Parts",
        zh: "头部与身体部位",
        tip: "脑袋 is colloquial for head/mind; 颈椎 (cervical spine) is common when talking about desk work!",
        teacher: "Have students point to each part as they read: 眉毛, 嗓子, 颈椎, 肩膀.",
        items: [
          ["脑袋 / 脑子 / 面部 / 眉毛", "nǎodai / nǎozi / miànbù / méimao", "head / brain / face / eyebrow"],
          ["胡子 / 口腔 / 舌头 / 嗓子", "húzi / kǒuqiāng / shétou / sǎngzi", "beard / oral cavity / tongue / throat"],
          ["脖子 / 颈椎 / 肩膀 / 手臂", "bózi / jǐngzhuī / jiānbǎng / shǒubì", "neck / cervical spine / shoulder / arm"],
          ["胸 / 怀 / 骨头", "xiōng / huái / gǔtou", "chest / bosom / bone"],
          ["皮 / 肥 / 一身", "pí / féi / yìshēn", "skin / fat / whole body"]
        ]
      },
      {
        kind: "vocab",
        title: "Internal Organs, Blood & Senses",
        zh: "器官、血液与感官",
        tip: "血压 (blood pressure), 血型 (blood type), 血管 (blood vessel), 血液 (blood).",
        teacher: "Practice: 多看绿色植物有助于保护视力。",
        items: [
          ["心脏 / 肺 / 肝 / 肠", "xīnzàng / fèi / gān / cháng", "heart / lung / liver / intestine"],
          ["神经 / 细胞 / 血管 / 血液", "shénjīng / xìbāo / xuèguǎn / xuèyè", "nerve / cell / blood vessel / blood"],
          ["血型 / 血压 / 遗传 / 免疫", "xuèxíng / xuèyā / yíchuán / miǎnyì", "blood type / blood pressure / inherit / immunity"],
          ["视觉 / 视力 / 听觉 / 味觉", "shìjué / shìlì / tīngjué / wèijué", "vision / eyesight / hearing / taste"],
          ["近视 / 食欲 / 胃口", "jìnshì / shíyù / wèikǒu", "nearsighted / appetite / appetite"]
        ]
      },
      {
        kind: "vocab",
        title: "Symptoms, Discomfort & Injuries",
        zh: "症状、不适与伤痛",
        tip: "Note the tone of 吐 (tù, vomit) vs tǔ (spit), and 晕 (yūn, dizzy/faint) vs yùn (晕车, carsick).",
        teacher: "Role-play a quick checkup using 症状, 发炎, 肿, and 痒.",
        items: [
          ["症状 / 不适 / 疲劳 / 饥饿", "zhèngzhuàng / búshì / píláo / jī'è", "symptom / unwell / tired / hungry"],
          ["发炎 / 炎症 / 肿 / 痒", "fāyán / yánzhèng / zhǒng / yǎng", "become inflamed / inflammation / swell / itchy"],
          ["恶心 / 吐 / 晕 / 晕车", "ěxin / tù / yūn / yùnchē", "nauseous / vomit / dizzy / carsick"],
          ["毒 / 中毒 / 中暑 / 肺炎", "dú / zhòngdú / zhòngshǔ / fèiyán", "poison / be poisoned / heatstroke / pneumonia"],
          ["伤口 / 伤员 / 残疾 / 轮椅", "shāngkǒu / shāngyuán / cánjí / lúnyǐ", "wound / wounded person / disability / wheelchair"]
        ]
      },
      {
        kind: "vocab",
        title: "Diseases, Microbes & Medical Care",
        zh: "疾病、诊疗与医药",
        tip: "患 is a formal verb for contracting an illness; 患者 = patient.",
        teacher: "Contrast hospital departments: 内科 (internal medicine), 外科 (surgery), 儿科 (pediatrics).",
        items: [
          ["病毒 / 细菌 / 感染 / 传染", "bìngdú / xìjūn / gǎnrǎn / chuánrǎn", "virus / bacteria / infect / transmit disease"],
          ["传染病 / 发病 / 患 / 患者", "chuánrǎnbìng / fābìng / huàn / huànzhě", "infectious disease / fall ill / suffer from / patient"],
          ["内科 / 外科 / 儿科 / 急救", "nèikē / wàikē / érkē / jíjiù", "internal medicine / surgery / pediatrics / first aid"],
          ["医药 / 服用 / 消毒", "yīyào / fúyòng / xiāodú", "medicine / take medicine / disinfect"],
          ["防治 / 康复 / 按摩", "fángzhì / kāngfù / ànmó", "prevent & treat / recover / massage"]
        ]
      },
      {
        kind: "vocab",
        title: "Nutrition, Life Cycle & Wellness",
        zh: "营养、生命与保健",
        tip: "身心 (body and mind) + 减压 (relieve stress) = modern holistic wellness!",
        teacher: "Ask: 你平时怎么减压和保健？",
        items: [
          ["蛋白质 / 脂肪 / 维生素 / 肥胖", "dànbáizhì / zhīfáng / wéishēngsù / féipàng", "protein / fat / vitamin / obese"],
          ["发育 / 青春期 / 怀孕 / 强壮", "fāyù / qīngchūnqī / huáiyùn / qiángzhuàng", "grow, develop / adolescence / pregnant / strong, robust"],
          ["保健 / 减压 / 身心", "bǎojiàn / jiǎnyā / shēnxīn", "health care / relieve stress / body & mind"],
          ["活力 / 生命力 / 长寿", "huólì / shēngmìnglì / chángshòu", "vitality / life force / longevity"],
          ["寿命 / 衰老 / 死亡", "shòumìng / shuāilǎo / sǐwáng", "lifespan / age, decline / die"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Focus on natural pacing with longer medical terms like 传染病 and 蛋白质.",
        teacher: "Have students underline all health advice verbs.",
        items: [
          ["为了有效防治传染病，医院不仅要严格消毒，还要提醒患者按时服用医药。", "Wèile yǒuxiào fángzhì chuánrǎnbìng, yīyuàn bùjǐn yào yángé xiāodú, hái yào tíxǐng huànzhě ànshí fúyòng yīyào.", "To effectively prevent and treat infectious diseases, hospitals must disinfect strictly and remind patients to take medicine on time."],
          ["长期低头看电脑容易引起颈椎不适和视力下降，适当按摩和休息有助于缓解疲劳。", "Chángqī dītóu kàn diànnǎo róngyì yǐnqǐ jǐngzhuī búshì hé shìlì xiàjiàng, shìdàng ànmó hé xiūxi yǒuzhùyú huǎnjiě píláo.", "Looking down at computers long-term easily causes neck discomfort and declining eyesight; massage and rest help relieve fatigue."],
          ["均衡摄入蛋白质与维生素，控制过多脂肪，再配合适度锻炼，能让人保持强壮和活力。", "Jūnhéng shèrù dànbáizhì yǔ wéishēngsù, kòngzhì guòduō zhīfáng, zài pèihé shìdù duànliàn, néng ràng rén bǎochí qiángzhuàng hé huólì.", "Balanced intake of protein and vitamins, limiting excess fat, plus moderate exercise keep a person strong and energetic."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: At the Clinic",
        zh: "情景对话：医院就诊",
        tip: "Use 症状, 发炎, 血压, and 康复 in a doctor-patient dialogue!",
        teacher: "Pairs switch roles between doctor and patient.",
        prompt: ["Your Turn", "医生，我这两天感觉有点不适，主要症状是……", "Yīshēng, wǒ zhè liǎng tiān gǎnjué yǒudiǎn búshì, zhǔyào zhèngzhuàng shì...", "Doctor, I've felt unwell the past two days; my main symptoms are..."],
        items: [
          ["大夫，我这两天总觉得嗓子痒、头有点晕，而且也没什么胃口。", "Dàifu, wǒ zhè liǎng tiān zǒng juéde sǎngzi yǎng, tóu yǒudiǎn yūn, érqiě yě méi shénme wèikǒu.", "Doctor, my throat has been itchy for two days, I feel a bit dizzy, and I have no appetite.", "A"],
          ["我先给你量一下血压，再看看口腔是不是有炎症。", "Wǒ xiān gěi nǐ liáng yíxià xuèyā, zài kànkan kǒuqiāng shìbúshì yǒu yánzhèng.", "Let me check your blood pressure first, then see if there's inflammation in your mouth and throat.", "B"],
          ["会不会是天气太热中暑了，还是被病毒感染了？", "Huìbúhuì shì tiānqì tài rè zhòngshǔ le, háishì bèi bìngdú gǎnrǎn le?", "Could it be heatstroke from the hot weather, or a viral infection?", "A"],
          ["别担心，只是轻微发炎。按时服用这些药，多休息几天就能康复。", "Bié dānxīn, zhǐshì qīngwēi fāyán. Ànshí fúyòng zhèxiē yào, duō xiūxi jǐ tiān jiù néng kāngfù.", "Don't worry, it's just mild inflammation. Take this medicine on time and rest a few days to recover.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-14",
    level: "hsk6",
    no: "14",
    title: "Nature, Geography, Weather & Environment",
    zh: "自然、地理、气候与环保",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Earth, Climate & Ecology",
        zh: "自然风光、气象与生态",
        tip: "Today's goal: describe geography, weather extremes, wildlife, and low-carbon environmental efforts.",
        teacher: "Have students name their favorite natural 景观 and discuss local climate.",
        items: []
      },
      {
        kind: "vocab",
        title: "Continents, Poles & Landforms",
        zh: "大洲、极地与地形",
        tip: "Note: 南极洲 (continent of Antarctica) vs 北极 (North Pole).",
        teacher: "Practice comparing landscapes: 高原, 草原, 山峰, 海拔.",
        items: [
          ["北美洲 / 南美洲 / 大洋洲 / 南极洲", "Běiměizhōu / Nánměizhōu / Dàyángzhōu / Nánjízhōu", "North America / South America / Oceania / Antarctica"],
          ["北极 / 两极 / 地域 / 地形", "běijí / liǎngjí / dìyù / dìxíng", "North Pole / two poles / region / terrain"],
          ["地质 / 大地 / 高原 / 草原", "dìzhì / dàdì / gāoyuán / cǎoyuán", "geology / earth / plateau / grassland"],
          ["海拔 / 山峰 / 高峰 / 山顶", "hǎibá / shānfēng / gāofēng / shāndǐng", "altitude / mountain peak / summit / mountaintop"]
        ]
      },
      {
        kind: "vocab",
        title: "Coasts, Water, Terrain & Floods",
        zh: "海岸、水域与地貌",
        tip: "淹 and 淹没 both mean flood/submerge; 淹没 is more formal/written.",
        teacher: "Contrast 海岸 (coastline) with 沿海 (coastal area/zone).",
        items: [
          ["山坡 / 坡 / 沟 / 岛", "shānpō / pō / gōu / dǎo", "mountainside / slope / ditch / island"],
          ["岸 / 海岸 / 两岸 / 沿海", "àn / hǎi'àn / liǎng'àn / yánhǎi", "shore / coast / both shores / coastal"],
          ["海面 / 海域 / 水面 / 水流", "hǎimiàn / hǎiyù / shuǐmiàn / shuǐliú", "sea surface / sea area / water surface / water flow"],
          ["洪水 / 淹 / 淹没 / 泥", "hóngshuǐ / yān / yānmò / ní", "flood / flood, submerge / drown, submerge / mud"],
          ["风光 / 景观 / 景象", "fēngguāng / jǐngguān / jǐngxiàng", "scenery / landscape / scene"]
        ]
      },
      {
        kind: "vocab",
        title: "Weather, Climate & Sky",
        zh: "天气、气候与天象",
        tip: "干燥 (dry air/skin) vs 干旱 (drought/arid climate); 严寒 (severe cold) vs 炎热 (scorching heat).",
        teacher: "Practice: 阵雨过后，天空出现了一道美丽的彩虹。",
        items: [
          ["晴朗 / 潮湿 / 湿度 / 干燥", "qínglǎng / cháoshī / shīdù / gānzào", "sunny / damp / humidity / dry"],
          ["干旱 / 炎热 / 严寒 / 寒冬", "gānhàn / yánrè / yánhán / hándōng", "arid, drought / scorching hot / severe cold / cold winter"],
          ["风力 / 风雨 / 阵雨 / 台风", "fēnglì / fēngyǔ / zhènyǔ / táifēng", "wind force / wind & rain / rain shower / typhoon"],
          ["雷 / 打雷 / 闪电", "léi / dǎléi / shǎndiàn", "thunder / to thunder / lightning"],
          ["彩虹 / 月光 / 月球 / 影子", "cǎihóng / yuèguāng / yuèqiú / yǐngzi", "rainbow / moonlight / moon / shadow"]
        ]
      },
      {
        kind: "vocab",
        title: "Agriculture, Plants & Flora",
        zh: "农耕、作物与植物",
        tip: "结 (jiē) in 结出果实 means 'to bear fruit/results'.",
        teacher: "Cultural note: 梅花 and 兰花 and 菊花 are among the traditional 'Four Gentlemen' plants in Chinese art.",
        items: [
          ["农田 / 田 / 土壤 / 肥沃", "nóngtián / tián / tǔrǎng / féiwò", "farmland / field / soil / fertile"],
          ["播种 / 庄稼 / 水稻 / 小麦", "bōzhǒng / zhuāngjia / shuǐdào / xiǎomài", "sow seeds / crops / rice / wheat"],
          ["结 / 丰收 / 枝 / 木材", "jiē / fēngshōu / zhī / mùcái", "bear fruit / bumper harvest / branch / timber"],
          ["花朵 / 梅花 / 兰花 / 菊花", "huāduǒ / méihuā / lánhuā / júhuā", "flower / plum blossom / orchid / chrysanthemum"]
        ]
      },
      {
        kind: "vocab",
        title: "Animals & Wild Nature",
        zh: "动物与野生自然",
        tip: "野 (wild) appears in 野生 (wild-grown/wildlife) and 野外 (outdoors/in the wild).",
        teacher: "Ask: 你去过野外看野生动物吗？",
        items: [
          ["狮子 / 狼 / 老鼠 / 鲨鱼", "shīzi / láng / lǎoshǔ / shāyú", "lion / wolf / mouse / shark"],
          ["乌龟 / 蜜蜂 / 蚂蚁 / 繁殖", "wūguī / mìfēng / mǎyǐ / fánzhí", "tortoise / bee / ant / reproduce"],
          ["母 / 万物 / 野", "mǔ / wànwù / yě", "female / all living things / wild"],
          ["野生 / 野外 / 天然", "yěshēng / yěwài / tiānrán", "wild / outdoors / natural"]
        ]
      },
      {
        kind: "vocab",
        title: "Minerals, Energy & Ecology",
        zh: "矿产、环保与生态",
        tip: "减少二氧化碳排放 + 节能 + 绿化 = 低碳生活!",
        teacher: "Discuss how cities reduce 污水 and promote 生态 protection.",
        items: [
          ["煤 / 石油 / 天然气 / 化石", "méi / shíyóu / tiānránqì / huàshí", "coal / petroleum / natural gas / fossil"],
          ["铜 / 银 / 生态", "tóng / yín / shēngtài", "copper / silver / ecology"],
          ["绿化 / 节能 / 低碳", "lǜhuà / jiénéng / dītàn", "afforest, green / save energy / low-carbon"],
          ["二氧化碳 / 排放 / 污水", "èryǎnghuàtàn / páifàng / wūshuǐ", "carbon dioxide / emit, discharge / sewage"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Notice how four-character phrases like 肥沃土壤 and 晴朗天气 enrich description.",
        teacher: "Have students read aloud and visualize each scene.",
        items: [
          ["这片草原气候温和、土壤肥沃，春天播种后，秋天总能迎来水稻和小麦的丰收。", "Zhè piàn cǎoyuán qìhòu wēnhé, tǔrǎng féiwò, chūntiān bōzhǒng hòu, qiūtiān zǒng néng yínglái shuǐdào hé xiǎomài de fēngshōu.", "This grassland has a mild climate and fertile soil; after spring sowing, autumn always brings a rich rice and wheat harvest."],
          ["沿海地域夏季常受台风和暴雨影响，如果排水不畅，洪水很容易淹没低洼农田。", "Yánhǎi dìyù xiàjì cháng shòu táifēng hé bàoyǔ yǐngxiǎng, rúguǒ páishuǐ búchàng, hóngshuǐ hěn róngyì yānmò dīwā nóngtián.", "Coastal areas often face typhoons and heavy rain in summer; without good drainage, floods easily submerge low farmland."],
          ["为了保护两极与全球生态，我们应当减少二氧化碳排放，坚持节能低碳的生活方式。", "Wèile bǎohù liǎngjí yǔ quánqiú shēngtài, wǒmen yīngdāng jiǎnshǎo èryǎnghuàtàn páifàng, jiānchí jiénéng dītàn de shēnghuó fāngshì.", "To protect the poles and global ecology, we should cut carbon dioxide emissions and adopt an energy-saving, low-carbon lifestyle."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Eco-Travel & Climate",
        zh: "情景对话：高原风光与环保",
        tip: "Use 海拔, 晴朗, 生态, and 低碳 in your conversation!",
        teacher: "Pairs talk about a memorable outdoor trip.",
        prompt: ["Your Turn", "那里的地形和风光真让人难忘，尤其是……", "Nàlǐ de dìxíng hé fēngguāng zhēn ràng rén nánwàng, yóuqí shì...", "The terrain and scenery there are unforgettable, especially..."],
        items: [
          ["你上次去那座高原考察，那里的天气和地形怎么样？", "Nǐ shàngcì qù nà zuò gāoyuán kǎochá, nàlǐ de tiānqì hé dìxíng zěnmeyàng?", "How were the weather and terrain on your plateau trip last time?", "A"],
          ["海拔虽然高，但白天特别晴朗，还能清楚看到远处的山峰和草原风光。", "Hǎibá suīrán gāo, dàn báitiān tèbié qínglǎng, hái néng qīngchu kàndào yuǎnchù de shānfēng hé cǎoyuán fēngguāng.", "Though the altitude is high, days were super clear, with views of distant mountain peaks and grasslands.", "B"],
          ["那里的野生动物和植被多吗？生态环境保护得怎么样？", "Nàlǐ de yěshēng dòngwù hé zhíbèi duō ma? Shēngtài huánjìng bǎohù de zěnmeyàng?", "Are there many wild animals and plants? How well is the ecology protected?", "A"],
          ["当地一直在推进绿化，限制污水排放，还鼓励游客低碳出行，生态保持得特别好。", "Dāngdì yìzhí zài tuījìn lǜhuà, xiànzhì wūshuǐ páifàng, hái gǔlì yóukè dītàn chūxíng, shēngtài bǎochí de tèbié hǎo.", "Locals have been expanding greenery, limiting sewage, and encouraging low-carbon travel, so the ecology is thriving.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-15",
    level: "hsk6",
    no: "15",
    title: "Cities, Housing, Infrastructure & Travel",
    zh: "城市、建筑、交通与旅行",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Urban Spaces & Journeys",
        zh: "城乡面貌与出行旅游",
        tip: "Today's goal: talk about architecture, urban planning, transit, and international travel.",
        teacher: "Have students contrast living in a 都市 (metropolis) vs a 城镇 or 村庄.",
        items: []
      },
      {
        kind: "vocab",
        title: "Cities, Towns & Housing",
        zh: "城乡、住宅与建筑",
        tip: "楼道 (building stairwell/hallway) vs 走廊 (corridor in a school, hotel, or office).",
        teacher: "Practice: 许多老旧建筑物拆除后正在原地重建。",
        items: [
          ["都市 / 城镇 / 镇 / 村庄", "dūshì / chéngzhèn / zhèn / cūnzhuāng", "metropolis / town / town / village"],
          ["郊外 / 家园 / 住宅 / 房价", "jiāowài / jiāyuán / zhùzhái / fángjià", "suburbs / homeland / residence / housing price"],
          ["隔壁 / 楼道 / 走廊", "gébì / lóudào / zǒuláng", "next door / hallway / corridor"],
          ["墙壁 / 砖 / 水泥", "qiángbì / zhuān / shuǐní", "wall / brick / cement"],
          ["建筑物 / 拆除 / 重建", "jiànzhùwù / chāichú / chóngjiàn", "building / demolish / rebuild"]
        ]
      },
      {
        kind: "vocab",
        title: "Sites, Infrastructure & Public Works",
        zh: "场地、设施与工程",
        tip: "场馆 covers stadiums, exhibition halls, and large public venues; 园林 refers to classical gardens.",
        teacher: "Highlight 管道输送 (pipeline transport) and 照明 (lighting).",
        items: [
          ["工地 / 场地 / 场馆 / 空地", "gōngdì / chǎngdì / chǎngguǎn / kòngdì", "construction site / site / venue, stadium / open ground"],
          ["基地 / 桥梁 / 水库 / 井", "jīdì / qiáoliáng / shuǐkù / jǐng", "base / bridge / reservoir / well"],
          ["管道 / 输送 / 照明", "guǎndào / shūsòng / zhàomíng", "pipeline / convey / lighting"],
          ["通道 / 栏 / 宫", "tōngdào / lán / gōng", "passage / railing / palace"],
          ["塔 / 园林 / 街头", "tǎ / yuánlín / jiētóu", "pagoda, tower / classical garden / street"]
        ]
      },
      {
        kind: "vocab",
        title: "Roads, Vehicles & Transit",
        zh: "道路、车辆与交通",
        tip: "倒车 (dǎochē) = reverse a vehicle (note: dǎo = reverse; in some dialects dǎochē also means transfer).",
        teacher: "Contrast 畅通 (smooth/unimpeded traffic) with 拥挤 (crowded/congested).",
        items: [
          ["人行道 / 路面 / 路况 / 路程", "rénxíngdào / lùmiàn / lùkuàng / lùchéng", "sidewalk / road surface / road conditions / distance"],
          ["畅通 / 拥挤 / 轨道 / 航空", "chàngtōng / yōngjǐ / guǐdào / hángkōng", "unimpeded / crowded / track, rail / aviation"],
          ["机动车 / 客车 / 货车 / 摩托车", "jīdòngchē / kèchē / huòchē / mótuōchē", "motor vehicle / passenger bus / truck / motorcycle"],
          ["轮子 / 刹车 / 倒车", "lúnzi / shāchē / dǎochē", "wheel / brake / reverse a car"],
          ["港口 / 码头 / 运送", "gǎngkǒu / mǎtóu / yùnsòng", "port / dock / transport"]
        ]
      },
      {
        kind: "vocab",
        title: "Ships, Borders & Sightseeing",
        zh: "航运、出入境与旅游",
        tip: "出境 (exit border) ↔ 入境 (enter border); 托运 = check luggage or ship freight.",
        teacher: "Ask: 你出游时更喜欢住酒店还是特色民宿？",
        items: [
          ["船只 / 轮船 / 乘 / 抵达", "chuánzhī / lúnchuán / chéng / dǐdá", "vessels / steamship / ride, board / arrive"],
          ["出境 / 入境 / 托运 / 预定", "chūjìng / rùjìng / tuōyùn / yùdìng", "exit country / enter country / check luggage / reserve"],
          ["出游 / 观光 / 旅程 / 旅途", "chūyóu / guānguāng / lǚchéng / lǚtú", "go on trip / sightsee / journey / trip"],
          ["游人 / 名胜 / 民宿", "yóurén / míngshèng / mínsù", "tourist / scenic spot / homestay"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Notice the contrast between urban infrastructure terms and travel expressions.",
        teacher: "Have students read aloud and point out transport verbs.",
        items: [
          ["新建成的桥梁和地下通道大大改善了都市的路况，让早高峰的交通变得更加畅通。", "Xīn jiànchéng de qiáoliáng hé dìxià tōngdào dàdà gǎishàn le dūshì de lùkuàng, ràng zǎo gāofēng de jiāotōng biànde gèngjiā chàngtōng.", "The newly built bridges and underpasses greatly improved urban road conditions, making rush-hour traffic smoother."],
          ["把那排旧砖房拆除并重建成体育场馆和园林后，附近住宅区的环境明显提升了不少。", "Bǎ nà pái jiù zhuānfáng chāichú bìng chóngjiàn chéng tǐyù chǎngguǎn hé yuánlín hòu, fùjìn zhùzháiqū de huánjìng míngxiǎn tíshēng le bùshǎo.", "After demolishing those old brick houses and rebuilding them into a stadium and gardens, the nearby residential area improved markedly."],
          ["假期里名胜古迹的游人特别多，打算出游的话最好提前预定民宿和机票。", "Jiàqī lǐ míngshèng gǔjì de yóurén tèbié duō, dǎsuàn chūyóu dehuà zuìhǎo tíqián yùdìng mínsù hé jīpiào.", "Scenic spots are packed with tourists during holidays; if you plan to travel, better book homestays and flights early."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Planning a Holiday Trip",
        zh: "情景对话：规划出游行程",
        tip: "Use 预定, 托运, 抵达, and 观光 in your travel dialogue!",
        teacher: "Pairs plan a weekend getaway to a scenic town or coastal city.",
        prompt: ["Your Turn", "我已经预定好了民宿，而且听说那里的路况……", "Wǒ yǐjīng yùdìng hǎo le mínsù, érqiě tīngshuō nàlǐ de lùkuàng...", "I've already booked the homestay, and I heard the road conditions there..."],
        items: [
          ["下周出游的机票和海边民宿你都预定好了吗？", "Xiàzhōu chūyóu de jīpiào hé hǎibiān mínsù nǐ dōu yùdìng hǎo le ma?", "Have you booked the flights and seaside homestay for next week's trip?", "A"],
          ["都订好了！不过行李比较多，明天去机场得先办托运手续。", "Dōu dìng hǎo le! Búguò xíngli bǐjiào duō, míngtiān qù jīchǎng děi xiān bàn tuōyùn shǒuxù.", "All booked! We have quite a bit of luggage though, so we'll need to check bags at the airport tomorrow.", "B"],
          ["没问题，抵达港口后我们可以乘轮船去岛上观光，再去逛逛那座古镇。", "Méi wèntí, dǐdá gǎngkǒu hòu wǒmen kěyǐ chéng lúnchuán qù dǎoshàng guānguāng, zài qù guàngguang nà zuò gǔzhèn.", "No problem. After arriving at the port, we can take a ship to sightsee on the island and visit that old town.", "A"],
          ["太棒了！希望这段旅程路况畅通，游人别太拥挤就好。", "Tài bàng le! Xīwàng zhè duàn lǚchéng lùkuàng chàngtōng, yóurén bié tài yōngjǐ jiù hǎo.", "Awesome! Hopefully the roads are clear and the tourists aren't too crowded on this trip.", "B"]
        ]
      }
    ]
  },
{
    id: "hsk6-16",
    level: "hsk6",
    no: "16",
    title: "Daily Life, Food, Clothing & Home",
    zh: "居家生活、饮食与服饰",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Home, Cuisine & Wardrobe",
        zh: "日常饮食与居家",
        tip: "Today's goal: describe cooking ingredients, festive dishes, outfits, and household essentials naturally.",
        teacher: "Have students share one favorite seasonal food and one must-have home appliance.",
        items: []
      },
      {
        kind: "vocab",
        title: "Kitchen, Condiments & Utensils",
        zh: "厨房调料与器皿",
        tip: "酱 (sauce/paste) forms compounds like 酱油 (soy sauce) and 果酱 (jam); 烫 means both 'to scald' and 'scalding hot'.",
        teacher: "Contrast 饮用水 (drinking water) with 自来水 (tap water), and review 电饭锅.",
        items: [
          ["酱 / 酱油 / 醋 / 辣椒", "jiàng / jiàngyóu / cù / làjiāo", "sauce / soy sauce / vinegar / chili pepper"],
          ["面粉 / 奶粉 / 料 / 饮用水", "miànfěn / nǎifěn / liào / yǐnyòngshuǐ", "flour / milk powder / material / drinking water"],
          ["自来水 / 酒水 / 电饭锅 / 壶", "zìláishuǐ / jiǔshuǐ / diànfànguō / hú", "tap water / alcoholic drinks / rice cooker / pot, kettle"],
          ["叉 / 罐 / 烫", "chā / guàn / tàng", "fork / can, jar / scald, scalding hot"]
        ]
      },
      {
        kind: "vocab",
        title: "Dining, Snacks & Festive Foods",
        zh: "餐饮风味与节令美食",
        tip: "汤圆 (southern, boiled) and 元宵 (northern, rolled) are eaten at Lantern Festival; 粽子 is for Dragon Boat Festival.",
        teacher: "Ask students whether they prefer 清淡 (light/mild) food or spicy dishes.",
        items: [
          ["用餐 / 套餐 / 自助 / 品尝", "yòngcān / tàocān / zìzhù / pǐncháng", "have a meal / set meal / self-service / taste"],
          ["招待 / 宴会 / 可口 / 口感", "zhāodài / yànhuì / kěkǒu / kǒugǎn", "entertain / banquet / tasty / taste, texture"],
          ["清淡 / 粥 / 香肠", "qīngdàn / zhōu / xiāngcháng", "light, mild / porridge / sausage"],
          ["花生 / 薯片 / 糖果", "huāshēng / shǔpiàn / tángguǒ", "peanut / potato chip / candy"],
          ["汤圆 / 元宵 / 粽子", "tāngyuán / yuánxiāo / zòngzi", "Tangyuan dumplings / Yuanxiao dumplings / sticky rice dumpling"]
        ]
      },
      {
        kind: "vocab",
        title: "Clothing, Fabrics & Fashion",
        zh: "服饰面料与潮流",
        tip: "搭配 works for both outfits ('match clothes') and food ('pair flavors').",
        teacher: "Practice: 这件新款羽绒服不仅款式时尚，而且特别保暖。",
        items: [
          ["羽绒服 / 背心 / 内衣 / 袖子", "yǔróngfú / bèixīn / nèiyī / xiùzi", "down jacket / vest / underwear / sleeve"],
          ["棉 / 布 / 针 / 保暖", "mián / bù / zhēn / bǎonuǎn", "cotton / cloth / needle / keep warm"],
          ["时尚 / 款式 / 新款 / 搭配", "shíshàng / kuǎnshì / xīnkuǎn / dāpèi", "fashion / style / new style / match, pair"]
        ]
      },
      {
        kind: "vocab",
        title: "Beauty, Jewelry & Home Routine",
        zh: "美妆首饰与居家日常",
        tip: "粉 means both 'powder' (makeup/flour) and 'pink'; 家常 often describes home-style cooking (家常菜).",
        teacher: "Have students name three accessories using 项链, 耳环, and 戒指.",
        items: [
          ["化妆 / 香水 / 粉 / 项链", "huàzhuāng / xiāngshuǐ / fěn / xiàngliàn", "put on makeup / perfume / powder, pink / necklace"],
          ["耳环 / 戒指 / 珍珠", "ěrhuán / jièzhi / zhēnzhū", "earring / ring / pearl"],
          ["珠宝 / 家常 / 家居", "zhūbǎo / jiācháng / jiājū", "jewelry, gems / daily life / household, home"],
          ["洗漱 / 歇 / 枕头", "xǐshù / xiē / zhěntou", "wash up / rest / pillow"]
        ]
      },
      {
        kind: "vocab",
        title: "Home Utilities & Household Items",
        zh: "家居设施与日用杂物",
        tip: "开关 is a noun ('light switch') and a verb ('open and close'); 通风 means 'to ventilate'.",
        teacher: "Discuss basic home safety with 插座, 开关, 热水器, and 火柴.",
        items: [
          ["浴室 / 窗口 / 通风 / 暖气", "yùshì / chuāngkǒu / tōngfēng / nuǎnqì", "bathroom / window / ventilate / heater"],
          ["热水器 / 插座 / 开关 / 灰尘", "rèshuǐqì / chāzuò / kāiguān / huīchén", "water heater / socket, outlet / switch / dust"],
          ["气味 / 火柴 / 胶带", "qìwèi / huǒchái / jiāodài", "smell, odor / match / adhesive tape"],
          ["胶水 / 棍 / 卡片", "jiāoshuǐ / gùn / kǎpiàn", "glue / stick, rod / card"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students read aloud with natural pacing and identify the festive and household nouns.",
        items: [
          ["冬天的早晨虽然很冷，但家里开着暖气，喝上一碗热乎乎的清淡白粥，让人觉得格外保暖舒心。", "Dōngtiān de zǎochen suīrán hěn lěng, dàn jiālǐ kāizhe nuǎnqì, hēshang yì wǎn rèhūhū de qīngdàn báizhōu, ràng rén juéde géwài bǎonuǎn shūxīn.", "Though winter mornings are cold, with the heater on at home, having a warm bowl of light porridge feels extra cozy."],
          ["为了办好这次家庭宴会，妈妈不仅用酱油和醋精心调味，还准备了口感极佳的汤圆来招待大家。", "Wèile bànhǎo zhè cì jiātíng yànhuì, māma bùjǐn yòng jiàngyóu hé cù jīngxīn tiáowèi, hái zhǔnbèi le kǒugǎn jíjiā de tāngyuán lái zhāodài dàjiā.", "To host this family banquet well, Mom seasoned carefully with soy sauce and vinegar and prepared tasty Tangyuan for everyone."],
          ["每天早上洗漱完毕后，她都会打开窗口给房间通风，再选一套时尚的衣服和珍珠项链搭配好才出门。", "Měitiān zǎoshang xǐshù wánbì hòu, tā dōu huì dǎkāi chuāngkǒu gěi fángjiān tōngfēng, zài xuǎn yí tào shíshàng de yīfu hé zhēnzhū xiàngliàn dāpèihǎo cái chūmén.", "Each morning after washing up, she opens the window to ventilate the room, then pairs a stylish outfit with a pearl necklace before heading out."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Preparing for a Dinner",
        zh: "情景对话：筹备家庭聚餐",
        tip: "Use 品尝, 口感, 搭配, and 招待 in your own dinner-party role-play!",
        teacher: "Pairs plan a weekend meal and outfit using at least 5 words from this deck.",
        prompt: ["Your Turn", "今晚的宴会你打算准备什么家常菜来招待客人？", "Jīnwǎn de yànhuì nǐ dǎsuàn zhǔnbèi shénme jiāchángcài lái zhāodài kèrén?", "What home-style dishes do you plan to prepare to entertain guests tonight?"],
        items: [
          ["晚上朋友来家里吃饭，我用新买的电饭锅煮了粥，还准备了几个清淡的家常菜。", "Wǎnshang péngyou lái jiālǐ chīfàn, wǒ yòng xīn mǎi de diànfànguō zhǔ le zhōu, hái zhǔnbèi le jǐ ge qīngdàn de jiāchángcài.", "Friends are coming for dinner tonight—I cooked porridge in the new rice cooker and made a few light home-style dishes.", "A"],
          ["听起来很不错！需要我带点酒水或者饭后品尝的糖果和薯片吗？", "Tīngqǐlái hěn búcuò! Xūyào wǒ dài diǎn jiǔshuǐ huòzhě fànhòu pǐncháng de tángguǒ hé shǔpiàn ma?", "Sounds great! Should I bring some drinks, or candy and chips to taste after dinner?", "B"],
          ["不用太客气，不过带几包花生来下茶倒挺好，顺便帮我尝尝新调料的口感。", "Búyòng tài kèqi, búguò dài jǐ bāo huāshēng lái xiàchá dào tǐng hǎo, shùnbiàn bāng wǒ chángchang xīn tiáoliào de kǒugǎn.", "No need to be too polite, though bringing peanuts for tea would be nice—and help me taste the new seasoning.", "A"],
          ["没问题！我刚开窗给客厅通风，这就去换件新款毛衣搭配那条珍珠项链。", "Méiwèntí! Wǒ gāng kāichuāng gěi kètīng tōngfēng, zhè jiù qù huàn jiàn xīnkuǎn máoyī dāpèi nà tiáo zhēnzhū xiàngliàn.", "No problem! I just opened the window to air out the living room; now I'll change into a new sweater to match that pearl necklace.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-17",
    level: "hsk6",
    no: "17",
    title: "Arts, Media, Literature & Entertainment",
    zh: "文学艺术、传媒与演艺",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Culture, Press & the Stage",
        zh: "文艺创作与影视传媒",
        tip: "Today's goal: discuss books, journalism, visual arts, music, and film or stage productions fluently.",
        teacher: "Warm up by asking students to name a favorite novel, film genre, or musical instrument.",
        items: []
      },
      {
        kind: "vocab",
        title: "Literature, Genres & Editing",
        zh: "文学体裁与编写",
        tip: "改编 means 'to adapt' (e.g. a novel into a film); 剧本 is a script or screenplay.",
        teacher: "Contrast 悲剧 (tragedy) with 喜剧 (comedy), and 诗词 with 散文.",
        items: [
          ["文艺 / 著作 / 散文 / 童话", "wényì / zhùzuò / sǎnwén / tónghuà", "literature & art / work, writing / prose / fairy tale"],
          ["诗词 / 诗歌 / 剧本 / 科幻", "shīcí / shīgē / jùběn / kēhuàn", "poetry / poems / script / science fiction"],
          ["悲剧 / 喜剧 / 题材 / 情节", "bēijù / xǐjù / tícái / qíngjié", "tragedy / comedy / theme / plot"],
          ["编写 / 编辑 / 编 / 改编", "biānxiě / biānjí / biān / gǎibiān", "write / edit, editor / weave, compile / adapt"]
        ]
      },
      {
        kind: "vocab",
        title: "Press, Publishing & Broadcasting",
        zh: "报刊出版与媒体传播",
        tip: "版 can be a noun ('edition') or a classifier ('one edition of a newspaper'); 卷 and 章 are classifiers for volumes and chapters.",
        teacher: "Practice: 这部著作的最新版本共分三卷，刚刚由报社编辑出版。",
        items: [
          ["报刊 / 报社 / 新媒体 / 频道", "bàokān / bàoshè / xīnméitǐ / píndào", "newspapers & magazines / newspaper office / new media / channel"],
          ["稿件 / 稿子 / 版 / 版本", "gǎojiàn / gǎozi / bǎn / bǎnběn", "manuscript / draft / edition / version"],
          ["卷 / 章 / 访谈 / 播", "juàn / zhāng / fǎngtán / bō", "volume / chapter / interview / broadcast"]
        ]
      },
      {
        kind: "vocab",
        title: "Visual Arts, Design & Aesthetics",
        zh: "书画造型与审美鉴赏",
        tip: "塑造 means 'to sculpt/mold' physically or 'to portray' a character in literature or film.",
        teacher: "Highlight 审美 (aesthetic appreciation) and 技艺 (artistry/craftsmanship).",
        items: [
          ["书画 / 绘画 / 漫画 / 动漫", "shūhuà / huìhuà / mànhuà / dòngmàn", "calligraphy & painting / draw, paint / comic / animation"],
          ["图案 / 造型 / 塑造 / 技艺", "tú'àn / zàoxíng / sùzào / jìyì", "pattern, design / styling / shape, portray / artistry"],
          ["古典 / 审美 / 观赏", "gǔdiǎn / shěnměi / guānshǎng", "classical / appreciate beauty / view, admire"]
        ]
      },
      {
        kind: "vocab",
        title: "Music, Opera & Stagecraft",
        zh: "音乐曲艺与舞台演出",
        tip: "场景 is a specific scene setting; 场面 emphasizes the spectacle or scale of a scene; 场次 counts showings or sessions.",
        teacher: "Explain 相声 (traditional comedic crosstalk) and 戏曲 (traditional Chinese opera).",
        items: [
          ["乐器 / 乐曲 / 曲 / 节奏", "yuèqì / yuèqǔ / qǔ / jiézòu", "musical instrument / composition / song, tune / rhythm"],
          ["民歌 / 歌唱 / 演奏 / 戏曲", "míngē / gēchàng / yǎnzòu / xìqǔ", "folk song / sing / perform music / traditional opera"],
          ["相声 / 排练 / 上台 / 出场", "xiàngsheng / páiliàn / shàngtái / chūchǎng", "crosstalk / rehearse / take the stage / appear on stage"],
          ["场次 / 场景 / 场面", "chǎngcì / chǎngjǐng / chǎngmiàn", "sessions, showings / scene / spectacle, scene"]
        ]
      },
      {
        kind: "vocab",
        title: "Film, Streaming & Performers",
        zh: "影视录制与台前幕后",
        tip: "主角 (leading role) is read zhǔjué (not zhǔjiǎo!); 主播 means both 'to host a livestream' and 'anchor/streamer'.",
        teacher: "Check pronunciation of 主角 (zhǔjué) and 模特儿 (mótèr).",
        items: [
          ["摄像 / 录像 / 录制 / 镜头", "shèxiàng / lùxiàng / lùzhì / jìngtóu", "film, videotape / video recording / record / lens, camera shot"],
          ["麦克风 / 字幕 / 主播", "màikèfēng / zìmù / zhǔbō", "microphone / subtitles / live streamer"],
          ["扮演 / 主角 / 主演", "bànyǎn / zhǔjué / zhǔyǎn", "play the role of / leading role / star in"],
          ["偶像 / 艺人 / 模特儿", "ǒuxiàng / yìrén / mótèr", "idol / artist, performer / model"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud smoothly and notice how 改编, 塑造, and 场景 connect in film reviews.",
        items: [
          ["这部科幻电影改编自一部经典著作，不仅情节紧凑、节奏明快，主角的塑造也十分感人。", "Zhè bù kēhuàn diànyǐng gǎibiān zì yí bù jīngdiǎn zhùzuò, bùjǐn qíngjié jǐncòu, jiézòu míngkuài, zhǔjué de sùzào yě shífēn gǎnrén.", "This sci-fi film is adapted from a classic work; not only are the plot tight and pacing brisk, the portrayal of the lead is deeply moving."],
          ["为了呈现出最好的舞台场面，艺人们连续几周加紧排练，连民歌的演奏和灯光镜头都反复打磨。", "Wèile chéngxiàn chū zuì hǎo de wǔtái chǎngmiàn, yìrénmen liánxù jǐ zhōu jiājǐn páiliàn, lián míngē de yǎnzòu hé dēngguāng jìngtóu dōu fǎnfù dǎmó.", "To present the best stage spectacle, the performers rehearsed intensively for weeks, refining even the folk music and lighting shots."],
          ["随着新媒体的发展，许多青年主播开始在节目中访谈古典书画名家，帮助大众提升审美水平。", "Suízhe xīnméitǐ de fāzhǎn, xǔduō qīngnián zhǔbō kāishǐ zài jiémù zhōng fǎngtán gǔdiǎn shūhuà míngjiā, bāngzhù dàzhòng tíshēng shěnměi shuǐpíng.", "With the rise of new media, many young hosts interview classical calligraphy and painting masters, helping the public elevate their aesthetic taste."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Behind the Scenes",
        zh: "情景对话：新剧彩排",
        tip: "Role-play an editor and a director discussing a script adaptation!",
        teacher: "Pairs use 剧本, 改编, 排练, and 镜头.",
        prompt: ["Your Turn", "你对这次剧本改编和演员的排练满意吗？", "Nǐ duì zhè cì jùběn gǎibiān hé yǎnyuán de páiliàn mǎnyì ma?", "Are you satisfied with this script adaptation and the actors' rehearsal?"],
        items: [
          ["我刚看了最新版本的剧本，故事题材很新颖，喜剧和悲剧的节奏把握得也很好。", "Wǒ gāng kàn le zuìxīn bǎnběn de jùběn, gùshi tícái hěn xīnyǐng, xǐjù hé bēijù de jiézòu bǎwò de yě hěn hǎo.", "I just read the latest script version—the theme is fresh, and the pacing of comedy and tragedy is well balanced.", "A"],
          ["谢谢！不过昨晚排练时，我觉得第三章开头的那个场景还可以再调整一下。", "Xièxie! Búguò zuówǎn páiliàn shí, wǒ juéde dì-sān zhāng kāitóu de nàge chǎngjǐng hái kěyǐ zài tiáozhěng yíxià.", "Thanks! Yet during last night's rehearsal, I felt the scene at the start of chapter three could still be adjusted.", "B"],
          ["对，主角出场时的镜头可以拉近一点，再配上一首古典乐曲，氛围会更浓。", "Duì, zhǔjué chūchǎng shí de jìngtóu kěyǐ lājìn yìdiǎn, zài pèishang yì shǒu gǔdiǎn yuèqǔ, fēnwéi huì gèng nóng.", "Right, the camera shot when the lead enters can zoom in, paired with a classical piece for richer atmosphere.", "A"],
          ["好主意！等今晚录制完成后，我们就加上字幕在新媒体频道播出来。", "Hǎo zhǔyì! Děng jīnwǎn lùzhì wánchéng hòu, wǒmen jiù jiāshang zìmù zài xīnméitǐ píndào bōchūlai.", "Great idea! Once recording finishes tonight, we'll add subtitles and broadcast it on the new media channel.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-18",
    level: "hsk6",
    no: "18",
    title: "Sports, Competition & Recreation",
    zh: "体育竞技与休闲娱乐",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Athletics, Medals & Leisure",
        zh: "竞技体育与休闲",
        tip: "Today's goal: talk accurately about Olympic events, rankings, board games, and leisure hobbies.",
        teacher: "Ask students which sports they enjoy watching vs. playing in their free time.",
        items: []
      },
      {
        kind: "vocab",
        title: "Sports & Athletic Events",
        zh: "体育项目与赛事",
        tip: "田径 covers both track (running) and field (jumping/throwing) events; 俱乐部 is a phonetic loan from 'club'.",
        teacher: "Have students group these into water, winter, ball, and track events.",
        items: [
          ["田径 / 体操 / 跳水 / 射击", "tiánjìng / tǐcāo / tiàoshuǐ / shèjī", "track & field / gymnastics / diving / shooting"],
          ["滑冰 / 滑雪 / 棒球 / 台球", "huábīng / huáxuě / bàngqiú / táiqiú", "skate / ski / baseball / billiards"],
          ["赛事 / 竞赛 / 俱乐部", "sàishì / jìngsài / jùlèbù", "competition event / compete / club"]
        ]
      },
      {
        kind: "vocab",
        title: "Medals, Rankings & Results",
        zh: "奖牌名次与胜负",
        tip: "1st = 冠军 (HSK 5), 2nd = 亚军 (runner-up), 3rd = 季军 (third place)! Notice 金牌 / 银牌 / 铜牌.",
        teacher: "Contrast 击败 (defeat an opponent) with 淘汰 (eliminate from a tournament).",
        items: [
          ["金牌 / 银牌 / 铜牌 / 奖牌", "jīnpái / yínpái / tóngpái / jiǎngpái", "gold medal / silver medal / bronze medal / medal"],
          ["亚军 / 季军 / 排名", "yàjūn / jìjūn / páimíng", "runner-up / third place / rank"],
          ["击败 / 淘汰 / 奖品", "jībài / táotài / jiǎngpǐn", "defeat / eliminate / prize"]
        ]
      },
      {
        kind: "vocab",
        title: "Board Games, Lotteries & Hobbies",
        zh: "棋类活动与休闲抽奖",
        tip: "中 in 中奖 is read zhòng (4th tone, 'to hit/win'), not zhōng!",
        teacher: "Explain the difference between 围棋 (Go) and 象棋 (Chinese chess).",
        items: [
          ["围棋 / 象棋 / 棋子", "wéiqí / xiàngqí / qízǐ", "Go / Chinese chess / chess piece"],
          ["钓鱼 / 收藏 / 空闲", "diàoyú / shōucáng / kòngxián", "fish / collect / leisure, free time"],
          ["彩票 / 抽奖 / 中奖", "cǎipiào / chōujiǎng / zhòngjiǎng", "lottery ticket / lucky draw / win a prize"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Focus on tone accuracy for 亚军, 季军, 淘汰, and 中奖 (zhòngjiǎng).",
        items: [
          ["在今年的田径和跳水赛事中，中国选手凭借出色发挥夺得多枚金牌，最终排名总榜前列。", "Zài jīnnián de tiánjìng hé tiàoshuǐ sàishì zhōng, Zhōngguó xuǎnshǒu píngjiè chūsè fāhuī duóde duō méi jīnpái, zuìzhōng páimíng zǒngbǎng qiánliè.", "In this year's track-and-field and diving events, Chinese athletes won multiple gold medals and ranked near the top overall."],
          ["尽管在半决赛中被对手击败遗憾淘汰，这位年轻的体操运动员依然凭借坚韧的表现赢得了铜牌。", "Jǐnguǎn zài bànjuésài zhōng bèi duìshǒu jībài yíhàn táotài, zhè wèi niánqīng de tǐcāo yùndòngyuán yīrán píngjiè jiānrèn de biǎoxiàn yíngdé le tóngpái.", "Although defeated and eliminated in the semifinals, this young gymnast still earned a bronze medal through gritty performance."],
          ["一到周末空闲时间，爷爷要么去河边钓鱼，要么去社区俱乐部和老友下几盘象棋或围棋。", "Yí dào zhōumò kòngxián shíjiān, yéye yàome qù hébiān diàoyú, yàome qù shèqū jùlèbù hé lǎoyǒu xià jǐ pán xiàngqí huò wéiqí.", "Whenever weekend free time arrives, Grandpa either goes fishing by the river or plays Chinese chess or Go with old friends at the club."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Weekend Sports & Hobbies",
        zh: "情景对话：赛后闲聊",
        tip: "Role-play two club members talking about a match and a lucky draw!",
        teacher: "Pairs practice using 排名, 亚军, 淘汰, and 中奖.",
        prompt: ["Your Turn", "你周末去体育俱乐部参加比赛了吗？排名怎么样？", "Nǐ zhōumò qù tǐyù jùlèbù cānjiā bǐsài le ma? Páimíng zěnmeyàng?", "Did you go to the sports club match over the weekend? How did you rank?"],
        items: [
          ["参加了！我在台球竞赛中一路过关，可惜决赛还是被去年冠军击败，只拿了亚军。", "Cānjiā le! Wǒ zài táiqiú jìngsài zhōng yílù guòguān, kěxī juésài háishi bèi qùnián guànjūn jībài, zhǐ ná le yàjūn.", "I did! I advanced all the way in the billiards contest, though unfortunately I was beaten by last year's champion and got runner-up.", "A"],
          ["能拿到银牌已经很厉害了！那你听说现场还有幸运抽奖活动吗？", "Néng nádào yínpái yǐjīng hěn lìhai le! Nà nǐ tīngshuō xiànchǎng hái yǒu xìngyùn chōujiǎng huódòng ma?", "Winning silver is already awesome! Did you hear there was also a lucky draw on site?", "B"],
          ["听说了！我本来以为自己没希望，没想到最后居然中奖了，奖品是一套精美的象棋棋子。", "Tīngshuō le! Wǒ běnlái yǐwéi zìjǐ méi xīwàng, méi xiǎngdào zuìhòu jūrán zhòngjiǎng le, jiǎngpǐn shì yí tào jīngměi de xiàngqí qízǐ.", "I heard! I thought I had no chance, yet I actually won a prize—an exquisite set of Chinese chess pieces.", "A"],
          ["运气真棒！等你哪天有空闲，咱们找个地方一边喝茶一边切磋几盘，顺便聊聊你的收藏。", "Yùnqì zhēn bàng! Děng nǐ nǎtiān yǒu kòngxián, zánmen zhǎo ge dìfang yìbiān hēchá yìbiān qiēcuō jǐ pán, shùnbiàn liáoliao nǐ de shōucáng.", "What luck! Whenever you have free time, let's find a spot to drink tea, play a few games, and chat about your collection.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-19",
    level: "hsk6",
    no: "19",
    title: "Physical Actions & Movement",
    zh: "身体动作与位移",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Motion, Posture & Handling",
        zh: "行走姿态与动作控制",
        tip: "Today's goal: master precise HSK 6 action verbs for movement, body posture, placing, blocking, and flowing.",
        teacher: "Use TPR (Total Physical Response) or quick gestures to act out verbs like 蹲, 跪, 端, 撑, and 拐弯.",
        items: []
      },
      {
        kind: "vocab",
        title: "Running, Turning & Path Movement",
        zh: "行进转向与轨迹",
        tip: "拐 means 'to turn' or 'to limp'; 跟踪 means 'to tail/track someone' (stronger than 跟随 'to follow').",
        teacher: "Contrast 穿过 (pass through) with 渡 (cross a river/ferry).",
        items: [
          ["奔跑 / 穿过 / 闯 / 渡", "bēnpǎo / chuānguò / chuǎng / dù", "run / pass through / rush, break in / cross a river"],
          ["跟随 / 跟踪 / 拐 / 拐弯", "gēnsuí / gēnzōng / guǎi / guǎiwān", "follow / track, tail / turn, limp / turn a corner"],
          ["后退 / 回头 / 滑行", "hòutuì / huítóu / huáxíng", "retreat / turn around / glide, slide"],
          ["划 / 脚印 / 落地", "huà / jiǎoyìn / luòdì", "row, paddle / footprint / land"]
        ]
      },
      {
        kind: "vocab",
        title: "Posture, Balance & Waiting",
        zh: "姿态停立与承托",
        tip: "端 means holding something flat with both hands (like a bowl or tray); 顶 can mean 'top', 'carry on the head', or a measure word for hats.",
        teacher: "Have students demonstrate 立, 蹲, 跪, and 撑.",
        items: [
          ["立 / 蹲 / 跪 / 踩", "lì / dūn / guì / cǎi", "stand / squat / kneel / step on"],
          ["跌 / 撑 / 顶 / 端", "diē / chēng / dǐng / duān", "fall / prop up / carry on head / hold, carry"],
          ["吊 / 浮 / 待 / 举动", "diào / fú / dài / jǔdòng", "hang, suspend / float / stay, wait / action, move"]
        ]
      },
      {
        kind: "vocab",
        title: "Placing, Storing & Handling",
        zh: "摆放储存与收放",
        tip: "盛 (chéng) means 'to hold/ladle' (e.g. 盛饭), while shèng means 'flourishing' (e.g. 盛开).",
        teacher: "Highlight 卷 (juǎn, roll) and 解 (jiě, untie/solve).",
        items: [
          ["摆 / 摆放 / 保管 / 储存", "bǎi / bǎifàng / bǎoguǎn / chǔcún", "place, arrange / put, place / keep safely / store"],
          ["盛 / 搭 / 覆盖 / 夹", "chéng / dā / fùgài / jiā", "hold, contain / build, set up / cover / press, squeeze"],
          ["卷 / 扣 / 解", "juǎn / kòu / jiě", "roll, curl / button, deduct / untie, solve"],
          ["出示 / 归还 / 采集", "chūshì / guīhuán / cǎijí", "show, present / return / collect, gather"]
        ]
      },
      {
        kind: "vocab",
        title: "Cutting, Catching, Blocking & Avoiding",
        zh: "砍割拦截与避让",
        tip: "落 here is read là ('to leave behind', as in 落在后面), distinct from luò ('to fall').",
        teacher: "Contrast 闭 (close eyes/mouth) with 封闭 (seal off an area).",
        items: [
          ["割 / 砍 / 刺 / 点燃", "gē / kǎn / cì / diǎnrán", "cut / chop / stab, thorn / ignite"],
          ["捕 / 夺 / 拦 / 避", "bǔ / duó / lán / bì", "catch, capture / seize / block / avoid"],
          ["躲避 / 闭 / 封闭 / 落", "duǒbì / bì / fēngbì / là", "hide, avoid / close / seal, close / leave behind"]
        ]
      },
      {
        kind: "vocab",
        title: "Flowing, Mixing & Revealing",
        zh: "流动汇聚与显露",
        tip: "露 has two readings in HSK 6: lòu (colloquial, e.g. 露面 'show one's face') and lù (formal, e.g. 暴露 'expose').",
        teacher: "Practice: 淋湿了衣服要赶紧晾干; 大家轮流发言。",
        items: [
          ["流动 / 流入 / 淋 / 晾", "liúdòng / liúrù / lín / liàng", "flow / flow into / drench, pour / dry, air"],
          ["混 / 聚集 / 放飞", "hùn / jùjí / fàngfēi", "mix, blend / gather / fly freely"],
          ["露 / 露 / 轮", "lòu / lù / lún", "reveal (colloq.) / expose (formal) / wheel, take turns"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students pay special attention to 盛 (chéng), 落 (là), and 露 (lù/lòu).",
        items: [
          ["探险队员们沿着雪地上的脚印穿过树林，在河边搭起临时帐篷，又小心翼翼地躲避开危险路段。", "Tànxiǎn duìyuánmen yánzhe xuědì shàng de jiǎoyìn chuānguò shùlín, zài hébiān dāqi línshí zhàngpeng, yòu xiǎoxīnyìyì de duǒbì kāi wēixiǎn lùduàn.", "The explorers followed footprints in the snow through the woods, pitched a temporary tent by the river, and carefully avoided dangerous sections."],
          ["进馆前请先出示证件，贵重物品由前台妥善保管，千万不要把东西落在座位上。", "Jìnguǎn qián qǐng xiān chūshì zhèngjiàn, guìzhòng wùpǐn yóu qiántái tuǒshàn bǎoguǎn, qiānwàn búyào bǎ dōngxi là zài zuòwèi shàng.", "Please show your ID before entering; valuables are kept safely at the front desk—be sure not to leave anything behind on your seat."],
          ["一场大雨过后，雨水顺着山坡流入溪流，大雪覆盖的小径露出湿润的泥土，鸟儿也重新被放飞蓝天。", "Yì chǎng dàyǔ guòhòu, yǔshuǐ shùnzhe shānpō liúrù xīliú, dàxuě fùgài de xiǎojìng lùchū shīrùn de nítǔ, niǎor yě chóngxīn bèi fàngfēi lántiān.", "After a heavy rain, water flowed down the slope into the stream, the covered trail revealed damp earth, and birds soared freely into the blue sky."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Moving & Organizing",
        zh: "情景对话：搬家整理",
        tip: "Use 摆放, 端, 储存, and 归还 in a moving-day scenario!",
        teacher: "Pairs act out organizing a room or campsite together.",
        prompt: ["Your Turn", "这些箱子和家具怎么摆放比较合适？", "Zhèxiē xiāngzi hé jiājù zěnme bǎifàng bǐjiào héshì?", "How should we arrange these boxes and furniture?"],
        items: [
          ["先把书架立在墙角，再把那几幅画挂起来，小物件就分类储存在柜子里。", "Xiān bǎ shūjià lì zài qiángjiǎo, zài bǎ nà jǐ fú huà guàqǐlái, xiǎo wùjiàn jiù fēnlèi chǔcún zài guìzi lǐ.", "Stand the bookshelf in the corner first, hang those paintings, and store the small items by category in the cabinet.", "A"],
          ["好，我去把客厅里刚淋过雨的外套拿去阳台晾一下，别跟干衣服混在一起。", "Hǎo, wǒ qù bǎ kètīng lǐ gāng línguò yǔ de wàitào ná qù yángtái liàng yíxià, bié gēn gān yīfu hùn zài yìqǐ.", "Okay, I'll take the rain-drenched coats to the balcony to air dry so they don't mix with the dry clothes.", "B"],
          ["顺便把桌子上的那碗汤端到厨房，别踩到门口卷起来的地毯。", "Shùnbiàn bǎ zhuōzi shàng de nà wǎn tāng duān dào chúfáng, bié cǎidào ménkǒu juǎnqǐlái de dìtǎn.", "Also carry that bowl of soup from the table to the kitchen, and don't step on the rolled-up rug by the door.", "A"],
          ["放心吧，忙完这阵儿咱们轮流歇会儿，明天别忘了把借来的工具归还给邻居。", "Fàngxīn ba, mángwán zhè zhènr zánmen lúnliú xiēhuìr, míngtiān bié wàng le bǎ jièlái de gōngjù guīhuán gěi línjū.", "Don't worry—once we finish this batch we'll take turns resting, and tomorrow let's return the borrowed tools to the neighbor.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-20",
    level: "hsk6",
    no: "20",
    title: "Handling, Crafting & Physical Operations",
    zh: "手工操作与物理动作",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Crafting, Cleaning & Physical Force",
        zh: "精细操作与日常动作",
        tip: "Today's goal: distinguish fine-grained Mandarin verbs for hands-on work, cleaning, liquids, and physical impact.",
        teacher: "Highlight pairs with close meanings such as 飘 vs 漂, 清理 vs 清扫 vs 清洗, and 粘 vs 粘贴.",
        items: []
      },
      {
        kind: "vocab",
        title: "Holding, Pulling & Supporting",
        zh: "拿取牵引与支撑",
        tip: "捧 means cradling with both hands; 掏 means reaching into a pocket or hole to pull something out.",
        teacher: "Practice: 请双手捧稳花瓶; 我从口袋里掏出一把钥匙。",
        items: [
          ["捧 / 拾 / 掏 / 携带", "pěng / shí / tāo / xiédài", "hold in both hands / pick up / pull out / carry"],
          ["牵 / 拖 / 使劲 / 转交", "qiān / tuō / shǐjìn / zhuǎnjiāo", "pull, lead / drag, pull / exert effort / pass on"],
          ["支 / 支撑 / 披", "zhī / zhīchēng / pī", "support / prop up / drape over"],
          ["塞 / 折 / 扭", "sāi / zhé / niǔ", "stuff, cork / break, fold / twist, turn"]
        ]
      },
      {
        kind: "vocab",
        title: "Looking, Gesturing & Bodily Motion",
        zh: "观察姿态与旋转",
        tip: "睁 (open eyes) pairs with 闭 (close eyes); 转 is read zhuàn when spinning in place ('revolve') and zhuǎn when changing direction ('turn around', 转身).",
        teacher: "Have students contrast 瞧 (casual 'look') with 望 (gaze into the distance) and 仰 (look up).",
        items: [
          ["瞧 / 望 / 仰 / 睁", "qiáo / wàng / yǎng / zhēng", "look, see / gaze / look up / open eyes"],
          ["招手 / 转身 / 迈 / 模仿", "zhāoshǒu / zhuǎnshēn / mài / mófǎng", "wave / turn around / step, stride / imitate"],
          ["吞 / 吐 / 旋转 / 转动", "tūn / tǔ / xuánzhuǎn / zhuàndòng", "swallow / spit / rotate, revolve / rotate, spin"]
        ]
      },
      {
        kind: "vocab",
        title: "Crafting, Cleaning & Digging",
        zh: "清理粘贴与挖掘",
        tip: "清理 (clear up/tidy), 清扫 (sweep clean), 清洗 (wash clean); 飘 (float in wind) vs 漂 (drift on water).",
        teacher: "Contrast 粘 (zhān, adhere/glue) with 粘贴 (paste/stick onto).",
        items: [
          ["清理 / 清扫 / 清洗 / 染", "qīnglǐ / qīngsǎo / qīngxǐ / rǎn", "clean up / sweep / wash / dye"],
          ["粘 / 粘贴 / 铺", "zhān / zhāntiē / pū", "stick, glue / stick, paste / spread, pave"],
          ["挖 / 埋 / 钻", "wā / mái / zuān", "dig / bury / drill, go into"],
          ["扎 / 泡 / 转", "zhā / pào / zhuàn", "prick, stab / bubble, steep / turn, revolve"]
        ]
      },
      {
        kind: "vocab",
        title: "Liquids, Scattering & Impact",
        zh: "喷洒飘散与扑灭",
        tip: "散 has two readings: sǎn (come loose/scattered, e.g. 散架) and sàn (disperse a crowd/fog, e.g. 散开).",
        teacher: "Contrast 扑 (pounce/rush at) with 扑灭 (extinguish a fire).",
        items: [
          ["泼 / 喷 / 撒 / 冒", "pō / pēn / sǎ / mào", "splash / spray / sprinkle / emit, risk"],
          ["飘 / 漂 / 散", "piāo / piāo / sǎn", "float in air / drift on water / scatter, loose"],
          ["散 / 扑灭 / 灭", "sàn / pūmiè / miè", "disperse / extinguish / put out, destroy"],
          ["炸 / 碰撞 / 闪", "zhà / pèngzhuàng / shǎn", "explode, blast / collide / flash"]
        ]
      },
      {
        kind: "vocab",
        title: "Throwing, Pursuing & Concealing",
        zh: "投射追捕与隐藏",
        tip: "中 (zhòng) means 'to hit a target' (e.g. 射中, 中奖); 阻挡 means 'to block/obstruct'.",
        teacher: "Practice: 消防员及时赶到并扑灭了大火; 警察抓住了企图逃跑的嫌疑人。",
        items: [
          ["抛 / 射 / 中 / 扑", "pāo / shè / zhòng / pū", "throw / shoot / hit target / pounce on"],
          ["捉 / 阻挡 / 引", "zhuō / zǔdǎng / yǐn", "catch, capture / block, stop / lead, guide"],
          ["隐藏 / 逃 / 逃跑", "yǐncáng / táo / táopǎo", "hide, conceal / escape / flee, run away"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students read aloud and note the difference between 飘, 漂, and 扑灭.",
        items: [
          ["志愿者们一早来到公园，先把落叶清扫干净，再认真清洗长椅，还沿着小路铺上了整齐的石板。", "Zhìyuànzhěmen yìzǎo láidào gōngyuán, xiān bǎ luòyè qīngsǎo gānjìng, zài rènzhēn qīngxǐ chángyǐ, hái yánzhe xiǎolù pūshang le zhěngqí de shíbǎn.", "Volunteers arrived at the park early, swept up the fallen leaves, washed the benches thoroughly, and laid neat flagstones along the path."],
          ["风筝在空中轻轻飘荡，几片树叶在水面上慢慢漂流，远处的孩子正朝我们用力招手。", "Fēngzheng zài kōngzhōng qīngqīng piāodàng, jǐ piàn shùyè zài shuǐmiàn shàng mànmàn piāoliú, yuǎnchù de háizi zhèng cháo wǒmen yònglì zhāoshǒu.", "Kites drifted gently in the air, a few leaves floated slowly on the water, and children in the distance waved vigorously at us."],
          ["发现仓库冒出浓烟后，大家立刻拿起灭火器冲上前去，不到十分钟就成功扑灭了火情。", "Fāxiàn cāngkù màochū nóngyān hòu, dàjiā lìkè náqǐ mièhuǒqì chōngshàngqián qù, búdào shí fēnzhōng jiù chénggōng pūmiè le huǒqíng.", "Upon seeing thick smoke rising from the warehouse, everyone grabbed fire extinguishers, rushed forward, and put out the fire in under ten minutes."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: DIY Workshop",
        zh: "情景对话：手工修理",
        tip: "Role-play fixing a craft project or cleaning up a studio!",
        teacher: "Pairs use 清理, 粘贴, 支撑, and 旋转.",
        prompt: ["Your Turn", "这个木头模型看起来有点歪，我们怎么修一下？", "Zhège mùtou móxíng kànqǐlái yǒudiǎn wāi, wǒmen zěnme xiū yíxià?", "This wooden model looks a bit crooked—how should we fix it?"],
        items: [
          ["先把散落的零件拾起来，用抹布清理一下灰，再把这根小木条粘上去做支撑。", "Xiān bǎ sǎnluò de língjiàn shíqǐlái, yòng mābù qīnglǐ yíxià huī, zài bǎ zhè gēn xiǎo mùtiáo zhānshàngqu zuò zhīchēng.", "First pick up the scattered parts, wipe off the dust with a cloth, and glue this small wooden strip on as a support.", "A"],
          ["好，我把桌面上的纸屑清扫干净，再把贴纸稳稳地粘贴在底座上。", "Hǎo, wǒ bǎ zhuōmiàn shàng de zhǐxiè qīngsǎo gānjìng, zài bǎ tiēzhǐ wěnwěn de zhāntiē zài dǐzuò shàng.", "Okay, I'll sweep the paper scraps off the desk and firmly paste the sticker onto the base.", "B"],
          ["别使劲太猛，轻轻转动一下顶部的齿轮，瞧瞧它能不能顺畅地旋转。", "Bié shǐjìn tài měng, qīngqīng zhuàndòng yíxià dǐngbù de chǐlún, qiáoqiao tā néng bu néng shùnchàng de xuánzhuǎn.", "Don't push too hard—gently turn the top gear and see if it can rotate smoothly.", "A"],
          ["转起来了！我再把那张说明卡片塞进盒子里，明天麻烦你帮我转交给老师。", "Zhuànqǐlái le! Wǒ zài bǎ nà zhāng shuōmíng kǎpiàn sāijìn hézi lǐ, míngtiān máfan nǐ bāng wǒ zhuǎnjiāo gěi lǎoshī.", "It's spinning! I'll tuck the instruction card into the box—tomorrow please pass it on to the teacher for me.", "B"]
        ]
      }
    ]
  },
{
    id: "hsk6-21",
    level: "hsk6",
    no: "21",
    title: "Change, Growth, Cause & Process",
    zh: "变化、成长、因果与过程",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Change, Growth, Cause & Process",
        zh: "变化、成长与过程",
        tip: "Today's goal: describe how systems originate, evolve, merge, trigger results, and overcome setbacks.",
        teacher: "Have students contrast pairs like 起源 vs 源于, 融合 vs 融化, and 弥补 vs 修复.",
        items: []
      },
      {
        kind: "vocab",
        title: "Origins, Beginnings & Emergence",
        zh: "起源与萌芽",
        tip: "起源 is used for things/customs; 源于 means 'to stem from'; 诞生 highlights something brand-new.",
        teacher: "Drill: 这项技术起源于实验室，如今呈现出巨大的潜力。",
        items: [
          ["诞生 / 起源 / 由来 / 源于", "dànshēng / qǐyuán / yóulái / yuányú", "be born / originate / origin / stem from"],
          ["开创 / 开启 / 开头 / 启动", "kāichuàng / kāiqǐ / kāitóu / qǐdòng", "initiate / open / begin / launch"],
          ["兴起 / 新兴 / 涌现 / 来临", "xīngqǐ / xīnxīng / yǒngxiàn / láilín", "rise / emerging / emerge / arrive"],
          ["前景 / 潜力 / 动力 / 动态", "qiánjǐng / qiánlì / dònglì / dòngtài", "prospect / potential / driving force / dynamic"]
        ]
      },
      {
        kind: "vocab",
        title: "Growth, Breakthrough & Results",
        zh: "成长、突破与成效",
        tip: "成效 and 效应 both translate as 'effect', but 效应 refers to a broader phenomenon (e.g., 蝴蝶效应).",
        teacher: "Contrast 突破 (break through a bottleneck) with 超越 (surpass a rival or limit).",
        items: [
          ["培育 / 历经 / 进展 / 突破", "péiyù / lìjīng / jìnzhǎn / tūpò", "cultivate / go through / progress / break through"],
          ["超越 / 扩展 / 放大 / 强化", "chāoyuè / kuòzhǎn / fàngdà / qiánghuà", "surpass / expand / magnify / strengthen"],
          ["巩固 / 优化 / 改造 / 配套", "gǒnggù / yōuhuà / gǎizào / pèitào", "consolidate / optimize / transform / complement"],
          ["成效 / 效应 / 结果 / 考验", "chéngxiào / xiàoyìng / jiēguǒ / kǎoyàn", "result / effect / bear fruit / test"]
        ]
      },
      {
        kind: "vocab",
        title: "Transformation, Blending & Cycles",
        zh: "转化、融合与循环",
        tip: "融化 = melt (ice/snow); 融合 = merge/blend (cultures/ideas); 融入 = integrate into a group.",
        teacher: "Ask students to give an example of 简化流程 or 优化方案.",
        items: [
          ["转换 / 转移 / 过渡 / 还原", "zhuǎnhuàn / zhuǎnyí / guòdù / huányuán", "convert / shift / transition / restore"],
          ["合并 / 融合 / 融入 / 混合", "hébìng / rónghé / róngrù / hùnhé", "merge / blend / integrate into / mix"],
          ["融化 / 关联 / 调节 / 简化", "rónghuà / guānlián / tiáojié / jiǎnhuà", "melt / connect / adjust / simplify"],
          ["压缩 / 分散 / 流通 / 循环", "yāsuō / fēnsàn / liútōng / xúnhuán", "compress / scatter / circulate / cycle"]
        ]
      },
      {
        kind: "vocab",
        title: "Causes, Addition & Repair",
        zh: "引发、补充与修复",
        tip: "补 (mend/make up) is everyday; 弥补 (make up for a loss/regret) and 修复 (restore/repair) are more formal.",
        teacher: "Practice collocations: 引发争议, 赋予意义, 吸取教训, 弥补不足.",
        items: [
          ["引发 / 引入 / 赋予 / 伴随", "yǐnfā / yǐnrù / fùyǔ / bànsuí", "trigger / introduce / endow / accompany"],
          ["呈现 / 散发 / 生成 / 释放", "chéngxiàn / sànfā / shēngchéng / shìfàng", "present / emit / generate / release"],
          ["再生 / 吸取 / 添 / 添加", "zàishēng / xīqǔ / tiān / tiānjiā", "regenerate / absorb / add / add to"],
          ["补 / 弥补 / 修复 / 纠正", "bǔ / míbǔ / xiūfù / jiūzhèng", "mend / make up for / repair / correct"]
        ]
      },
      {
        kind: "vocab",
        title: "Decline, Restraint & Continuity",
        zh: "减损、限制与延续",
        tip: "摆脱 means 'break free from' (a dilemma or habit); 消除 removes problems; 排除 rules out possibilities.",
        teacher: "Highlight 拖延症 (procrastination) and 恶性循环 (vicious cycle).",
        items: [
          ["加剧 / 加重 / 变质 / 减弱", "jiājù / jiāzhòng / biànzhì / jiǎnruò", "intensify / worsen / deteriorate / weaken"],
          ["丧失 / 消耗 / 摆脱 / 消除", "sàngshī / xiāohào / bǎituō / xiāochú", "lose / consume / break free / eliminate"],
          ["排除 / 抑制 / 局限 / 免", "páichú / yìzhì / júxiàn / miǎn", "exclude / suppress / restrict / avoid"],
          ["取代 / 中断 / 拖延 / 延续", "qǔdài / zhōngduàn / tuōyán / yánxù", "replace / interrupt / delay / continue"],
          ["依赖 / 轮流 / 运行", "yīlài / lúnliú / yùnxíng", "rely on / take turns / operate"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass and focus on smooth phrasing!",
        teacher: "Have students identify the cause-and-effect verbs in each sentence.",
        items: [
          ["历经多年的技术改造与优化，这家新兴企业终于摆脱了对外部设备的依赖，实现了关键突破。", "Lìjīng duōnián de jìshù gǎizào yǔ yōuhuà, zhè jiā xīnxīng qǐyè zhōngyú bǎituō le duì wàibù shèbèi de yīlài, shíxiàn le guānjiàn tūpò.", "After years of technical remodeling and optimization, this emerging company finally broke free from reliance on external equipment and achieved a key breakthrough."],
          ["过度消耗资源不仅会加剧环境问题，还可能引发一系列难以修复的连锁效应。", "Guòdù xiāohào zīyuán bùjǐn huì jiājù huánjìng wèntí, hái kěnéng yǐnfā yí xìliè nányǐ xiūfù de liánsuǒ xiàoyìng.", "Excessive resource consumption not only aggravates environmental issues, but may also trigger a series of hard-to-repair chain effects."],
          ["为了弥补经验上的不足，团队吸取了多方建议，及时纠正偏差并巩固了项目成效。", "Wèile míbǔ jīngyàn shàng de bùzú, tuánduì xīqǔ le duōfāng jiànyì, jíshí jiūzhèng piānchā bìng gǒnggù le xiàngmù chéngxiào.", "To make up for its lack of experience, the team absorbed suggestions from all sides, corrected deviations in time, and consolidated project results."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Upgrading a System",
        zh: "情景对话：项目升级",
        tip: "Discuss how a project transitioned from early problems to steady results!",
        teacher: "Pairs use 启动, 突破, 弥补, and 前景.",
        prompt: ["Your Turn", "项目启动以后，我们经历了……", "Xiàngmù qǐdòng yǐhòu, wǒmen jīnglì le...", "After the project launched, we went through..."],
        items: [
          ["新系统启动以后运行得怎么样？还会经常中断吗？", "Xīn xìtǒng qǐdòng yǐhòu yùnxíng de zěnmeyàng? Hái huì jīngcháng zhōngduàn ma?", "How is the new system running since launch? Does it still cut out often?", "A"],
          ["早就改善了！我们优化了流程，还修复了几个漏洞，现在成效很明显。", "Zǎo jiù gǎishàn le! Wǒmen yōuhuà le liúchéng, hái xiūfù le jǐ ge lòudòng, xiànzài chéngxiào hěn míngxiǎn.", "It improved long ago! We optimized the workflow and fixed several bugs—results are clear now.", "B"],
          ["太好了，之前的拖延确实加剧了大家的压力，现在终于步入正轨。", "Tài hǎo le, zhīqián de tuōyán quèshí jiājù le dàjiā de yālì, xiànzài zhōngyú bùrù zhèngguǐ.", "Great—earlier delays really increased everyone's pressure, and now we're finally on track.", "A"],
          ["是啊，只要继续巩固优势，这个项目未来的前景一定非常广阔。", "Shì a, zhǐyào jìxù gǒnggù yōushì, zhège xiàngmù wèilái de qiánjǐng yídìng fēicháng guǎngkuò.", "Yes, as long as we keep consolidating our strengths, this project's future prospects are bright.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-22",
    level: "hsk6",
    no: "22",
    title: "Quality, Condition & Attributes",
    zh: "品质、状态与属性",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Quality, Condition & Attributes",
        zh: "品质、状态与属性",
        tip: "Today's goal: describe objects, craftsmanship, environments, and abstract conditions with precision.",
        teacher: "Have students pair antonyms like 坚固 vs 脆弱, 充实 vs 单调, and 精准 vs 夸张.",
        items: []
      },
      {
        kind: "vocab",
        title: "Excellence, Precision & Appeal",
        zh: "精致、精准与魅力",
        tip: "精美 describes visual craft; 精致 emphasizes fine detail; 精确/精准 stress exactness.",
        teacher: "Contrast 高端 (high-end market) with 高超 (superb skill).",
        items: [
          ["精美 / 精致 / 精确 / 精准", "jīngměi / jīngzhì / jīngquè / jīngzhǔn", "exquisite / refined / accurate / precise"],
          ["高超 / 高端 / 高等 / 美观", "gāochāo / gāoduān / gāoděng / měiguān", "superb / high-end / advanced / attractive"],
          ["迷人 / 动听 / 酷 / 地道", "mírén / dòngtīng / kù / dìdao", "charming / melodious / cool / authentic"],
          ["出名 / 惊人 / 罕见 / 贵重", "chūmíng / jīngrén / hǎnjiàn / guìzhòng", "famous / astonishing / rare / precious"]
        ]
      },
      {
        kind: "vocab",
        title: "Texture, Strength & Speed",
        zh: "质地、坚固与快捷",
        tip: "脆 means crispy (food) or brittle (material); 脆弱 means emotionally or structurally fragile.",
        teacher: "Note that 纯 and 净 can both act as adverbs meaning 'merely/just' in spoken Mandarin.",
        items: [
          ["坚固 / 坚硬 / 结实 / 材质", "jiāngù / jiānyìng / jiēshi / cáizhì", "solid / hard / sturdy / material"],
          ["脆 / 脆弱 / 薄弱 / 尖", "cuì / cuìruò / bóruò / jiān", "crisp / fragile / weak / sharp"],
          ["对称 / 均匀 / 纯 / 净", "duìchèn / jūnyún / chún / jìng", "symmetrical / uniform / pure / clean, only"],
          ["便捷 / 快捷 / 飞速", "biànjié / kuàijié / fēisù", "convenient / fast / at lightning speed"]
        ]
      },
      {
        kind: "vocab",
        title: "Vitality, Scale & Context",
        zh: "活力、规模与局面",
        tip: "充实 describes a fulfilling day or solid argument; 健全 means healthy and well-established (systems/laws).",
        teacher: "Practice: 营造良好的氛围, 处于关键局面, 抓住核心问题.",
        items: [
          ["活跃 / 充实 / 持久 / 健全", "huóyuè / chōngshí / chíjiǔ / jiànquán", "active / substantial / lasting / sound"],
          ["宏大 / 剧烈 / 力度 / 极端", "hóngdà / jùliè / lìdù / jíduān", "grand / intense / strength / extreme"],
          ["氛围 / 局面 / 核心", "fēnwéi / júmiàn / héxīn", "atmosphere / situation / core"],
          ["功效 / 多元 / 典型", "gōngxiào / duōyuán / diǎnxíng", "efficacy / diverse / typical"]
        ]
      },
      {
        kind: "vocab",
        title: "Flaws, Negatives & Urgency",
        zh: "缺陷、消极与匆忙",
        tip: "枯燥 refers to dull content (lectures/books); 单调 refers to repetitive color, sound, or routine.",
        teacher: "Contrast 匆匆 (literary adverbial) and 匆忙 (everyday adjective/adverb).",
        items: [
          ["昂贵 / 恶劣 / 负面 / 黑暗", "ángguì / èliè / fùmiàn / hēi'àn", "expensive / vile / negative / dark"],
          ["单调 / 枯燥 / 过时", "dāndiào / kūzào / guòshí", "monotonous / dull / outdated"],
          ["落后 / 烂 / 赖", "luòhòu / làn / lài", "backward / rotten / bad, rely on"],
          ["多余 / 匆匆 / 匆忙", "duōyú / cōngcōng / cōngmáng", "superfluous / hurried / hasty"]
        ]
      },
      {
        kind: "vocab",
        title: "Standards, Nuance & Traces",
        zh: "规范、差异与痕迹",
        tip: "出入 as a noun means 'discrepancy' (e.g., 数据有些出入), distinct from the verb 'enter and exit'.",
        teacher: "Drill: 打破常规, 初步可行, 没有例外.",
        items: [
          ["常规 / 初步 / 等级 / 差异", "chángguī / chūbù / děngjí / chāyì", "convention / preliminary / rank / difference"],
          ["出入 / 对应 / 间接", "chūrù / duìyìng / jiànjiē", "discrepancy / correspond / indirect"],
          ["可行 / 看似 / 夸张", "kěxíng / kànsì / kuāzhāng", "feasible / seem / exaggerated"],
          ["例外 / 痕迹 / 黄", "lìwài / hénjì / huáng", "exception / trace / yellow"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Read at natural speed, paying attention to modifier pairs!",
        teacher: "Ask students which adjectives carry positive vs negative evaluation.",
        items: [
          ["这件工艺品不仅材质坚固、造型对称，细节处理也十分精致，堪称难得的佳作。", "Zhè jiàn gōngyìpǐn bùjǐn cáizhì jiāngù, zàoxíng duìchèn, xìjié chǔlǐ yě shífēn jīngzhì, kānchēng nándé de jiāzuò.", "This craftwork not only has solid material and a symmetrical form, its details are also exquisite—a rare masterpiece."],
          ["看似枯燥的基础训练其实至关重要，它能弥补基础薄弱的问题，带来持久的进步。", "Kànsì kūzào de jīchǔ xùnliàn qíshí zhìguān zhòngyào, tā néng míbǔ jīchǔ bóruò de wèntí, dàilái chíjiǔ de jìnbù.", "Seemingly dry basic training is actually vital; it fixes weak fundamentals and brings lasting progress."],
          ["尽管初期的测试数据存在些许出入，但整体方案依然可行，并未产生明显的负面影响。", "Jǐnguǎn chūqī de cèshì shùjù cúnzài xiēxǔ chūrù, dàn zhěngtǐ fāng'àn yīrán kěxíng, bìng wèi chǎnshēng míngxiǎn de fùmiàn yǐngxiǎng.", "Although early test data showed slight discrepancies, the overall plan remains feasible without clear negative impact."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Reviewing a Product",
        zh: "情景对话：评估新品",
        tip: "Evaluate a design or product using quality and attribute words!",
        teacher: "Pairs use 材质, 精致, 昂贵, and 可行.",
        prompt: ["Your Turn", "这款产品的材质……，不过价格……", "Zhè kuǎn chǎnpǐn de cáizhì..., búguò jiàgé...", "This product's material is..., though the price..."],
        items: [
          ["你看这款新品的样品，外观是不是特别精美？", "Nǐ kàn zhè kuǎn xīnpǐn de yàngpǐn, wàiguān shìbushì tèbié jīngměi?", "Look at this new product sample—isn't the exterior super exquisite?", "A"],
          ["确实很精致，而且材质也很结实，拿在手里一点也不脆弱。", "Quèshí hěn jīngzhì, érqiě cáizhì yě hěn jiēshi, ná zài shǒulǐ yìdiǎn yě bú cuìruò.", "Truly refined, and the material is sturdy—doesn't feel fragile at all.", "B"],
          ["不过成本会不会太高？定得太昂贵的话，市场接受度可能受影响。", "Búguò chéngběn huìbúhuì tài gāo? Dìng de tài ángguì de huà, shìchǎng jiēshòudù kěnéng shòu yǐngxiǎng.", "Won't the cost be too high? If priced too expensively, market acceptance might suffer.", "A"],
          ["有道理，我们得在高端品质和快捷交付之间找到更均匀的平衡。", "Yǒu dàolǐ, wǒmen děi zài gāoduān pǐnzhì hé kuàijié jiāofù zhījiān zhǎodào gèng jūnyún de pínghéng.", "Fair point—we need a more balanced middle ground between high-end quality and fast delivery.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-23",
    level: "hsk6",
    no: "23",
    title: "Evaluation, Degree & State",
    zh: "评价、程度与性状",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Evaluation, Degree & State",
        zh: "评价、程度与性状",
        tip: "Today's goal: evaluate quality, appropriateness, clarity, and physical or abstract states like a native speaker.",
        teacher: "Have students distinguish formal evaluative adjectives (优异, 显著, 恰当) from everyday sensory ones (柔软, 松, 歪).",
        items: []
      },
      {
        kind: "vocab",
        title: "Excellence, Merit & Utility",
        zh: "优异、新颖与效用",
        tip: "巧妙 praises clever design or phrasing; 优异 praises outstanding grades or performance.",
        teacher: "Contrast 通用 (general-purpose) with 专用 (dedicated/specialized).",
        items: [
          ["一流 / 优异 / 妙 / 巧妙", "yīliú / yōuyì / miào / qiǎomiào", "first-class / excellent / wonderful / ingenious"],
          ["神奇 / 新颖 / 崭新 / 圆满", "shénqí / xīnyǐng / zhǎnxīn / yuánmǎn", "magical / novel / brand-new / satisfactory"],
          ["闻名 / 显著 / 益处 / 用处", "wénmíng / xiǎnzhù / yìchù / yòngchù", "famous / remarkable / benefit / usefulness"],
          ["性能 / 专用 / 通用 / 齐全", "xìngnéng / zhuānyòng / tōngyòng / qíquán", "performance / dedicated / universal / complete"]
        ]
      },
      {
        kind: "vocab",
        title: "Appropriateness, Order & Rigor",
        zh: "恰当、有序与严厉",
        tip: "适度 (moderate) and 适宜 (suitable for climate/health) often pair with 运动 or 气候.",
        teacher: "Drill: 切实可行, 严厉批评, 频繁出现, 人口密集.",
        items: [
          ["恰当 / 适度 / 适宜 / 切实", "qiàdàng / shìdù / shìyí / qièshí", "appropriate / moderate / suitable / practical"],
          ["首要 / 特定 / 正规 / 有序", "shǒuyào / tèdìng / zhèngguī / yǒuxù", "primary / specific / formal / orderly"],
          ["一贯 / 严 / 严厉 / 迫切", "yíguàn / yán / yánlì / pòqiè", "consistent / strict / severe / urgent"],
          ["频繁 / 密集 / 密", "pínfán / mìjí / mì", "frequent / dense / close"]
        ]
      },
      {
        kind: "vocab",
        title: "Appearance, Clarity & Color",
        zh: "外表、清晰与色彩",
        tip: "鲜明 highlights contrast or clear stance (立场鲜明); 鲜艳 describes bright, vivid colors.",
        teacher: "Note that 模样 (múyàng) uses second tone mú, not mó!",
        items: [
          ["外表 / 模样 / 形态 / 清晰", "wàibiǎo / múyàng / xíngtài / qīngxī", "exterior / look / form / clear"],
          ["清 / 清洁 / 明亮", "qīng / qīngjié / míngliàng", "clear / clean / bright"],
          ["鲜明 / 鲜艳 / 透明", "xiānmíng / xiānyàn / tòumíng", "distinct / vivid / transparent"],
          ["透 / 显 / 棕色", "tòu / xiǎn / zōngsè", "penetrate, thorough / show / brown"]
        ]
      },
      {
        kind: "vocab",
        title: "Texture, Shape & Intensity",
        zh: "质感、形态与程度",
        tip: "异常 as an adverb means 'exceptionally/extremely' (异常平静); as an adjective it means 'abnormal'.",
        teacher: "Contrast 庞大 (huge in scale/organization) with 浓厚 (strong interest or thick fog/flavor).",
        items: [
          ["柔软 / 松 / 弹性 / 弯曲", "róuruǎn / sōng / tánxìng / wānqū", "soft / loose / elasticity / curved"],
          ["歪 / 庞大 / 暖", "wāi / pángdà / nuǎn", "crooked / huge / warm"],
          ["热度 / 浓厚 / 十足", "rèdù / nónghòu / shízú", "heat / strong, rich / full"],
          ["有劲 / 异常 / 中等", "yǒujìn / yìcháng / zhōngděng", "energetic / unusual, extremely / medium"]
        ]
      },
      {
        kind: "vocab",
        title: "Nature, Stance & Equivalence",
        zh: "特性、立场与对应",
        tip: "正面 vs 片面: seeing the positive/direct side vs taking a one-sided view.",
        teacher: "Highlight 易于 (easy to + verb) as a concise written structure.",
        items: [
          ["特性 / 情形 / 正面 / 片面", "tèxìng / qíngxing / zhèngmiàn / piànmiàn", "characteristic / situation / positive / one-sided"],
          ["平凡 / 原始 / 人为", "píngfán / yuánshǐ / rénwéi", "ordinary / primitive / man-made"],
          ["外来 / 同类 / 相应", "wàilái / tónglèi / xiāngyìng", "foreign / same kind / corresponding"],
          ["现存 / 易于 / 杂", "xiàncún / yìyú / zá", "existing / easy to / mixed"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Focus on crisp four-character pairings like 色彩鲜艳 and 切实有效!",
        teacher: "Have students underline the degree/evaluation words as they read.",
        items: [
          ["这所大学一直保持着严谨的学风，凭借一流的教学质量与优异的科研成果闻名全国。", "Zhè suǒ dàxué yìzhí bǎochízhe yánjǐn de xuéfēng, píngjiè yīliú de jiàoxué zhìliàng yǔ yōuyì de kēyán chéngguǒ wénmíng quánguó.", "This university has always maintained a rigorous academic ethos, renowned nationwide for first-class teaching and excellent research."],
          ["看待社会现象不能过于片面，而应当结合具体情形，采取恰当且切实的应对措施。", "Kàndài shèhuì xiànxiàng bùnéng guòyú piànmiàn, ér yīngdāng jiéhé jùtǐ qíngxing, cǎiqǔ qiàdàng qiě qièshí de yìngduì cuòshī.", "We shouldn't view social phenomena too one-sidedly, but rather consider concrete circumstances and take appropriate, practical measures."],
          ["这件新颖的设备不仅性能显著提升，操作也更加透明、有序，非常易于上手。", "Zhè jiàn xīnyǐng de shèbèi bùjǐn xìngnéng xiǎnzhù tíshēng, cāozuò yě gèngjiā tòumíng, yǒuxù, fēicháng yìyú shàngshǒu.", "This innovative device not only boasts markedly improved performance, its operation is also more transparent, orderly, and easy to pick up."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Judging a Proposal",
        zh: "情景对话：方案点评",
        tip: "Give balanced feedback using both praise and constructive critique!",
        teacher: "Pairs use 新颖, 切实, 片面, and 圆满.",
        prompt: ["Your Turn", "这个想法很新颖，不过要切实落地……", "Zhège xiǎngfǎ hěn xīnyǐng, búguò yào qièshí luòdì...", "This idea is very novel, though to implement it practically..."],
        items: [
          ["这次文化节的策划方案你看了吗？整体感觉怎么样？", "Zhè cì wénhuàjié de cèhuà fāng'àn nǐ kàn le ma? Zhěngtǐ gǎnjué zěnmeyàng?", "Have you read the cultural festival proposal? How does it feel overall?", "A"],
          ["构思非常巧妙，主题也很鲜明，能看出团队对传统文化有浓厚的兴趣。", "Gòusī fēicháng qiǎomiào, zhǔtí yě hěn xiānmíng, néng kànchū tuánduì duì chuántǒng wénhuà yǒu nónghòu de xìngqù.", "The concept is ingenious and the theme is clear—you can tell the team has a strong passion for traditional culture.", "B"],
          ["不过预算部分是不是写得太松了？有些条款还不够正规、严密。", "Búguò yùsuàn bùfen shìbushì xiě de tài sōng le? Yǒuxiē tiáokuǎn hái búgòu zhèngguī, yánmì.", "Isn't the budget section a bit too loose? Some clauses aren't formal or tight enough yet.", "A"],
          ["对，只要把细节修改得更恰当一些，这次活动肯定能取得圆满成功。", "Duì, zhǐyào bǎ xìjié xiūgǎi de gèng qiàdàng yìxiē, zhè cì huódòng kěndìng néng qǔdé yuánmǎn chénggōng.", "Right—once we refine the details more appropriately, this event will surely achieve complete success.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-24",
    level: "hsk6",
    no: "24",
    title: "Quantity, Measurement & Degree",
    zh: "数量、度量与时空",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Quantity, Measurement & Degree",
        zh: "数量、度量与时空",
        tip: "Today's goal: report statistics, physical dimensions, specialized measure words, and exact timeframes.",
        teacher: "Have students practice reading percentages, rates (率), and time boundaries (截至 vs 截止).",
        items: []
      },
      {
        kind: "vocab",
        title: "Ratios, Totals & Change Rates",
        zh: "比例、总量与幅度",
        tip: "百分比 vs 百分点: 'from 10% to 12%' is an increase of 2 百分点 (percentage points).",
        teacher: "Practice: 同比增长三个百分点, 频率大幅上升, 从多个层面分析.",
        items: [
          ["百分点 / 比重 / 率 / 频率", "bǎifēndiǎn / bǐzhòng / lǜ / pínlǜ", "percentage point / proportion / rate / frequency"],
          ["密度 / 次数 / 成 / 共计", "mìdù / cìshù / chéng / gòngjì", "density / number of times / one-tenth / total"],
          ["倍增 / 加倍 / 大幅 / 幅度", "bèizēng / jiābèi / dàfú / fúdù", "double / double / substantially / range"],
          ["层次 / 层面 / 间隔", "céngcì / céngmiàn / jiàngé", "level / dimension / interval"]
        ]
      },
      {
        kind: "vocab",
        title: "Dimensions, Units & Geometry",
        zh: "测量、尺寸与空间",
        tip: "尺 and 寸 are traditional Chinese units (1 尺 = 10 寸 ≈ 1/3 meter); 毫米/毫升 are metric.",
        teacher: "Contrast 垂直 (vertical/perpendicular) with 横 (horizontal/across).",
        items: [
          ["测量 / 尺寸 / 长短 / 尺", "cèliáng / chǐcùn / chángduǎn / chǐ", "measure / size / length / ruler, chi"],
          ["寸 / 毫米 / 毫升 / 平方", "cùn / háomǐ / háoshēng / píngfāng", "cun / millimeter / milliliter / square"],
          ["平方米 / 垂直 / 横", "píngfāngmǐ / chuízhí / héng", "square meter / vertical / horizontal"],
          ["侧 / 环 / 广阔", "cè / huán / guǎngkuò", "side / ring, loop / vast"]
        ]
      },
      {
        kind: "vocab",
        title: "Classifiers & Time Limits",
        zh: "常用量词与期限",
        tip: "截至 = as of (followed by a date/time); 截止 = to close/cut off (no object needed, e.g., 报名截止).",
        teacher: "Drill measure words: 一栋楼, 千家万户, 一局棋, 一番话, 一串钥匙.",
        items: [
          ["栋 / 户 / 局 / 番", "dòng / hù / jú / fān", "mw building / mw household / mw game / mw occurrence"],
          ["串 / 盘 / 粒 / 滴", "chuàn / pán / lì / dī", "string, bunch / plate, coil / grain / drop"],
          ["工夫 / 定时 / 漫长", "gōngfu / dìngshí / màncháng", "time, skill / set time / very long"],
          ["期限 / 截止 / 截至", "qīxiàn / jiézhǐ / jiézhì", "time limit / cut off / as of"]
        ]
      },
      {
        kind: "vocab",
        title: "Locations, Boundaries & Spans",
        zh: "方位、边界与跨度",
        tip: "海内外 = both at home and abroad; 遍地 = everywhere across the ground.",
        teacher: "Ask students to contrast 部位 (part of a body/machine) with 方位 (compass direction/position).",
        items: [
          ["地方 / 部位 / 方位 / 角落", "dìfāng / bùwèi / fāngwèi / jiǎoluò", "place / part, position / direction / corner"],
          ["跟前 / 内外 / 海内外", "gēnqián / nèiwài / hǎi nèiwài", "in front of / inside & out / home & abroad"],
          ["遍地 / 结尾 / 后期", "biàndì / jiéwěi / hòuqī", "everywhere / ending / late stage"],
          ["历年 / 常年 / 年度", "lìnián / chángnián / niándù", "over the years / year-round / annual"]
        ]
      },
      {
        kind: "vocab",
        title: "Eras, Moments & Intervals",
        zh: "时代、时刻与前后",
        tip: "当天 (dàngtiān) = that very day (fourth tone dàng); 当代/当今/当下 all take first tone dāng.",
        teacher: "Contrast 此刻 (this very moment) with 片刻 (a brief moment).",
        items: [
          ["当初 / 公元 / 当代 / 当今", "dāngchū / gōngyuán / dāngdài / dāngjīn", "originally / A.D. / contemporary / at present"],
          ["当下 / 此刻 / 片刻", "dāngxià / cǐkè / piànkè", "right now / this moment / short moment"],
          ["当天 / 凌晨 / 近来", "dàngtiān / língchén / jìnlái", "that very day / early morning / recently"],
          ["其间 / 过后 / 年终", "qíjiān / guòhòu / niánzhōng", "in the meantime / afterwards / year-end"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Pay extra attention to tone shifts on 当 (dāng vs dàng) and 截止 vs 截至!",
        teacher: "Have students read out the exact numbers, units, and time markers clearly.",
        items: [
          ["截至年终统计，今年海内外参观人次大幅增长，所占比重较去年同期上升了五个百分点。", "Jiézhì niánzhōng tǒngjì, jīnnián hǎi nèiwài cānguān réncì dàfú zēngzhǎng, suǒ zhàn bǐzhòng jiào qùnián tóngqī shàngshēng le wǔ ge bǎifēndiǎn.", "As of year-end statistics, visitor trips from home and abroad grew substantially, with the share rising five percentage points year-on-year."],
          ["工程人员仔细测量了这栋建筑的尺寸，确保每一根横梁与立柱的垂直度都精确到毫米。", "Gōngchéng rényuán zǐxì cèliáng le zhè dòng jiànzhù de chǐcùn, quèbǎo měi yì gēn héngliáng yǔ lìzhù de chuízhídù dōu jīngquè dào háomǐ.", "Engineers carefully measured the building's dimensions, ensuring every beam and pillar's verticality is accurate to the millimeter."],
          ["经历了漫长的等待过后，大家在凌晨收到通知的此刻，都不约而同地松了一口气。", "Jīnglì le màncháng de děngdài guòhòu, dàjiā zài língchén shōudào tōngzhī de cǐkè, dōu bùyuē'értóng de sōng le yì kǒu qì.", "After a long wait, the moment everyone received the notice at dawn, they all breathed a sigh of relief."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Checking the Year-End Data",
        zh: "情景对话：核对年终数据",
        tip: "Discuss stats, deadlines, and measurements naturally!",
        teacher: "Pairs use 截至, 百分点, 平方米, and 年度.",
        prompt: ["Your Turn", "截至目前，今年的年度数据……", "Jiézhì mùqián, jīnnián de niándù shùjù...", "As of now, this year's annual data..."],
        items: [
          ["快到年终了，这次年度报告的报名和数据收集什么时候截止？", "Kuài dào niánzhōng le, zhè cì niándù bàogào de bàomíng hé shùjù shōují shénme shíhou jiézhǐ?", "It's nearly year-end—when is the cutoff for this annual report's registration and data collection?", "A"],
          ["期限就定在明天下午五点，截至今天凌晨，已经有两百多户提交了资料。", "Qīxiàn jiù dìng zài míngtiān xiàwǔ wǔ diǎn, jiézhì jīntiān língchén, yǐjīng yǒu liǎngbǎi duō hù tíjiāo le zīliào.", "The deadline is tomorrow at 5 p.m.; as of early this morning, over two hundred households have submitted materials.", "B"],
          ["效率真高！听说整体面积和密度比当初规划的都扩大了不少？", "Xiàolǜ zhēn gāo! Tīngshuō zhěngtǐ miànjī hé mìdù bǐ dāngchū guīhuà de dōu kuòdà le bùshǎo?", "So efficient! I heard the total area and density expanded quite a bit compared to the original plan?", "A"],
          ["没错，总共多出了三千平方米，绿化率也提高了将近四个百分点！", "Méicuò, zǒnggòng duōchū le sānqiān píngfāngmǐ, lǜhuàlǜ yě tígāo le jiāngjìn sì ge bǎifēndiǎn!", "That's right—three thousand extra square meters in total, and the greening rate rose nearly four percentage points!", "B"]
        ]
      }
    ]
  },
{
    id: "hsk6-25",
    level: "hsk6",
    no: "25",
    title: "Time, Space & Sequence",
    zh: "时间、空间与序列",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Timeframes, Distance & Measurement",
        zh: "时间、空间与序列",
        tip: "Today's goal: describe precise timeframes (上旬/中旬/下旬), spatial extent, ratios, and classic classifiers.",
        teacher: "Highlight formal time pairs like 日前 vs 日后, 先前 vs 往后, and 起初 vs 事后.",
        items: []
      },
      {
        kind: "vocab",
        title: "Past, Future & Time Periods",
        zh: "过去、未来与时段",
        tip: "上旬 (1st–10th), 中旬 (11th–20th), 下旬 (21st–end of month). 日前 means 'a few days ago', while 日后 means 'in the future'.",
        teacher: "Contrast 为期 (lasting for a set duration) with 为止 (up until a deadline).",
        items: [
          ["起初 / 先前 / 以往 / 原先", "qǐchū / xiānqián / yǐwǎng / yuánxiān", "at first / previously / in the past / former"],
          ["日前 / 事后 / 日后 / 往后", "rìqián / shìhòu / rìhòu / wǎnghòu", "days ago / afterward / in the future / later on"],
          ["往年 / 上旬 / 中旬 / 下旬", "wǎngnián / shàngxún / zhōngxún / xiàxún", "past years / early month / mid-month / late month"],
          ["前期 / 周期 / 为期 / 为止", "qiánqī / zhōuqī / wéiqī / wéizhǐ", "early stage / cycle / scheduled for / up until"]
        ]
      },
      {
        kind: "vocab",
        title: "Moments, Lifespan & Daily Time",
        zh: "瞬间、岁月与日常时间",
        tip: "一辈子 is conversational for 'a lifetime'; 终身 is more formal ('lifelong', e.g., 终身学习).",
        teacher: "Practice distinguishing 一时 (for a moment/temporarily) and 瞬间 (in an instant).",
        items: [
          ["清晨 / 深夜 / 日夜 / 钟头", "qīngchén / shēnyè / rìyè / zhōngtóu", "early morning / late night / day and night / hour"],
          ["瞬间 / 一时 / 一阵 / 实时", "shùnjiān / yìshí / yízhèn / shíshí", "instant / temporarily / a burst of / real-time"],
          ["时机 / 时光 / 岁月", "shíjī / shíguāng / suìyuè", "opportunity / time / years"],
          ["岁数 / 一辈子 / 终身", "suìshu / yíbèizi / zhōngshēn", "age / a lifetime / lifelong"]
        ]
      },
      {
        kind: "vocab",
        title: "Space, Distance & Position",
        zh: "空间、距离与方位",
        tip: "起点 (starting point) ↔ 终点 (end point). 重心 can mean physical center of gravity or metaphorical 'core focus'.",
        teacher: "Ask students to locate 周边 (surrounding area) and 一带 (a stretch/region) on a local map.",
        items: [
          ["起点 / 终点 / 全程 / 延伸", "qǐdiǎn / zhōngdiǎn / quánchéng / yánshēn", "starting point / end point / whole journey / extend"],
          ["中央 / 重心 / 周边 / 一带", "zhōngyāng / zhòngxīn / zhōubiān / yídài", "center / core, gravity / periphery / region, area"],
          ["远方 / 遥远 / 远程 / 相连", "yuǎnfāng / yáoyuǎn / yuǎnchéng / xiānglián", "distant place / distant / remote / connected"],
          ["贴近 / 竖 / 线", "tiējìn / shù / xiàn", "press close to / vertical, erect / thread, line"]
        ]
      },
      {
        kind: "vocab",
        title: "Quantity, Ratio & Limits",
        zh: "数量、比例与限度",
        tip: "占比 (proportion/share) and 人均 (per capita) appear constantly in news and business reports.",
        teacher: "Drill: 这两款产品的价格相差不大，容量却差了一倍。",
        items: [
          ["数目 / 总计 / 剩余 / 占比", "shùmù / zǒngjì / shèngyú / zhànbǐ", "number, quantity / total / remaining / proportion"],
          ["人均 / 时速 / 容量 / 体积", "rénjūn / shísù / róngliàng / tǐjī", "per capita / speed per hour / capacity / volume"],
          ["相差 / 相等 / 限 / 限度", "xiāngchà / xiāngděng / xiàn / xiàndù", "differ / equal / limit / limit, extent"]
        ]
      },
      {
        kind: "vocab",
        title: "Sequence, Scale & Classifiers",
        zh: "系列、程度与量词",
        tip: "Pair nouns with HSK 6 classifiers: 一扇门 (a door), 一艘船 (a ship), 一株植物 (a plant), 两升水 (two liters of water).",
        teacher: "Note 足 can mean 'foot' or 'sufficient/fully' (e.g., 准备得很足).",
        items: [
          ["系列 / 一系列 / 诸多 / 微小", "xìliè / yíxìliè / zhūduō / wēixiǎo", "series / a series of / numerous / tiny"],
          ["足 / 圈 / 样 / 扇", "zú / quān / yàng / shàn", "sufficient / circle, ring / kind, type / mw for doors"],
          ["升 / 艘 / 株", "shēng / sōu / zhū", "liter / mw for ships / mw for plants"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students identify every time and spatial marker in these sentences.",
        items: [
          ["这项为期两周的调研将于本月中旬正式启动，目前已制定出一系列具体方案。", "Zhè xiàng wéiqī liǎng zhōu de diàoyán jiāng yú běn yuè zhōngxún zhèngshì qǐdòng, mùqián yǐ zhìdìng chū yíxìliè jùtǐ fāng'àn.", "This two-week survey will officially launch mid-month; a series of concrete plans are ready."],
          ["这条高速铁路把省会中央与周边一带紧密相连，全程时速可达三百公里。", "Zhè tiáo gāosù tiělù bǎ shěnghuì zhōngyāng yǔ zhōubiān yídài jǐnmì xiānglián, quánchéng shísù kě dá sānbǎi gōnglǐ.", "This high-speed rail closely connects the capital center with surrounding areas at speeds up to 300 km/h."],
          ["起初大家对远程办公的效率还有诸多顾虑，但事后统计显示人均产出不降反升。", "Qǐchū dàjiā duì yuǎnchéng bàngōng de xiàolǜ hái yǒu zhūduō gùlǜ, dàn shìhòu tǒngjì xiǎnshì rénjūn chǎnchū bú jiàng fǎn shēng.", "At first everyone had many doubts about remote work efficiency, yet afterward data showed per-capita output rose."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Planning a Project Timeline",
        zh: "情景对话：规划项目周期",
        tip: "Role-play scheduling a project using 上旬/下旬, 为期, 重心, and 贴近!",
        teacher: "Pairs map out a real or imaginary schedule with clear deadlines.",
        prompt: ["Your Turn", "这个项目预计下个月上旬启动，到目前为止……", "Zhège xiàngmù yùjì xià ge yuè shàngxún qǐdòng, dào mùqián wéizhǐ...", "This project is set to start early next month; so far..."],
        items: [
          ["你之前提过的那一系列培训，具体安排在什么时候？", "Nǐ zhīqián tíguò de nà yíxìliè péixùn, jùtǐ ānpái zài shénme shíhou?", "When is that series of trainings you mentioned earlier actually scheduled?", "A"],
          ["前期准备已经完成，预计下个月上旬开始，为期三周，下旬结束。", "Qiánqī zhǔnbèi yǐjīng wánchéng, yùjì xià ge yuè shàngxún kāishǐ, wéiqī sān zhōu, xiàxún jiéshù.", "Early prep is done; it starts early next month, lasts three weeks, and ends late next month.", "B"],
          ["节奏挺紧凑的。那这轮培训的重心是什么？", "Jiézòu tǐng jǐncòu de. Nà zhè lún péixùn de zhòngxīn shì shénme?", "That's a tight pace. What is the core focus of this round of training?", "A"],
          ["主要是贴近一线业务，帮新人把握工作周期，别等到事后才补救。", "Zhǔyào shì tiējìn yíxiàn yèwù, bāng xīnrén bǎwò gōngzuò zhōuqī, bié děngdào shìhòu cái bǔjiù.", "Mainly staying close to frontline work to help newcomers grasp work cycles rather than fixing things afterward.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-26",
    level: "hsk6",
    no: "26",
    title: "Problems, Conflict, Risk & Crisis",
    zh: "问题、冲突、风险与危机",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "Confronting Challenges & Crises",
        zh: "问题、冲突、风险与危机",
        tip: "Today's goal: talk accurately about disputes, system flaws, disasters, emergency rescue, and fraud.",
        teacher: "Note tone and register differences: 吵架 (everyday quarrel) vs 纠纷 (legal/formal dispute) vs 冲突 (clash/conflict).",
        items: []
      },
      {
        kind: "vocab",
        title: "Conflict, Disputes & War",
        zh: "冲突、争端与战争",
        tip: "争议 (controversy/dispute over an issue) vs 纠纷 (conflict of interest/dispute between parties).",
        teacher: "Contrast 对抗 (confront head-on) with 抵抗 (resist an attack or pressure).",
        items: [
          ["吵架 / 争吵 / 纠纷 / 争议", "chǎojià / zhēngchǎo / jiūfēn / zhēngyì", "quarrel / argue / dispute / controversy"],
          ["冲突 / 对立 / 对抗 / 抵抗", "chōngtū / duìlì / duìkàng / dǐkàng", "conflict / oppose / confront / resist"],
          ["斗争 / 争夺 / 夺取 / 占据", "dòuzhēng / zhēngduó / duóqǔ / zhànjù", "struggle / compete for / capture / occupy"],
          ["战斗 / 打仗 / 战争 / 武器", "zhàndòu / dǎzhàng / zhànzhēng / wǔqì", "battle / go to war / war / weapon"]
        ]
      },
      {
        kind: "vocab",
        title: "Attack, Coercion & Harm",
        zh: "攻击、逼迫与伤害",
        tip: "打击 can mean a physical strike, a crackdown (打击犯罪), or an emotional blow.",
        teacher: "Highlight 强迫 (active: force someone) vs 被迫 (passive: be forced to).",
        items: [
          ["攻击 / 打击 / 冲击 / 打架", "gōngjī / dǎjī / chōngjī / dǎjià", "attack / strike / impact, assault / fight"],
          ["杀 / 自杀 / 消灭 / 战胜", "shā / zìshā / xiāomiè / zhànshèng", "kill / suicide / annihilate / defeat"],
          ["败 / 暴力 / 害 / 损伤", "bài / bàolì / hài / sǔnshāng", "fail, be defeated / violence / harm / injure, damage"],
          ["逼 / 强迫 / 被迫 / 伤亡", "bī / qiǎngpò / bèipò / shāngwáng", "force / compel / be forced / casualties"]
        ]
      },
      {
        kind: "vocab",
        title: "Disasters, Explosions & Rescue",
        zh: "灾害、突发与救援",
        tip: "Scale of disaster words: 灾 (disaster) → 灾害 (calamity) → 灾难 (catastrophe).",
        teacher: "Practice: 消防队员第一时间赶赴灾区展开救援。",
        items: [
          ["灾 / 灾害 / 灾难 / 灾区", "zāi / zāihài / zāinàn / zāiqū", "disaster / calamity / catastrophe / disaster area"],
          ["旱灾 / 火灾 / 受灾 / 消防", "hànzāi / huǒzāi / shòuzāi / xiāofáng", "drought / fire disaster / disaster-hit / firefighting"],
          ["突发 / 爆发 / 爆 / 爆炸", "tūfā / bàofā / bào / bàozhà", "sudden / break out / burst / explode"],
          ["救命 / 救援 / 救灾", "jiùmìng / jiùyuán / jiùzāi", "save a life / rescue / disaster relief"]
        ]
      },
      {
        kind: "vocab",
        title: "Crisis, Risk & Calls for Help",
        zh: "危机、遭遇与求助",
        tip: "遭到 / 遭受 / 遭遇 all introduce negative events; 陷入 means 'fall into' (e.g., 陷入危机).",
        teacher: "Distinguish 求救 (cry for urgent rescue) from 求助 (seek help/advice) and 救助 (provide aid).",
        items: [
          ["危机 / 险 / 冒险 / 陷入", "wēijī / xiǎn / màoxiǎn / xiànrù", "crisis / dangerous / take a risk / fall into"],
          ["遭到 / 遭受 / 遭遇 / 求救", "zāodào / zāoshòu / zāoyù / qiújiù", "suffer / endure / encounter / cry for help"],
          ["求助 / 救助 / 挫折", "qiúzhù / jiùzhù / cuòzhé", "ask for help / rescue, aid / frustrate, setback"]
        ]
      },
      {
        kind: "vocab",
        title: "Obstacles, Flaws & Disruption",
        zh: "障碍、故障与干扰",
        tip: "漏洞 (loophole/bug) and 缺陷 (defect) describe system flaws; 阻碍 / 妨碍 / 干扰 describe interference.",
        teacher: "Contrast 损坏 (damage to an object) with 故障 (mechanical or technical malfunction).",
        items: [
          ["故障 / 损坏 / 短缺 / 混乱", "gùzhàng / sǔnhuài / duǎnquē / hùnluàn", "malfunction / damage / shortage / chaotic"],
          ["漏洞 / 缺陷 / 弱点 / 暴露", "lòudòng / quēxiàn / ruòdiǎn / bàolù", "loophole / defect / weakness / expose"],
          ["干扰 / 妨碍 / 阻碍", "gānrǎo / fáng'ài / zǔ'ài", "disturb / hinder / obstruct"],
          ["障碍 / 困扰 / 耽误", "zhàng'ài / kùnrǎo / dānwu", "obstacle / trouble / delay"]
        ]
      },
      {
        kind: "vocab",
        title: "Hardship, Noise & Deception",
        zh: "艰辛、噪声与欺骗",
        tip: "骗子 (swindler) uses 欺骗 (deception) so people 上当 (fall for a trick).",
        teacher: "Note 小偷儿 has erhua in standard HSK pronunciation (xiǎotōur).",
        items: [
          ["难点 / 艰难 / 艰辛", "nándiǎn / jiānnán / jiānxīn", "difficult point / difficult / arduous"],
          ["噪声 / 偷 / 小偷儿", "zàoshēng / tōu / xiǎotōur", "noise / steal / thief"],
          ["骗子 / 欺骗 / 上当", "piànzi / qīpiàn / shàngdàng", "swindler / deceive / be cheated"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Read aloud with clear phrasing around passive/adversative verbs like 遭到 and 陷入.",
        items: [
          ["突发火灾后，消防队伍迅速赶往现场救援，有效避免了更大规模的伤亡。", "Tūfā huǒzāi hòu, xiāofáng duìwǔ xùnsù gǎnwǎng xiànchǎng jiùyuán, yǒuxiào bìmiǎn le gèng dà guīmó de shāngwáng.", "After the sudden fire broke out, firefighters rushed to rescue on-site, effectively preventing greater casualties."],
          ["这次系统故障暴露出安全设计上的重大漏洞，如果不及时修复，公司将陷入信任危机。", "Zhè cì xìtǒng gùzhàng bàolù chū ānquán shèjì shàng de zhòngdà lòudòng, rúguǒ bù jíshí xiūfù, gōngsī jiāng xiànrù xìnrèn wēijī.", "This system malfunction exposed a major security loophole; if not fixed promptly, the company will fall into a trust crisis."],
          ["面对技术难点与资金短缺的双重困扰，团队历经艰辛，终于克服重重障碍战胜了挫折。", "Miànduì jìshù nándiǎn yǔ zījīn duǎnquē de shuāngchóng kùnrǎo, tuánduì lìjīng jiānxīn, zhōngyú kèfú chóngchóng zhàng'ài zhànshèng le cuòzhé.", "Facing both technical bottlenecks and funding shortages, the team endured hardships and overcame obstacles to defeat setbacks."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Handling a Crisis",
        zh: "情景对话：应对突发危机",
        tip: "Use 故障, 漏洞, 耽误, and 危机 in a workplace emergency briefing!",
        teacher: "Pairs brainstorm quick root-cause analysis and next steps.",
        prompt: ["Your Turn", "刚才系统突然出现故障，幸好我们及时发现了……", "Gāngcái xìtǒng tūrán chūxiàn gùzhàng, xìnghǎo wǒmen jíshí fāxiàn le...", "Just now the system suddenly malfunctioned; luckily we spotted..."],
        items: [
          ["不好了，刚才服务器遭到恶意攻击，好几项服务都中断了！", "Bùhǎo le, gāngcái fúwùqì zāodào èyì gōngjī, hǎojǐ xiàng fúwù dōu zhōngduàn le!", "Bad news—our servers just suffered a malicious attack and several services went down!", "A"],
          ["先别混乱！技术组查清楚是哪个漏洞暴露出来了吗？", "Xiān bié hùnluàn! Jìshùzǔ chá qīngchu shì nǎge lòudòng bàolù chūlái le ma?", "Don't panic! Has tech found which loophole was exposed?", "B"],
          ["已经定位到难点了，但修复需要两小时，我怕耽误客户使用，引发更大的纠纷。", "Yǐjīng dìngwèi dào nándiǎn le, dàn xiūfù xūyào liǎng xiǎoshí, wǒ pà dānwu kèhù shǐyòng, yǐnfā gèng dà de jiūfēn.", "We located the bottleneck, but fixing takes two hours; I'm worried delaying clients could spark bigger disputes.", "A"],
          ["马上向外部求助并发布公告，坦诚说明情况反而能化解信任危机。", "Mǎshàng xiàng wàibù qiúzhù bìng fābù gōnggào, tǎnchéng shuōmíng qíngkuàng fǎn'ér néng huàjiě xìnrèn wēijī.", "Seek external support right away and issue a notice—being transparent will actually defuse the trust crisis.", "B"]
        ]
      }
    ]
  },
  {
    id: "hsk6-27",
    level: "hsk6",
    no: "27",
    title: "Grammar, Connectors, Adverbs & Formal Discourse",
    zh: "语法、连词、副词与书面表达",
    homework: [],
    slides: [
      {
        kind: "intro",
        title: "High-Level Discourse & Precision",
        zh: "语法、连词、副词与书面表达",
        tip: "Today's goal: master HSK 6 conjunctions, literary adverbs, negative structures, and formal prepositions.",
        teacher: "Remind students that mastering these 99 structural words transforms intermediate speech into fluent, formal Chinese!",
        items: []
      },
      {
        kind: "vocab",
        title: "Conjunctions & Logical Connectors",
        zh: "连词与逻辑关联",
        tip: "以便 (so that + positive goal) ↔ 以免 (so as not to / lest + unwanted outcome).",
        teacher: "Contrast 与其 A 不如 B (rather than A, better B) with 要么 A 要么 B (either A or B).",
        items: [
          ["即便 / 就算 / 虽 / 除非", "jíbiàn / jiùsuàn / suī / chúfēi", "even if / even though / although / unless"],
          ["要么 / 与其 / 进而 / 加以", "yàome / yǔqí / jìn'ér / jiāyǐ", "either... or / rather than / and then / apply, add"],
          ["以便 / 以免 / 为此 / 之所以", "yǐbiàn / yǐmiǎn / wèicǐ / zhīsuǒyǐ", "so that / lest / therefore / the reason why"],
          ["因 / 不料 / 倒是 / 则", "yīn / búliào / dàoshì / zé", "because / unexpectedly / contrary to expectation / then, or"]
        ]
      },
      {
        kind: "vocab",
        title: "Negation, Limits & Necessity",
        zh: "否定、限制与必然",
        tip: "未必 (not necessarily) softens disagreement; 不至于 (not to the point of) reassures someone.",
        teacher: "Practice: 事情未必那么糟，也不至于无法挽回。",
        items: [
          ["未 / 未必 / 不曾 / 不至于", "wèi / wèibì / bùcéng / búzhìyú", "not yet / not necessarily / never / unlikely to"],
          ["不得 / 不宜 / 不成 / 毫不", "bùdé / bùyí / bùchéng / háo bù", "must not / inadvisable / won't do / not at all"],
          ["毫无 / 难免 / 无疑 / 限于", "háo wú / nánmiǎn / wúyí / xiànyú", "completely without / inevitable / undoubtedly / limited to"],
          ["只得 / 只顾 / 除 / 从未", "zhǐdé / zhǐgù / chú / cóngwèi", "have to / only care about / except / never"]
        ]
      },
      {
        kind: "vocab",
        title: "Frequency, Continuity & Timing",
        zh: "频率、持续与瞬间",
        tip: "Verb + 不已 (e.g., 激动不已 'endlessly excited'); 不禁 + verb (e.g., 不禁笑了起来 'couldn't help laughing').",
        teacher: "Contrast 接连 (one after another in quick succession) with 一再 / 再三 (repeatedly, stressing effort/warning).",
        items: [
          ["不时 / 不禁 / 不已 / 不止", "bùshí / bùjīn / bùyǐ / bùzhǐ", "at times / cannot help / endlessly / incessantly"],
          ["接连 / 一再 / 再三 / 仍旧", "jiēlián / yízài / zàisān / réngjiù", "in a row / repeatedly / over and over / still"],
          ["依旧 / 一向 / 日益 / 顿时", "yījiù / yíxiàng / rìyì / dùnshí", "as before / consistently / increasingly / immediately"],
          ["眼看 / 赶忙 / 当场", "yǎnkàn / gǎnmáng / dāngchǎng", "soon / hurriedly / on the spot"]
        ]
      },
      {
        kind: "vocab",
        title: "Degree, Precision & Scope",
        zh: "程度、精确与范围",
        tip: "好不 + adjective actually means 'VERY' (e.g., 好不热闹 = very lively), not 'not'! 好容易 = 'with great difficulty'.",
        teacher: "Drill 恰好 vs 恰恰: 恰好 often fits lucky timing; 恰恰 highlights exact match or sharp contrast.",
        items: [
          ["极为 / 较为 / 恰好 / 恰恰", "jíwéi / jiàowéi / qiàhǎo / qiàqià", "extremely / relatively / just right / exactly"],
          ["好不 / 好容易 / 总算 / 算是", "hǎobù / hǎoróngyì / zǒngsuàn / suànshì", "very, really / with difficulty / finally / considered as"],
          ["大致 / 大都 / 凡是 / 处处", "dàzhì / dàdū / fánshì / chùchù", "roughly / mostly / every, all / everywhere"],
          ["一律 / 一一 / 一道 / 一同", "yílǜ / yīyī / yídào / yìtóng", "uniformly / one by one / together / along with"]
        ]
      },
      {
        kind: "vocab",
        title: "Manner, Intent & Modality",
        zh: "方式、刻意与情态",
        tip: "特地 / 特意 both mean 'specially/on purpose', while 白白 means 'in vain / wasted'.",
        teacher: "Highlight 得以 ('was able to, thanks to...') vs 足以 ('sufficient to...').",
        items: [
          ["白白 / 明明 / 默默 / 偷偷", "báibái / míngmíng / mòmò / tōutōu", "in vain / obviously / silently / secretly"],
          ["特 / 特地 / 特意 / 一口气", "tè / tèdì / tèyì / yìkǒuqì", "especially / specially / deliberately / in one breath"],
          ["尽 / 多亏 / 足以 / 得以", "jìn / duōkuī / zúyǐ / déyǐ", "to the utmost / thanks to / sufficient to / able to"]
        ]
      },
      {
        kind: "vocab",
        title: "Reference & Formal Verbs",
        zh: "指代与书面动词",
        tip: "前者 (the former) vs 后者 (the latter); 该 + noun = 'that/the aforementioned...' in formal documents.",
        teacher: "Practice formal verb collocations: 给予支持, 涉及隐私, 借助工具, 出于好意.",
        items: [
          ["本身 / 该 / 前者 / 后者", "běnshēn / gāi / qiánzhě / hòuzhě", "itself / that, such / the former / the latter"],
          ["上述 / 原本 / 出于 / 借助", "shàngshù / yuánběn / chūyú / jièzhù", "above-mentioned / originally / due to / use as means"],
          ["给予 / 涉及 / 属 / 犹如", "jǐyǔ / shèjí / shǔ / yóurú", "give / involve / belong to / as if"]
        ]
      },
      {
        kind: "vocab",
        title: "Prepositions, Questions & Particles",
        zh: "介词、疑问与助词",
        tip: "至于 ('as for') shifts topic; 趁 ('while/taking advantage of') pairs with 趁早 or 趁着天气好.",
        teacher: "Contrast formal 所 (所见所闻) and 为何 (why) with spoken sentence-final 啦 and 嘛.",
        items: [
          ["归 / 透过 / 于 / 趁", "guī / tòuguò / yú / chèn", "return, by / through / in, at, to / take advantage of"],
          ["冲 / 为何 / 至于 / 所", "chòng / wèihé / zhìyú / suǒ", "towards / why / as for / nominalizing particle"],
          ["得了 / 啦 / 嘛 / 也好", "déle / la / ma / yěhǎo", "finished, stop / excitement particle / obviousness particle / that's fine"]
        ]
      },
      {
        kind: "fluency",
        title: "Reading Fluency",
        zh: "阅读流利度练习",
        tip: "Hide Pinyin on the second pass!",
        teacher: "Have students underline every connector and formal preposition before reading aloud.",
        items: [
          ["即便任务再繁重，我们也要提前做好上述准备，以便顺利推进，以免白白浪费时间。", "Jíbiàn rènwu zài fánzhòng, wǒmen yě yào tíqián zuòhǎo shàngshù zhǔnbèi, yǐbiàn shùnlì tuījìn, yǐmiǎn báibái làngfèi shíjiān.", "Even if the task is heavy, we must make the above preparations in advance so it goes smoothly and avoids wasting time in vain."],
          ["该方案之所以得以通过，多亏了团队一再完善细节，进而使各方意见最终趋于一致。", "Gāi fāng'àn zhīsuǒyǐ déyǐ tōngguò, duōkuī le tuánduì yízài wánshàn xìjié, jìn'ér shǐ gèfāng yìjiàn zuìzhōng qūyú yízhì.", "The reason the plan could pass was thanks to the team repeatedly refining details, thereby aligning everyone's views."],
          ["与其一味抱怨环境日益复杂，倒不如趁现在借助新技术提升自身能力，这无疑更明智。", "Yǔqí yíwèi bàoyuàn huánjìng rìyì fùzá, dàobùrú chèn xiànzài jièzhù xīn jìshù tíshēng zìshēn nénglì, zhè wúyí gèng míngzhì.", "Rather than endlessly complaining about growing complexity, it's wiser to leverage new tech now to improve our own skills."]
        ]
      },
      {
        kind: "dialogue",
        title: "Conversation: Debating a Decision",
        zh: "情景对话：理性讨论方案",
        tip: "Use 之所以, 未必, 恰好, and 至于 to sound persuasive and natural!",
        teacher: "Pairs debate two options (前者 vs 后者) using at least 4 connectors from the deck.",
        prompt: ["Your Turn", "在我看来，这件事之所以重要，是因为……", "Zài wǒ kànlái, zhè jiàn shì zhīsuǒyǐ zhòngyào, shì yīnwèi...", "In my view, the reason this matters is because..."],
        items: [
          ["你看了刚才发的那两份方案吗？前者稳妥，后者更有创新性，你倾向哪一个？", "Nǐ kàn le gāngcái fā de nà liǎng fèn fāng'àn ma? Qiánzhě wěntuǒ, hòuzhě gèng yǒu chuàngxīnxìng, nǐ qīngxiàng nǎ yí ge?", "Did you read those two proposals sent earlier? The former is steady, the latter more innovative—which do you prefer?", "A"],
          ["我倒是觉得后者虽有风险，但未必不能控制，而且恰好符合我们日益增长的需求。", "Wǒ dàoshì juéde hòuzhě suī yǒu fēngxiǎn, dàn wèibì bù néng kòngzhì, érqiě qiàhǎo fúhé wǒmen rìyì zēngzhǎng de xūqiú.", "Actually, although the latter carries risk, it's not necessarily uncontrollable, and it happens to fit our growing needs.", "B"],
          ["有道理！那我们再三核对一下预算，以免到时候出现资金不足的问题。", "Yǒu dàolǐ! Nà wǒmen zàisān héduì yíxià yùsuàn, yǐmiǎn dào shíhou chūxiàn zījīn bùzú de wèntí.", "Makes sense! Let's double-check the budget repeatedly lest we run short on funds later.", "A"],
          ["好，细节方面咱们明天一同讨论，至于最终审批，归部门负责人拍板嘛！", "Hǎo, xìjié fāngmiàn zánmen míngtiān yìtóng tǎolùn, zhìyú zuìzhōng shěnpī, guī bùmén fùzérén pāibǎn ma!", "Okay, we'll discuss details together tomorrow; as for final approval, that's up to the department head!", "B"]
        ]
      }
    ]
  }
];
