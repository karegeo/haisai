/* Haisai — content data: real resources, demo partners, and the sample case.
   Text fields are { en, ja, my }. A missing language falls back to English.

   RESOURCES are REAL. Numbers and hours were checked on 19 December 2026 against the
   official pages linked in each entry. Re-check them before any presentation. */

const CHECKED = "2026-12-19";

const RESOURCES = {
  emergency: [
    {
      id: "police",
      name: { en: "Police", ja: "警察", my: "ရဲ" },
      phone: "110",
      hours: { en: "24 hours", ja: "24時間", my: "၂၄ နာရီ" },
      desc: {
        en: "If you are in danger or someone is hurting you.",
        ja: "危険な状況にある時、誰かに危害を加えられている時。",
        my: "သင် အန္တရာယ်ရှိနေလျှင် သို့မဟုတ် တစ်စုံတစ်ယောက်က သင့်ကို ထိခိုက်နေလျှင်။",
      },
    },
    {
      id: "ambulance",
      name: { en: "Fire & ambulance", ja: "消防・救急", my: "မီးသတ်နှင့် လူနာတင်ယာဉ်" },
      phone: "119",
      hours: { en: "24 hours", ja: "24時間", my: "၂၄ နာရီ" },
      desc: {
        en: "If you are injured or need urgent medical help.",
        ja: "けがをした時、緊急の医療が必要な時。",
        my: "သင် ဒဏ်ရာရလျှင် သို့မဟုတ် အရေးပေါ် ဆေးကုသမှု လိုအပ်လျှင်။",
      },
    },
    {
      id: "tell",
      name: { en: "TELL Lifeline", ja: "TELL ライフライン", my: "TELL Lifeline" },
      phone: "03-5774-0992",
      langs: { en: "English", ja: "英語", my: "အင်္ဂလိပ်" },
      hours: {
        en: "Hours vary by day; phone and chat alternate. Check the schedule.",
        ja: "曜日によって時間が異なり、電話とチャットが交互に対応します。スケジュールを確認してください。",
        my: "ရက်အလိုက် အချိန် ကွာခြားသည်၊ ဖုန်းနှင့် chat အလှည့်ကျ ဖွင့်သည်။ အချိန်ဇယားကို စစ်ပါ။",
      },
      desc: {
        en: "Free, confidential emotional support and counselling for the international community in Japan.",
        ja: "日本で暮らす外国人のための、無料・秘密厳守の心のサポートとカウンセリング。",
        my: "ဂျပန်ရှိ နိုင်ငံတကာ လူမှုအသိုင်းအဝိုင်းအတွက် အခမဲ့၊ လျှို့ဝှက်ထားသော စိတ်ပိုင်းဆိုင်ရာ အကူအညီနှင့် အကြံပေးခြင်း။",
      },
      url: "https://telljp.com/lifeline/",
    },
    {
      id: "yorisoi",
      name: { en: "Yorisoi Hotline", ja: "よりそいホットライン", my: "Yorisoi Hotline" },
      phone: "0120-279-338",
      langs: {
        en: "Japanese; press 2 for foreign languages",
        ja: "日本語。外国語は音声ガイダンスの後に「2」",
        my: "ဂျပန်။ နိုင်ငံခြားဘာသာအတွက် 2 ကို နှိပ်ပါ",
      },
      hours: {
        en: "Languages vary by day. Check before calling.",
        ja: "対応言語は日によって異なります。電話の前に確認してください。",
        my: "ဘာသာစကားများ ရက်အလိုက် ကွာခြားသည်။ မခေါ်မီ စစ်ပါ။",
      },
      desc: {
        en: "Free phone line for any worry about life, including work, money and loneliness.",
        ja: "仕事、お金、孤独など、暮らしのあらゆる悩みを相談できる無料の電話。",
        my: "အလုပ်၊ ငွေကြေး၊ အထီးကျန်မှု အပါအဝင် ဘဝ စိုးရိမ်မှု မည်သည့်အရာမဆို ပြောနိုင်သော အခမဲ့ ဖုန်းလိုင်း။",
      },
      url: "https://since2011.net/?p=815",
    },
  ],

  labour: [
    {
      id: "hotline",
      name: {
        en: "Labour Standards Advice Hotline (MHLW)",
        ja: "労働条件相談ほっとライン（厚生労働省）",
        my: "အလုပ်သမား စံနှုန်း အကြံပေး Hotline (MHLW)",
      },
      phones: [
        { label: { en: "Japanese", ja: "日本語", my: "ဂျပန်" }, phone: "0120-811-610", lang: "ja" },
        { label: { en: "English", ja: "英語", my: "အင်္ဂလိပ်" }, phone: "0120-531-401", lang: "en" },
        {
          label: { en: "Burmese (Wed & Sun)", ja: "ミャンマー語（水・日）", my: "မြန်မာ (ဗုဒ္ဓဟူး၊ တနင်္ဂနွေ)" },
          phone: "0120-531-407",
          lang: "my",
        },
      ],
      hours: {
        en: "Mon–Fri 17:00–22:00 · Sat, Sun & holidays 9:00–21:00 (closed 29 Dec–3 Jan). Some languages only on certain days.",
        ja: "平日 17:00–22:00・土日祝 9:00–21:00（12月29日〜1月3日を除く）。一部の言語は特定の曜日のみ。",
        my: "တနင်္လာ–သောကြာ 17:00–22:00 · စနေ၊ တနင်္ဂနွေ၊ ရုံးပိတ်ရက် 9:00–21:00 (ဒီဇင်ဘာ 29–ဇန်နဝါရီ 3 ပိတ်)။ အချို့ဘာသာစကားများ သတ်မှတ်ရက်များတွင်သာ။",
      },
      desc: {
        en: "Free and you can stay anonymous. Advice about hours, unpaid wages and working conditions. It gives advice and referrals; it does not act against your employer.",
        ja: "無料で、匿名でも相談できます。労働時間、賃金未払い、労働条件についての助言。助言と紹介を行う窓口で、勤務先への指導は行いません。",
        my: "အခမဲ့ဖြစ်ပြီး အမည်မဖော်ဘဲ နေနိုင်သည်။ အလုပ်ချိန်၊ မပေးရသေးသော လုပ်ခနှင့် အလုပ်အခြေအနေများအကြောင်း အကြံဉာဏ်။ အကြံဉာဏ်နှင့် လွှဲပြောင်းပေးခြင်းသာ ပြုလုပ်ပြီး သင့်အလုပ်ရှင်ကို အရေးမယူပါ။",
      },
      url: "https://www.check-roudou.mhlw.go.jp/lp/hotline/hotline_eng.html",
    },
    {
      id: "oita",
      name: {
        en: "General Labour Consultation Corner, Oita Labour Bureau",
        ja: "大分労働局 総合労働相談コーナー",
        my: "Oita အလုပ်သမားရုံး၊ ယေဘုယျ အလုပ်သမား တိုင်ပင်ရေးဌာန",
      },
      phone: "097-536-0110",
      address: {
        en: "Oita Daini Sophia Plaza Bldg 3F, 17-20 Higashi-Kasugamachi, Oita City",
        ja: "大分市東春日町17番20号 大分第2ソフィアプラザビル3階",
        my: "Oita Daini Sophia Plaza Bldg 3F, 17-20 Higashi-Kasugamachi, Oita City",
      },
      hours: {
        en: "Weekdays, office hours (closed weekends, holidays, 29 Dec–3 Jan)",
        ja: "平日の開庁時間（土日祝・12月29日〜1月3日は休み）",
        my: "ရုံးဖွင့်ရက် ရုံးချိန် (စနေ၊ တနင်္ဂနွေ၊ ရုံးပိတ်ရက်၊ ဒီဇင်ဘာ 29–ဇန်နဝါရီ 3 ပိတ်)",
      },
      desc: {
        en: "Free consultation on any workplace problem, including harassment. Can explain conciliation by the labour bureau (also free).",
        ja: "ハラスメントを含む職場のあらゆる問題について無料で相談できます。労働局によるあっせん（無料）についても説明を受けられます。",
        my: "နှောင့်ယှက်မှု အပါအဝင် အလုပ်ခွင်ပြဿနာ မည်သည့်အရာမဆို အခမဲ့ တိုင်ပင်နိုင်သည်။ အလုပ်သမားရုံး၏ ညှိနှိုင်းပေးမှု (အခမဲ့) ကိုလည်း ရှင်းပြနိုင်သည်။",
      },
      url: "https://jsite.mhlw.go.jp/oita-roudoukyoku/roudoukyoku/kanren_shisetsu/2010396.html",
    },
    {
      id: "directory",
      name: {
        en: "MHLW directory of consultation services for foreign workers",
        ja: "厚生労働省 外国人労働者向け相談窓口一覧",
        my: "MHLW နိုင်ငံခြားသား အလုပ်သမား တိုင်ပင်ရေးဌာန လမ်းညွှန်",
      },
      desc: {
        en: "Official list of foreign-language consultation desks at labour bureaus across Japan.",
        ja: "全国の労働局にある外国語相談窓口の公式一覧。",
        my: "ဂျပန်တစ်နိုင်ငံလုံးရှိ အလုပ်သမားရုံးများ၏ နိုင်ငံခြားဘာသာ တိုင်ပင်ရေးဌာနများ တရားဝင်စာရင်း။",
      },
      url: "https://www.check-roudou.mhlw.go.jp/soudan/foreigner_eng.html",
    },
    {
      id: "houterasu",
      name: {
        en: "Houterasu (Japan Legal Support Center) multilingual line",
        ja: "法テラス 多言語情報提供サービス",
        my: "Houterasu (ဂျပန် ဥပဒေအကူအညီ စင်တာ) ဘာသာစကားမျိုးစုံ လိုင်း",
      },
      phone: "0570-078377",
      langs: {
        en: "10 languages incl. English, Vietnamese, Tagalog, Nepali (not Burmese)",
        ja: "英語・ベトナム語・タガログ語・ネパール語など10言語（ミャンマー語は対象外）",
        my: "အင်္ဂလိပ်၊ ဗီယက်နမ်၊ တဂလော့၊ နီပေါ အပါအဝင် ဘာသာစကား ၁၀ မျိုး (မြန်မာ မပါ)",
      },
      hours: { en: "Weekdays 9:00–17:00 (call charges apply)", ja: "平日 9:00–17:00（通話料がかかります）", my: "ရုံးဖွင့်ရက် 9:00–17:00 (ဖုန်းခ ကျသင့်သည်)" },
      desc: {
        en: "Public body that explains legal options and points you to free legal consultation if you qualify.",
        ja: "法的な選択肢を説明し、条件を満たせば無料の法律相談を案内する公的機関。",
        my: "ဥပဒေဆိုင်ရာ ရွေးချယ်စရာများကို ရှင်းပြပြီး အရည်အချင်းပြည့်မီလျှင် အခမဲ့ ဥပဒေတိုင်ပင်မှုသို့ ညွှန်ပြပေးသော အစိုးရအဖွဲ့။",
      },
      url: "https://www.houterasu.or.jp/",
    },
    {
      id: "oitacity",
      name: {
        en: "Oita City living guide: Where to get help",
        ja: "大分市 生活ガイド：相談窓口",
        my: "Oita မြို့ နေထိုင်မှုလမ်းညွှန်: အကူအညီ ရနိုင်သည့်နေရာ",
      },
      desc: {
        en: "Local multilingual consultation desks for foreign residents in Oita.",
        ja: "大分の外国人住民向けの多言語相談窓口。",
        my: "Oita ရှိ နိုင်ငံခြားသား နေထိုင်သူများအတွက် ဒေသတွင်း ဘာသာစကားမျိုးစုံ တိုင်ပင်ရေးဌာနများ။",
      },
      url: "https://www.city.oita.oita.jp/livingguide/en/support/index.html",
    },
  ],

  law: [
    {
      id: "lsa",
      name: { en: "Labor Standards Act (English)", ja: "労働基準法（英訳）", my: "အလုပ်သမား စံနှုန်း ဥပဒေ (အင်္ဂလိပ်)" },
      desc: {
        en: "Japanese Law Translation database. Translations are for reference; only the Japanese text has legal effect.",
        ja: "日本法令外国語訳データベース。翻訳は参考用で、法的効力があるのは日本語の原文のみです。",
        my: "ဂျပန် ဥပဒေ ဘာသာပြန် ဒေတာဘေ့စ်။ ဘာသာပြန်များသည် ကိုးကားရန်သာ ဖြစ်ပြီး ဂျပန်စာသားသာ ဥပဒေအရ အကျိုးသက်ရောက်သည်။",
      },
      url: "https://www.japaneselawtranslation.go.jp/en/laws/view/4721/en",
    },
    {
      id: "jil",
      name: { en: "Labor Laws of Japan (JILPT)", ja: "日本の労働法（労働政策研究・研修機構）", my: "ဂျပန် အလုပ်သမား ဥပဒေများ (JILPT)" },
      desc: {
        en: "Overview and English texts of the main Japanese labour laws.",
        ja: "主要な労働法の概要と英訳。",
        my: "အဓိက ဂျပန် အလုပ်သမား ဥပဒေများ၏ အကျဉ်းချုပ်နှင့် အင်္ဂလိပ် စာသားများ။",
      },
      url: "https://www.jil.go.jp/english/laws",
    },
    {
      id: "powerharassment",
      name: {
        en: "Power harassment: guidance for foreign workers (MHLW)",
        ja: "パワーハラスメント：外国人労働者向け案内（厚生労働省）",
        my: "အာဏာအလွဲသုံး နှောင့်ယှက်မှု: နိုင်ငံခြားသား အလုပ်သမားများအတွက် လမ်းညွှန် (MHLW)",
      },
      desc: {
        en: "What counts as power harassment, what employers must do, and where to consult.",
        ja: "パワーハラスメントとは何か、事業主が行うべきこと、相談先。",
        my: "အာဏာအလွဲသုံး နှောင့်ယှက်မှုဆိုသည်မှာ ဘာလဲ၊ အလုပ်ရှင်များ ဘာလုပ်ရမလဲ၊ ဘယ်မှာ တိုင်ပင်ရမလဲ။",
      },
      url: "https://www.no-harassment.mhlw.go.jp/foreign_workers/foreign_workers_en/1power/",
    },
    {
      id: "general",
      name: {
        en: "Comprehensive Labour Consultation Corners (MHLW)",
        ja: "総合労働相談コーナー（厚生労働省）",
        my: "ယေဘုယျ အလုပ်သမား တိုင်ပင်ရေးဌာနများ (MHLW)",
      },
      desc: {
        en: "How the free consultation corners work and where they are.",
        ja: "無料の総合労働相談コーナーの仕組みと所在地。",
        my: "အခမဲ့ တိုင်ပင်ရေးဌာနများ မည်သို့ လုပ်ဆောင်သည်နှင့် ဘယ်မှာ ရှိသည်။",
      },
      url: "https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html",
    },
  ],
};

