/* Haisai — text for partners.html, resources.html and contact.html.
   Listings themselves (names, phones, descriptions) live in assets/data.js. */

addStrings({
  en: {
    /* Partners */
    pageTitle_partners: "Haisai — Partners (demo)",
    pH: "Partners",
    pSub: "Organisations a worker might turn to, free first. In the real service, this list would hold verified local organisations.",
    pDisclaimerHtml:
      "<strong>Every listing on this page is fictional.</strong> Some are jokes about fictional lawyers from films, TV and games. Haisai has no partners yet. For real, free help, see <a href=\"resources.html\" data-keep-lang>Free resources</a>.",
    pFreeH: "Free & pro bono",
    pPaidH: "Paid services",
    kind_ngo: "Support group",
    kind_union: "Union",
    kind_probono: "Pro bono",
    kind_paid: "Paid",
    cost: "Cost",
    langs: "Languages",
    jokeRef: "Joke reference",
    contactDemo: "Contact (demo)",
    pNoFee:
      "A real directory would list only verified organisations, and Haisai would never take a fee or commission for pointing you to one (Attorney Act, Article 72).",
    whoH: "Who does what in Japan",
    who_lawyer:
      "<strong>Lawyer (弁護士, bengoshi)</strong> — the only profession that can advise on your specific case, negotiate with your employer or represent you for a fee.",
    who_sharoushi:
      "<strong>Labour and social security attorney (社労士, sharoushi)</strong> — prepares labour and social-insurance documents. Specially certified ones can represent you in some out-of-court dispute procedures.",
    who_gyosei:
      "<strong>Administrative scrivener (行政書士, gyoseishoshi)</strong> — prepares documents for government offices, including many residence-status applications.",
    who_union:
      "<strong>Union (労働組合)</strong> — can demand collective bargaining with your employer, and the employer must respond. Many community unions accept individual members.",
    who_ngo:
      "<strong>Worker-support NGO</strong> — listens, goes with you and helps you reach the right office. Usually free, but cannot give legal advice on your case.",

    /* Resources */
    pageTitle_resources: "Haisai — Free resources",
    rH: "Free resources",
    rSub: "Real services and official information. Free unless noted.",
    rCheckedHtml:
      "<strong>These are real.</strong> Checked on {date}. Numbers, days and hours change, so always confirm on the official page before you call.",
    rEmergencyH: "Emergency and emotional support",
    rLabourH: "Labour consultation",
    rLawH: "Laws and official guidance",
    rPhone: "Phone",
    rHours: "Hours",
    rLangs: "Languages",
    rAddress: "Address",
    rOfficial: "Official page ↗",
    rReal: "Real service",

    /* Contact */
    pageTitle_contact: "Haisai — Contact (demo)",
    cH: "Contact",
    cDisclaimerHtml:
      "<strong>This is not a real company.</strong> Haisai is a hackathon demo. The address, phone number and email below are fictional placeholders. Please don't send anything to them.",
    cOfficeH: "Office (fictional)",
    cAddrL: "Address",
    cAddr: "Hackathon Building 404F, 0-0-0 Fictional-chō, Beppu, Oita 000-0000, Japan",
    cPhoneL: "Phone",
    cEmailL: "Email",
    cFake: "Not real",
    cTeamH: "Who made this",
    cTeam:
      "Team Haisai (B2), at the JAPAN BY CHOICE Global Builders Hackathon in Beppu, 19–20 December 2026. Named after the Okinawan greeting はいさい (“hello”).",
    cFeedbackH: "Feedback on the demo",
    cFeedback: "Found a bug or have an idea? Open an issue on GitHub.",
    cIssues: "Open an issue on GitHub ↗",
    cNeedHelpH: "Need help with a real problem?",
    cNeedHelp: "Please use the free services on the resources page. They are real.",

    cMap: "Map of a fictional address",

    pageTitle_privacy: "Haisai — Privacy",
    prH: "Privacy",
    prLead: "People who speak up at work can lose their job, their visa or their home. Protecting them is the whole point of Haisai.",
    prWhyHtml: "<strong>Not because a law makes us.</strong> Japan's privacy law (APPI) and Europe's GDPR set minimums. We go further because we believe the people we help deserve it, and because a worker who doesn't trust a tool won't use it.",
    prPromisesH: "Our promises",
    prom1T: "No account",
    prom1: "No name, phone number, email or residence card needed. Ever.",
    prom2T: "Nothing kept",
    prom2: "Your story isn't saved on our servers. When you close the page, it's gone.",
    prom3T: "Nothing shared without you",
    prom3: "You choose who sees your record and what's in it. Sharing happens once, when you say so, never automatically.",
    prom4T: "Anonymous by default",
    prom4: "Start with no name or a nickname. Before sharing, Haisai removes the names, places, phone numbers and emails you choose to hide.",
    prom5T: "Never to your employer",
    prom5: "We never contact your employer, supervising organisation, broker, landlord or immigration. Not even if asked.",
    prom6T: "Open to inspection",
    prom6: "No ads, no analytics, no cookies, no third-party scripts. The code is public, so anyone can check that this is true.",
    prFlowH: "Where your words go",
    prDemoT: "In this demo",
    prDemoBadge: "True today",
    prDemoHtml: "<li>Everything runs in your browser. There is no server and no database.</li><li>The page loads no fonts, scripts or trackers from other companies.</li><li>Your language choice is kept in the page address, not in a cookie.</li><li>GitHub Pages, which hosts the files, keeps ordinary web-server logs such as IP addresses, like every website host.</li>",
    prRealT: "In a real service",
    prRealBadge: "Design commitments",
    prRealHtml: "<li>Translation and AI drafting need a server. Text would be processed in memory and deleted right after the reply, with no logs of what you wrote.</li><li>Only AI providers with a zero-data-retention agreement, which never store your words or train on them.</li><li>Where possible, names and contact details are removed on your device before anything is sent.</li><li>A shared record goes encrypted to the one organisation you chose, and is deleted from our side once delivered.</li><li>An independent security review before launch, and a public report if anything ever goes wrong.</li>",
    prAnonH: "How anonymization works",
    prAnonHtml: "<li><strong>Start anonymous.</strong> No name is needed. A nickname is only used inside your record.</li><li><strong>Anonymize the record.</strong> On by default in step 3: your name, the place and the people present are replaced, and phone numbers and emails are hidden.</li><li><strong>Hide your own words.</strong> List any other names, such as your supervisor or company, and they become [hidden A], [hidden B] in both languages.</li><li><strong>You read it last.</strong> No tool finds every detail that could identify you, so you see exactly what would be shared before anything happens.</li>",
    prLimitsH: "What no app can protect",
    prLimitsHtml: "<strong>Your device matters too.</strong> If your phone is shared or provided by your employer, someone could see your browser history or screenshots. Use a private browsing window, clear your history afterwards, and use <strong>Leave quickly</strong> (or Shift+Esc) if someone comes near. In this demo, please don't enter real personal information at all.",
  },

  ja: {
    pageTitle_partners: "Haisai — パートナー（デモ）",
    pH: "パートナー",
    pSub: "働く人が頼れる団体の例です。無料のものから並べています。実際のサービスでは、確認済みの地域の団体を掲載します。",
    pDisclaimerHtml:
      "<strong>このページの掲載はすべて架空です。</strong>映画・ドラマ・ゲームに登場する架空の弁護士をネタにしたものも含まれます。Haisai にはまだパートナーはいません。実在する無料の相談先は<a href=\"resources.html\" data-keep-lang>無料の相談先</a>をご覧ください。",
    pFreeH: "無料・プロボノ",
    pPaidH: "有料のサービス",
    kind_ngo: "支援団体",
    kind_union: "労働組合",
    kind_probono: "プロボノ",
    kind_paid: "有料",
    cost: "費用",
    langs: "言語",
    jokeRef: "元ネタ",
    contactDemo: "連絡する（デモ）",
    pNoFee:
      "実際の一覧には確認済みの団体だけを掲載し、Haisai が紹介によって手数料や報酬を受け取ることはありません（弁護士法第72条）。",
    whoH: "日本では誰が何をするのか",
    who_lawyer: "<strong>弁護士</strong> — あなたの個別の事案について助言し、勤務先と交渉し、報酬を得て代理できる唯一の職業です。",
    who_sharoushi:
      "<strong>社会保険労務士（社労士）</strong> — 労働・社会保険関係の書類を作成します。特定社会保険労務士は、一部の裁判外紛争解決手続で代理できます。",
    who_gyosei: "<strong>行政書士</strong> — 官公署に出す書類を作成します。在留資格の申請の多くも含まれます。",
    who_union: "<strong>労働組合</strong> — 勤務先に団体交渉を申し入れることができ、使用者はこれに応じる義務があります。一人で加入できる地域ユニオンも多くあります。",
    who_ngo: "<strong>労働者支援NGO</strong> — 話を聞き、同行し、適切な窓口につなぎます。多くは無料ですが、個別の事案について法的助言はできません。",

    pageTitle_resources: "Haisai — 無料の相談先",
    rH: "無料の相談先",
    rSub: "実在するサービスと公式情報です。記載がない限り無料です。",
    rCheckedHtml:
      "<strong>これらは実在します。</strong>{date} に確認しました。電話番号、曜日、時間は変わることがあるので、電話の前に必ず公式ページで確認してください。",
    rEmergencyH: "緊急時・心のサポート",
    rLabourH: "労働相談",
    rLawH: "法令と公式の案内",
    rPhone: "電話",
    rHours: "受付時間",
    rLangs: "言語",
    rAddress: "住所",
    rOfficial: "公式ページ ↗",
    rReal: "実在のサービス",

    pageTitle_contact: "Haisai — お問い合わせ（デモ）",
    cH: "お問い合わせ",
    cDisclaimerHtml:
      "<strong>実在の会社ではありません。</strong>Haisai はハッカソンのデモです。下の住所、電話番号、メールアドレスは架空のものです。何も送らないでください。",
    cOfficeH: "事務所（架空）",
    cAddrL: "住所",
    cAddr: "〒000-0000 大分県別府市架空町0-0-0 ハッカソンビル404階",
    cPhoneL: "電話",
    cEmailL: "メール",
    cFake: "架空",
    cTeamH: "作った人",
    cTeam: "Team Haisai（B2）。JAPAN BY CHOICE Global Builders Hackathon（2026年12月19〜20日・別府）で制作。沖縄のあいさつ「はいさい」から名付けました。",
    cFeedbackH: "デモへのご意見",
    cFeedback: "不具合やアイデアがあれば、GitHub の Issue に書いてください。",
    cIssues: "GitHub で Issue を作成 ↗",
    cNeedHelpH: "本当に困っていることがありますか？",
    cNeedHelp: "無料の相談先のページにある窓口を利用してください。こちらは実在します。",

    cMap: "架空の住所の地図",

    pageTitle_privacy: "Haisai — プライバシー",
    prH: "プライバシー",
    prLead: "職場で声を上げた人は、仕事や在留資格、住まいを失うおそれがあります。その人たちを守ることこそ、Haisai の目的です。",
    prWhyHtml: "<strong>法律で決められているからではありません。</strong>日本の個人情報保護法や欧州の GDPR は最低限のルールです。私たちがそれ以上を目指すのは、支援する人たちにはその価値があると信じているから、そして信頼できない道具は使われないからです。",
    prPromisesH: "私たちの約束",
    prom1T: "アカウント不要",
    prom1: "名前、電話番号、メールアドレス、在留カードは一切いりません。",
    prom2T: "何も残さない",
    prom2: "あなたの話はサーバーに保存されません。ページを閉じれば消えます。",
    prom3T: "同意なしに共有しない",
    prom3: "記録を誰に見せるか、何を含めるかはあなたが決めます。共有はあなたが選んだときに一度だけ。自動では行いません。",
    prom4T: "最初から匿名",
    prom4: "名前なし、またはニックネームで始められます。共有の前に、伏せたい名前・場所・電話番号・メールを取り除きます。",
    prom5T: "勤務先には連絡しない",
    prom5: "勤務先、監理団体、仲介業者、大家、入管には連絡しません。頼まれてもしません。",
    prom6T: "誰でも確認できる",
    prom6: "広告、アクセス解析、Cookie、外部スクリプトはありません。コードは公開されているので、誰でも確かめられます。",
    prFlowH: "あなたの言葉の行き先",
    prDemoT: "このデモでは",
    prDemoBadge: "現在の事実",
    prDemoHtml: "<li>すべてブラウザの中で動きます。サーバーもデータベースもありません。</li><li>他社のフォント、スクリプト、トラッカーを読み込みません。</li><li>言語の選択は Cookie ではなく、ページのアドレスに入っています。</li><li>ファイルを配信する GitHub Pages は、ほかのウェブサイトと同じく IP アドレスなどの通常のアクセス記録を残します。</li>",
    prRealT: "実際のサービスでは",
    prRealBadge: "設計上の約束",
    prRealHtml: "<li>翻訳と AI の下書きにはサーバーが必要です。文章はメモリ上で処理し、応答の直後に削除します。書いた内容の記録は残しません。</li><li>データを保存せず学習にも使わない契約（ゼロデータ保持）を結んだ AI 事業者だけを使います。</li><li>できる限り、送信の前に端末上で名前や連絡先を取り除きます。</li><li>共有した記録は、あなたが選んだ一つの団体にだけ暗号化して届け、届いた後は私たちの側から削除します。</li><li>公開前に第三者のセキュリティ審査を受け、問題が起きた場合は公表します。</li>",
    prAnonH: "匿名化のしくみ",
    prAnonHtml: "<li><strong>匿名で始める。</strong>名前は不要です。ニックネームは記録の中だけで使います。</li><li><strong>記録を匿名にする。</strong>ステップ3で最初からオン。名前、場所、その場にいた人を置き換え、電話番号とメールを伏せます。</li><li><strong>自分で言葉を伏せる。</strong>上司や会社などの名前を書き出すと、両方の言語で［伏字A］［伏字B］になります。</li><li><strong>最後に読むのはあなた。</strong>個人が特定される情報をすべて見つけられる道具はありません。何かが起きる前に、共有される内容をそのまま確認できます。</li>",
    prLimitsH: "アプリでは守れないこと",
    prLimitsHtml: "<strong>端末にも気をつけてください。</strong>スマートフォンを誰かと共用していたり、勤務先から支給されたものだったりすると、閲覧履歴やスクリーンショットを見られるおそれがあります。プライベートブラウズを使い、終わったら履歴を消し、誰かが近づいたら<strong>すぐに閉じる</strong>ボタン（Shift+Esc）を使ってください。このデモでは本当の個人情報は入力しないでください。",
  },

  my: {
    pageTitle_partners: "Haisai — မိတ်ဖက်များ (ဒီမို)",
    pH: "မိတ်ဖက်များ",
    pSub: "အလုပ်သမားတစ်ဦး အားကိုးနိုင်သော အဖွဲ့အစည်းများ၊ အခမဲ့များ ဦးစွာ။ အမှန်တကယ် ဝန်ဆောင်မှုတွင် အတည်ပြုထားသော ဒေသတွင်း အဖွဲ့အစည်းများကို ဖော်ပြမည်။",
    pDisclaimerHtml:
      "<strong>ဤစာမျက်နှာရှိ စာရင်းအားလုံးသည် စိတ်ကူးယဉ် ဖြစ်သည်။</strong> အချို့မှာ ရုပ်ရှင်၊ TV နှင့် ဂိမ်းများမှ စိတ်ကူးယဉ် ရှေ့နေများအကြောင်း ဟာသများ ဖြစ်သည်။ Haisai တွင် မိတ်ဖက် မရှိသေးပါ။ အမှန်တကယ် အခမဲ့ အကူအညီအတွက် <a href=\"resources.html\" data-keep-lang>အခမဲ့ အရင်းအမြစ်များ</a> ကို ကြည့်ပါ။",
    pFreeH: "အခမဲ့နှင့် pro bono",
    pPaidH: "အခပေး ဝန်ဆောင်မှုများ",
    kind_ngo: "အကူအညီပေးအဖွဲ့",
    kind_union: "သမဂ္ဂ",
    kind_probono: "Pro bono",
    kind_paid: "အခပေး",
    cost: "ကုန်ကျစရိတ်",
    langs: "ဘာသာစကားများ",
    jokeRef: "ဟာသ ကိုးကားချက်",
    contactDemo: "ဆက်သွယ်ရန် (ဒီမို)",
    pNoFee:
      "အမှန်တကယ် စာရင်းတွင် အတည်ပြုထားသော အဖွဲ့အစည်းများကိုသာ ဖော်ပြမည်ဖြစ်ပြီး Haisai သည် ညွှန်ပြပေးသည့်အတွက် အခကြေးငွေ သို့မဟုတ် ကော်မရှင် ဘယ်တော့မှ မယူပါ (ရှေ့နေဥပဒေ ပုဒ်မ ၇၂)။",
    whoH: "ဂျပန်တွင် မည်သူ ဘာလုပ်သလဲ",
    who_lawyer:
      "<strong>ရှေ့နေ (弁護士, bengoshi)</strong> — သင့်ကိစ္စအတွက် အကြံပေးခြင်း၊ သင့်အလုပ်ရှင်နှင့် ညှိနှိုင်းခြင်း သို့မဟုတ် အခကြေးငွေဖြင့် ကိုယ်စားပြုခြင်း ပြုနိုင်သော တစ်ခုတည်းသော အသက်မွေးဝမ်းကျောင်း။",
    who_sharoushi:
      "<strong>အလုပ်သမားနှင့် လူမှုဖူလုံရေး ရှေ့နေ (社労士, sharoushi)</strong> — အလုပ်သမားနှင့် လူမှုအာမခံ စာရွက်စာတမ်းများ ပြင်ဆင်သည်။ အထူးလက်မှတ်ရသူများက တရားရုံးပြင်ပ အငြင်းပွားမှု ဖြေရှင်းရေး လုပ်ထုံးအချို့တွင် ကိုယ်စားပြုနိုင်သည်။",
    who_gyosei:
      "<strong>အုပ်ချုပ်ရေး စာရေး (行政書士, gyoseishoshi)</strong> — နေထိုင်ခွင့် လျှောက်လွှာများ အပါအဝင် အစိုးရရုံးများအတွက် စာရွက်စာတမ်းများ ပြင်ဆင်သည်။",
    who_union:
      "<strong>အလုပ်သမားသမဂ္ဂ (労働組合)</strong> — သင့်အလုပ်ရှင်ထံ စုပေါင်းညှိနှိုင်းရန် တောင်းဆိုနိုင်ပြီး အလုပ်ရှင် တုံ့ပြန်ရမည်။ ရပ်ရွာသမဂ္ဂ အများအပြားက တစ်ဦးချင်း အဖွဲ့ဝင်များကို လက်ခံသည်။",
    who_ngo:
      "<strong>အလုပ်သမား အကူအညီပေး NGO</strong> — နားထောင်ပေးခြင်း၊ လိုက်ပါပေးခြင်းနှင့် မှန်ကန်သော ရုံးသို့ ရောက်ရန် ကူညီခြင်း။ များသောအားဖြင့် အခမဲ့ဖြစ်သော်လည်း သင့်ကိစ္စအတွက် ဥပဒေအကြံဉာဏ် မပေးနိုင်ပါ။",

    pageTitle_resources: "Haisai — အခမဲ့ အရင်းအမြစ်များ",
    rH: "အခမဲ့ အရင်းအမြစ်များ",
    rSub: "အမှန်တကယ် ဝန်ဆောင်မှုများနှင့် တရားဝင် အချက်အလက်များ။ မှတ်ချက်မပါလျှင် အခမဲ့။",
    rCheckedHtml:
      "<strong>ဤအရာများသည် အမှန်တကယ် ဖြစ်သည်။</strong> {date} တွင် စစ်ဆေးခဲ့သည်။ ဖုန်းနံပါတ်၊ ရက်နှင့် အချိန်များ ပြောင်းလဲနိုင်သဖြင့် မခေါ်မီ တရားဝင် စာမျက်နှာတွင် အမြဲ အတည်ပြုပါ။",
    rEmergencyH: "အရေးပေါ်နှင့် စိတ်ပိုင်းဆိုင်ရာ အကူအညီ",
    rLabourH: "အလုပ်သမား တိုင်ပင်ရေး",
    rLawH: "ဥပဒေများနှင့် တရားဝင် လမ်းညွှန်ချက်များ",
    rPhone: "ဖုန်း",
    rHours: "အချိန်",
    rLangs: "ဘာသာစကားများ",
    rAddress: "လိပ်စာ",
    rOfficial: "တရားဝင် စာမျက်နှာ ↗",
    rReal: "အမှန်တကယ် ဝန်ဆောင်မှု",

    pageTitle_contact: "Haisai — ဆက်သွယ်ရန် (ဒီမို)",
    cH: "ဆက်သွယ်ရန်",
    cDisclaimerHtml:
      "<strong>ဤသည်မှာ အမှန်တကယ် ကုမ္ပဏီ မဟုတ်ပါ။</strong> Haisai သည် hackathon ဒီမို ဖြစ်သည်။ အောက်ပါ လိပ်စာ၊ ဖုန်းနံပါတ်နှင့် အီးမေးလ်တို့သည် စိတ်ကူးယဉ် နေရာယူချက်များ ဖြစ်သည်။ ၎င်းတို့ထံ ဘာမှ မပို့ပါနှင့်။",
    cOfficeH: "ရုံး (စိတ်ကူးယဉ်)",
    cAddrL: "လိပ်စာ",
    cAddr: "Hackathon Building 404F, 0-0-0 Fictional-chō, Beppu, Oita 000-0000, Japan",
    cPhoneL: "ဖုန်း",
    cEmailL: "အီးမေးလ်",
    cFake: "အမှန် မဟုတ်",
    cTeamH: "ဘယ်သူ ပြုလုပ်ခဲ့သလဲ",
    cTeam: "Team Haisai (B2)၊ JAPAN BY CHOICE Global Builders Hackathon (Beppu၊ ၂၀၂၆ ဒီဇင်ဘာ ၁၉–၂၀)။ အိုကီနာဝါ နှုတ်ခွန်းဆက်စကား はいさい (“မင်္ဂလာပါ”) မှ အမည်ပေးထားသည်။",
    cFeedbackH: "ဒီမိုအပေါ် အကြံပြုချက်",
    cFeedback: "ချို့ယွင်းချက် တွေ့ပါသလား သို့မဟုတ် စိတ်ကူး ရှိပါသလား? GitHub တွင် issue ဖွင့်ပါ။",
    cIssues: "GitHub တွင် issue ဖွင့်ရန် ↗",
    cNeedHelpH: "အမှန်တကယ် ပြဿနာအတွက် အကူအညီ လိုပါသလား?",
    cNeedHelp: "အရင်းအမြစ်များ စာမျက်နှာရှိ အခမဲ့ ဝန်ဆောင်မှုများကို အသုံးပြုပါ။ ၎င်းတို့သည် အမှန်တကယ် ဖြစ်သည်။",

    cMap: "စိတ်ကူးယဉ် လိပ်စာ၏ မြေပုံ",

    pageTitle_privacy: "Haisai — ကိုယ်ရေးလုံခြုံမှု",
    prH: "ကိုယ်ရေးလုံခြုံမှု",
    prLead: "အလုပ်ခွင်တွင် ထုတ်ဖော်ပြောဆိုသူများသည် အလုပ်၊ ဗီဇာ သို့မဟုတ် နေအိမ် ဆုံးရှုံးနိုင်သည်။ ၎င်းတို့ကို ကာကွယ်ခြင်းသည် Haisai ၏ အဓိက ရည်ရွယ်ချက် ဖြစ်သည်။",
    prWhyHtml: "<strong>ဥပဒေက ခိုင်းလို့ မဟုတ်ပါ။</strong> ဂျပန်၏ ကိုယ်ရေးအချက်အလက် ဥပဒေ (APPI) နှင့် ဥရောပ၏ GDPR တို့သည် အနိမ့်ဆုံး စံများသာ ဖြစ်သည်။ ကျွန်ုပ်တို့ ကူညီသူများသည် ထိုထက်ပို၍ ထိုက်တန်သည်ဟု ယုံကြည်သောကြောင့်၊ ယုံကြည်မှု မရှိသော ကိရိယာကို မည်သူမျှ အသုံးမပြုသောကြောင့် ပိုမို ဆောင်ရွက်ပါသည်။",
    prPromisesH: "ကျွန်ုပ်တို့၏ ကတိများ",
    prom1T: "အကောင့် မလို",
    prom1: "အမည်၊ ဖုန်းနံပါတ်၊ အီးမေးလ် သို့မဟုတ် နေထိုင်ခွင့်ကတ် ဘယ်တော့မှ မလိုပါ။",
    prom2T: "ဘာမှ မသိမ်း",
    prom2: "သင့်ဇာတ်လမ်းကို ကျွန်ုပ်တို့ server တွင် မသိမ်းပါ။ စာမျက်နှာ ပိတ်လျှင် ပျောက်သွားပါသည်။",
    prom3T: "သင့်ခွင့်ပြုချက်မပါဘဲ မမျှဝေ",
    prom3: "သင့်မှတ်တမ်းကို ဘယ်သူ မြင်မည်၊ ဘာပါမည်ကို သင်ကသာ ဆုံးဖြတ်သည်။ သင်ပြောမှသာ တစ်ကြိမ် မျှဝေပြီး အလိုအလျောက် ဘယ်တော့မှ မမျှဝေပါ။",
    prom4T: "မူလအားဖြင့် အမည်မသိ",
    prom4: "အမည်မပါဘဲ သို့မဟုတ် အမည်ပြောင်ဖြင့် စတင်နိုင်သည်။ မမျှဝေမီ သင်ဖျောက်လိုသော အမည်၊ နေရာ၊ ဖုန်းနံပါတ်နှင့် အီးမေးလ်များကို ဖယ်ရှားပေးပါသည်။",
    prom5T: "အလုပ်ရှင်ထံ မဆက်သွယ်",
    prom5: "သင့်အလုပ်ရှင်၊ ကြီးကြပ်ရေး အဖွဲ့၊ အကျိုးဆောင်၊ အိမ်ရှင် သို့မဟုတ် လူဝင်မှုကြီးကြပ်ရေးထံ ဘယ်တော့မှ မဆက်သွယ်ပါ။ တောင်းဆိုလျှင်ပင် မဆက်သွယ်ပါ။",
    prom6T: "မည်သူမဆို စစ်ဆေးနိုင်",
    prom6: "ကြော်ငြာ၊ analytics၊ cookie၊ ပြင်ပ script များ မရှိပါ။ code ကို အများပြည်သူ ကြည့်နိုင်သဖြင့် မည်သူမဆို အမှန်ဖြစ်ကြောင်း စစ်ဆေးနိုင်ပါသည်။",
    prFlowH: "သင့်စကားများ ဘယ်ကို သွားသနည်း",
    prDemoT: "ဤဒီမိုတွင်",
    prDemoBadge: "ယနေ့ အမှန်",
    prDemoHtml: "<li>အားလုံး သင့် browser အတွင်း၌သာ အလုပ်လုပ်သည်။ server နှင့် database မရှိပါ။</li><li>အခြား ကုမ္ပဏီများ၏ font၊ script သို့မဟုတ် tracker များကို မဖွင့်ပါ။</li><li>ဘာသာစကား ရွေးချယ်မှုကို cookie တွင် မဟုတ်ဘဲ စာမျက်နှာ လိပ်စာတွင် ထားသည်။</li><li>ဖိုင်များကို host လုပ်သော GitHub Pages သည် အခြား website များကဲ့သို့ IP လိပ်စာ ကဲ့သို့ ပုံမှန် server မှတ်တမ်းများကို သိမ်းပါသည်။</li>",
    prRealT: "အမှန်တကယ် ဝန်ဆောင်မှုတွင်",
    prRealBadge: "ဒီဇိုင်း ကတိကဝတ်များ",
    prRealHtml: "<li>ဘာသာပြန်ခြင်းနှင့် AI မူကြမ်းအတွက် server လိုသည်။ စာသားကို memory တွင်သာ လုပ်ဆောင်ပြီး အဖြေပြီးသည်နှင့် ချက်ချင်း ဖျက်ပါမည်။ သင်ရေးသည်ကို မှတ်တမ်း မတင်ပါ။</li><li>သင့်စကားများကို မသိမ်း၊ လေ့ကျင့်ရန် မသုံးသော (zero data retention) သဘောတူညီချက် ရှိသည့် AI ဝန်ဆောင်မှုများကိုသာ သုံးမည်။</li><li>ဖြစ်နိုင်သမျှ မပို့မီ သင့်စက်ပေါ်တွင် အမည်နှင့် ဆက်သွယ်ရန် အချက်အလက်များကို ဖယ်ရှားမည်။</li><li>မျှဝေသော မှတ်တမ်းကို သင်ရွေးသော အဖွဲ့ တစ်ခုတည်းထံ စာဝှက်၍ ပို့ပြီး ရောက်ပြီးနောက် ကျွန်ုပ်တို့ဘက်မှ ဖျက်မည်။</li><li>မဖွင့်မီ လွတ်လပ်သော လုံခြုံရေး စစ်ဆေးမှု ပြုလုပ်ပြီး ပြဿနာ ဖြစ်ပါက အများသိအောင် အစီရင်ခံမည်။</li>",
    prAnonH: "အမည်ဖျောက်ခြင်း မည်သို့ အလုပ်လုပ်သနည်း",
    prAnonHtml: "<li><strong>အမည်မသိဖြင့် စတင်ပါ။</strong> အမည် မလိုပါ။ အမည်ပြောင်ကို မှတ်တမ်းအတွင်း၌သာ သုံးသည်။</li><li><strong>မှတ်တမ်းကို အမည်ဖျောက်ပါ။</strong> အဆင့် ၃ တွင် မူလအားဖြင့် ဖွင့်ထားသည်: သင့်အမည်၊ နေရာနှင့် ရှိနေသူများကို အစားထိုးပြီး ဖုန်းနံပါတ်နှင့် အီးမေးလ်များကို ဖျောက်သည်။</li><li><strong>ကိုယ်တိုင် ဖျောက်ပါ။</strong> ကြီးကြပ်သူ သို့မဟုတ် ကုမ္ပဏီ ကဲ့သို့ အခြား အမည်များကို ရေးထည့်လျှင် ဘာသာစကား နှစ်ခုလုံးတွင် [ဖျောက် A]၊ [ဖျောက် B] ဖြစ်သွားမည်။</li><li><strong>နောက်ဆုံး သင်ဖတ်ပါ။</strong> သင့်ကို ဖော်ထုတ်နိုင်သော အသေးစိတ်တိုင်းကို မည်သည့် ကိရိယာမျှ ရှာမတွေ့နိုင်ပါ။ ထို့ကြောင့် ဘာမှ မဖြစ်မီ မျှဝေမည့် အရာကို အတိအကျ မြင်ရပါမည်။</li>",
    prLimitsH: "မည်သည့် app မျှ မကာကွယ်နိုင်သည်များ",
    prLimitsHtml: "<strong>သင့်စက်လည်း အရေးကြီးပါသည်။</strong> သင့်ဖုန်းကို အခြားသူနှင့် မျှသုံးလျှင် သို့မဟုတ် အလုပ်ရှင်က ပေးထားလျှင် browser မှတ်တမ်း သို့မဟုတ် screenshot များကို တစ်စုံတစ်ယောက် မြင်နိုင်သည်။ private browsing ကို သုံးပါ၊ ပြီးလျှင် မှတ်တမ်းကို ရှင်းပါ၊ တစ်စုံတစ်ယောက် နီးလာလျှင် ထွက်ရန် ခလုတ် (Shift+Esc) ကို သုံးပါ။ ဤဒီမိုတွင် အမှန်တကယ် ကိုယ်ရေးအချက်အလက် လုံးဝ မထည့်ပါနှင့်။",
  },
});

