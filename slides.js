/* Classroom Lesson Slide Decks for the For Teachers (#/about) tab.
   Adapted from the user's teaching PowerPoints with clickable audio & pinyin toggles. */
window.TEACHER_DECKS = [
  {
    id: "lesson-1",
    no: "01",
    title: "Fundamentals, Pinyin, Strokes & Radicals",
    zh: "基础入门 · 拼音、笔画与偏旁",
    homework: ["tones", "initials-finals", "characters"],
    slides: [
      {
        title: "Welcome to Mandarin Chinese",
        zh: "欢迎学习中文 · 问候",
        tip: "This course covers the fundamentals of Mandarin (and no, not the oranges!). Start with basic greetings and asking names.",
        items: [
          ["你好吗？", "nǐ hǎo ma?", "How are you?"],
          ["我很好，你呢？", "wǒ hěn hǎo, nǐ ne?", "I'm very good, and you?"],
          ["你叫什么名字呢？", "nǐ jiào shénme míngzi ne?", "What are you called?"],
          ["我叫……", "wǒ jiào...", "I am called..."],
          ["你的名字是什么？", "nǐ de míngzi shì shénme?", "What is your name?"],
          ["你姓什么？", "nǐ xìng shénme?", "What is your last name?"],
          ["我姓……", "wǒ xìng...", "My surname is..."]
        ]
      },
      {
        title: "Age, Formality & Where You Are From",
        zh: "年龄、礼貌用语与国籍",
        tip: "Use 您 (nín) instead of 你 (nǐ) for elders or formal respect. For numbers above 10, just combine them: 17 = 十七, 27 = 二十七.",
        items: [
          ["你多大了？", "nǐ duō dà le?", "How old are you?"],
          ["我……岁了。", "wǒ... suì le.", "I am ... years old."],
          ["您", "nín", "you (polite / respectful)"],
          ["你是哪里人？", "nǐ shì nǎlǐ rén?", "Where are you from?"],
          ["我从……来", "wǒ cóng... lái", "I come from..."],
          ["英国 / 苏格兰", "Yīngguó / Sūgélán", "England / Scotland"],
          ["中国 / 法国", "Zhōngguó / Fǎguó", "China / France"]
        ]
      },
      {
        title: "Introduction to Pinyin & The 4 Tones",
        zh: "拼音与四声",
        tip: "Pinyin is our phonetic alphabet—always lowercase and grouped by word. Be careful: the wrong tone changes the meaning completely!",
        items: [
          ["妈", "mā (1st tone)", "mother — high & flat"],
          ["麻", "má (2nd tone)", "hemp / fibre — rising"],
          ["马", "mǎ (3rd tone)", "horse — dipping"],
          ["骂", "mà (4th tone)", "to curse / scold — sharp falling"],
          ["吗", "ma (neutral)", "question particle — light & short"],
          ["你 / 吃 / 是 / 中", "nǐ / chī / shì / zhōng", "Initial + Final examples (download Pleco!)"]
        ]
      },
      {
        title: "Basic Writing Strokes & Numbers",
        zh: "基本笔画与数字",
        tip: "Imagine writing with a brush: start from top to bottom, left to right. Box shapes (口) close on the final stroke using Tian Zi Ge (田字格) grid paper.",
        items: [
          ["点 / 横 / 竖", "diǎn / héng / shù", "Dot / Horizontal / Vertical"],
          ["撇 / 捺 / 横折钩", "piě / nà / héng zhé gōu", "Left-fall / Right-fall / Turn-hook"],
          ["一 二 三 四 五", "yī èr sān sì wǔ", "1, 2, 3, 4, 5"],
          ["六 七 八 九 十", "liù qī bā jiǔ shí", "6, 7, 8, 9, 10"],
          ["百 / 千 / 万", "bǎi / qiān / wàn", "100 / 1,000 / 10,000"]
        ]
      },
      {
        title: "Fun & Logical Characters: Radicals",
        zh: "偏旁部首的奥妙",
        tip: "Radicals give the meaning category and organize dictionaries. Swapping a radical changes the meaning while often keeping the sound!",
        items: [
          ["你 (亻 + 尔)", "nǐ", "Person radical 亻 (from 人) → 'you'"],
          ["木 → 林 → 森", "mù → lín → sēn", "1 tree (wood) → 2 trees (forest) → 3 trees (dense woods)"],
          ["淋 / 琳 / 霖", "lín / lín / lín", "Water 氵(pour) / King 王 (jade) / Rain 雨 (continuous rain) — same pinyin!"],
          ["火 → 灭", "huǒ → miè", "Fire (火) with a lid put over it → extinguish (灭)!"]
        ]
      }
    ]
  },
  {
    id: "lesson-2",
    no: "02",
    title: "Basic Conversations & Classroom Phrases",
    zh: "日常对话与课堂用语",
    homework: ["greetings"],
    slides: [
      {
        title: "How People Actually Greet",
        zh: "地道打招呼",
        tip: "Textbooks teach 你好 and 你好吗, but in real life native speakers often keep it casual!",
        items: [
          ["你好 / 嗨", "nǐ hǎo / hāi", "Hello / Hey!"],
          ["再见 / 拜", "zàijiàn / bài", "Goodbye / Bye!"],
          ["喂", "wèi", "Hello? (on the phone)"],
          ["最近咋样？", "zuìjìn zǎyàng?", "How have you been recently?"],
          ["好久没见！", "hǎojiǔ méi jiàn!", "Long time no see!"],
          ["欢迎 / 早上好 / 晚安 / 大家好", "huānyíng / zǎoshang hǎo / wǎn'ān / dàjiā hǎo", "Welcome / Good morning / Good night / Hello everyone"]
        ]
      },
      {
        title: "Mannerisms & Humble Compliments",
        zh: "礼貌用语与谦虚回应",
        tip: "In Chinese culture, we don't accept compliments too directly—we deflect humbly with 哪里 (where?!) or 还行 (it's okay).",
        items: [
          ["好的 / 可以", "hǎo de / kěyǐ", "Okay / Sure / Can do"],
          ["谢谢 / 不客气", "xièxie / bú kèqi", "Thank you / You're welcome"],
          ["没关系 / 不用", "méiguānxi / búyòng", "No worries / No need"],
          ["慢走 / 小事", "màn zǒu / xiǎoshì", "Take care (walk slowly) / Small matter"],
          ["你好棒！", "nǐ hǎo bàng!", "You're amazing!"],
          ["哪里哪里 / 还行", "nǎli nǎli / háixíng", "Not at all! / It's alright (humble reply)"]
        ]
      },
      {
        title: "Pronouns & High-Frequency Words",
        zh: "代词与高频词",
        tip: "他 (he) and 她 (she) sound identical (tā), but the radical tells them apart: 人 (person) vs 女 (female).",
        items: [
          ["我 / 你 / 他 / 她", "wǒ / nǐ / tā / tā", "I / You / He / She"],
          ["是 / 不 / 要 / 想要", "shì / bù / yào / xiǎngyào", "is / not / need / would like to"],
          ["能 / 会 / 什么", "néng / huì / shénme", "can / know how to / what"],
          ["有 / 有事 / 有的 / 有些", "yǒu / yǒushì / yǒude / yǒuxiē", "have / something's up / some"],
          ["这个 / 那个", "zhège / nàge", "this one / that one (个 measure word)"]
        ]
      },
      {
        title: "Classroom Survival Phrases",
        zh: "课堂生存短语",
        tip: "Use these in every lesson whenever you need the teacher to repeat or slow down.",
        items: [
          ["你们听懂了吗？", "nǐmen tīng dǒng le ma?", "Did you understand?"],
          ["我听懂了 / 我没听懂", "wǒ tīng dǒng le / wǒ méi tīng dǒng", "I understood / I didn't understand"],
          ["你们有没有问题？", "nǐmen yǒu méiyǒu wèntí?", "Do you have any questions?"],
          ["没有 / 有，请问……", "méiyǒu / yǒu, qǐngwèn...", "Nope / Yes, may I ask..."],
          ["你说什么？请再说一遍。", "nǐ shuō shénme? qǐng zài shuō yíbiàn.", "What did you say? Please say it again."],
          ["请说慢一点。", "qǐng shuō màn yìdiǎn.", "Please say it slower."],
          ["这个词是什么意思？", "zhège cí shì shénme yìsi?", "What does this word mean?"]
        ]
      }
    ]
  },
  {
    id: "lesson-3",
    no: "03",
    title: "HSK 1 Core Vocab & Word Clouds",
    zh: "HSK 1 核心词汇与词云",
    homework: ["tricky-sounds", "directions"],
    slides: [
      {
        title: "Essential Adjectives",
        zh: "常用形容词",
        tip: "Opposites are easy to pair together: 多/少 (more/less), 大/小 (big/small).",
        items: [
          ["多 / 少", "duō / shǎo", "many, more / few, less"],
          ["大 / 中 / 小", "dà / zhōng / xiǎo", "big / medium / small"],
          ["高兴 / 漂亮", "gāoxìng / piàoliang", "happy, joyful / beautiful"],
          ["好玩儿", "hǎowánr", "fun, interesting"],
          ["忙 / 新", "máng / xīn", "busy / new"]
        ]
      },
      {
        title: "Core Action Verbs",
        zh: "核心动词 · And Action!",
        tip: "Watch out for the tone difference between 买 (mǎi, 3rd tone = buy) and 卖 (mài, 4th tone = sell)!",
        items: [
          ["坐 / 来 / 回 / 去", "zuò / lái / huí / qù", "sit / come / return / go"],
          ["住 / 开 / 做 / 叫", "zhù / kāi / zuò / jiào", "live / open / do / be called"],
          ["买 / 卖 / 不要 / 给", "mǎi / mài / búyào / gěi", "buy / sell / don't want / give"],
          ["会 / 觉得 / 请问", "huì / juéde / qǐngwèn", "can (learned skill) / think / excuse me"],
          ["休息 / 知道 / 做饭", "xiūxi / zhīdào / zuòfàn", "rest / know / cook"]
        ]
      },
      {
        title: "Word Cloud: 打 (dǎ)",
        zh: "词云：打",
        tip: "打 literally means 'to hit', but in compounds it carries the idea of sending force or action—from typing to making phone calls!",
        items: [
          ["打", "dǎ", "to hit / take action"],
          ["打电话", "dǎ diànhuà", "to make a phone call"],
          ["打字", "dǎzì", "to type"],
          ["打雷", "dǎléi", "to thunder / storm"],
          ["打针", "dǎzhēn", "to get an injection"],
          ["打印", "dǎyìn", "to print"]
        ]
      },
      {
        title: "Word Cloud: 那 (nà)",
        zh: "词云：那",
        tip: "Combine 那 (that) with place or quantity suffixes to point out anything at a distance.",
        items: [
          ["那", "nà", "that"],
          ["那边", "nàbiān", "over there"],
          ["那个", "nàge", "that one"],
          ["那里 / 那儿", "nàlǐ / nàr", "there / where"],
          ["那些", "nàxiē", "those"]
        ]
      }
    ]
  },
  {
    id: "lesson-4",
    no: "04",
    title: "Everyday Responses, Feelings & Slang",
    zh: "自然回应、情绪表达与流行语",
    homework: ["idioms"],
    slides: [
      {
        title: "Everyday Conversational Responses",
        zh: "自然回应",
        tip: "These short phrases make your Mandarin sound instantly natural and fluent.",
        items: [
          ["到时候再说。", "dào shíhou zài shuō.", "We'll figure it out when the time comes."],
          ["我也是 / 我也是这么想的。", "wǒ yě shì / wǒ yě shì zhème xiǎng de.", "Me too / That's what I think too."],
          ["你说得对 / 有道理", "nǐ shuō de duì / yǒu dàolǐ", "You're right / That makes sense"],
          ["我懂 / 我知道 / 没错 / 对啊", "wǒ dǒng / wǒ zhīdào / méicuò / duì a", "I get it / I know / Exactly / Right!"],
          ["可不是嘛 / 就是 / 其实", "kě bú shì ma / jiùshì / qíshí", "Exactly! / Like... / Actually..."],
          ["不一定 / 谁知道呢 / 说不准", "bù yídìng / shéi zhīdào ne / shuō bu zhǔn", "Not necessarily / Who knows? / Hard to say"]
        ]
      },
      {
        title: "Time, Reassurance & Surprise",
        zh: "时间、安慰与惊讶",
        tip: "Handy quick-reaction phrases for daily situations.",
        items: [
          ["等会儿 / 等一下 / 马上", "děng huìr / děng yíxià / mǎshàng", "Hang on / Wait a sec / Right away"],
          ["慢点 / 别急", "màn diǎn / bié jí", "Slow down / Don't rush"],
          ["放心吧 / 别担心", "fàngxīn ba / bié dānxīn", "Don't worry about it"],
          ["小心点 / 注意安全", "xiǎoxīn diǎn / zhùyì ānquán", "Be careful / Stay safe"],
          ["没事 / 没问题", "méi shì / méi wèntí", "No worries / No problem"],
          ["真的吗？ / 真的假的？ / 不会吧！", "zhēn de ma? / zhēn de jiǎ de? / bú huì ba!", "Really? / For real? / No way!"]
        ]
      },
      {
        title: "Reactions & Daily Feelings",
        zh: "反应与日常感受",
        tip: "Add 死了 (sǐ le, 'to death') after an adjective for dramatic emphasis!",
        items: [
          ["好吧 / 都行 / 可以 / 行", "hǎo ba / dōu xíng / kěyǐ / xíng", "Alright / Either is fine / Sure"],
          ["随便 / 算了 / 看情况 / 再说吧", "suíbiàn / suàn le / kàn qíngkuàng / zài shuō ba", "Whatever / Never mind / Depends / We'll see"],
          ["太棒了 / 太好了 / 太夸张了", "tài bàng le / tài hǎo le / tài kuāzhāng le", "Awesome! / Great! / That's insane!"],
          ["好尴尬 / 好无聊", "hǎo gāngà / hǎo wúliáo", "So awkward / So boring"],
          ["累死我了 / 饿死我了 / 渴死我了", "lèi sǐ wǒ le / è sǐ wǒ le / kě sǐ wǒ le", "Exhausted / Starving / So thirsty"],
          ["笑死我了 / 吓死我了", "xiào sǐ wǒ le / xià sǐ wǒ le", "Dying of laughter / Scared me to death"]
        ]
      },
      {
        title: "Idioms & Modern Chinese Slang",
        zh: "祝福成语与网络热词",
        tip: "Modern slang makes Mandarin fun—from watching drama ('eating melon') to getting hooked on something!",
        items: [
          ["一路顺利", "yílù shùnlì", "Have a smooth journey!"],
          ["吃瓜", "chī guā", "Just here for the drama (lit. eating watermelon)"],
          ["真香", "zhēn xiāng", "Okay... I actually love it now!"],
          ["离谱", "lípǔ", "That's ridiculous / outrageous!"],
          ["上头了", "shàngtóu le", "Hooked / addicted!"]
        ]
      }
    ]
  },
  {
    id: "lesson-5",
    no: "05",
    title: "Sentence Structure & Grammar",
    zh: "句型结构与核心语法",
    homework: ["measure-words", "question-words", "de-de-de", "le-guo", "comparisons", "connectors"],
    slides: [
      {
        title: "Word Order: Subject + Time + Location + Verb + Object",
        zh: "语序：主语 + 时间 + 地点 + 动词 + 宾语",
        tip: "Basic SVO matches English, but Time and Location ALWAYS move BEFORE the verb!",
        items: [
          ["我吃苹果。", "wǒ chī píngguǒ.", "I eat apples. (SVO)"],
          ["我昨天在学校吃苹果。", "wǒ zuótiān zài xuéxiào chī píngguǒ.", "I ate apples at school yesterday. (Time + Place before Verb)"],
          ["我们 / 你们 / 他们 / 它们", "wǒmen / nǐmen / tāmen / tāmen", "Add 们 to make pronouns plural"],
          ["我的 / 你的 / 他的 / 她的", "wǒ de / nǐ de / tā de / tā de", "Add 的 to show possession"]
        ]
      },
      {
        title: "Particles & Question Words",
        zh: "语气词与疑问词",
        tip: "Put 吗/呢/吧 at the end of a sentence. Question words (谁, 什么, 哪儿) stay right where the answer goes.",
        items: [
          ["……吗？ / ……呢？", "...ma? / ...ne?", "Yes/no question / 'What about...?' or rhetorical"],
          ["去吃苹果吧 / 对吧", "qù chī píngguǒ ba / duì ba", "吧 at end: suggestion or confirmation ('right?')"],
          ["干吗？ / 怎么……呢？ / 为什么……呢？", "gànmá? / zěnme...ne? / wèishénme...ne?", "What's up? / How? / Why?"],
          ["哪 / 哪儿 / 谁 / 什么 / 怎么 / 怎么样", "nǎ / nǎr / shéi / shénme / zěnme / zěnmeyàng", "which / where / who / what / how / how about"]
        ]
      },
      {
        title: "Measure Words & Time / Dates",
        zh: "量词、时间与日期",
        tip: "Never forget a measure word between a number and noun—and use 两 (not 二) before measure words! Dates go Year → Month → Day.",
        items: [
          ["一个苹果 / 两个苹果", "yí ge píngguǒ / liǎng ge píngguǒ", "1 apple / 2 apples (use 两 before 量词!)"],
          ["个 / 岁 / 本 / 张 / 件 / 只", "gè / suì / běn / zhāng / jiàn / zhī", "general / age / books / flat / clothes / animals"],
          ["多少 / 几 / 些 / 块 / 半", "duōshǎo / jǐ / xiē / kuài / bàn", "how many / a few / some / piece / half"],
          ["2026年9月11号", "2026 nián 9 yuè 11 hào", "Year + Month + Day"],
          ["一点 / 两点半 / 几点了？", "yì diǎn / liǎng diǎn bàn / jǐ diǎn le?", "1:00 / 2:30 / What time is it?"],
          ["星期一 ~ 星期日 / 星期天", "xīngqīyī ~ xīngqīrì / xīngqītiān", "Monday to Sunday (天 conversational, 日 formal)"]
        ]
      },
      {
        title: "的 / 得 / 地, 了 & 在",
        zh: "结构助词与动态助词",
        tip: "Three 'de's: 的 before nouns, 地 before verbs, 得 after verbs! Use 了 for completed/new state, and 在 for ongoing actions or locations.",
        items: [
          ["我的苹果", "wǒ de píngguǒ", "Adjective/Pronoun + 的 + Noun"],
          ["认真地学习", "rènzhēn de xuéxí", "Adverb + 地 + Verb"],
          ["跑得很快", "pǎo de hěn kuài", "Verb + 得 + Degree/Adverb"],
          ["我吃了苹果 / 太美了！", "wǒ chī le píngguǒ / tài měi le!", "了 shows completed action or exclamation"],
          ["我在家 / 我在吃……", "wǒ zài jiā / wǒ zài chī...", "在 + location ('at') vs 在 + verb ('-ing')"]
        ]
      },
      {
        title: "Negation, Comparisons & Conjunctions",
        zh: "否定、比较与关联词",
        tip: "Use 不 for habits/future, 没 for past actions that didn't happen, 没有 for 'don't have', and 别 for 'don't!'.",
        items: [
          ["我不吃 / 我没吃 / 我没有 / 别吃", "wǒ bù chī / wǒ méi chī / wǒ méiyǒu / bié chī", "don't (habit) / didn't / don't have / don't! (command)"],
          ["很 / 最 / 太 / 比 / 每 / 第 / 都", "hěn / zuì / tài / bǐ / měi / dì / dōu", "very / most / too / vs / every / ordinal / all"],
          ["和 / 又……又……", "hé / yòu... yòu...", "and (nouns) / both... and... (adjectives)"],
          ["或者 (statement) / 还是 (question)", "huòzhě / háishi", "or (choices)"],
          ["因为……所以……", "yīnwèi... suǒyǐ...", "because... therefore..."],
          ["虽然……但是…… / 不过 / 反而", "suīrán... dànshì... / búguò / fǎn'ér", "although... but / however / on the contrary"]
        ]
      }
    ]
  },
  {
    id: "lesson-6",
    no: "06",
    title: "Topic Vocab & Spiritual / Ministry Terms",
    zh: "主题词汇与属灵词汇",
    homework: ["food-drink", "directions"],
    slides: [
      {
        title: "5 Senses, Body & Health",
        zh: "五官、身体与健康",
        tip: "Pair actions with body parts—and learn how to tell a doctor you don't feel well.",
        items: [
          ["说 / 听 / 读 / 写 / 看", "shuō / tīng / dú / xiě / kàn", "speak / listen / read / write / look"],
          ["看见 / 听见 / 唱歌", "kànjiàn / tīngjiàn / chànggē", "see / hear / sing a song"],
          ["头 / 眼睛 / 口 / 心 / 手 / 腿 / 脚", "tóu / yǎnjing / kǒu / xīn / shǒu / tuǐ / jiǎo", "head / eyes / mouth / heart / hand / leg / foot (credit: Hanyu Zhou)"],
          ["我不舒服！", "wǒ bù shūfu!", "I don't feel well!"],
          ["生病 / 看病 / 医生 / 医院", "shēngbìng / kànbìng / yīshēng / yīyuàn", "get sick / see a doctor / doctor / hospital"]
        ]
      },
      {
        title: "Family, People & School",
        zh: "家庭、称呼与学校",
        tip: "Chinese distinguishes older vs younger siblings! Uncle (叔叔) and Auntie (阿姨) are also used politely for adults.",
        items: [
          ["爸爸 / 妈妈 / 父母", "bàba / māmā / fùmǔ", "father / mother / parents"],
          ["哥哥 / 弟弟 / 姐姐 / 妹妹", "gēge / dìdi / jiějie / mèimei", "older brother / younger brother / older sister / younger sister"],
          ["叔叔 / 阿姨 / 朋友", "shūshu / āyí / péngyou", "uncle / auntie / friend"],
          ["儿子 / 女儿 / 男朋友 / 女朋友", "érzi / nǚ'ér / nánpéngyou / nǚpéngyou", "son / daughter / boyfriend / girlfriend"],
          ["你现在学习什么呢？", "nǐ xiànzài xuéxí shénme ne?", "What are you studying now?"],
          ["大学 / 学校 / 老师 / 学生 / 同学", "dàxué / xuéxiào / lǎoshī / xuésheng / tóngxué", "university / school / teacher / student / classmate"]
        ]
      },
      {
        title: "Food, Drinks & Personal Favorites",
        zh: "饮食与喜好",
        tip: "Ask friends what they love eating most: 你最喜欢吃什么呢？",
        items: [
          ["你最喜欢吃什么呢？", "nǐ zuì xǐhuan chī shénme ne?", "What do you like eating the most?"],
          ["苹果 / 香蕉 / 米饭 / 面条儿", "píngguǒ / xiāngjiāo / mǐfàn / miàntiáor", "apple / banana / rice / noodles"],
          ["肉 / 鸡肉 / 鸡蛋 / 包子 / 饺子", "ròu / jīròu / jīdàn / bāozi / jiǎozi", "meat / chicken / egg / baozi / dumplings"],
          ["咖啡 (✨💖☕ Credit: Sienna Lysiak ☕💖✨) / 茶 / 牛奶 / 水", "kāfēi / chá / niúnǎi / shuǐ", "coffee / tea / milk / water"],
          ["早饭 / 午饭 / 晚饭 / 饭店", "zǎofàn / wǔfàn / wǎnfàn / fàndiàn", "breakfast / lunch / dinner / restaurant"]
        ]
      },
      {
        title: "Places, Travel & Word Clouds (电 / 下)",
        zh: "地点、出行与词云",
        tip: "Notice how 电 (electricity) builds tech words, and 下 (down) builds 'get off' and rain!",
        items: [
          ["家 / 商店 / 超市 / 书店 / 公司", "jiā / shāngdiàn / chāoshì / shūdiàn / gōngsī", "home / store / supermarket / bookstore / company"],
          ["飞机 / 出租车 / 火车 / 北京", "fēijī / chūzūchē / huǒchē / Běijīng", "airplane / taxi / train / Beijing"],
          ["电 → 电视 / 电脑 / 电影 / 电影院", "diàn → diànshì / diànnǎo / diànyǐng / diànyǐngyuàn", "electricity → TV / computer / movie / cinema"],
          ["下 → 下班 / 下课 / 下雨", "xià → xiàbān / xiàkè / xiàyǔ", "down → get off work / finish class / rain"]
        ]
      },
      {
        title: "Weather, Nature & Directions (边)",
        zh: "天气、自然与方位",
        tip: "Add 边 (biān) to indicate direction or side: 这边 (this way), 左边 (left), 右边 (right).",
        items: [
          ["春天 / 夏天 / 秋天 / 冬天", "chūntiān / xiàtiān / qiūtiān / dōngtiān", "spring / summer / autumn / winter"],
          ["热 / 冷 / 天气 / 下雪", "rè / lěng / tiānqì / xiàxuě", "hot / cold / weather / snow"],
          ["太阳 / 月亮 / 草 / 树 / 海边", "tàiyáng / yuèliang / cǎo / shù / hǎibiān", "sun / moon / grass / tree / seaside"],
          ["前面 / 后面 / 里面 / 附近", "qiánmiàn / hòumiàn / lǐmiàn / fùjìn", "in front / behind / inside / nearby"],
          ["东 / 南 / 西 / 北 / 左边 / 右边", "dōng / nán / xī / běi / zuǒbiān / yòubiān", "East / South / West / North / left / right"]
        ]
      },
      {
        title: "Spiritual Things & Spiritual Service",
        zh: "属灵词汇与崇拜服务",
        tip: "Essential vocabulary for spiritual conversations, meetings, and ministry.",
        items: [
          ["耶和华 / 上帝 / 耶稣", "Yēhéhuá / Shàngdì / Yēsū", "Jehovah / God / Jesus"],
          ["圣经 / 诗篇 / 福音", "Shèngjīng / Shīpiān / Fúyīn", "Bible / Psalms / Gospel"],
          ["属灵 / 原则 / 目标 / 正义的人", "shǔlíng / yuánzé / mùbiāo / zhèngyì de rén", "spiritual / principle / goal / righteous people"],
          ["神圣的力量", "shénshèng de lìliang", "Holy Spirit"],
          ["祷告 / 崇拜 / 传道", "dǎogào / chóngbài / chuándào", "pray / worship / preaching"],
          ["聚会 / 演讲 / 诗歌", "jùhuì / yǎnjiǎng / shīgē", "meeting / talk / song"],
          ["守望台 / 大会 / 分区", "Shǒuwàngtái / dàhuì / fēnqū", "Watchtower / convention / regional"]
        ]
      }
    ]
  }
];
