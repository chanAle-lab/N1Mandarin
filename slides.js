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
  }
];