/* Optional AI helper (assets/ai.js). */
addStrings({
  "en": {
    "aiOffStatus": "AI helper: off. Replies are scripted.",
    "aiOnStatus": "AI helper: on (Google Gemini).",
    "aiTurnOnLink": "Turn on the AI helper",
    "aiTurnOff": "Turn it off",
    "aiPanelHtml": "<strong>Optional AI helper (demo).</strong> When it is on, what you type in the chat, and the parts of your record you ask to translate, are sent to Google's Gemini API. Phone numbers, emails and the words you choose to hide are removed first. It never decides or advises on your case. The key stays only in this browser tab.",
    "aiKeyLabel": "Gemini API key (from the team)",
    "aiTurnOn": "Turn on",
    "guidedAi": "Demo: AI replies (Gemini)",
    "aiTranslateBtn": "Translate the marked parts with AI",
    "aiTranslateNote": "Sends them, anonymized, to Google Gemini. The result is marked ［機械翻訳］ (machine translation) so the reader checks it.",
    "aiTranslating": "Translating…",
    "t_aiOn": "AI helper is on.",
    "t_aiOff": "AI helper is off. Replies are scripted again.",
    "t_aiBadKey": "That key didn't work, so the AI helper is off.",
    "t_aiQuota": "The AI helper has reached its limit for now. Scripted replies are back.",
    "t_aiError": "The AI helper didn't answer. Please try again.",
    "t_aiTranslated": "Translated. Please check the Japanese.",
    "prAiHtml": "<strong>The optional AI helper.</strong> In this demo, the team can turn on an AI helper (Google Gemini). It is off unless they do. When it is on, chat messages and the parts of the record you ask to translate are sent to Google, after phone numbers, emails and hidden words are removed. Nothing else is sent, and the helper never decides or advises on your case."
  },
  "en-simple": {
    "aiOffStatus": "AI helper: off. The answers are written in advance.",
    "aiOnStatus": "AI helper: on (Google Gemini).",
    "aiTurnOnLink": "Turn on the AI helper",
    "aiTurnOff": "Turn it off",
    "aiPanelHtml": "<strong>AI helper (test, you can choose).</strong> When it is on, what you write in the chat goes to Google's Gemini AI. Parts of your record that you want translated go there too. First we remove phone numbers, emails and the words you want to hide. The AI never decides anything about your case. The key stays only in this browser tab.",
    "aiKeyLabel": "Gemini API key (from the team)",
    "aiTurnOn": "Turn on",
    "guidedAi": "Test: AI answers (Gemini)",
    "aiTranslateBtn": "Translate the marked parts with AI",
    "aiTranslateNote": "This sends them to Google Gemini, without names or numbers. The new text says ［機械翻訳］ (machine translation), so the reader checks it.",
    "aiTranslating": "Translating…",
    "t_aiOn": "The AI helper is on.",
    "t_aiOff": "The AI helper is off.",
    "t_aiBadKey": "That key did not work. The AI helper is off.",
    "t_aiQuota": "The AI helper cannot answer more right now.",
    "t_aiError": "The AI helper did not answer. Please try again.",
    "t_aiTranslated": "Done. Please check the Japanese.",
    "prAiHtml": "<strong>The AI helper.</strong> In this test, the team can turn on an AI helper (Google Gemini). It is off if they do not. When it is on, chat messages go to Google. Parts of the record you want translated go there too. First we remove phone numbers, emails and hidden words. Nothing else is sent. The AI never decides anything about your case."
  },
  "ja": {
    "aiOffStatus": "AIヘルパー：オフ（返答は定型文です）",
    "aiOnStatus": "AIヘルパー：オン（Google Gemini）",
    "aiTurnOnLink": "AIヘルパーをオンにする",
    "aiTurnOff": "オフにする",
    "aiPanelHtml": "<strong>任意のAIヘルパー（デモ）</strong>　オンにすると、チャットに入力した内容と、翻訳を頼んだ記録の部分が、GoogleのGemini APIに送られます。電話番号・メールアドレス・伏せたい言葉は先に取り除きます。あなたのケースについて判断や助言はしません。キーはこのブラウザのタブの中だけに保存されます。",
    "aiKeyLabel": "Gemini APIキー（チームから）",
    "aiTurnOn": "オンにする",
    "guidedAi": "デモ：AIの返答（Gemini）",
    "aiTranslateBtn": "印のある部分をAIで翻訳する",
    "aiTranslateNote": "匿名化してGoogle Geminiに送ります。結果には［機械翻訳］と付くので、読む人が確認できます。",
    "aiTranslating": "翻訳中…",
    "t_aiOn": "AIヘルパーをオンにしました。",
    "t_aiOff": "AIヘルパーをオフにしました。返答は定型文に戻ります。",
    "t_aiBadKey": "キーが使えなかったため、AIヘルパーをオフにしました。",
    "t_aiQuota": "AIヘルパーは今は上限に達しています。定型文の返答に戻ります。",
    "t_aiError": "AIヘルパーが応答しませんでした。もう一度お試しください。",
    "t_aiTranslated": "翻訳しました。日本語を確認してください。",
    "prAiHtml": "<strong>任意のAIヘルパーについて</strong>　このデモでは、チームがAIヘルパー（Google Gemini）をオンにできます。オンにしない限りオフです。オンの時は、チャットのメッセージと、翻訳を頼んだ記録の部分が、電話番号・メールアドレス・伏せた言葉を取り除いた上でGoogleに送られます。それ以外は送られず、あなたのケースについて判断や助言はしません。"
  },
  "ja-easy": {
    "aiOffStatus": "AIヘルパー：オフ（へんじは きまった 文です）",
    "aiOnStatus": "AIヘルパー：オン（Google Gemini）",
    "aiTurnOnLink": "AIヘルパーを オンに する",
    "aiTurnOff": "オフに する",
    "aiPanelHtml": "<strong>AIヘルパー（デモ）</strong>　オンに すると、チャットに 書いた ことが Google の Gemini に おくられます。ほんやくを たのんだ きろくも おくられます。電話番号や メールアドレス、かくしたい 言葉は さきに けします。AIは あなたの ことを きめません。キーは この ブラウザの タブの 中だけに あります。",
    "aiKeyLabel": "Gemini APIキー（チームから）",
    "aiTurnOn": "オンに する",
    "guidedAi": "デモ：AIの へんじ（Gemini）",
    "aiTranslateBtn": "しるしの ところを AIで ほんやくする",
    "aiTranslateNote": "名前や 番号を けして、Google Gemini に おくります。けっかには ［機械翻訳］ と つきます。読む 人が よく 見ます。",
    "aiTranslating": "ほんやく しています…",
    "t_aiOn": "AIヘルパーを オンに しました。",
    "t_aiOff": "AIヘルパーを オフに しました。",
    "t_aiBadKey": "キーが つかえませんでした。AIヘルパーは オフです。",
    "t_aiQuota": "AIヘルパーは 今は つかえません。",
    "t_aiError": "AIヘルパーが へんじを しませんでした。もう 一回 ためして ください。",
    "t_aiTranslated": "ほんやく しました。日本語を よく 見て ください。",
    "prAiHtml": "<strong>AIヘルパーに ついて</strong>　この デモでは、チームが AIヘルパー（Google Gemini）を オンに できます。ふだんは オフです。オンの ときは、チャットの メッセージと、ほんやくを たのんだ きろくが Google に おくられます。電話番号、メールアドレス、かくした 言葉は さきに けします。ほかの ものは おくりません。AIは あなたの ことを きめません。"
  },
  "my": {
    "aiOffStatus": "AI အကူ - ပိတ်ထားသည်။ အဖြေများကို ကြိုရေးထားသည်။",
    "aiOnStatus": "AI အကူ - ဖွင့်ထားသည် (Google Gemini)။",
    "aiTurnOnLink": "AI အကူကို ဖွင့်ရန်",
    "aiTurnOff": "ပိတ်ရန်",
    "aiPanelHtml": "<strong>ရွေးချယ်နိုင်သော AI အကူ (စမ်းသပ်ချက်)။</strong> ဖွင့်ထားလျှင် chat တွင် သင်ရေးသည့်အရာနှင့် ဘာသာပြန်ရန် တောင်းဆိုသည့် မှတ်တမ်းအပိုင်းများကို Google ၏ Gemini API သို့ ပို့ပါမည်။ ဖုန်းနံပါတ်၊ အီးမေးလ်နှင့် ဖျောက်ထားလိုသော စကားလုံးများကို အရင်ဖယ်ရှားပါသည်။ သင့်ကိစ္စအတွက် ဆုံးဖြတ်ခြင်း သို့မဟုတ် အကြံပေးခြင်း မပြုပါ။ key ကို ဤ browser tab တွင်သာ သိမ်းထားပါသည်။",
    "aiKeyLabel": "Gemini API key (အဖွဲ့ထံမှ)",
    "aiTurnOn": "ဖွင့်ရန်",
    "guidedAi": "စမ်းသပ်ချက် - AI အဖြေများ (Gemini)",
    "aiTranslateBtn": "အမှတ်အသားပါ အပိုင်းများကို AI ဖြင့် ဘာသာပြန်ရန်",
    "aiTranslateNote": "အမည်မဖော်ဘဲ Google Gemini သို့ ပို့ပါမည်။ ရလဒ်တွင် ［機械翻訳］ (စက်ဘာသာပြန်) ဟု ပါသဖြင့် ဖတ်သူက စစ်ဆေးနိုင်ပါသည်။",
    "aiTranslating": "ဘာသာပြန်နေသည်…",
    "t_aiOn": "AI အကူကို ဖွင့်ပြီးပါပြီ။",
    "t_aiOff": "AI အကူကို ပိတ်ပြီးပါပြီ။",
    "t_aiBadKey": "key အလုပ်မလုပ်သဖြင့် AI အကူကို ပိတ်လိုက်ပါသည်။",
    "t_aiQuota": "AI အကူသည် ယခု ကန့်သတ်ချက်ပြည့်နေပါသည်။",
    "t_aiError": "AI အကူ မဖြေပါ။ ထပ်စမ်းကြည့်ပါ။",
    "t_aiTranslated": "ဘာသာပြန်ပြီးပါပြီ။ ဂျပန်စာကို စစ်ဆေးပါ။",
    "prAiHtml": "<strong>ရွေးချယ်နိုင်သော AI အကူ။</strong> ဤစမ်းသပ်ချက်တွင် အဖွဲ့က AI အကူ (Google Gemini) ကို ဖွင့်နိုင်ပါသည်။ မဖွင့်လျှင် ပိတ်ထားပါသည်။ ဖွင့်ထားချိန်တွင် chat စာများနှင့် ဘာသာပြန်ရန် တောင်းသည့် မှတ်တမ်းအပိုင်းများကို ဖုန်းနံပါတ်၊ အီးမေးလ်နှင့် ဖျောက်ထားသော စကားလုံးများ ဖယ်ရှားပြီးမှ Google သို့ ပို့ပါသည်။ အခြားဘာမှ မပို့ပါ။ သင့်ကိစ္စအတွက် ဆုံးဖြတ်ခြင်း သို့မဟုတ် အကြံပေးခြင်း မပြုပါ။"
  }
});