/* PARTNERS are FICTIONAL. Several are jokes about fictional lawyers from films, TV and games.
   Haisai has no real partners yet. */
const PARTNERS = [
  {
    name: "Beppu Onsen Workers' Network",
    kind: "ngo",
    cost: { en: "Free", ja: "無料", my: "အခမဲ့" },
    langs: "English · 日本語 · မြန်မာ · Tiếng Việt",
    desc: {
      en: "A (fictional) volunteer group of former interns and students who go with you to the labour bureau, help you prepare, and sit with you while you call.",
      ja: "元技能実習生と学生による（架空の）ボランティア団体。労働局への同行、準備の手伝い、電話の付き添いをします。",
      my: "ယခင် အလုပ်သင်များနှင့် ကျောင်းသားများ၏ (စိတ်ကူးယဉ်) စေတနာ့ဝန်ထမ်းအဖွဲ့။ အလုပ်သမားရုံးသို့ လိုက်ပါပေးခြင်း၊ ပြင်ဆင်ရန် ကူညီခြင်း၊ ဖုန်းခေါ်စဉ် အတူရှိပေးခြင်း။",
    },
  },
  {
    name: "Kyushu Community Union (demo)",
    kind: "union",
    cost: { en: "Small monthly dues", ja: "少額の月会費", my: "လစဉ် ကြေးငွေ အနည်းငယ်" },
    langs: "日本語 · English",
    desc: {
      en: "A (fictional) union anyone can join as an individual. Unions can ask your employer for collective bargaining, and employers must respond.",
      ja: "一人でも加入できる（架空の）労働組合。組合は団体交渉を申し入れることができ、使用者はこれに応じる義務があります。",
      my: "တစ်ဦးချင်း ဝင်ရောက်နိုင်သော (စိတ်ကူးယဉ်) အလုပ်သမားသမဂ္ဂ။ သမဂ္ဂများက အလုပ်ရှင်ထံ စုပေါင်းညှိနှိုင်းရန် တောင်းဆိုနိုင်ပြီး အလုပ်ရှင်များ တုံ့ပြန်ရမည်။",
    },
  },
  {
    name: "Nelson & Murdock, Attorneys at Law",
    kind: "probono",
    joke: { en: "Daredevil", ja: "デアデビル", my: "Daredevil" },
    cost: { en: "Pro bono (fruit baskets accepted)", ja: "プロボノ（フルーツかごも可）", my: "အခမဲ့ (သစ်သီးခြင်း လက်ခံသည်)" },
    langs: "English",
    desc: {
      en: "Small firm from Hell's Kitchen that takes the cases nobody else will. One partner has unusually good hearing. Somehow always busy at night.",
      ja: "誰も引き受けない事件を引き受ける、ヘルズ・キッチンの小さな事務所。パートナーの一人は異常に耳が良い。なぜか夜はいつも忙しい。",
      my: "အခြားမည်သူမျှ မလက်ခံသော အမှုများကို လက်ခံသည့် Hell's Kitchen မှ ရုံးငယ်။ မိတ်ဖက်တစ်ဦးသည် ထူးခြားစွာ နားကောင်းသည်။ ညဘက်တွင် အမြဲ အလုပ်များနေသည်။",
    },
  },
  {
    name: "Atticus Finch, Esq.",
    kind: "probono",
    joke: { en: "To Kill a Mockingbird", ja: "アラバマ物語", my: "To Kill a Mockingbird" },
    cost: { en: "Pro bono", ja: "プロボノ", my: "အခမဲ့" },
    langs: "English",
    desc: {
      en: "Calm, principled, and will stand up for you when the whole town won't. Advises you to climb into someone else's skin and walk around in it.",
      ja: "冷静で信念があり、町中が背を向けてもあなたの味方をします。「相手の立場になって考えなさい」が口癖。",
      my: "တည်ငြိမ်ပြီး စည်းမျဉ်းရှိသည်။ မြို့တစ်မြို့လုံး မရပ်တည်သည့်အခါ သင့်ဘက်မှ ရပ်တည်ပေးမည်။ အခြားသူ၏ နေရာတွင် ဝင်ကြည့်ရန် အကြံပေးသည်။",
    },
  },
  {
    name: "Phoenix Wright Law Offices",
    kind: "paid",
    joke: { en: "Ace Attorney (逆転裁判)", ja: "逆転裁判", my: "Ace Attorney (逆転裁判)" },
    cost: { en: "Fees negotiable, usually unpaid", ja: "報酬は相談、たいてい未払い", my: "အခကြေးငွေ ညှိနှိုင်းနိုင်သည်၊ များသောအားဖြင့် မရပါ" },
    langs: "日本語 · English",
    desc: {
      en: "Wins impossible cases at the last minute. Will shout “Objection!” on your behalf. Strong preference for cases decided within three days.",
      ja: "最後の最後で逆転勝訴。あなたの代わりに「異議あり！」と叫びます。3日以内に決着する事件を好みます。",
      my: "မဖြစ်နိုင်သော အမှုများကို နောက်ဆုံးမိနစ်တွင် အနိုင်ရသည်။ သင့်ကိုယ်စား “Objection!” ဟု အော်ပေးမည်။ ၃ ရက်အတွင်း ပြီးသော အမှုများကို နှစ်သက်သည်။",
    },
  },
  {
    name: "Saul Goodman & Associates",
    kind: "paid",
    joke: { en: "Better Call Saul", ja: "ベター・コール・ソウル", my: "Better Call Saul" },
    cost: { en: "Cash only. Lots of it.", ja: "現金のみ。大量に。", my: "ငွေသားသာ။ အများကြီး။" },
    langs: "English · Español",
    desc: {
      en: "Strip-mall office, inflatable Statue of Liberty out front. Very creative with the rules. Included here as a warning: a real directory would never list him.",
      ja: "ショッピングモールの一角の事務所、入口に自由の女神の風船。ルールの解釈がとても独創的。注意喚起として掲載：本物の一覧には決して載りません。",
      my: "ဈေးတန်းထဲက ရုံး၊ အရှေ့တွင် လေထိုး လွတ်လပ်ရေးရုပ်တု။ စည်းမျဉ်းများနှင့် ပတ်သက်၍ အလွန် တီထွင်ဖန်တီးသည်။ သတိပေးချက်အဖြစ် ထည့်ထားခြင်း - အမှန်တကယ် စာရင်းတွင် ဘယ်တော့မှ မပါပါ။",
    },
  },
  {
    name: "Haisai Sharoushi Office (fictional)",
    kind: "paid",
    cost: { en: "Fixed fee per document", ja: "書類ごとの定額", my: "စာရွက်စာတမ်းတစ်ခုလျှင် သတ်မှတ်ကြေး" },
    langs: "日本語 · English",
    desc: {
      en: "Example of a labour and social security attorney (社労士). In Japan, preparing labour and social-insurance filings for a fee is reserved to them.",
      ja: "社会保険労務士（社労士）の例。日本では、報酬を得て労働・社会保険関係の書類を作成できるのは社労士に限られます。",
      my: "အလုပ်သမားနှင့် လူမှုဖူလုံရေး ရှေ့နေ (社労士) ၏ ဥပမာ။ ဂျပန်တွင် အခကြေးငွေဖြင့် အလုပ်သမားနှင့် လူမှုအာမခံ စာရွက်စာတမ်း ပြင်ဆင်ခြင်းကို ၎င်းတို့သာ လုပ်ခွင့်ရှိသည်။",
    },
  },
];

