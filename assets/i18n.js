/* Haisai — interface text in each language.
   Add a key to every language, or it falls back to English.
   Keys ending in "Html" may contain markup; everything else is plain text.
   The Japanese and Burmese text was machine-drafted: have a native speaker check it. */

const MHLW = {
  foreigner: "https://www.check-roudou.mhlw.go.jp/soudan/foreigner_eng.html",
  general: "https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html",
  harassment: "https://www.no-harassment.mhlw.go.jp/foreign_workers/foreign_workers_en/1power/",
  standards:
    "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/kijyungaiyou/kijyungaiyou06.html",
  mail: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/mail_madoguchi.html",
};
const link = (href, text) => `<a href="${href}" target="_blank" rel="noreferrer">${text}</a>`;

const I18N = {
  /* ───────────────────────── English ───────────────────────── */
  en: {
    pageTitle: "Haisai — Worker support, on your terms",
    skip: "Skip to content",
    brandsub: "はいさい · Worker support in Japan",
    privacy: "Private by default · You decide what is shared",
    exit: "Leave quickly ✕",
    exitTitle: "Leave this page immediately (Shift+Esc)",

    eyebrow: "Worker support",
    h1: "You don't have to work this out alone.",
    sideP:
      "Organize a workplace concern, prepare a clear record in your own words, and choose whether to seek human support. Go at your own pace.",
    step1: "Consultation",
    step2: "AI intake",
    step3: "Case preparation",
    step4: "Community review",
    step5: "Approve & next steps",
    urgentTitle: "In danger right now?",
    urgentHtml:
      'Call <a href="tel:110">110</a> (police) or <a href="tel:119">119</a> (fire &amp; ambulance). These work from any phone in Japan.',
    sidefoot: "This demo uses fictional information. No report is sent and nothing is saved.",

    s0h: "What would you like support with?",
    s0sub: "Start with the issue that feels closest. You can change it later.",
    s0noticeHtml:
      "<strong>Your choice, your pace.</strong> You can begin without your name or employer details. This is not an emergency service or legal advice.",
    chooseConcern: "Choose a concern",
    issue_overtime: "Overtime & overwork",
    issue_overtimeDesc: "Long hours, unpaid overtime, insufficient rest",
    issue_harassment: "Workplace harassment",
    issue_harassmentDesc: "Repeated conduct, intimidation, exclusion",
    prefLang: "Preferred language",
    langOther: "Other",
    howBegin: "How would you like to begin?",
    anonOpt: "Anonymous — no name",
    nickOpt: "Use a nickname",
    nicknameL: "Nickname",
    nicknamePh: "e.g. Mai",
    nicknameHelp: "It doesn't need to be your real name. It is only used in your draft.",
    langOtherHtml:
      "<strong>Need another language?</strong> This demo is available in English, Japanese and Burmese. In a real service, you could ask the support partner about interpreter arrangements.",
    noAccount: "No account required",
    continue: "Continue to intake →",

    s1h: "Talk it through with the guide",
    s1sub: "Ask about what to record, possible support pathways, or prepare a consultation note.",
    s1noticeHtml:
      "<strong>General information and preparation only.</strong> The guide can explain common pathways and organize your account. It cannot determine your legal rights or give advice on your specific case. A qualified professional can assess that.",
    chatLang: "Chat language",
    freqL: "How often?",
    freq_once: "Once",
    freq_repeated: "Repeatedly",
    freq_ongoing: "Ongoing",
    freq_unsure: "Not sure",
    guideName: "Haisai guide",
    privateDemo: "● Private demo",
    guided: "Guided responses",
    botHello:
      "Hi. I can help you organize what happened, explain general support routes, and prepare questions or a draft note. You can skip anything. Please avoid names and identifying details in this demo. What would you like help with?",
    q_write: "What should I write down?",
    q_options: "What are my support options?",
    q_note: "Prepare a consultation note",
    q_noteFull: "Help me prepare a consultation note",
    q_lang: "Language support",
    q_langFull: "I need language or interpreter support",
    a_writeHarassment:
      "For each incident, note the approximate date and time, the place, what was said or done in your own words, whether it happened before, anyone who witnessed it (only if safe to record), the impact on you, and any messages or notes you already have. Keep facts separate from your interpretation.",
    a_writeOvertime:
      "For each workday, note scheduled and actual start and end times, breaks, days off, how hours were recorded, and whether overtime pay is a concern. Existing schedules, clock records, payslips and messages may help you explain the timeline.",
    a_options: `Common routes include a general labor consultation service, a labor authority consultation, a qualified lawyer, or an independent support organization. Which route fits depends on the details. You can first ask a public consultation service what options apply. See the official MHLW foreign-worker consultation directory: ${MHLW.foreigner}`,
    a_note:
      "I can prepare a draft with: (1) what happened and when, (2) what records you may have, (3) what is still unclear, and (4) what you want to ask. Share a short account below, then select “Prepare my case.” Review and edit everything before sharing.",
    a_lang: `You can ask a support provider which languages and interpreter arrangements are available before sharing details. MHLW lists foreign-language worker consultation channels here: ${MHLW.foreigner} Availability and hours can change, so confirm on the official page.`,
    a_default:
      "I can help organize your account and explain general routes. I cannot tell you whether your employer broke the law or recommend a legal strategy for your specific case. Try one of the suggested questions, or describe the event below and I can help prepare a factual draft.",
    chatPh: "Type a question or describe what happened…",
    send: "Send",
    sourceNote:
      "Demo responses use guided pathways and official resource links. They are not individualized legal advice.",
    whenL: "When did this happen?",
    approx: "(approximate is okay)",
    whenPh: "e.g. Most weekdays in November",
    whereL: "Where did it happen?",
    optional: "(optional)",
    wherePh: "e.g. Restaurant kitchen",
    storyL: "Your account, in your own words",
    storyPh:
      "Share the facts you want included in your private draft. For overtime, include approximate start and end times. For harassment, describe words or actions and when they happened.",
    storyHelp:
      "This is used to prepare your editable case draft in the next step. Avoid names unless you choose to add them.",
    evidenceL: "What records might you have?",
    evidencePh: "e.g. shift schedule, clock records, messages, payslips, personal notes",
    back: "← Back",
    prepare: "Prepare my case →",

    s2h: "Your confidential case draft",
    s2sub: "Review and correct this before using it. Nothing is shared with anyone.",
    concern: "Concern",
    frequency: "Frequency",
    period: "Time period",
    records: "Possible records",
    draftL: "Draft chronology and notes",
    s2notice:
      "Check that this reflects your experience accurately. Separate what you directly observed from what you think it may mean.",
    editAnswers: "← Edit answers",
    requestReview: "Request independent review →",
    d_name: "Name",
    d_concern: "Concern",
    d_period: "Time period",
    d_location: "Location",
    d_frequency: "Frequency",
    d_account: "Worker’s account (please review)",
    d_records: "Records the worker may have",
    d_clarify: "Questions / details to clarify",
    d_q1: "What dates and times can be confirmed?",
    d_q2: "What information is still uncertain?",
    d_q3: "What support route does the worker prefer?",
    notProvided: "Not provided",
    anonymous: "Anonymous",

    s3h: "Choose a trusted support group",
    s3sub: "A third-party worker-support organization can review your draft and help identify the right process.",
    partnerTitle: "Independent worker-support partner",
    partnerDesc:
      "Possible partners include migrant-worker support organizations, community groups, unions, legal clinics, or public consultation services. A real service must identify the recipient and explain its privacy rules before you share anything.",
    receiveL: "Who should receive this first review?",
    partner_ngo: "Independent foreign-worker support organization",
    partner_community: "Community worker-support group",
    partner_union: "Union or worker representative",
    partner_public: "Public labor consultation service",
    includeL: "Information to include in this first referral",
    s3notice:
      "The demo referral includes your issue type, approximate timeline, account, and records checklist. It excludes your name and employer name. Details in your story could still identify you, so review and remove them first.",
    shareConsent:
      "I choose to share this draft anonymously with the selected support group for review. I understand anonymity cannot be guaranteed if the details identify me, and this demo does not actually transmit data.",
    s3helper:
      "The partner reviews the case and helps prepare an appropriate consultation or complaint form with you. They do not decide the legal outcome.",
    backDraft: "← Back to my draft",
    preparePartner: "Prepare partner review →",

    s4h: "Review the proposed next step",
    s4sub: "The support partner helps prepare a form. You review the exact content before any authority receives it.",
    previewHtml: "<strong>Partner review preview.</strong> No information has been sent in this demo.",
    readyHtml:
      "<strong>Ready for partner review.</strong> In the real service, the named group would review this draft with you. This demo keeps it only in this page; nothing was transmitted.",
    issue: "Issue",
    recipient: "Proposed recipient",
    recip_harassment: "General labor consultation / harassment support",
    recip_overtime: "Labor standards consultation (hours and wages)",
    formL: "Draft consultation / referral form — editable",
    warnHtml:
      "<strong>Please check before approval.</strong> The support partner should confirm the correct office, procedure, language access, and confidentiality limits. Anonymous information may help authorities identify issues, but it may not provide an individual remedy or allow follow-up.",
    approveConsent:
      "I reviewed this exact draft and approve sharing it with the named official consultation channel. I understand it may be used for the purpose stated by that channel. This is separate from the earlier partner-review consent.",
    approveTitle: "Approve and proceed",
    approveDesc:
      "In a real service, send only after the partner confirms the recipient and the worker approves the final version.",
    approveBtn: "Approve & simulate submission",
    pauseTitle: "Pause and keep it private",
    pauseDesc: "Keep the draft private and review support options and official information first.",
    pauseBtn: "Cancel and show my options",
    backPartner: "← Partner review",
    clear: "Clear demo data",
    sentHtml:
      "<strong>Demo submission preview complete.</strong> In a live product, this would be sent only through a verified official channel after partner validation. No actual transmission occurred here. Proposed channel: {dest}. The authority, not the AI, determines what action is appropriate.",
    dest_harassment: "MHLW General Labor Consultation Corner / local labor bureau",
    dest_overtime: "Labor Standards Inspection Office consultation / Working Conditions Hotline",
    f_to: "To",
    f_first: "(first review only)",
    f_issue: "Issue",
    f_pref: "Worker preference",
    f_prefAnon: "anonymous initial consultation",
    f_prefNick: "initial consultation under a nickname",
    f_period: "Approximate period",
    f_location: "Workplace/location",
    f_freq: "Frequency",
    f_account: "Worker’s account (review and edit)",
    f_closing:
      "Please help me understand the appropriate consultation route, language support, and what information is needed. Do not contact my employer without my separate informed approval.",
    optsHarassmentHtml:
      "<strong>You can pause and seek information first.</strong><br>• Contact a General Labor Consultation Corner or local labor bureau; multilingual consultation information is available.<br>• Keep a private incident log: dates, words or actions, witnesses if safe, and records.<br>• MHLW guidance says employers must take measures concerning power harassment and prohibits disadvantageous treatment for consulting.<br>" +
      link(MHLW.general, "Official multilingual labor consultation information") +
      " · " +
      link(MHLW.harassment, "MHLW power-harassment guidance"),
    optsOvertimeHtml:
      "<strong>You can pause and seek information first.</strong><br>• Keep your own record of start and end times, breaks, days off, clock records, payslips and messages.<br>• For advice about working conditions, use a foreign-language worker consultation service or the Working Conditions Hotline.<br>• Anonymous information to labor standards authorities is possible in some channels, but an anonymous tip may not secure an individual remedy or follow-up. Ask the office which route fits your goal.<br>" +
      link(MHLW.foreigner, "MHLW foreign-worker consultation directory") +
      " · " +
      link(MHLW.standards, "MHLW labor standards consultation channels") +
      " · " +
      link(MHLW.mail, "Labor-standards information email channel"),

    t_story: "Add a short description, or enter “Prefer not to say.”",
    t_share: "Choose whether to share with the support partner first.",
    t_approve: "Review the final form and check approval before proceeding.",
    t_approved: "Approval recorded in demo. No information was transmitted.",
    t_cleared: "Demo data cleared.",
    footerHtml:
      "AI assists with intake and documentation. Legal assessment, mediation, and formal intervention belong to qualified human professionals.<br>Haisai is a prototype by Team Haisai · JAPAN BY CHOICE Global Builders Hackathon, Beppu 2026.",
  },

  /* ───────────────────────── 日本語 ───────────────────────── */
  ja: {
    pageTitle: "Haisai — あなたのペースで、働く人のサポート",
    skip: "本文へスキップ",
    brandsub: "はいさい · 日本で働く人のサポート",
    privacy: "初期設定で非公開 · 共有する内容はあなたが決めます",
    exit: "すぐに閉じる ✕",
    exitTitle: "このページをすぐに離れる（Shift+Esc）",

    eyebrow: "働く人のサポート",
    h1: "ひとりで抱え込まなくて大丈夫です。",
    sideP:
      "職場の悩みを整理し、自分の言葉で分かりやすい記録を作り、人の支援を求めるかどうかを選べます。自分のペースで進めてください。",
    step1: "相談",
    step2: "AIによる聞き取り",
    step3: "記録の作成",
    step4: "支援団体の確認",
    step5: "承認と次のステップ",
    urgentTitle: "今、危険な状況ですか？",
    urgentHtml:
      '<a href="tel:110">110</a>（警察）または <a href="tel:119">119</a>（消防・救急）に電話してください。日本国内のどの電話からもかけられます。',
    sidefoot: "このデモは架空の情報を使用しています。報告は送信されず、何も保存されません。",

    s0h: "どのようなことで相談したいですか？",
    s0sub: "いちばん近いものを選んでください。後から変更できます。",
    s0noticeHtml:
      "<strong>あなたの選択で、あなたのペースで。</strong>名前や勤務先を伝えずに始められます。これは緊急サービスや法的助言ではありません。",
    chooseConcern: "相談内容を選ぶ",
    issue_overtime: "長時間労働・過重労働",
    issue_overtimeDesc: "長時間労働、未払い残業、休息不足",
    issue_harassment: "職場のハラスメント",
    issue_harassmentDesc: "繰り返される言動、威圧、仲間外れ",
    prefLang: "希望する言語",
    langOther: "その他",
    howBegin: "どのように始めますか？",
    anonOpt: "匿名（名前なし）",
    nickOpt: "ニックネームを使う",
    nicknameL: "ニックネーム",
    nicknamePh: "例：Mai",
    nicknameHelp: "本名である必要はありません。下書きの中だけで使われます。",
    langOtherHtml:
      "<strong>他の言語をご希望ですか？</strong>このデモは英語・日本語・ミャンマー語で利用できます。実際のサービスでは、通訳の手配について支援団体に相談できます。",
    noAccount: "アカウント登録は不要です",
    continue: "聞き取りへ進む →",

    s1h: "ガイドと一緒に整理しましょう",
    s1sub: "何を記録すればよいか、利用できる相談先、相談メモの準備について質問できます。",
    s1noticeHtml:
      "<strong>一般的な情報と準備のためのものです。</strong>ガイドは一般的な相談先を説明し、あなたの話を整理できます。あなたの法的な権利を判断したり、個別の事案について助言したりはできません。それは資格のある専門家が判断します。",
    chatLang: "チャットの言語",
    freqL: "どのくらいの頻度ですか？",
    freq_once: "一度だけ",
    freq_repeated: "繰り返し",
    freq_ongoing: "現在も続いている",
    freq_unsure: "分からない",
    guideName: "Haisai ガイド",
    privateDemo: "● 非公開デモ",
    guided: "定型の回答",
    botHello:
      "こんにちは。何があったかの整理、一般的な相談先の説明、質問や下書きメモの準備をお手伝いします。答えたくないことは飛ばして構いません。このデモでは、名前や個人を特定できる情報は入力しないでください。何をお手伝いしましょうか？",
    q_write: "何を記録すればいいですか？",
    q_options: "どんな相談先がありますか？",
    q_note: "相談メモを準備する",
    q_noteFull: "相談メモの準備を手伝ってください",
    q_lang: "言語サポート",
    q_langFull: "言語や通訳のサポートが必要です",
    a_writeHarassment:
      "出来事ごとに、おおよその日時、場所、言われたことやされたこと（自分の言葉で）、以前にもあったか、見ていた人（安全な場合のみ）、自分への影響、すでにあるメッセージやメモを書き留めましょう。事実と自分の解釈は分けて書きましょう。",
    a_writeOvertime:
      "勤務日ごとに、予定と実際の始業・終業時刻、休憩、休日、労働時間の記録方法、残業代について気になることを書き留めましょう。シフト表、タイムカード、給与明細、メッセージなどが経過の説明に役立つことがあります。",
    a_options: `一般的な相談先には、総合労働相談、労働基準監督署などの行政の相談窓口、弁護士、独立した支援団体があります。どれが合うかは状況によります。まず公的な相談窓口に、どの選択肢があるか聞いてみることもできます。厚生労働省の外国人労働者向け相談窓口一覧：${MHLW.foreigner}`,
    a_note:
      "(1) 何がいつ起きたか、(2) どんな記録がありそうか、(3) まだ不確かなこと、(4) 聞きたいこと、を含む下書きを作れます。下に短い説明を書いて「記録を作成する」を選んでください。共有する前に、すべて確認・修正してください。",
    a_lang: `詳しく話す前に、どの言語や通訳に対応しているかを相談先に確認できます。厚生労働省は外国語での労働相談窓口をここにまとめています：${MHLW.foreigner} 対応時間などは変わることがあるので、公式ページで確認してください。`,
    a_default:
      "あなたの話の整理や、一般的な相談先の説明はお手伝いできます。勤務先が法律に違反したかどうかの判断や、個別の事案での法的な戦略を勧めることはできません。上の質問を選ぶか、下に出来事を書いてください。事実に基づく下書きの準備をお手伝いします。",
    chatPh: "質問や、何があったかを入力してください…",
    send: "送信",
    sourceNote: "デモの回答は定型の案内と公式情報へのリンクです。個別の法的助言ではありません。",
    whenL: "いつ起きましたか？",
    approx: "（おおよそで大丈夫です）",
    whenPh: "例：11月のほぼ毎平日",
    whereL: "どこで起きましたか？",
    optional: "（任意）",
    wherePh: "例：レストランの厨房",
    storyL: "あなた自身の言葉で",
    storyPh:
      "非公開の下書きに含めたい事実を書いてください。残業の場合はおおよその始業・終業時刻を、ハラスメントの場合はどんな言葉や行動がいつあったかを書いてください。",
    storyHelp: "この内容は、次のステップで編集できる下書きを作るために使われます。名前は、入れたい場合を除いて避けてください。",
    evidenceL: "どのような記録がありそうですか？",
    evidencePh: "例：シフト表、タイムカード、メッセージ、給与明細、自分のメモ",
    back: "← 戻る",
    prepare: "記録を作成する →",

    s2h: "あなたの非公開の記録（下書き）",
    s2sub: "使う前に確認し、修正してください。誰とも共有されません。",
    concern: "相談内容",
    frequency: "頻度",
    period: "期間",
    records: "ありそうな記録",
    draftL: "経過とメモ（下書き）",
    s2notice: "あなたの経験を正確に表しているか確認してください。直接見聞きしたことと、それが何を意味すると思うかは分けて書きましょう。",
    editAnswers: "← 回答を修正する",
    requestReview: "第三者の確認を依頼する →",
    d_name: "名前",
    d_concern: "相談内容",
    d_period: "期間",
    d_location: "場所",
    d_frequency: "頻度",
    d_account: "本人の説明（確認してください）",
    d_records: "本人が持っている可能性のある記録",
    d_clarify: "確認が必要な点",
    d_q1: "確認できる日付と時刻は？",
    d_q2: "まだ不確かな情報は？",
    d_q3: "本人が希望する相談先は？",
    notProvided: "未記入",
    anonymous: "匿名",

    s3h: "信頼できる支援団体を選ぶ",
    s3sub: "第三者の労働者支援団体が下書きを確認し、適切な手続きを一緒に考えます。",
    partnerTitle: "独立した労働者支援パートナー",
    partnerDesc:
      "外国人労働者の支援団体、地域の支援グループ、労働組合、法律相談窓口、公的な相談窓口などが考えられます。実際のサービスでは、何かを共有する前に、受け取る相手とそのプライバシーのルールを明示する必要があります。",
    receiveL: "最初の確認を誰に依頼しますか？",
    partner_ngo: "独立した外国人労働者支援団体",
    partner_community: "地域の労働者支援グループ",
    partner_union: "労働組合または労働者の代表",
    partner_public: "公的な労働相談窓口",
    includeL: "最初の依頼に含める情報",
    s3notice:
      "デモの依頼には、相談の種類、おおよその時期、あなたの説明、記録のリストが含まれます。名前と勤務先名は含まれません。ただし、説明の内容から本人が特定される可能性があるので、先に確認して削除してください。",
    shareConsent:
      "選んだ支援団体に、この下書きを匿名で共有し、確認してもらうことに同意します。内容から本人が特定される場合は匿名性が保証されないこと、このデモでは実際にはデータが送信されないことを理解しています。",
    s3helper: "支援団体は内容を確認し、適切な相談書や申告書をあなたと一緒に準備します。法的な結論を決めるのは支援団体ではありません。",
    backDraft: "← 下書きに戻る",
    preparePartner: "支援団体の確認を準備する →",

    s4h: "提案された次のステップを確認する",
    s4sub: "支援団体が書類の準備を手伝います。行政機関が受け取る前に、あなたが正確な内容を確認します。",
    previewHtml: "<strong>支援団体による確認のプレビュー。</strong>このデモでは何も送信されていません。",
    readyHtml:
      "<strong>支援団体の確認の準備ができました。</strong>実際のサービスでは、選んだ団体があなたと一緒にこの下書きを確認します。このデモではこのページの中だけに保持され、何も送信されていません。",
    issue: "相談内容",
    recipient: "提案される相談先",
    recip_harassment: "総合労働相談・ハラスメントの相談",
    recip_overtime: "労働基準に関する相談（労働時間・賃金）",
    formL: "相談・依頼書の下書き（編集できます）",
    warnHtml:
      "<strong>承認する前に確認してください。</strong>正しい窓口、手続き、言語対応、秘密保持の範囲は、支援団体が確認する必要があります。匿名の情報は行政が問題を把握する助けになりますが、個別の救済や後からの連絡につながらない場合があります。",
    approveConsent:
      "この下書きの内容を確認し、指定された公的な相談窓口と共有することを承認します。その窓口が示す目的のために使われる可能性があることを理解しています。これは、先ほどの支援団体への共有の同意とは別のものです。",
    approveTitle: "承認して進む",
    approveDesc: "実際のサービスでは、支援団体が送り先を確認し、本人が最終版を承認した後にのみ送信します。",
    approveBtn: "承認して送信を試す（デモ）",
    pauseTitle: "いったん止めて非公開にする",
    pauseDesc: "下書きを非公開のままにして、まず相談先と公式の情報を確認します。",
    pauseBtn: "中止して選択肢を見る",
    backPartner: "← 支援団体の確認",
    clear: "デモのデータを消去",
    sentHtml:
      "<strong>デモの送信プレビューが完了しました。</strong>実際の製品では、支援団体の確認後、確認済みの公的な窓口を通じてのみ送信されます。ここでは実際の送信は行われていません。提案される窓口：{dest}。どのような対応が適切かを判断するのは、AIではなく行政機関です。",
    dest_harassment: "厚生労働省 総合労働相談コーナー／都道府県労働局",
    dest_overtime: "労働基準監督署の相談／労働条件相談ほっとライン",
    f_to: "宛先",
    f_first: "（最初の確認のみ）",
    f_issue: "相談内容",
    f_pref: "本人の希望",
    f_prefAnon: "匿名での最初の相談",
    f_prefNick: "ニックネームでの最初の相談",
    f_period: "おおよその期間",
    f_location: "職場・場所",
    f_freq: "頻度",
    f_account: "本人の説明（確認・修正してください）",
    f_closing:
      "適切な相談先、言語サポート、必要な情報について教えてください。私の別途の同意なしに勤務先へ連絡しないでください。",
    optsHarassmentHtml:
      "<strong>いったん止めて、まず情報を集めることもできます。</strong><br>• 総合労働相談コーナーや都道府県労働局に相談できます。多言語での相談に関する情報があります。<br>• 日付、言葉や行動、（安全な場合は）見ていた人、記録などを、非公開の記録として残しましょう。<br>• 厚生労働省の案内では、事業主にはパワーハラスメント対策が義務付けられており、相談したことを理由とする不利益な取扱いは禁止されています。<br>" +
      link(MHLW.general, "多言語の労働相談に関する公式情報") +
      " · " +
      link(MHLW.harassment, "厚生労働省 パワーハラスメントの案内"),
    optsOvertimeHtml:
      "<strong>いったん止めて、まず情報を集めることもできます。</strong><br>• 始業・終業時刻、休憩、休日、タイムカード、給与明細、メッセージを自分でも記録しておきましょう。<br>• 労働条件の相談には、外国人労働者向けの相談窓口や労働条件相談ほっとラインを利用できます。<br>• 労働基準監督署へ匿名で情報提供できる窓口もありますが、匿名では個別の救済や後からの連絡につながらない場合があります。目的に合う方法を窓口に聞いてみましょう。<br>" +
      link(MHLW.foreigner, "厚生労働省 外国人労働者向け相談窓口") +
      " · " +
      link(MHLW.standards, "厚生労働省 労働基準に関する相談窓口") +
      " · " +
      link(MHLW.mail, "労働基準関係情報メール窓口"),

    t_story: "短い説明を入力するか、「言いたくない」と入力してください。",
    t_share: "先に、支援団体と共有するかどうかを選んでください。",
    t_approve: "最終版を確認し、承認にチェックを入れてから進んでください。",
    t_approved: "デモで承認を記録しました。情報は送信されていません。",
    t_cleared: "デモのデータを消去しました。",
    footerHtml:
      "AIは聞き取りと記録の作成を手伝います。法的な判断、調停、正式な介入は、資格のある専門家が担います。<br>Haisai は Team Haisai によるプロトタイプです · JAPAN BY CHOICE Global Builders Hackathon, 別府 2026",
  },

  /* ───────────────────────── မြန်မာ ───────────────────────── */
  my: {
    pageTitle: "Haisai — သင့်ရွေးချယ်မှုဖြင့် အလုပ်သမား အကူအညီ",
    skip: "အကြောင်းအရာသို့ ကျော်ရန်",
    brandsub: "はいさい · ဂျပန်ရှိ အလုပ်သမားများအတွက် အကူအညီ",
    privacy: "မူလအားဖြင့် လျှို့ဝှက်ထားသည် · ဘာမျှဝေမလဲ သင်ဆုံးဖြတ်ပါ",
    exit: "အမြန်ထွက်ရန် ✕",
    exitTitle: "ဤစာမျက်နှာမှ ချက်ချင်းထွက်ရန် (Shift+Esc)",

    eyebrow: "အလုပ်သမား အကူအညီ",
    h1: "ဒါကို သင်တစ်ယောက်တည်း ဖြေရှင်းစရာ မလိုပါ။",
    sideP:
      "အလုပ်ခွင်ပြဿနာကို စီစဉ်ပါ၊ သင့်စကားဖြင့် ရှင်းလင်းသော မှတ်တမ်းတစ်ခု ပြင်ဆင်ပါ၊ လူတစ်ဦး၏ အကူအညီ ရယူမလား ရွေးချယ်ပါ။ သင့်အရှိန်နှုန်းဖြင့် သွားပါ။",
    step1: "တိုင်ပင်ခြင်း",
    step2: "AI ဖြင့် အချက်အလက်ယူခြင်း",
    step3: "မှတ်တမ်း ပြင်ဆင်ခြင်း",
    step4: "အဖွဲ့အစည်း သုံးသပ်ခြင်း",
    step5: "အတည်ပြုခြင်းနှင့် နောက်အဆင့်များ",
    urgentTitle: "ယခု အန္တရာယ်ရှိနေပါသလား?",
    urgentHtml:
      '<a href="tel:110">110</a> (ရဲ) သို့မဟုတ် <a href="tel:119">119</a> (မီးသတ်နှင့် လူနာတင်ယာဉ်) ကို ခေါ်ပါ။ ဂျပန်ရှိ မည်သည့်ဖုန်းမှမဆို ခေါ်နိုင်ပါသည်။',
    sidefoot: "ဤဒီမိုတွင် စိတ်ကူးယဉ် အချက်အလက်များကို အသုံးပြုသည်။ မည်သည့်အစီရင်ခံစာမျှ မပို့ပါ၊ မည်သည့်အရာမျှ မသိမ်းဆည်းပါ။",

    s0h: "ဘာနှင့်ပတ်သက်၍ အကူအညီ လိုချင်ပါသလဲ?",
    s0sub: "အနီးစပ်ဆုံး ပြဿနာဖြင့် စတင်ပါ။ နောက်မှ ပြောင်းနိုင်ပါသည်။",
    s0noticeHtml:
      "<strong>သင့်ရွေးချယ်မှု၊ သင့်အရှိန်။</strong> သင့်အမည် သို့မဟုတ် အလုပ်ရှင်၏ အသေးစိတ်မပါဘဲ စတင်နိုင်ပါသည်။ ဤသည်မှာ အရေးပေါ်ဝန်ဆောင်မှု သို့မဟုတ် ဥပဒေအကြံဉာဏ် မဟုတ်ပါ။",
    chooseConcern: "ပြဿနာကို ရွေးပါ",
    issue_overtime: "အချိန်ပိုနှင့် အလုပ်ပိုလုပ်ရခြင်း",
    issue_overtimeDesc: "အလုပ်ချိန်ရှည်ခြင်း၊ အချိန်ပိုလုပ်ခ မရခြင်း၊ အနားယူချိန် မလုံလောက်ခြင်း",
    issue_harassment: "အလုပ်ခွင် နှောင့်ယှက်ခြင်း",
    issue_harassmentDesc: "ထပ်ခါထပ်ခါ ပြုမူခြင်း၊ ခြိမ်းခြောက်ခြင်း၊ ဖယ်ကြဉ်ခြင်း",
    prefLang: "နှစ်သက်သော ဘာသာစကား",
    langOther: "အခြား",
    howBegin: "ဘယ်လို စတင်ချင်ပါသလဲ?",
    anonOpt: "အမည်မဖော်ဘဲ — အမည်မပါ",
    nickOpt: "အမည်ပြောင် သုံးမည်",
    nicknameL: "အမည်ပြောင်",
    nicknamePh: "ဥပမာ - Mai",
    nicknameHelp: "သင့်အမည်ရင်း ဖြစ်စရာမလိုပါ။ သင့်မူကြမ်းတွင်သာ အသုံးပြုပါမည်။",
    langOtherHtml:
      "<strong>အခြားဘာသာစကား လိုပါသလား?</strong> ဤဒီမိုကို အင်္ဂလိပ်၊ ဂျပန်နှင့် မြန်မာဘာသာဖြင့် အသုံးပြုနိုင်သည်။ အမှန်တကယ် ဝန်ဆောင်မှုတွင် စကားပြန် အစီအစဉ်များကို အကူအညီပေးအဖွဲ့ထံ မေးမြန်းနိုင်သည်။",
    noAccount: "အကောင့် မလိုပါ",
    continue: "အချက်အလက်ယူခြင်းသို့ ဆက်သွားရန် →",

    s1h: "လမ်းညွှန်နှင့်အတူ ပြောဆိုကြည့်ပါ",
    s1sub: "ဘာမှတ်တမ်းတင်ရမလဲ၊ ဖြစ်နိုင်သော အကူအညီလမ်းကြောင်းများ အကြောင်း မေးပါ၊ သို့မဟုတ် တိုင်ပင်ရန် မှတ်စုတစ်ခု ပြင်ဆင်ပါ။",
    s1noticeHtml:
      "<strong>ယေဘုယျ အချက်အလက်နှင့် ပြင်ဆင်မှုအတွက်သာ။</strong> လမ်းညွှန်သည် အသုံးများသော လမ်းကြောင်းများကို ရှင်းပြပြီး သင့်ပြောပြချက်ကို စီစဉ်ပေးနိုင်သည်။ သင့်ဥပဒေဆိုင်ရာ အခွင့်အရေးကို ဆုံးဖြတ်ခြင်း သို့မဟုတ် သင့်ကိစ္စအတွက် အကြံပေးခြင်း မပြုနိုင်ပါ။ အရည်အချင်းရှိ ပညာရှင်က ထိုအရာကို အကဲဖြတ်နိုင်ပါသည်။",
    chatLang: "စကားပြောမည့် ဘာသာစကား",
    freqL: "ဘယ်လောက် မကြာခဏ ဖြစ်ပါသလဲ?",
    freq_once: "တစ်ကြိမ်",
    freq_repeated: "ထပ်ခါထပ်ခါ",
    freq_ongoing: "ယခုထိ ဖြစ်နေဆဲ",
    freq_unsure: "မသေချာပါ",
    guideName: "Haisai လမ်းညွှန်",
    privateDemo: "● လျှို့ဝှက် ဒီမို",
    guided: "လမ်းညွှန်ထားသော အဖြေများ",
    botHello:
      "မင်္ဂလာပါ။ ဖြစ်ခဲ့သည်များကို စီစဉ်ရန်၊ ယေဘုယျ အကူအညီလမ်းကြောင်းများကို ရှင်းပြရန်နှင့် မေးခွန်းများ သို့မဟုတ် မှတ်စုမူကြမ်း ပြင်ဆင်ရန် ကူညီနိုင်ပါသည်။ မဖြေချင်သည်များကို ကျော်နိုင်ပါသည်။ ဤဒီမိုတွင် အမည်များနှင့် ကိုယ်ရေးအချက်အလက်များကို ရှောင်ပါ။ ဘာကူညီပေးရမလဲ?",
    q_write: "ဘာတွေ ရေးမှတ်ထားသင့်လဲ?",
    q_options: "ဘယ်လို အကူအညီ ရွေးချယ်စရာတွေ ရှိလဲ?",
    q_note: "တိုင်ပင်ရန် မှတ်စု ပြင်ဆင်ရန်",
    q_noteFull: "တိုင်ပင်ရန် မှတ်စု ပြင်ဆင်ဖို့ ကူညီပါ",
    q_lang: "ဘာသာစကား အကူအညီ",
    q_langFull: "ဘာသာစကား သို့မဟုတ် စကားပြန် အကူအညီ လိုပါသည်",
    a_writeHarassment:
      "ဖြစ်ရပ်တစ်ခုစီအတွက် ခန့်မှန်းရက်စွဲနှင့် အချိန်၊ နေရာ၊ ပြောခဲ့သည် သို့မဟုတ် ပြုလုပ်ခဲ့သည်ကို သင့်စကားဖြင့်၊ ယခင်က ဖြစ်ခဲ့ဖူးသလား၊ မြင်တွေ့သူ (လုံခြုံမှသာ)၊ သင့်အပေါ် သက်ရောက်မှုနှင့် ရှိပြီးသား မက်ဆေ့ချ် သို့မဟုတ် မှတ်စုများကို ရေးမှတ်ပါ။ အဖြစ်မှန်များနှင့် သင့်အဓိပ္ပာယ်ဖွင့်ဆိုချက်ကို ခွဲထားပါ။",
    a_writeOvertime:
      "အလုပ်ရက်တစ်ရက်စီအတွက် စီစဉ်ထားသည့်နှင့် အမှန်တကယ် စတင်ချိန်နှင့် ပြီးဆုံးချိန်၊ နားချိန်၊ ပိတ်ရက်၊ အလုပ်ချိန်ကို မည်သို့ မှတ်တမ်းတင်သည်နှင့် အချိန်ပိုလုပ်ခ စိုးရိမ်မှု ရှိမရှိကို ရေးမှတ်ပါ။ ရှိပြီးသား အလုပ်ဇယား၊ အချိန်မှတ်တမ်း၊ လစာစာရွက်နှင့် မက်ဆေ့ချ်များက အချိန်ဇယားကို ရှင်းပြရာတွင် ကူညီနိုင်သည်။",
    a_options: `အသုံးများသော လမ်းကြောင်းများတွင် ယေဘုယျ အလုပ်သမား တိုင်ပင်ရေးဌာန၊ အလုပ်သမား အာဏာပိုင်၏ တိုင်ပင်ဆွေးနွေးမှု၊ အရည်အချင်းရှိ ရှေ့နေ သို့မဟုတ် လွတ်လပ်သော အကူအညီပေးအဖွဲ့ ပါဝင်သည်။ မည်သည့်လမ်းကြောင်း သင့်တော်သည်မှာ အသေးစိတ်အပေါ် မူတည်သည်။ ပထမဦးစွာ အစိုးရ တိုင်ပင်ရေးဌာနကို မည်သည့်ရွေးချယ်စရာများ ရှိသည်ကို မေးနိုင်သည်။ MHLW ၏ နိုင်ငံခြားသား အလုပ်သမား တိုင်ပင်ရေး လမ်းညွှန်: ${MHLW.foreigner}`,
    a_note:
      "(၁) ဘာဖြစ်ခဲ့သလဲ၊ ဘယ်တုန်းကလဲ၊ (၂) သင့်တွင် ရှိနိုင်သော မှတ်တမ်းများ၊ (၃) မသေချာသေးသည်များ၊ (၄) မေးချင်သည်များ ပါဝင်သော မူကြမ်းကို ပြင်ဆင်ပေးနိုင်သည်။ အောက်တွင် အတိုချုပ် ရေးပြီး “မှတ်တမ်း ပြင်ဆင်ရန်” ကို ရွေးပါ။ မျှဝေခြင်းမပြုမီ အားလုံးကို ပြန်စစ်ပြီး ပြင်ဆင်ပါ။",
    a_lang: `အသေးစိတ် မမျှဝေမီ မည်သည့်ဘာသာစကားနှင့် စကားပြန် အစီအစဉ်များ ရနိုင်သည်ကို အကူအညီပေးသူထံ မေးနိုင်သည်။ MHLW သည် နိုင်ငံခြားဘာသာဖြင့် အလုပ်သမား တိုင်ပင်ရေးလမ်းကြောင်းများကို ဤနေရာတွင် ဖော်ပြထားသည်: ${MHLW.foreigner} ရရှိနိုင်မှုနှင့် အချိန်များ ပြောင်းလဲနိုင်သဖြင့် တရားဝင် စာမျက်နှာတွင် အတည်ပြုပါ။`,
    a_default:
      "သင့်ပြောပြချက်ကို စီစဉ်ရန်နှင့် ယေဘုယျ လမ်းကြောင်းများကို ရှင်းပြရန် ကူညီနိုင်ပါသည်။ သင့်အလုပ်ရှင် ဥပဒေချိုးဖောက်ခဲ့သလား ပြောခြင်း သို့မဟုတ် သင့်ကိစ္စအတွက် ဥပဒေဆိုင်ရာ နည်းဗျူဟာ အကြံပြုခြင်း မပြုနိုင်ပါ။ အကြံပြုထားသော မေးခွန်းတစ်ခုကို ရွေးပါ၊ သို့မဟုတ် အောက်တွင် ဖြစ်ရပ်ကို ရေးပါက အဖြစ်မှန်အပေါ် အခြေခံသော မူကြမ်း ပြင်ဆင်ရန် ကူညီပေးပါမည်။",
    chatPh: "မေးခွန်းတစ်ခု ရိုက်ပါ သို့မဟုတ် ဖြစ်ခဲ့သည်ကို ဖော်ပြပါ…",
    send: "ပို့ရန်",
    sourceNote:
      "ဒီမို အဖြေများသည် လမ်းညွှန်ထားသော လမ်းကြောင်းများနှင့် တရားဝင် အရင်းအမြစ်လင့်ခ်များကို အသုံးပြုသည်။ တစ်ဦးချင်း ဥပဒေအကြံဉာဏ် မဟုတ်ပါ။",
    whenL: "ဘယ်တုန်းက ဖြစ်ခဲ့သလဲ?",
    approx: "(ခန့်မှန်းခြေ ရပါသည်)",
    whenPh: "ဥပမာ - နိုဝင်ဘာလ ရုံးဖွင့်ရက် အများစု",
    whereL: "ဘယ်မှာ ဖြစ်ခဲ့သလဲ?",
    optional: "(မဖြစ်မနေ မဟုတ်)",
    wherePh: "ဥပမာ - စားသောက်ဆိုင် မီးဖိုချောင်",
    storyL: "သင့်ကိုယ်ပိုင် စကားဖြင့် ပြောပြချက်",
    storyPh:
      "သင့်လျှို့ဝှက်မူကြမ်းတွင် ထည့်လိုသော အဖြစ်မှန်များကို မျှဝေပါ။ အချိန်ပိုအတွက် ခန့်မှန်း စတင်ချိန်နှင့် ပြီးဆုံးချိန်ကို ထည့်ပါ။ နှောင့်ယှက်ခြင်းအတွက် ပြောခဲ့သော စကား သို့မဟုတ် ပြုလုပ်ချက်များနှင့် ဖြစ်ခဲ့သည့်အချိန်ကို ဖော်ပြပါ။",
    storyHelp: "ဤအချက်အလက်ကို နောက်အဆင့်တွင် ပြင်ဆင်နိုင်သော မူကြမ်း ပြုလုပ်ရန် အသုံးပြုသည်။ ထည့်ရန် မရွေးချယ်ပါက အမည်များကို ရှောင်ပါ။",
    evidenceL: "သင့်တွင် မည်သည့်မှတ်တမ်းများ ရှိနိုင်သလဲ?",
    evidencePh: "ဥပမာ - အလုပ်ဆင်းဇယား၊ အချိန်မှတ်တမ်း၊ မက်ဆေ့ချ်များ၊ လစာစာရွက်၊ ကိုယ်ပိုင်မှတ်စု",
    back: "← နောက်သို့",
    prepare: "မှတ်တမ်း ပြင်ဆင်ရန် →",

    s2h: "သင့်လျှို့ဝှက် မှတ်တမ်း မူကြမ်း",
    s2sub: "အသုံးမပြုမီ ပြန်စစ်ပြီး ပြင်ဆင်ပါ။ မည်သူနှင့်မျှ မမျှဝေပါ။",
    concern: "ပြဿနာ",
    frequency: "အကြိမ်ရေ",
    period: "ကာလ",
    records: "ရှိနိုင်သော မှတ်တမ်းများ",
    draftL: "ဖြစ်စဉ်အစီအစဉ်နှင့် မှတ်စုများ (မူကြမ်း)",
    s2notice:
      "ဤအရာသည် သင့်အတွေ့အကြုံကို တိကျစွာ ဖော်ပြကြောင်း စစ်ဆေးပါ။ သင်ကိုယ်တိုင် မြင်တွေ့ခဲ့သည်များနှင့် ၎င်းတို့ ဘာကိုဆိုလိုနိုင်သည်ဟု ထင်သည်ကို ခွဲထားပါ။",
    editAnswers: "← အဖြေများ ပြင်ရန်",
    requestReview: "လွတ်လပ်သော သုံးသပ်ချက် တောင်းရန် →",
    d_name: "အမည်",
    d_concern: "ပြဿနာ",
    d_period: "ကာလ",
    d_location: "နေရာ",
    d_frequency: "အကြိမ်ရေ",
    d_account: "အလုပ်သမား၏ ပြောပြချက် (ပြန်စစ်ပါ)",
    d_records: "အလုပ်သမားတွင် ရှိနိုင်သော မှတ်တမ်းများ",
    d_clarify: "ရှင်းလင်းရန် မေးခွန်းများ / အသေးစိတ်များ",
    d_q1: "မည်သည့်ရက်စွဲနှင့် အချိန်များကို အတည်ပြုနိုင်သလဲ?",
    d_q2: "မည်သည့်အချက်အလက်များ မသေချာသေးသလဲ?",
    d_q3: "အလုပ်သမားက မည်သည့် အကူအညီလမ်းကြောင်းကို နှစ်သက်သလဲ?",
    notProvided: "မဖော်ပြထားပါ",
    anonymous: "အမည်မဖော်",

    s3h: "ယုံကြည်ရသော အကူအညီပေးအဖွဲ့ကို ရွေးပါ",
    s3sub: "ပြင်ပ အလုပ်သမား အကူအညီပေးအဖွဲ့တစ်ခုက သင့်မူကြမ်းကို သုံးသပ်ပြီး သင့်တော်သော လုပ်ငန်းစဉ်ကို ရှာဖွေရန် ကူညီနိုင်သည်။",
    partnerTitle: "လွတ်လပ်သော အလုပ်သမား အကူအညီ မိတ်ဖက်",
    partnerDesc:
      "ဖြစ်နိုင်သော မိတ်ဖက်များတွင် ရွှေ့ပြောင်းအလုပ်သမား အကူအညီပေးအဖွဲ့များ၊ ရပ်ရွာအဖွဲ့များ၊ အလုပ်သမားသမဂ္ဂများ၊ ဥပဒေအကူအညီဌာနများ သို့မဟုတ် အစိုးရ တိုင်ပင်ရေးဌာနများ ပါဝင်သည်။ အမှန်တကယ် ဝန်ဆောင်မှုတစ်ခုသည် သင်မည်သည့်အရာမျှ မမျှဝေမီ လက်ခံသူကို ဖော်ပြပြီး ၎င်း၏ ကိုယ်ရေးလုံခြုံမှု စည်းမျဉ်းများကို ရှင်းပြရမည်။",
    receiveL: "ပထမ သုံးသပ်ချက်ကို မည်သူ လက်ခံသင့်သလဲ?",
    partner_ngo: "လွတ်လပ်သော နိုင်ငံခြားသား အလုပ်သမား အကူအညီပေးအဖွဲ့",
    partner_community: "ရပ်ရွာ အလုပ်သမား အကူအညီပေးအဖွဲ့",
    partner_union: "အလုပ်သမားသမဂ္ဂ သို့မဟုတ် အလုပ်သမား ကိုယ်စားလှယ်",
    partner_public: "အစိုးရ အလုပ်သမား တိုင်ပင်ရေးဌာန",
    includeL: "ဤပထမ လွှဲပြောင်းမှုတွင် ထည့်မည့် အချက်အလက်",
    s3notice:
      "ဒီမို လွှဲပြောင်းမှုတွင် သင့်ပြဿနာအမျိုးအစား၊ ခန့်မှန်း အချိန်ဇယား၊ ပြောပြချက်နှင့် မှတ်တမ်းစာရင်း ပါဝင်သည်။ သင့်အမည်နှင့် အလုပ်ရှင်အမည် မပါဝင်ပါ။ သင့်ပြောပြချက်ရှိ အသေးစိတ်များက သင့်ကို ဖော်ထုတ်နိုင်သေးသဖြင့် ဦးစွာ ပြန်စစ်ပြီး ဖယ်ရှားပါ။",
    shareConsent:
      "ရွေးချယ်ထားသော အကူအညီပေးအဖွဲ့နှင့် ဤမူကြမ်းကို အမည်မဖော်ဘဲ သုံးသပ်ရန် မျှဝေရန် ရွေးချယ်ပါသည်။ အသေးစိတ်များက ကျွန်ုပ်ကို ဖော်ထုတ်ပါက အမည်မဖော်မှုကို အာမမခံနိုင်ကြောင်းနှင့် ဤဒီမိုသည် အချက်အလက်ကို အမှန်တကယ် မပို့ကြောင်း နားလည်ပါသည်။",
    s3helper:
      "မိတ်ဖက်သည် ကိစ္စကို သုံးသပ်ပြီး သင့်တော်သော တိုင်ပင်ချက် သို့မဟုတ် တိုင်ကြားစာကို သင်နှင့်အတူ ပြင်ဆင်ရန် ကူညီသည်။ ဥပဒေဆိုင်ရာ ရလဒ်ကို ၎င်းတို့ မဆုံးဖြတ်ပါ။",
    backDraft: "← မူကြမ်းသို့ ပြန်ရန်",
    preparePartner: "မိတ်ဖက် သုံးသပ်ချက် ပြင်ဆင်ရန် →",

    s4h: "အဆိုပြုထားသော နောက်အဆင့်ကို ပြန်စစ်ပါ",
    s4sub: "အကူအညီပေး မိတ်ဖက်က ပုံစံတစ်ခု ပြင်ဆင်ရန် ကူညီသည်။ မည်သည့်အာဏာပိုင်ကမျှ မလက်ခံမီ အတိအကျ အကြောင်းအရာကို သင် ပြန်စစ်ပါသည်။",
    previewHtml: "<strong>မိတ်ဖက် သုံးသပ်ချက် အကြိုကြည့်ရှုမှု။</strong> ဤဒီမိုတွင် မည်သည့်အချက်အလက်မျှ မပို့ရသေးပါ။",
    readyHtml:
      "<strong>မိတ်ဖက် သုံးသပ်ရန် အဆင်သင့်ဖြစ်ပါပြီ။</strong> အမှန်တကယ် ဝန်ဆောင်မှုတွင် ရွေးချယ်ထားသော အဖွဲ့က ဤမူကြမ်းကို သင်နှင့်အတူ သုံးသပ်မည်။ ဤဒီမိုသည် ၎င်းကို ဤစာမျက်နှာတွင်သာ ထားရှိသည်၊ မည်သည့်အရာမျှ မပို့ပါ။",
    issue: "ပြဿနာ",
    recipient: "အဆိုပြုထားသော လက်ခံသူ",
    recip_harassment: "ယေဘုယျ အလုပ်သမား တိုင်ပင်ရေး / နှောင့်ယှက်မှု အကူအညီ",
    recip_overtime: "အလုပ်သမား စံနှုန်းဆိုင်ရာ တိုင်ပင်ရေး (အလုပ်ချိန်နှင့် လုပ်ခ)",
    formL: "တိုင်ပင်ရန် / လွှဲပြောင်းရန် ပုံစံ မူကြမ်း — ပြင်ဆင်နိုင်သည်",
    warnHtml:
      "<strong>အတည်မပြုမီ စစ်ဆေးပါ။</strong> မှန်ကန်သော ရုံး၊ လုပ်ထုံးလုပ်နည်း၊ ဘာသာစကား ရရှိနိုင်မှုနှင့် လျှို့ဝှက်ချက် ကန့်သတ်ချက်များကို အကူအညီပေး မိတ်ဖက်က အတည်ပြုသင့်သည်။ အမည်မဖော်သော အချက်အလက်က အာဏာပိုင်များ ပြဿနာများကို သိရှိရာတွင် ကူညီနိုင်သော်လည်း တစ်ဦးချင်း ဖြေရှင်းချက် သို့မဟုတ် နောက်ဆက်တွဲ ဆက်သွယ်မှု မပေးနိုင်ပါ။",
    approveConsent:
      "ဤမူကြမ်းကို အတိအကျ ပြန်စစ်ပြီး အမည်ဖော်ပြထားသော တရားဝင် တိုင်ပင်ရေးလမ်းကြောင်းနှင့် မျှဝေရန် အတည်ပြုပါသည်။ ထိုလမ်းကြောင်းက ဖော်ပြထားသော ရည်ရွယ်ချက်အတွက် အသုံးပြုနိုင်ကြောင်း နားလည်ပါသည်။ ဤသည်မှာ ယခင် မိတ်ဖက်သုံးသပ်ချက် သဘောတူညီချက်နှင့် သီးခြားဖြစ်သည်။",
    approveTitle: "အတည်ပြုပြီး ဆက်လုပ်ရန်",
    approveDesc: "အမှန်တကယ် ဝန်ဆောင်မှုတွင် မိတ်ဖက်က လက်ခံသူကို အတည်ပြုပြီး အလုပ်သမားက နောက်ဆုံးမူကို အတည်ပြုပြီးမှသာ ပို့ပါ။",
    approveBtn: "အတည်ပြုပြီး ပို့ခြင်းကို စမ်းကြည့်ရန်",
    pauseTitle: "ခဏရပ်ပြီး လျှို့ဝှက်ထားရန်",
    pauseDesc: "မူကြမ်းကို လျှို့ဝှက်ထားပြီး အကူအညီ ရွေးချယ်စရာများနှင့် တရားဝင် အချက်အလက်များကို ဦးစွာ ကြည့်ပါ။",
    pauseBtn: "ပယ်ဖျက်ပြီး ရွေးချယ်စရာများ ပြရန်",
    backPartner: "← မိတ်ဖက် သုံးသပ်ချက်",
    clear: "ဒီမို အချက်အလက် ရှင်းလင်းရန်",
    sentHtml:
      "<strong>ဒီမို ပို့ခြင်း အကြိုကြည့်ရှုမှု ပြီးဆုံးပါပြီ။</strong> အမှန်တကယ် ထုတ်ကုန်တွင် မိတ်ဖက်၏ အတည်ပြုချက်ပြီးနောက် အတည်ပြုထားသော တရားဝင်လမ်းကြောင်းမှသာ ပို့မည်။ ဤနေရာတွင် အမှန်တကယ် ပို့ခြင်း မရှိပါ။ အဆိုပြုထားသော လမ်းကြောင်း: {dest}။ မည်သည့်လုပ်ဆောင်ချက် သင့်တော်သည်ကို AI မဟုတ်ဘဲ အာဏာပိုင်က ဆုံးဖြတ်သည်။",
    dest_harassment: "MHLW ယေဘုယျ အလုပ်သမား တိုင်ပင်ရေးဌာန / ဒေသ အလုပ်သမားရုံး",
    dest_overtime: "အလုပ်သမား စံနှုန်း စစ်ဆေးရေးရုံး တိုင်ပင်ရေး / အလုပ်အခြေအနေ Hotline",
    f_to: "သို့",
    f_first: "(ပထမ သုံးသပ်ချက်အတွက်သာ)",
    f_issue: "ပြဿနာ",
    f_pref: "အလုပ်သမား၏ ဆန္ဒ",
    f_prefAnon: "အမည်မဖော်ဘဲ ပထမ တိုင်ပင်ခြင်း",
    f_prefNick: "အမည်ပြောင်ဖြင့် ပထမ တိုင်ပင်ခြင်း",
    f_period: "ခန့်မှန်း ကာလ",
    f_location: "အလုပ်ခွင်/နေရာ",
    f_freq: "အကြိမ်ရေ",
    f_account: "အလုပ်သမား၏ ပြောပြချက် (ပြန်စစ်ပြီး ပြင်ပါ)",
    f_closing:
      "သင့်တော်သော တိုင်ပင်ရေးလမ်းကြောင်း၊ ဘာသာစကား အကူအညီနှင့် လိုအပ်သော အချက်အလက်များကို နားလည်ရန် ကူညီပါ။ ကျွန်ုပ်၏ သီးခြား သဘောတူညီချက်မရှိဘဲ ကျွန်ုပ်၏ အလုပ်ရှင်ကို မဆက်သွယ်ပါနှင့်။",
    optsHarassmentHtml:
      "<strong>ခဏရပ်ပြီး အချက်အလက် ဦးစွာ ရှာဖွေနိုင်ပါသည်။</strong><br>• ယေဘုယျ အလုပ်သမား တိုင်ပင်ရေးဌာန သို့မဟုတ် ဒေသ အလုပ်သမားရုံးကို ဆက်သွယ်ပါ။ ဘာသာစကားမျိုးစုံဖြင့် တိုင်ပင်ရေး အချက်အလက် ရရှိနိုင်သည်။<br>• လျှို့ဝှက် ဖြစ်ရပ်မှတ်တမ်း ထားပါ - ရက်စွဲ၊ စကား သို့မဟုတ် ပြုလုပ်ချက်၊ (လုံခြုံလျှင်) မြင်တွေ့သူ၊ မှတ်တမ်းများ။<br>• MHLW လမ်းညွှန်အရ အလုပ်ရှင်များသည် အာဏာအလွဲသုံး နှောင့်ယှက်မှုနှင့် ပတ်သက်၍ အစီအမံများ ချမှတ်ရမည်ဖြစ်ပြီး တိုင်ပင်ခြင်းကြောင့် မကောင်းသော ဆက်ဆံမှုကို တားမြစ်ထားသည်။<br>" +
      link(MHLW.general, "တရားဝင် ဘာသာစကားမျိုးစုံ အလုပ်သမား တိုင်ပင်ရေး အချက်အလက်") +
      " · " +
      link(MHLW.harassment, "MHLW အာဏာအလွဲသုံး နှောင့်ယှက်မှု လမ်းညွှန်"),
    optsOvertimeHtml:
      "<strong>ခဏရပ်ပြီး အချက်အလက် ဦးစွာ ရှာဖွေနိုင်ပါသည်။</strong><br>• စတင်ချိန်နှင့် ပြီးဆုံးချိန်၊ နားချိန်၊ ပိတ်ရက်၊ အချိန်မှတ်တမ်း၊ လစာစာရွက်နှင့် မက်ဆေ့ချ်များကို ကိုယ်တိုင် မှတ်တမ်းထားပါ။<br>• အလုပ်အခြေအနေဆိုင်ရာ အကြံဉာဏ်အတွက် နိုင်ငံခြားဘာသာ အလုပ်သမား တိုင်ပင်ရေးဌာန သို့မဟုတ် အလုပ်အခြေအနေ Hotline ကို အသုံးပြုပါ။<br>• အချို့လမ်းကြောင်းများတွင် အလုပ်သမား စံနှုန်း အာဏာပိုင်များထံ အမည်မဖော်ဘဲ သတင်းပေးနိုင်သော်လည်း တစ်ဦးချင်း ဖြေရှင်းချက် သို့မဟုတ် နောက်ဆက်တွဲ မရနိုင်ပါ။ သင့်ရည်မှန်းချက်နှင့် ကိုက်ညီသော လမ်းကြောင်းကို ရုံးကို မေးပါ။<br>" +
      link(MHLW.foreigner, "MHLW နိုင်ငံခြားသား အလုပ်သမား တိုင်ပင်ရေး လမ်းညွှန်") +
      " · " +
      link(MHLW.standards, "MHLW အလုပ်သမား စံနှုန်း တိုင်ပင်ရေးလမ်းကြောင်းများ") +
      " · " +
      link(MHLW.mail, "အလုပ်သမား စံနှုန်း သတင်းပေး အီးမေးလ်လမ်းကြောင်း"),

    t_story: "အတိုချုပ် ဖော်ပြချက် ထည့်ပါ၊ သို့မဟုတ် “မပြောလိုပါ” ဟု ရိုက်ပါ။",
    t_share: "မိတ်ဖက်နှင့် မျှဝေမလား ဦးစွာ ရွေးပါ။",
    t_approve: "နောက်ဆုံးပုံစံကို ပြန်စစ်ပြီး အတည်ပြုချက်ကို အမှန်ခြစ်ပါ။",
    t_approved: "ဒီမိုတွင် အတည်ပြုချက် မှတ်တမ်းတင်ပြီး။ မည်သည့်အချက်အလက်မျှ မပို့ပါ။",
    t_cleared: "ဒီမို အချက်အလက် ရှင်းလင်းပြီးပါပြီ။",
    footerHtml:
      "AI သည် အချက်အလက်ယူခြင်းနှင့် မှတ်တမ်းပြုစုခြင်းကို ကူညီသည်။ ဥပဒေဆိုင်ရာ အကဲဖြတ်ခြင်း၊ ညှိနှိုင်းဖျန်ဖြေခြင်းနှင့် တရားဝင် ဝင်ရောက်ဆောင်ရွက်ခြင်းတို့သည် အရည်အချင်းရှိ ပညာရှင်များ၏ တာဝန်ဖြစ်သည်။<br>Haisai သည် Team Haisai ၏ နမူနာပုံစံ ဖြစ်သည် · JAPAN BY CHOICE Global Builders Hackathon, Beppu 2026",
  },
};