addStrings({
  "en": {
    "privBoxAi": "While the AI helper is on, chat messages and text you ask to translate go to Google, anonymized. Everything else stays here, and nothing is saved.",
    "sourceNoteAi": "AI answers can be wrong and are not legal advice. Phone numbers come only from the official list on this site."
  },
  "en-simple": {
    "privBoxAi": "The AI helper is on. Chat messages and text you want translated go to Google, without names or numbers. Everything else stays here. Nothing is saved.",
    "sourceNoteAi": "AI answers can be wrong. They are not legal advice. Phone numbers come only from the official list on this site."
  },
  "ja": {
    "privBoxAi": "AIヘルパーがオンの間は、チャットのメッセージと翻訳を頼んだ文章が、匿名化してGoogleに送られます。それ以外はこの端末に残り、保存もされません。",
    "sourceNoteAi": "AIの返答は間違うことがあり、法的助言ではありません。電話番号はこのサイトの公式リストからだけ案内します。"
  },
  "ja-easy": {
    "privBoxAi": "AIヘルパーが オンの あいだは、チャットの メッセージと ほんやくを たのんだ 文が Google に おくられます。名前や 番号は けします。ほかの ものは ここに あります。ほぞんは しません。",
    "sourceNoteAi": "AIの へんじは まちがう ことが あります。法律（ほうりつ）の アドバイスでは ありません。電話番号は この サイトの リストだけから 出します。"
  },
  "my": {
    "privBoxAi": "AI အကူ ဖွင့်ထားစဉ် chat စာများနှင့် ဘာသာပြန်ရန် တောင်းသည့် စာများကို အမည်မဖော်ဘဲ Google သို့ ပို့ပါသည်။ ကျန်အရာအားလုံး ဤနေရာတွင်သာ ရှိပြီး ဘာမှ မသိမ်းပါ။",
    "sourceNoteAi": "AI အဖြေများ မှားနိုင်ပြီး ဥပဒေအကြံဉာဏ် မဟုတ်ပါ။ ဖုန်းနံပါတ်များကို ဤဆိုက်ရှိ တရားဝင်စာရင်းမှသာ ပေးပါသည်။"
  }
});