/* SAMPLE CASE — fictional, for demos. `own` is what the worker types (in the interface
   language); `ja` is the Japanese version a bilingual reviewer would have checked. */
const SAMPLE = {
  issue: "harassment",
  freq: "repeated",
  own: {
    en: {
      story:
        "My supervisor shouts at me almost every morning when I don't understand instructions in Japanese. Last Tuesday he pushed my shoulder and said he would send me back to my country. I feel scared to go to work.",
      when: "Most mornings since October. The push was on Tuesday 2 December, around 8 a.m.",
      where: "The greenhouse at the farm where I work",
      witnesses: "Two co-workers were nearby",
      evidence: "A voice recording on my phone, my own notes, LINE messages from the supervisor",
    },
    ja: {
      story:
        "日本語の指示が分からないと、上司がほぼ毎朝私に怒鳴ります。先週の火曜日には私の肩を押し、国に帰らせると言いました。仕事に行くのが怖いです。",
      when: "10月からほぼ毎朝。押されたのは12月2日（火）の午前8時ごろ。",
      where: "勤務先の農場のビニールハウス",
      witnesses: "同僚2人が近くにいました",
      evidence: "スマートフォンの録音、自分のメモ、上司からのLINEメッセージ",
    },
    my: {
      story:
        "ဂျပန်လို ညွှန်ကြားချက်တွေ နားမလည်တဲ့အခါ ကျွန်မရဲ့ ကြီးကြပ်သူက နီးပါး မနက်တိုင်း အော်ငေါက်ပါတယ်။ ပြီးခဲ့တဲ့ အင်္ဂါနေ့က ကျွန်မ ပခုံးကို တွန်းပြီး ကျွန်မကို နိုင်ငံပြန်ပို့မယ်လို့ ပြောခဲ့ပါတယ်။ အလုပ်သွားရမှာ ကြောက်ပါတယ်။",
      when: "အောက်တိုဘာလကတည်းက မနက်အများစု။ တွန်းတာက ဒီဇင်ဘာ ၂ ရက် အင်္ဂါနေ့ မနက် ၈ နာရီလောက်။",
      where: "ကျွန်မ အလုပ်လုပ်တဲ့ ခြံရဲ့ ဖန်လုံအိမ်",
      witnesses: "လုပ်ဖော်ကိုင်ဖက် နှစ်ယောက် အနားမှာ ရှိပါတယ်",
      evidence: "ဖုန်းထဲက အသံဖမ်းချက်၊ ကိုယ်ပိုင်မှတ်စုများ၊ ကြီးကြပ်သူထံမှ LINE မက်ဆေ့ချ်များ",
    },
  },
};

const pick = (obj, lang) => (obj ? obj[lang] ?? PLAIN[lang]?.[obj.en] ?? obj[baseLang(lang)] ?? obj.en : "");