/* On-device AI (Chrome built-in AI) — later keys replace earlier ones. */
addStrings({
  "en": {
    "aiLocalOnStatus": "On-device AI: on. It runs in Chrome on this computer, so nothing you type leaves it.",
    "aiLocalReady": "This Chrome has on-device AI (Gemini Nano). Nothing you type would leave this computer.",
    "aiLocalDownload": "This Chrome can run AI on this computer (Gemini Nano). Chrome downloads it once; after that, nothing you type leaves this computer.",
    "aiLocalDownloading": "Chrome is downloading the on-device AI… {pct}%",
    "aiLocalTurnOn": "Turn on on-device AI",
    "aiLocalLang": "On-device AI can't reply in this language yet, so replies are scripted.",
    "aiTurnOnLink": "Use cloud AI with a team key",
    "guidedLocal": "Demo: on-device AI (Chrome)",
    "privBoxLocal": "The AI runs in Chrome on this computer. Nothing you type is sent or saved.",
    "aiTranslateLocalBtn": "Translate the marked parts on this computer",
    "aiTranslateLocalNote": "Chrome translates them on this computer: nothing is sent. The result is marked ［機械翻訳］ (machine translation) so the reader checks it.",
    "t_aiLocalOn": "On-device AI is on. Nothing leaves this computer.",
    "t_aiLocalFail": "The on-device AI didn't answer. Replies are scripted.",
    "aiPanelHtml": "<strong>Cloud AI helper (demo).</strong> For browsers without on-device AI. When it is on, what you type in the chat, and the parts of your record you ask to translate, are sent to Google's Gemini API. Phone numbers, emails and the words you choose to hide are removed first. It never decides or advises on your case. The key stays only in this browser tab.",
    "prAiHtml": "<strong>The optional AI helper.</strong> In Chrome with built-in AI, the helper runs on your own computer (Gemini Nano): chat answers and translation happen there, and nothing you type is sent anywhere. In other browsers, the team can turn on a cloud helper (Google Gemini) instead; then chat messages and the parts of the record you ask to translate are sent to Google, after phone numbers, emails and hidden words are removed. Either way, the helper never decides or advises on your case."
  },
  "en-simple": {
    "aiLocalOnStatus": "AI on this computer: on. It works inside Chrome. What you write does not leave this computer.",
    "aiLocalReady": "This Chrome has AI inside it (Gemini Nano). What you write would not leave this computer.",
    "aiLocalDownload": "This Chrome can run AI on this computer (Gemini Nano). Chrome gets it one time. After that, what you write does not leave this computer.",
    "aiLocalDownloading": "Chrome is getting the AI… {pct}%",
    "aiLocalTurnOn": "Turn on AI on this computer",
    "aiLocalLang": "The AI on this computer cannot answer in this language yet. The answers are written in advance.",
    "aiTurnOnLink": "Use AI on the internet with a team key",
    "guidedLocal": "Test: AI on this computer (Chrome)",
    "privBoxLocal": "The AI works inside Chrome on this computer. Nothing you write is sent or saved.",
    "aiTranslateLocalBtn": "Translate the marked parts on this computer",
    "aiTranslateLocalNote": "Chrome translates them on this computer. Nothing is sent. The new text says ［機械翻訳］ (machine translation), so the reader checks it.",
    "t_aiLocalOn": "The AI on this computer is on. Nothing leaves this computer.",
    "t_aiLocalFail": "The AI on this computer did not answer.",
    "aiPanelHtml": "<strong>AI on the internet (test).</strong> This is for browsers without AI inside. When it is on, what you write in the chat goes to Google's Gemini AI. Parts of your record that you want translated go there too. First we remove phone numbers, emails and the words you want to hide. The AI never decides anything about your case. The key stays only in this browser tab.",
    "prAiHtml": "<strong>The AI helper.</strong> In Chrome with AI inside, the AI works on your own computer (Gemini Nano). Nothing you write is sent anywhere. In other browsers, the team can turn on AI on the internet (Google Gemini). Then chat messages and text you want translated go to Google. First we remove phone numbers, emails and hidden words. The AI never decides anything about your case."
  },
  "ja": {
    "aiLocalOnStatus": "端末内AI：オン。このパソコンのChromeの中で動くので、入力した内容は外に出ません。",
    "aiLocalReady": "このChromeには端末内AI（Gemini Nano）があります。入力した内容はこのパソコンから出ません。",
    "aiLocalDownload": "このChromeはこのパソコンでAIを動かせます（Gemini Nano）。最初に一度だけChromeがダウンロードし、その後は入力した内容がこのパソコンから出ません。",
    "aiLocalDownloading": "Chromeが端末内AIをダウンロード中… {pct}%",
    "aiLocalTurnOn": "端末内AIをオンにする",
    "aiLocalLang": "端末内AIはまだこの言語で返答できないため、返答は定型文です。",
    "aiTurnOnLink": "チームのキーでクラウドAIを使う",
    "guidedLocal": "デモ：端末内AI（Chrome）",
    "privBoxLocal": "AIはこのパソコンのChromeの中で動きます。入力した内容は送信も保存もされません。",
    "aiTranslateLocalBtn": "印のある部分をこのパソコンで翻訳する",
    "aiTranslateLocalNote": "Chromeがこのパソコンの中で翻訳します。何も送信されません。結果には［機械翻訳］と付くので、読む人が確認できます。",
    "t_aiLocalOn": "端末内AIをオンにしました。何もこのパソコンから出ません。",
    "t_aiLocalFail": "端末内AIが応答しませんでした。返答は定型文です。",
    "aiPanelHtml": "<strong>クラウドAIヘルパー（デモ）</strong>　端末内AIのないブラウザ用です。オンにすると、チャットに入力した内容と、翻訳を頼んだ記録の部分が、GoogleのGemini APIに送られます。電話番号・メールアドレス・伏せたい言葉は先に取り除きます。あなたのケースについて判断や助言はしません。キーはこのブラウザのタブの中だけに保存されます。",
    "prAiHtml": "<strong>任意のAIヘルパーについて</strong>　端末内AIのあるChromeでは、AIはあなたのパソコンの中で動きます（Gemini Nano）。チャットの返答も翻訳もその中で行われ、入力した内容はどこにも送られません。ほかのブラウザでは、チームがクラウドのAI（Google Gemini）をオンにできます。その場合、チャットのメッセージと翻訳を頼んだ記録の部分が、電話番号・メールアドレス・伏せた言葉を取り除いた上でGoogleに送られます。どちらの場合も、あなたのケースについて判断や助言はしません。"
  },
  "ja-easy": {
    "aiLocalOnStatus": "パソコンの 中の AI：オン。Chromeの 中で うごきます。書いた ことは そとに 出ません。",
    "aiLocalReady": "この Chromeには AI（Gemini Nano）が あります。書いた ことは この パソコンから 出ません。",
    "aiLocalDownload": "この Chromeは この パソコンで AIを うごかせます（Gemini Nano）。はじめに 一回だけ Chromeが ダウンロードします。そのあと、書いた ことは この パソコンから 出ません。",
    "aiLocalDownloading": "Chromeが AIを ダウンロード しています… {pct}%",
    "aiLocalTurnOn": "パソコンの 中の AIを オンに する",
    "aiLocalLang": "パソコンの 中の AIは この 言葉で まだ へんじが できません。へんじは きまった 文です。",
    "aiTurnOnLink": "チームの キーで インターネットの AIを つかう",
    "guidedLocal": "デモ：パソコンの 中の AI（Chrome）",
    "privBoxLocal": "AIは この パソコンの Chromeの 中で うごきます。書いた ことは おくりません。ほぞんも しません。",
    "aiTranslateLocalBtn": "しるしの ところを この パソコンで ほんやくする",
    "aiTranslateLocalNote": "Chromeが この パソコンの 中で ほんやくします。なにも おくりません。けっかには ［機械翻訳］ と つきます。読む 人が よく 見ます。",
    "t_aiLocalOn": "パソコンの 中の AIを オンに しました。なにも そとに 出ません。",
    "t_aiLocalFail": "パソコンの 中の AIが へんじを しませんでした。",
    "aiPanelHtml": "<strong>インターネットの AI（デモ）</strong>　AIが 中に ない ブラウザの ためです。オンに すると、チャットに 書いた ことが Google の Gemini に おくられます。ほんやくを たのんだ きろくも おくられます。電話番号や メールアドレス、かくしたい 言葉は さきに けします。AIは あなたの ことを きめません。キーは この ブラウザの タブの 中だけに あります。",
    "prAiHtml": "<strong>AIヘルパーに ついて</strong>　AIが 中に ある Chromeでは、AIは あなたの パソコンの 中で うごきます（Gemini Nano）。書いた ことは どこにも おくりません。ほかの ブラウザでは、チームが インターネットの AI（Google Gemini）を オンに できます。その ときは、チャットの メッセージと ほんやくを たのんだ きろくが Google に おくられます。電話番号、メールアドレス、かくした 言葉は さきに けします。AIは あなたの ことを きめません。"
  },
  "my": {
    "aiLocalOnStatus": "စက်ပေါ်ရှိ AI - ဖွင့်ထားသည်။ ဤကွန်ပျူတာရှိ Chrome ထဲတွင် အလုပ်လုပ်သဖြင့် သင်ရေးသည့်အရာ အပြင်သို့ မထွက်ပါ။",
    "aiLocalReady": "ဤ Chrome တွင် စက်ပေါ်ရှိ AI (Gemini Nano) ရှိပါသည်။ သင်ရေးသည့်အရာ ဤကွန်ပျူတာမှ မထွက်ပါ။",
    "aiLocalDownload": "ဤ Chrome သည် ဤကွန်ပျူတာပေါ်တွင် AI (Gemini Nano) ကို အသုံးပြုနိုင်ပါသည်။ Chrome က တစ်ကြိမ်သာ download လုပ်ပါမည်။ ထို့နောက် သင်ရေးသည့်အရာ ဤကွန်ပျူတာမှ မထွက်ပါ။",
    "aiLocalDownloading": "Chrome က စက်ပေါ်ရှိ AI ကို download လုပ်နေသည်… {pct}%",
    "aiLocalTurnOn": "စက်ပေါ်ရှိ AI ကို ဖွင့်ရန်",
    "aiLocalLang": "စက်ပေါ်ရှိ AI သည် ဤဘာသာစကားဖြင့် မဖြေနိုင်သေးသဖြင့် အဖြေများကို ကြိုရေးထားသည်။",
    "aiTurnOnLink": "အဖွဲ့၏ key ဖြင့် cloud AI ကို သုံးရန်",
    "guidedLocal": "စမ်းသပ်ချက် - စက်ပေါ်ရှိ AI (Chrome)",
    "privBoxLocal": "AI သည် ဤကွန်ပျူတာရှိ Chrome ထဲတွင် အလုပ်လုပ်ပါသည်။ သင်ရေးသည့်အရာကို မပို့ပါ၊ မသိမ်းပါ။",
    "aiTranslateLocalBtn": "အမှတ်အသားပါ အပိုင်းများကို ဤကွန်ပျူတာပေါ်တွင် ဘာသာပြန်ရန်",
    "aiTranslateLocalNote": "Chrome က ဤကွန်ပျူတာထဲတွင် ဘာသာပြန်ပါသည်။ ဘာမှ မပို့ပါ။ ရလဒ်တွင် ［機械翻訳］ (စက်ဘာသာပြန်) ဟု ပါသဖြင့် ဖတ်သူက စစ်ဆေးနိုင်ပါသည်။",
    "t_aiLocalOn": "စက်ပေါ်ရှိ AI ကို ဖွင့်ပြီးပါပြီ။ ဘာမှ ဤကွန်ပျူတာမှ မထွက်ပါ။",
    "t_aiLocalFail": "စက်ပေါ်ရှိ AI မဖြေပါ။",
    "aiPanelHtml": "<strong>Cloud AI အကူ (စမ်းသပ်ချက်)။</strong> စက်ပေါ်ရှိ AI မပါသော browser များအတွက်ဖြစ်သည်။ ဖွင့်ထားလျှင် chat တွင် သင်ရေးသည့်အရာနှင့် ဘာသာပြန်ရန် တောင်းဆိုသည့် မှတ်တမ်းအပိုင်းများကို Google ၏ Gemini API သို့ ပို့ပါမည်။ ဖုန်းနံပါတ်၊ အီးမေးလ်နှင့် ဖျောက်ထားလိုသော စကားလုံးများကို အရင်ဖယ်ရှားပါသည်။ သင့်ကိစ္စအတွက် ဆုံးဖြတ်ခြင်း သို့မဟုတ် အကြံပေးခြင်း မပြုပါ။ key ကို ဤ browser tab တွင်သာ သိမ်းထားပါသည်။",
    "prAiHtml": "<strong>ရွေးချယ်နိုင်သော AI အကူ။</strong> စက်ပေါ်ရှိ AI ပါသော Chrome တွင် AI သည် သင့်ကွန်ပျူတာထဲတွင် အလုပ်လုပ်ပါသည် (Gemini Nano)။ သင်ရေးသည့်အရာ မည်သည့်နေရာသို့မှ မပို့ပါ။ အခြား browser များတွင် အဖွဲ့က cloud AI (Google Gemini) ကို ဖွင့်နိုင်ပါသည်။ ထိုအခါ chat စာများနှင့် ဘာသာပြန်ရန် တောင်းသည့် မှတ်တမ်းအပိုင်းများကို ဖုန်းနံပါတ်၊ အီးမေးလ်နှင့် ဖျောက်ထားသော စကားလုံးများ ဖယ်ရှားပြီးမှ Google သို့ ပို့ပါသည်။ မည်သို့ပင်ဖြစ်စေ သင့်ကိစ္စအတွက် ဆုံးဖြတ်ခြင်း သို့မဟုတ် အကြံပေးခြင်း မပြုပါ။"
  }
});

addStrings({
  "en": {
    "aiLocalDownloadingBg": "Chrome is downloading the on-device AI in the background. This can take a while; you can keep using the page, and it turns on by itself when ready.",
    "aiLocalRetry": "Check again"
  },
  "en-simple": {
    "aiLocalDownloadingBg": "Chrome is getting the AI. This can take some time. You can use the page now. The AI turns on by itself when it is ready.",
    "aiLocalRetry": "Check again"
  },
  "ja": {
    "aiLocalDownloadingBg": "Chromeが端末内AIをバックグラウンドでダウンロードしています。時間がかかることがあります。このままページを使えます。準備ができると自動でオンになります。",
    "aiLocalRetry": "もう一度確認する"
  },
  "ja-easy": {
    "aiLocalDownloadingBg": "Chromeが AIを ダウンロード しています。時間が かかる ことが あります。この ページは このまま つかえます。じゅんびが できたら AIは じぶんで オンに なります。",
    "aiLocalRetry": "もう 一回 たしかめる"
  },
  "my": {
    "aiLocalDownloadingBg": "Chrome က စက်ပေါ်ရှိ AI ကို နောက်ကွယ်တွင် download လုပ်နေသည်။ အချိန်ကြာနိုင်ပါသည်။ စာမျက်နှာကို ဆက်သုံးနိုင်ပြီး အဆင်သင့်ဖြစ်လျှင် အလိုအလျောက် ဖွင့်ပါမည်။",
    "aiLocalRetry": "ထပ်စစ်ရန်"
  }
});
