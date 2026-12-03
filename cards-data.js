// 24 顆傳統 Elder Futhark 盧恩符文 + 1 顆現代延伸空白符文 / Wyrd
const TRADITIONAL_RUNE_CARDS = [
  {
    id: "rune-fehu",
    group: "first",
    name: "Fehu 費胡",
    badge: "第一組・豐盛流動",
    runeGlyph: "ᚠ",
    runeInfo: "古北歐語意：家畜・財富・可運用的資源",
    keywords: "資源盤點・價值交換・能量流動",
    meaning: "象徵手邊可以調度的資源、時間或技能。今天適合檢視什麼正在流動、什麼需要妥善分配，而不是死守不動。",
    advice: "符文指引：列出你目前擁有的三項優勢或資源，思考如何讓它們發揮更大價值。"
  },
  {
    id: "rune-uruz",
    group: "first",
    name: "Uruz 烏魯茲",
    badge: "第一組・生命力重塑",
    runeGlyph: "ᚢ",
    runeInfo: "古北歐語意：原牛・原始力量・耐力",
    keywords: "體能與意志・破繭重生・紮實推進",
    meaning: "帶有強韌的生命力與轉化能量，也提醒你注意身體與精力的承受度，在真實的節奏中累積實力。",
    advice: "符文指引：照顧好身體狀態，給自己一段需要專注與耐力的實作時間。"
  },
  {
    id: "rune-thurisaz",
    group: "first",
    name: "Thurisaz 蘇里薩茲",
    badge: "第一組・防禦與抉擇",
    runeGlyph: "ᚦ",
    runeInfo: "古北歐語意：巨人・刺・防衛之門",
    keywords: "審慎停頓・劃清邊界・避免衝動",
    meaning: "既像守護防線的刺，也像門檻前的提醒。當局勢還沒看清楚時，先停下腳步評估風險，比倉促反擊更穩妥。",
    advice: "符文指引：做決定前先檢查是否有盲點或情緒衝動，守住關鍵防線。"
  },
  {
    id: "rune-ansuz",
    group: "first",
    name: "Ansuz 安蘇茲",
    badge: "第一組・訊息與洞見",
    runeGlyph: "ᚨ",
    runeInfo: "古北歐語意：神諭・語言・啟示",
    keywords: "溝通交流・靈感訊息・傾聽提醒",
    meaning: "與訊息、對話、學習和靈感有關。今天可能從他人的話語、文章或突如其來的念頭中收到關鍵提示。",
    advice: "符文指引：把今天聽到的重要建議或冒出的靈感記下來，別讓它隨手滑過。"
  },
  {
    id: "rune-raidho",
    group: "first",
    name: "Raidho 萊多",
    badge: "第一組・旅程與節奏",
    runeGlyph: "ᚱ",
    runeInfo: "古北歐語意：騎行・道路・秩序",
    keywords: "移動與推進・對齊步調・行程規劃",
    meaning: "代表行程、進度與事物運作的節奏。只要方向與規則清楚，穩穩走在路上比急著抄捷徑更可靠。",
    advice: "符文指引：確認今天的優先順序與動線，讓每一步都銜接得更順暢。"
  },
  {
    id: "rune-kenaz",
    group: "first",
    name: "Kenaz 肯納茲",
    badge: "第一組・火炬與工藝",
    runeGlyph: "ᚲ",
    runeInfo: "古北歐語意：火把・照明・技藝",
    keywords: "洞見照亮・創意實作・專注精進",
    meaning: "像是一把點亮的火把，照出原本昏暗的細節，也象徵透過手作、寫作或技術打磨讓想法成形。",
    advice: "符文指引：把焦點放在一個具體的創作或技術細節上，動手把它做出來。"
  },
  {
    id: "rune-gebo",
    group: "first",
    name: "Gebo 蓋博",
    badge: "第一組・禮物與互惠",
    runeGlyph: "ᚷ",
    runeInfo: "古北歐語意：贈禮・夥伴・平衡交換",
    keywords: "互相扶持・真誠交流・平等合作",
    meaning: "強調給予與接收之間的平衡，以及人際或合作中的信任默契。好的互動來自雙向尊重，而非單方面勉強。",
    advice: "符文指引：今天留意可以互相幫忙的對象，也練習坦然接受善意。"
  },
  {
    id: "rune-wunjo",
    group: "first",
    name: "Wunjo 溫鳩",
    badge: "第一組・和諧與喜悅",
    runeGlyph: "ᚹ",
    runeInfo: "古北歐語意：歡欣・歸屬・圓融",
    keywords: "身心舒暢・團隊和諧・滿足感",
    meaning: "帶來安穩、順心與歸屬感，象徵事情走在舒服且對齊的軌道上，適合享受成果與珍惜良好關係。",
    advice: "符文指引：留心今天讓你感到放鬆與愉悅的時刻，讓好狀態延續下去。"
  },
  {
    id: "rune-hagalaz",
    group: "second",
    name: "Hagalaz 哈格拉茲",
    badge: "第二組・突變與洗鍊",
    runeGlyph: "ᚺ",
    runeInfo: "古北歐語意：冰雹・自然衝擊・打破僵局",
    keywords: "外在變數・清理雜質・順勢調整",
    meaning: "代表突如其來的干擾或計畫變動，雖然可能打亂原本安排，但往往也清除了不切實際的部分。",
    advice: "符文指引：遇到突發狀況時先穩住情緒，優先處理真正受影響的核心。"
  },
  {
    id: "rune-nauthiz",
    group: "second",
    name: "Nauthiz 瑙蒂茲",
    badge: "第二組・需求與磨練",
    runeGlyph: "ᚾ",
    runeInfo: "古北歐語意：迫切需求・限制・韌性",
    keywords: "看清剛需・克制消耗・耐心突破",
    meaning: "提醒你正處於資源受限或需要克制的階段，這也是辨別「真正必要」與「多餘慾望」的好時機。",
    advice: "符文指引：把有限的精力留給最急迫、最核心的需求，暫緩非必要開銷。"
  },
  {
    id: "rune-isa",
    group: "second",
    name: "Isa 艾薩",
    badge: "第二組・靜止與沉澱",
    runeGlyph: "ᛁ",
    runeInfo: "古北歐語意：冰層・凝結・暫停",
    keywords: "按兵不動・冷靜觀察・蓄勢待發",
    meaning: "象徵凍結、停滯或需要冷靜的狀態。外在看似沒有進展，其實是在幫你降溫、看清局勢，別急著硬推。",
    advice: "符文指引：今天適合維持現狀與靜觀其變，把急躁放下來。"
  },
  {
    id: "rune-jera",
    group: "second",
    name: "Jera 傑拉",
    badge: "第二組・收成與循環",
    runeGlyph: "ᛃ",
    runeInfo: "古北歐語意：豐年・四季流轉・自然週期",
    keywords: "循序漸進・水到渠成・回報累積",
    meaning: "與自然週期和長期耕耘有關。事情有它自己的成熟節奏，急不得，但過去的投入正在慢慢累積回報。",
    advice: "符文指引：尊重當下的進度與節奏，持續做好該做的日常累積。"
  },
  {
    id: "rune-eihwaz",
    group: "second",
    name: "Eihwaz 埃瓦茲",
    badge: "第二組・紫杉與韌性",
    runeGlyph: "ᛇ",
    runeInfo: "古北歐語意：紫杉・貫通上下・耐力",
    keywords: "堅定信念・跨越過渡・深層穩定",
    meaning: "紫杉象徵貫穿生命週期的韌性與定力。當你面臨轉換或考驗時，內在的穩定度是撐過變化的關鍵。",
    advice: "符文指引：回到你最核心的信念或原則，不被短期波動動搖。"
  },
  {
    id: "rune-perthro",
    group: "second",
    name: "Perthro 佩爾索",
    badge: "第二組・未知與契機",
    runeGlyph: "ᛈ",
    runeInfo: "古北歐語意：命運之盅・隱秘・機緣",
    keywords: "潛藏線索・順應機緣・抽絲剝繭",
    meaning: "帶有神秘感與未揭曉的牌局，象徵有些答案還在醞釀中，或需要透過觀察細節、直覺與機緣慢慢浮現。",
    advice: "符文指引：保持開放與好奇，留意看似巧合的線索，不急著強求全貌。"
  },
  {
    id: "rune-algiz",
    group: "second",
    name: "Algiz 阿爾吉茲",
    badge: "第二組・守護與警覺",
    runeGlyph: "ᛉ",
    runeInfo: "古北歐語意：麋鹿・防禦・連結",
    keywords: "自我保護・直覺警訊・邊界建立",
    meaning: "像是一道溫和卻清楚的防護罩，提醒你保持敏銳覺察，避開不必要的消耗與風險，守住自己的空間。",
    advice: "符文指引：對讓你感到緊繃或不對勁的邀約保持保留，先保護好自己的界線。"
  },
  {
    id: "rune-sowilo",
    group: "second",
    name: "Sowilo 索維羅",
    badge: "第二組・光明與清晰",
    runeGlyph: "ᛊ",
    runeInfo: "古北歐語意：太陽・光亮・引導",
    keywords: "豁然開朗・自信展現・核心目標",
    meaning: "帶來清晰視角與正向動能，就像雲層散開後照進來的陽光，有助於看清方向並重拾信心。",
    advice: "符文指引：把焦點放在能讓你感到振奮與清楚的那件事上，大方展現你的想法。"
  },
  {
    id: "rune-tiwaz",
    group: "third",
    name: "Tiwaz 提瓦茲",
    badge: "第三組・公正與擔當",
    runeGlyph: "ᛏ",
    runeInfo: "古北歐語意：戰神提爾・榮譽・秩序法則",
    keywords: "守信負責・公平原則・勇於承擔",
    meaning: "代表原則、承諾與清晰的判斷力。今天適合以正直、公平且負責任的態度面對任務與約定。",
    advice: "符文指引：兌現你做出的承諾，在原則與行動之間保持一致。"
  },
  {
    id: "rune-berkano",
    group: "third",
    name: "Berkano 貝爾卡諾",
    badge: "第三組・萌芽與滋養",
    runeGlyph: "ᛒ",
    runeInfo: "古北歐語意：樺樹・新生・溫柔庇護",
    keywords: "新芽成長・家庭與照護・溫和培育",
    meaning: "象徵新事物的萌芽與溫柔的滋養。無論是新計畫、新習慣或人際關係，都需要耐心呵護才能長大。",
    advice: "符文指引：給剛起步的計畫或自己的身心多一點溫柔空間與耐心。"
  },
  {
    id: "rune-ehwaz",
    group: "third",
    name: "Ehwaz 埃瓦茲",
    badge: "第三組・信任與默契",
    runeGlyph: "ᛖ",
    runeInfo: "古北歐語意：駿馬・夥伴・同步推進",
    keywords: "合作默契・穩步前進・信任連結",
    meaning: "代表與夥伴、團隊或搭檔之間的同步與信任。彼此配合得宜，事情就能走得更穩、更遠。",
    advice: "符文指引：與合作對象或重要家人對齊步調，溝通彼此的期待。"
  },
  {
    id: "rune-mannaz",
    group: "third",
    name: "Mannaz 曼納茲",
    badge: "第三組・人性與連結",
    runeGlyph: "ᛗ",
    runeInfo: "古北歐語意：人類・群體智慧・自我映照",
    keywords: "群體互動・換位思考・認識自己",
    meaning: "提醒我們身處人際與群體網絡之中，他人的反應與交流往往能映照出我們自己的狀態與盲點。",
    advice: "符文指引：透過真誠對話或換位思考，聽聽不同角度的觀點。"
  },
  {
    id: "rune-laguz",
    group: "third",
    name: "Laguz 拉古茲",
    badge: "第三組・水流與直覺",
    runeGlyph: "ᛚ",
    runeInfo: "古北歐語意：流水・深潭・潛意識",
    keywords: "順流而下・情緒流動・直覺感應",
    meaning: "像水一樣具有流動性與適應力，也連結著情緒與直覺。與其強行對抗水流，不如順勢調整姿態。",
    advice: "符文指引：覺察當下的情緒起伏，讓直覺幫你辨別什麼是順暢的。"
  },
  {
    id: "rune-ingwaz",
    group: "third",
    name: "Ingwaz 英格瓦茲",
    badge: "第三組・孕育與聚焦",
    runeGlyph: "ᛜ",
    runeInfo: "古北歐語意：英格神・種子封存・內部成熟",
    keywords: "能量收斂・內部醞釀・準備破土",
    meaning: "象徵把能量集中並封存起來內部醞釀，就像種子在土裡蓄力。看似低調，實則正在累積轉化的能量。",
    advice: "符文指引：減少對外分散注意力，把精力集中完成眼前的內部準備。"
  },
  {
    id: "rune-dagaz",
    group: "third",
    name: "Dagaz 達加茲",
    badge: "第三組・破曉與轉化",
    runeGlyph: "ᛞ",
    runeInfo: "古北歐語意：白晝・破曉・視角翻轉",
    keywords: "黎明破曉・豁然貫通・全新階段",
    meaning: "象徵黑夜轉為白晝的瞬間，帶來視角轉換與覺醒。原本糾結的問題，可能在一夕之間看清新出路。",
    advice: "符文指引：以全新的眼光看待眼前的課題，準備迎接新的起點。"
  },
  {
    id: "rune-othala",
    group: "third",
    name: "Othala 奧薩拉",
    badge: "第三組・根基與傳承",
    runeGlyph: "ᛟ",
    runeInfo: "古北歐語意：祖產・家園・核心根基",
    keywords: "歸屬根基・經驗傳承・劃定疆界",
    meaning: "與你的根基、家庭背景、長期累積的經驗或精神家園有關。清楚什麼值得守住、什麼該放手，能穩固內心。",
    advice: "符文指引：回顧對你最重要的根基與價值，守住真正屬於你的核心。"
  }
];

const WYRD_BLANK_RUNE = {
  id: "rune-wyrd-blank",
  group: "wyrd",
  name: "空白符文 / Wyrd 命運留白",
  badge: "現代延伸・Wyrd 留白",
  runeGlyph: "☐",
  runeInfo: "現代占卜補充符文（非古北歐歷史 24 符文）・Wyrd 意象：未定型之網・留白空間",
  keywords: "留白與開放・尚未定型・由你書寫下一步",
  meaning: "沒有既定刻痕的空白符文，象徵眼前仍處於未定型、開放或正在編織中的狀態。與其急著套用固定答案，不如把這塊留白視為可以重新選擇與創造的空間。",
  advice: "符文指引：把今天的留白交還給自己，寫下一句你希望接下來發生的方向或設定。"
};

const RUNE_CARDS = [...TRADITIONAL_RUNE_CARDS, WYRD_BLANK_RUNE];

const MAJOR_ARCANA = [
  {
    id: "rw-00-fool",
    group: "major",
    name: "0. 愚者 The Fool",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：輕裝上路・純粹好奇・未知起點",
    keywords: "新起點・開放心態・勇敢嘗試",
    reversedKeywords: "猶豫不決・忽略風險・魯莽冒進",
    meaning: "今天適合放下既定框架與過度擔憂，以好奇與輕盈的步伐迎接新體驗。有時最關鍵的收穫就藏在第一步裡。",
    advice: "塔羅指引：挑一件你一直想試卻還沒開始的小事，先踏出輕鬆的第一步。",
    reversedMeaning: "逆位時容易在出發前過度猶豫，或是因為太隨性而忽略了現實條件與潛在風險，需要多看一眼腳下的路。",
    reversedAdvice: "逆位指引：先確認基本條件與風險再行動，別因為怕錯而卡在原地。"
  },
  {
    id: "rw-01-magician",
    group: "major",
    name: "I. 魔術師 The Magician",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：元素齊備・意志聚焦・化想法為行動",
    keywords: "專注力・資源整合・付諸實作",
    reversedKeywords: "精力分散・過度包裝・尚未動手",
    meaning: "你已經具備處理眼前課題所需的工具與能力。今天重點不在空想，而在把零散的資源整合起來、實際動手。",
    advice: "塔羅指引：選定今天最優先的一項任務，設定 30 分鐘專注執行。",
    reversedMeaning: "逆位可能代表想法很多卻難以聚焦，或是把心力花在表面包裝與說服上，反而少了踏實的執行。",
    reversedAdvice: "逆位指引：收斂分心的念頭，挑一件最實際的事先做完再說。"
  },
  {
    id: "rw-02-high-priestess",
    group: "major",
    name: "II. 女祭司 The High Priestess",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：靜默洞察・直覺指引・帷幕後的智慧",
    keywords: "沉澱・直覺・傾聽內在",
    reversedKeywords: "忽略直覺・資訊過載・內在雜音",
    meaning: "外界聲音很多，但真正的答案需要安靜下來才能聽見。今天先不急著做倉促決定，多觀察、多感受。",
    advice: "塔羅指引：留出一段安靜不受打擾的時間，觀察自己最真實的直覺反應。",
    reversedMeaning: "逆位時可能是外界雜訊太多、情緒干擾判斷，或是你刻意忽略了心裡其實已經察覺到的提醒。",
    reversedAdvice: "逆位指引：先關掉多餘的干擾，分辨哪個聲音是直覺、哪個是焦慮。"
  },
  {
    id: "rw-03-empress",
    group: "major",
    name: "III. 皇后 The Empress",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：豐饒滋養・感官體驗・生命創造",
    keywords: "滋養・創造力・照顧自己",
    reversedKeywords: "自我忽略・過度付出・創意停滯",
    meaning: "適合滋養身心、美化生活環境或讓創意自然生長的日子。給予自己足夠的耐心與溫度，狀態會逐步豐盛。",
    advice: "塔羅指引：好好吃一頓飯或整理身邊空間，讓生活環境更有舒適感。",
    reversedMeaning: "逆位提醒你可能把太多精力拿去照顧別人或外務，卻忘了補回自己的睡眠、飲食與創作空間。",
    reversedAdvice: "逆位指引：今天先替自己的身心補電，別讓自己處於乾涸狀態。"
  },
  {
    id: "rw-04-emperor",
    group: "major",
    name: "IV. 皇帝 The Emperor",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：秩序建立・穩固結構・理性擔當",
    keywords: "規則與界線・結構化・穩定掌控",
    reversedKeywords: "僵化固執・控制欲強・秩序鬆散",
    meaning: "今天需要明確的架構、時間表或原則來穩住局面。把混亂的事情分層排好，能帶來踏實的安全感。",
    advice: "塔羅指引：為今天最關鍵的事務訂出一條清楚的執行規則或截止時間。",
    reversedMeaning: "逆位可能表現為規則定得太死板、難以變通，或是缺乏清楚的計畫與界線導致事情失序。",
    reversedAdvice: "逆位指引：在原則與彈性之間找平衡，把不必要的僵硬規定放寬一點。"
  },
  {
    id: "rw-05-hierophant",
    group: "major",
    name: "V. 教皇 The Hierophant",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：傳統智慧・系統傳承・價值共識",
    keywords: "向經驗學習・遵循方法・尋求指導",
    reversedKeywords: "打破框架・質疑舊規・走出自己的路",
    meaning: "與其從零摸索，今天更適合借鏡成熟的方法、既有規範或前輩經驗，在穩健的軌道上學習與對齊。",
    advice: "塔羅指引：參考一套已經驗證過的方法或請教有經驗的人，少走冤枉路。",
    reversedMeaning: "逆位可能代表舊有規則或傳統做法不再適用，適合重新檢視既定框架，找出更貼近現況的方法。",
    reversedAdvice: "逆位指引：不必盲從舊慣例，保留真正有用的核心、淘汰過時做法。"
  },
  {
    id: "rw-06-lovers",
    group: "major",
    name: "VI. 戀人 The Lovers",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：真誠選擇・價值對齊・雙向共鳴",
    keywords: "心之所向・關鍵抉擇・關係連結",
    reversedKeywords: "內心拉扯・價值失衡・溝通落差",
    meaning: "面臨選擇或互動時，重點在於是否符合你真正的價值與心意。誠實面對自己的偏好，關係與決定會更清晰。",
    advice: "塔羅指引：做決定前先問自己：這個選項是否貼近我真正重視的價值？",
    reversedMeaning: "逆位常反映選擇時的內在拉扯、討好他人而忽略自己，或是人際溝通中出現誤解與不同步。",
    reversedAdvice: "逆位指引：先對齊自己的真實心意與界線，再與他人溝通或做決定。"
  },
  {
    id: "rw-07-chariot",
    group: "major",
    name: "VII. 戰車 The Chariot",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：雙向力量駕馭・明確方向・果斷推進",
    keywords: "推進力・自我掌控・目標鎖定",
    reversedKeywords: "方向偏離・急躁失控・內耗拉扯",
    meaning: "即使內外有不同聲音或拉扯，只要方向夠清楚、意志夠集中，就能駕馭局勢並向前推進。",
    advice: "塔羅指引：先釐清今天唯一不能偏離的目標，再把精力集中過去。",
    reversedMeaning: "逆位時容易因為急著求快、情緒主導或目標分散而失去方向感，衝得快卻未必走到對的地方。",
    reversedAdvice: "逆位指引：先踩一下煞車看清路線，確認方向對了再加速。"
  },
  {
    id: "rw-08-strength",
    group: "major",
    name: "VIII. 力量 Strength",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：溫柔馴服・內在韌性・沉著勇氣",
    keywords: "柔和力量・耐心安撫・自信從容",
    reversedKeywords: "自我懷疑・情緒緊繃・耐心耗盡",
    meaning: "真正的力量不是硬碰硬或壓抑情緒，而是以溫和與耐心陪伴自己與他人，用穩定度化解緊繃。",
    advice: "塔羅指引：遇到挫折或情緒起伏時，先給自己一份溫和的理解而非責備。",
    reversedMeaning: "逆位可能代表信心動搖、容易被情緒牽著走，或是用壓抑與硬撐來掩飾內在的疲憊。",
    reversedAdvice: "逆位指引：停止苛責自己，用溫和的方式安撫緊繃的情緒與壓力。"
  },
  {
    id: "rw-09-hermit",
    group: "major",
    name: "IX. 隱者 The Hermit",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：提燈獨行・內在省思・經驗沉淀",
    keywords: "獨處・檢視・釐清方向",
    reversedKeywords: "過度封閉・逃避交流・鑽牛角尖",
    meaning: "適度抽離喧囂、放慢腳步，有助於看清什麼才是真正重要的。回顧過往經驗，能幫你找到更穩健的路。",
    advice: "塔羅指引：寫下最近讓你最有成就感與最耗費心力的各一件事。",
    reversedMeaning: "逆位提醒你獨處可能變成孤立或封閉，或是反覆在腦中鑽牛角尖卻沒有真正向前。",
    reversedAdvice: "逆位指引：適度走出來透透氣或與人聊聊，別讓獨處變成自我困住。"
  },
  {
    id: "rw-10-wheel",
    group: "major",
    name: "X. 命運之輪 Wheel of Fortune",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：週期流轉・契機出現・順應變化",
    keywords: "轉折契機・節奏變動・順勢應變",
    reversedKeywords: "抗拒變化・節奏卡頓・重複舊局",
    meaning: "局勢正在出現新的變化或循環契機。保持彈性與敏銳觀察，善用眼前浮現的窗口，比執著舊劇本更有幫助。",
    advice: "塔羅指引：留意今天突如其來的機會或變化，評估它是否值得順勢一試。",
    reversedMeaning: "逆位時可能感覺事情卡在重複的循環裡，或是對外在變化感到抗拒與不適應。",
    reversedAdvice: "逆位指引：先找出你無法控制的變數，把重心放在自己能調整的動作上。"
  },
  {
    id: "rw-11-justice",
    group: "major",
    name: "XI. 正義 Justice",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：天秤衡量・因果清晰・客觀裁斷",
    keywords: "公平客觀・承擔後果・理智平衡",
    reversedKeywords: "主觀偏頗・逃避責任・標準不一",
    meaning: "今天適合用冷靜、客觀且不偏不倚的眼光檢視事情的來龍去脈。每個選擇都會帶來對應的結果，誠實面對最關鍵。",
    advice: "塔羅指引：把情緒抽離一下，列出事情的客觀事實與各自代價。",
    reversedMeaning: "逆位可能代表判斷受到偏見或情緒影響、逃避責任，或是感到某件事的分配與對待不夠公平。",
    reversedAdvice: "逆位指引：重新檢視是否有盲點或情緒偏心，對自己與他人都保持誠實。"
  },
  {
    id: "rw-12-hanged-man",
    group: "major",
    name: "XII. 倒吊人 The Hanged Man",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：換個角度・暫停推進・深層領悟",
    keywords: "視角翻轉・主動暫停・放下執念",
    reversedKeywords: "無謂拖延・死抓不放・停滯不前",
    meaning: "當原本的做法走不通時，刻意停下來換個角度看問題，往往比用力硬推更有收穫。暫停不是放棄，而是重新校準。",
    advice: "塔羅指引：試著站在相反立場或跳脫原本假設，看看有沒有沒注意到的盲點。",
    reversedMeaning: "逆位時暫停可能變成沒有意義的拖延，或是明知該放手卻還在死抓著不適合的狀態不放。",
    reversedAdvice: "逆位指引：分清楚是「沉澱等待」還是「逃避拖延」，該放手時就放手。"
  },
  {
    id: "rw-13-death",
    group: "major",
    name: "XIII. 死神 Death",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：舊章落幕・自然汰換・蛻變重生",
    keywords: "告別結束・放下舊習・迎向新生",
    reversedKeywords: "抗拒告別・拖泥帶水・害怕改變",
    meaning: "象徵某個階段、習慣或狀態的自然結束，唯有騰出空間，新的事物才能進來。勇敢放手不再適合的部分。",
    advice: "塔羅指引：挑出一件不再符合現況的習慣或執念，練習溫柔地告別。",
    reversedMeaning: "逆位常反映對結束或轉變感到抗拒，即使舊模式已經消耗能量，卻仍捨不得放手。",
    reversedAdvice: "逆位指引：接納轉變正在發生，試著把焦點移向結束後能騰出的新空間。"
  },
  {
    id: "rw-14-temperance",
    group: "major",
    name: "XIV. 節制 Temperance",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：調和融合・中庸平衡・耐心轉化",
    keywords: "身心調和・拿捏分寸・穩健整合",
    reversedKeywords: "失衡極端・急躁耗損・難以協調",
    meaning: "今天適合在極端之間找平衡，不走偏鋒也不過度消耗。慢慢調配時間、情緒與步調，能讓狀態更加圓融。",
    advice: "塔羅指引：檢視今天是否有過度或不足的地方，微調到剛好的分寸。",
    reversedMeaning: "逆位可能代表作息、情緒或投入程度失去平衡，容易走向過度消耗或忽冷忽熱的極端。",
    reversedAdvice: "逆位指引：回到中庸與適度，把過度緊繃或過度放縱的部分拉回來。"
  },
  {
    id: "rw-15-devil",
    group: "major",
    name: "XV. 惡魔 The Devil",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：執念束縛・慾望誘惑・覺察盲點",
    keywords: "看清束縛・自我覺察・打破慣性",
    reversedKeywords: "鬆開束縛・清醒覺察・重新掌權",
    meaning: "提醒你注意那些讓你上癮、焦慮或覺得身不由己的慣性與壓力來源。許多枷鎖其實來自內在的執念與恐懼。",
    advice: "塔羅指引：問自己「這件事是我在主動選擇，還是被習慣與焦慮牽著走？」",
    reversedMeaning: "逆位帶有鬆綁與清醒的意味，象徵你開始看清原本困住自己的執念或誘惑，有機會拿回主導權。",
    reversedAdvice: "逆位指引：承認那條束縛一直都在，接著練習跨出第一步離開它。"
  },
  {
    id: "rw-16-tower",
    group: "major",
    name: "XVI. 高塔 The Tower",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：突如其來・打破假象・重建根基",
    keywords: "意外震盪・看清真相・重新整頓",
    reversedKeywords: "延後震盪・內在動搖・提前排雷",
    meaning: "可能出現打亂原本預期或戳破假象的時刻。雖然一開始令人措手不及，但能幫你卸下不穩固的包袱。",
    advice: "塔羅指引：先穩住呼吸與安全感，從真實現況出發重新整理下一步。",
    reversedMeaning: "逆位可能代表變化在內部悄悄醞釀、震盪幅度較小，或是你正試圖撐住一個其實已經搖晃的結構。",
    reversedAdvice: "逆位指引：趁著還沒全面失控前，主動修補或卸下不穩固的部分。"
  },
  {
    id: "rw-17-star",
    group: "major",
    name: "XVII. 星星 The Star",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：夜空星光・希望修復・靈感流動",
    keywords: "希望・療癒・清晰方向",
    reversedKeywords: "信心低落・感到迷惘・希望暫暗",
    meaning: "經歷起伏後，希望感與清明度正在回到身邊。保持信念與開放，即使步調緩慢，方向依然朝著光明靠近。",
    advice: "塔羅指引：寫下一個你最近期待實現的願望或階段性目標。",
    reversedMeaning: "逆位時可能因為暫時的疲憊或不如預期而感到洩氣、懷疑方向，但星光並沒有消失，只是暫時被雲遮住。",
    reversedAdvice: "逆位指引：把目標縮小到今天能完成的一小步，先找回一點微小的盼望。"
  },
  {
    id: "rw-18-moon",
    group: "major",
    name: "XVIII. 月亮 The Moon",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：微光迷離・潛意識浮現・不安與直覺",
    keywords: "模糊不安・直覺敏銳・避免腦補",
    reversedKeywords: "迷霧漸散・看清腦補・不安緩解",
    meaning: "眼前資訊可能還不夠明朗，情緒或想像容易放大未知的擔憂。先別在光線昏暗時急著做重大判斷。",
    advice: "塔羅指引：把心裡的擔憂寫下來，區分哪些是真實發生的事、哪些只是猜測。",
    reversedMeaning: "逆位常表示原本模糊的情緒或擔憂開始退散，你逐漸分得出哪些是真實狀況、哪些只是自己嚇自己。",
    reversedAdvice: "逆位指引：把困惑說出來或寫下來，讓隱晦的擔憂在光線下變得清楚。"
  },
  {
    id: "rw-19-sun",
    group: "major",
    name: "XIX. 太陽 The Sun",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：明亮照耀・坦率喜悅・生命活力",
    keywords: "清晰明朗・樂觀能量・順遂展現",
    reversedKeywords: "活力打折・期待過高・暫時陰天",
    meaning: "氛圍偏向開朗、透明與有活力，很多事情不需要猜測就能看清。適合展現真誠、分享成果或享受當下。",
    advice: "塔羅指引：把注意力放在能讓你感到開心與暢快的事情上，大方投入。",
    reversedMeaning: "逆位時陽光依然在，但可能因為過度勞累、期待過高或一時低落，而覺得快樂與清晰度打了折扣。",
    reversedAdvice: "逆位指引：別強迫自己永遠樂觀，先休息恢復體力，明朗感會慢慢回來。"
  },
  {
    id: "rw-20-judgement",
    group: "major",
    name: "XX. 審判 Judgement",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：內在召喚・醒悟回應・全面檢視",
    keywords: "醒悟召喚・重新出發・坦誠盤點",
    reversedKeywords: "自我批判・遲疑不決・錯過提醒",
    meaning: "像是一聲喚醒內在的號角，邀請你回顧過往經驗、做出更清醒的決定，並回應真正重要的召喚。",
    advice: "塔羅指引：傾聽心裡最清楚的那個聲音，決定今天要為哪件事做出回應。",
    reversedMeaning: "逆位可能代表對過去過度自責、遲遲不願下定決心，或是忽略了心裡其實已經很清楚的提醒。",
    reversedAdvice: "逆位指引：放下對過去的苛責，把注意力放在現在可以做出的新選擇。"
  },
  {
    id: "rw-21-world",
    group: "major",
    name: "XXI. 世界 The World",
    badge: "大阿爾克那",
    tarotArcana: "牌組意象：階段圓滿・整合完成・邁向新章",
    keywords: "圓滿收尾・統整成果・完整體驗",
    reversedKeywords: "差臨門一腳・尚未收尾・需要整合",
    meaning: "象徵一個階段的整合與完成。回顧一路走來的歷練，把零散的經驗串成完整的理解，準備迎接下一段旅程。",
    advice: "塔羅指引：為最近完成的一件事做個收尾或肯定自己的付出。",
    reversedMeaning: "逆位常表示事情還差最後一點收尾或整合，或是你已經走到轉折門檻卻還在觀望、不確定算不算完成。",
    reversedAdvice: "逆位指引：找出還缺的那一小塊拼圖，好好收尾再開啟下一段。"
  }
];

function createSuitCards(suitKey, suitZh, suitEn, elementLabel, cardDefs) {
  return cardDefs.map(def => ({
    id: `rw-${suitKey}-${def.slug}`,
    group: suitKey,
    name: `${suitZh}${def.label} ${def.en}`,
    badge: `${suitZh}・${elementLabel}`,
    tarotArcana: `牌組意象：${def.imagery}`,
    keywords: def.keywords,
    reversedKeywords: def.reversedKeywords,
    meaning: def.meaning,
    advice: `塔羅指引：${def.advice}`,
    reversedMeaning: def.reversedMeaning,
    reversedAdvice: `逆位指引：${def.reversedAdvice}`
  }));
}

const WANDS_CARDS = createSuitCards("wands", "權杖", "Wands", "火元素", [
  {
    slug: "ace", label: "王牌", en: "Ace of Wands", imagery: "火炬點燃・原始熱情・行動火花",
    keywords: "靈感火花・企圖心・開創動能", reversedKeywords: "熱情消退・起步受阻・點子未落地",
    meaning: "一股新的熱情與創造火花正在點燃，適合發起新點子、展現主動性，把想做的事真正啟動起來。",
    advice: "趁著現在有感覺，立刻寫下或動手做一個最小的起點。",
    reversedMeaning: "逆位時一開始的衝勁可能減弱，或想法停在腦中還沒找到切入點，需要重新點燃動機。",
    reversedAdvice: "別等靈感百分之百才開始，先做一件最簡單的小動作暖身。"
  },
  {
    slug: "02", label: "二", en: "Two of Wands", imagery: "居高遠眺・擘劃藍圖・視野展開",
    keywords: "長遠規劃・眼光放遠・準備啟程", reversedKeywords: "困在舒適圈・規劃受阻・猶豫跨出",
    meaning: "你已具備初步基礎，現在適合站在更高處看整體藍圖，思考下一步要去哪裡、需要哪些夥伴或資源。",
    advice: "花 10 分鐘勾勒這週或這個月的整體目標與路線。",
    reversedMeaning: "逆位可能代表計畫卡在紙上談兵，或是因為害怕未知而選擇留在熟悉但受限的範圍裡。",
    reversedAdvice: "把遠大藍圖拆成這週就能驗證的一小步，降低跨出的門檻。"
  },
  {
    slug: "03", label: "三", en: "Three of Wands", imagery: "望向遠方・拓展疆界・等待回響",
    keywords: "擴展視野・前瞻布局・穩步推進", reversedKeywords: "進度延遲・視野受限・缺乏耐心",
    meaning: "先前播下的種子正在往外延伸，適合向外連結、拓展可能性，並保持耐心觀察計畫的後續發展。",
    advice: "檢視目前正在推進的計畫，看看有哪些可以向外延伸的下一步。",
    reversedMeaning: "逆位時可能遇到等待期拉長、外部回饋不如預期，或是眼界被眼前的瑣事侷限住了。",
    reversedAdvice: "趁著等待回響的空檔，檢視有哪些細節可以提前準備或微調。"
  },
  {
    slug: "04", label: "四", en: "Four of Wands", imagery: "花環慶祝・階段穩固・歡聚時刻",
    keywords: "階段里程碑・安心歸屬・值得慶祝", reversedKeywords: "慶祝延後・氣氛緊繃・根基待穩",
    meaning: "某個階段有了穩固的成果或令人安心的氛圍，適合與夥伴或家人分享喜悅，喘口氣再出發。",
    advice: "肯定自己這段時間的努力，為一個小階段留一點慶祝與放鬆。",
    reversedMeaning: "逆位可能代表階段成果還沒完全到位，或是團隊、家庭與生活空間中還有一點未解的小摩擦。",
    reversedAdvice: "先處理讓人感到不自在的小細節，再給自己安排真正的放鬆。"
  },
  {
    slug: "05", label: "五", en: "Five of Wands", imagery: "意見交鋒・良性切磋・多元碰撞",
    keywords: "觀點碰撞・競爭切磋・釐清立場", reversedKeywords: "迴避衝突・無效爭執・逐步降溫",
    meaning: "周圍可能出現不同的意見、競爭或討論聲浪，這未必是壞事，反而能幫你磨亮想法與看清差異。",
    advice: "在意見交鋒中保持冷靜傾聽，把焦點放在解決問題而非爭輸贏。",
    reversedMeaning: "逆位可能是為了避免衝突而悶不吭聲，或是陷入沒有交集的意氣之爭，消耗了彼此的精力。",
    reversedAdvice: "跳出情緒性的爭辯，把不同意見攤開來對齊共同目標。"
  },
  {
    slug: "06", label: "六", en: "Six of Wands", imagery: "桂冠前行・獲得肯定・階段勝利",
    keywords: "階段收穫・受到認可・自信前行", reversedKeywords: "肯定延遲・過度在意評價・自信波動",
    meaning: "付出開始被看見或獲得正向回饋，適合帶著自信穩步推進，也別忘了感謝一路同行的人。",
    advice: "大方接納今天的肯定與成就感，作為下一步的動力。",
    reversedMeaning: "逆位時可能覺得努力還沒被外界看見，或是太在意外界的掌聲而讓自己的步伐變得患得患失。",
    reversedAdvice: "先肯定自己做到的部分，不把全部價值寄託在別人的反應上。"
  },
  {
    slug: "07", label: "七", en: "Seven of Wands", imagery: "居高守陣・堅持立場・迎戰壓力",
    keywords: "捍衛立場・抗壓韌性・守住原則", reversedKeywords: "防線疲憊・過度防衛・考慮退讓",
    meaning: "可能面臨外界質疑、競爭或額外挑戰，只要你清楚自己的理由與底線，站穩腳步就能守住位置。",
    advice: "先確認你真正要守住的是什麼，再決定如何回應外界壓力。",
    reversedMeaning: "逆位提醒你長期處於防禦狀態會很累，有時過度敏感反而把原本可以溝通的事變成對立。",
    reversedAdvice: "問自己這場防禦真的必要嗎？適度放軟或抽離能省下很多力氣。"
  },
  {
    slug: "08", label: "八", en: "Eight of Wands", imagery: "疾馳飛箭・訊息加速・節奏加快",
    keywords: "快速進展・即時回應・順流加速", reversedKeywords: "節奏受阻・訊息塞車・急中出錯",
    meaning: "事情的節奏可能突然加快，訊息、行程或進度接踵而來。保持靈活與即時回應，能順著這股速度往前衝。",
    advice: "及時回覆重要訊息或處理積壓的小事，讓流動保持順暢。",
    reversedMeaning: "逆位時可能遇到行程延誤、溝通卡關，或是事情一多就容易慌亂、遺漏細節。",
    reversedAdvice: "把同時湧進來的事情排個先後順序，一次處理一件最關鍵的。"
  },
  {
    slug: "09", label: "九", en: "Nine of Wands", imagery: "傷痕猶在・警覺守護・最後一哩路",
    keywords: "謹慎戒備・耐力考驗・守住防線", reversedKeywords: "精力透支・疑心過重・咬牙硬撐",
    meaning: "歷經前面的考驗後，你可能有些疲憊或防備心較強，但離目標其實已經很近了，留意精力分配即可。",
    advice: "別讓過度緊繃消耗掉最後的精力，適度休息再走完關鍵一步。",
    reversedMeaning: "逆位代表累積的疲勞或戒心已經逼近上限，容易因為一點小事就感到防衛或想放棄。",
    reversedAdvice: "給自己一段真正的喘息時間，別在耗盡電量的狀態下做決定。"
  },
  {
    slug: "10", label: "十", en: "Ten of Wands", imagery: "負重前行・責任疊加・學會分擔",
    keywords: "責任過重・承擔太多・適度卸載", reversedKeywords: "開始卸載・學會放手・重新分配",
    meaning: "你可能把太多任務或期待扛在自己身上，走得沉重卻忘了停下檢視哪些其實可以放下或交棒。",
    advice: "盤點手邊的責任，看看哪一項可以延後、簡化或請人協助。",
    reversedMeaning: "逆位帶有卸下重擔或調整分工的契機，你開始意識到不需要把所有事都獨自扛完。",
    reversedAdvice: "把可以交出去、延後或簡化的項目列出來，實際把擔子放輕一點。"
  },
  {
    slug: "page", label: "侍者", en: "Page of Wands", imagery: "好奇探索・熱情點子・新鮮起點",
    keywords: "新鮮好奇・創意嘗試・輕快出發", reversedKeywords: "三分鐘熱度・缺乏方向・想法分散",
    meaning: "帶著對新事物的好奇與熱情出發，適合嘗試新點子、探索興趣或用輕鬆的心態開啟小實驗。",
    advice: "給一個有趣的新點子一點嘗試空間，不用一開始就求完美。",
    reversedMeaning: "逆位可能代表對新事物興致來得快也去得快，或是點子很多卻不知道該從哪裡落地。",
    reversedAdvice: "挑一個最有興趣的小點子做完最小實驗，再決定要不要繼續。"
  },
  {
    slug: "knight", label: "騎士", en: "Knight of Wands", imagery: "疾風衝刺・果敢行動・高昂動能",
    keywords: "行動力強・衝勁十足・注意續航", reversedKeywords: "衝動魯莽・虎頭蛇尾・易怒急躁",
    meaning: "行動力與衝勁非常旺盛，適合快速推進與開創，但要留意速度太快時容易忽略後續細節或耐性。",
    advice: "善用這股衝勁把事情推起來，同時留心收尾與細節。",
    reversedMeaning: "逆位時衝勁可能變成三分鐘熱度、行事魯莽，或是因為等不及而容易與他人起衝突。",
    reversedAdvice: "行動前多停兩秒想清楚後果，把衝勁用在刀口上。"
  },
  {
    slug: "queen", label: "皇后", en: "Queen of Wands", imagery: "溫暖自信・魅力凝聚・獨立創造",
    keywords: "自信魅力・溫暖影響・務實熱情", reversedKeywords: "自信受挫・過度迎合・情緒敏感",
    meaning: "展現自然自信與感染力的一天，能夠用溫暖而堅定的態度凝聚人心，把熱情化為穩定的行動。",
    advice: "相信自己的直覺與獨特風格，大方展現你的能量。",
    reversedMeaning: "逆位可能代表自我懷疑、在意他人眼光，或是把能量過度消耗在迎合周圍期待上。",
    reversedAdvice: "回到你真正喜歡與擅長的事上，用自在而不是勉強的方式發光。"
  },
  {
    slug: "king", label: "國王", en: "King of Wands", imagery: "遠見領袖・魅力號召・果斷擔當",
    keywords: "領導魄力・願景引導・自信行動", reversedKeywords: "專斷獨行・急於主導・缺乏傾聽",
    meaning: "展現果斷、遠見與感染力的一天。當你清楚自己要往哪裡走，也能自然帶動周圍的節奏與士氣。",
    advice: "在你需要拍板或帶頭的時刻，拿出清楚的方向與自信。",
    reversedMeaning: "逆位時主導欲可能變得太強勢或聽不進不同意見，或是急著推卻忽略了團隊與現實條件。",
    reversedAdvice: "展現擔當的同時也留一點空間聽聽他人想法，決策會更穩。"
  }
]);

const CUPS_CARDS = createSuitCards("cups", "聖杯", "Cups", "水元素", [
  {
    slug: "ace", label: "王牌", en: "Ace of Cups", imagery: "泉源湧現・情感開啟・心靈滋養",
    keywords: "情感流動・新的感動・敞開心房", reversedKeywords: "情感封閉・難以投入・心靈疲憊",
    meaning: "象徵情感、同理心或創作靈感的新泉源正在湧現。今天適合以開放、柔和的心去感受與連結。",
    advice: "對自己或身邊的人釋放一點善意，留意讓心裡發亮的感覺。",
    reversedMeaning: "逆位時可能因為過去的疲憊或防備心而把心門關上，一時難以感受到溫暖或靈感流動。",
    reversedAdvice: "不用強迫自己立刻敞開，先從善待自己的情緒與身體開始。"
  },
  {
    slug: "02", label: "二", en: "Two of Cups", imagery: "雙杯交會・互相理解・平等連結",
    keywords: "合作默契・情感共鳴・坦誠溝通", reversedKeywords: "溝通失衡・關係隔閡・期待落差",
    meaning: "與人交流、合作或情感互動上容易出現對等與理解。真誠傾聽與雙向回應，能讓關係更順暢。",
    advice: "今天主動向一位夥伴或重要的人表達善意或清楚的想法。",
    reversedMeaning: "逆位可能代表互動中出現誤會、付出與接收不對等，或是彼此都沒有把真實想法說清楚。",
    reversedAdvice: "用溫和而直接的語氣確認彼此的期待，別靠猜測下結論。"
  },
  {
    slug: "03", label: "三", en: "Three of Cups", imagery: "舉杯歡聚・情誼共享・社群共鳴",
    keywords: "友誼交流・共享喜悅・團隊連結", reversedKeywords: "社交疲憊・小圈子紛擾・過度應酬",
    meaning: "適合與朋友、夥伴或志同道合的人交流互動，分享近況與支持，讓孤單感被真實的連結化解。",
    advice: "安排一段輕鬆的交流或向支持你的人道聲謝。",
    reversedMeaning: "逆位提醒你可能社交過度而感到疲憊，或是團體互動中出現微妙的疏離與小摩擦。",
    reversedAdvice: "挑真正讓你感到自在的一兩個人交流，不需要勉強參加所有聚會。"
  },
  {
    slug: "04", label: "四", en: "Four of Cups", imagery: "沉思內省・興致缺缺・忽略眼前",
    keywords: "倦怠感・重新聚焦・留意新機會", reversedKeywords: "重新振作・走出倦怠・看見新契機",
    meaning: "可能因為重複日常或情緒疲憊而感到提不起勁，容易忽略旁邊其實遞過來的機會或提醒。",
    advice: "抬頭看看眼前被你忽略的選項，先釐清自己是累了還是真的不想要。",
    reversedMeaning: "逆位帶有從悶悶不樂中回過神來的意味，你開始願意重新看看眼前的選項與新機會。",
    reversedAdvice: "給自己一個小小的轉換或新刺激，試著重新接上對生活的興趣。"
  },
  {
    slug: "05", label: "五", en: "Five of Cups", imagery: "凝視失落・身後尚存・情緒釋放",
    keywords: "惋惜失落・轉身看見・逐步療癒", reversedKeywords: "放下遺憾・開始釋懷・向前看",
    meaning: "注意力容易停留在已經失去或不如預期的部分，卻忽略了身後其實還留有可珍惜的資源與可能性。",
    advice: "允許自己為失落感嘆一下，再轉身看看身邊還握有哪些好東西。",
    reversedMeaning: "逆位象徵情緒正在慢慢鬆動，你開始準備放下過去的遺憾，把目光轉向還能把握的部分。",
    reversedAdvice: "把重心從「已經失去的」移到「現在還能做的」，給自己一點往前走的空間。"
  },
  {
    slug: "06", label: "六", en: "Six of Cups", imagery: "溫馨回憶・純粹善意・熟悉連結",
    keywords: "懷舊溫情・初心重溫・單純給予", reversedKeywords: "沉溺過去・難以往前・理想化回憶",
    meaning: "與過去的記憶、老朋友或單純的快樂有關。回顧曾經讓你感到安心與純粹的事物，能帶來溫暖力量。",
    advice: "回想一件讓你覺得單純開心的往事，或找回某個原本喜歡的興趣。",
    reversedMeaning: "逆位提醒別過度停留在過去的回憶或舊模式裡，以免忽略了眼前真實的生活與成長。",
    reversedAdvice: "帶著過去美好的養分，但把腳步站穩在今天的生活裡。"
  },
  {
    slug: "07", label: "七", en: "Seven of Cups", imagery: "雲端幻象・選項眾多・辨別真實",
    keywords: "選擇繁多・幻想與現實・聚焦核心", reversedKeywords: "撥開迷思・做出選擇・回到務實",
    meaning: "眼前看似有很多想法或選項，但有些只是想像或美化後的畫面，需要冷靜辨別哪一個才真正可行。",
    advice: "把眼前的選項寫下來，挑出最務實、最能落實的一兩個。",
    reversedMeaning: "逆位代表幻想泡泡被戳破或選擇逐漸收斂，你開始看清什麼才是實際可行、值得投入的選項。",
    reversedAdvice: "刪掉不切實際的想像，專注在眼前最具體可行的那一個方向。"
  },
  {
    slug: "08", label: "八", en: "Eight of Cups", imagery: "轉身啟程・尋找更深意義・告別表象",
    keywords: "抽離現狀・追尋意義・主動轉身", reversedKeywords: "猶豫不走・害怕未知・留在原位",
    meaning: "雖然表面上還算過得去，但內心知道這已經不是你真正想要的。選擇離開不契合的狀態，是為了尋找更深的契合。",
    advice: "誠實問自己：什麼事情已經不再滋養我，值得我轉身去尋找更好的？",
    reversedMeaning: "逆位可能代表心裡已經知道該離開或改變，卻因為害怕未知或習慣成自然而遲遲沒有動身。",
    reversedAdvice: "先釐清你害怕的是「離開」還是「未知」，小步調整也能慢慢靠近想要的狀態。"
  },
  {
    slug: "09", label: "九", en: "Nine of Cups", imagery: "心滿意足・願望實現・自我愉悅",
    keywords: "滿足感・階段順心・享受當下", reversedKeywords: "內心空虛・期待落差・過度自滿",
    meaning: "帶來一種踏實的滿足與舒心感，象徵某個心願或生活狀態正朝著你喜歡的方向靠近，適合好好享受當下。",
    advice: "留心今天讓你感到滿足與富足的小細節，好好品味它。",
    reversedMeaning: "逆位可能代表外在看似還行，但內心卻覺得少了點什麼，或是對成果的期待與現實有一點落差。",
    reversedAdvice: "問自己什麼才是真正讓心裡踏實的事，而不是只看表面條件。"
  },
  {
    slug: "10", label: "十", en: "Ten of Cups", imagery: "彩虹圓滿・家庭和諧・深層歸屬",
    keywords: "情感圓滿・關係和諧・歸屬安心", reversedKeywords: "家庭緊繃・理想與現實・關係待磨合",
    meaning: "象徵情感與人際關係上的和諧與歸屬感，當彼此尊重與理解到位時，內心會感到深層的安定。",
    advice: "用心經營與家人、伴侶或親近夥伴的互動，傳遞溫暖。",
    reversedMeaning: "逆位提醒家人或親近關係中可能有些未說開的摩擦，或是對「圓滿」的想像太理想化而產生落差。",
    reversedAdvice: "接受關係本來就需要磨合，從一件小事開始恢復真誠交流。"
  },
  {
    slug: "page", label: "侍者", en: "Page of Cups", imagery: "溫柔訊息・敏感靈感・純真感受",
    keywords: "敏感直覺・溫和表達・創意萌發", reversedKeywords: "情緒化・過度敏感・想像偏離",
    meaning: "情感感知與想像力較為細膩，適合用溫柔、富有創意的方式表達想法或傾聽內在聲音。",
    advice: "記下今天觸動你的畫面、句子或情緒感受。",
    reversedMeaning: "逆位時敏感度可能變成情緒起伏大、容易多心，或是把想像當成事實而感到委屈。",
    reversedAdvice: "把情緒寫下來梳理一下，別讓一時的敏感放大成不必要的誤會。"
  },
  {
    slug: "knight", label: "騎士", en: "Knight of Cups", imagery: "順心邀約・浪漫理想・溫柔推進",
    keywords: "跟隨心意・邀約契機・理想浪漫", reversedKeywords: "情緒用事・理想化・缺乏實際",
    meaning: "帶著理想、善意或情感邀約而來的能量，適合順著內心真正喜歡的方向前進，但也要兼顧現實腳步。",
    advice: "對值得的人或事表達真實心意，同時保持一點清醒判斷。",
    reversedMeaning: "逆位可能代表容易被氣氛或情緒帶著走，或是承諾與想法太浪漫而忽略了實際能否做到。",
    reversedAdvice: "讓心意保持溫暖，同時用務實的眼光確認眼前的邀約或承諾。"
  },
  {
    slug: "queen", label: "皇后", en: "Queen of Cups", imagery: "深邃共情・直覺敏銳・溫柔包容",
    keywords: "高敏感度・情緒覺察・療癒陪伴", reversedKeywords: "情緒淹沒・過度共情・界線模糊",
    meaning: "直覺與情緒感知特別敏銳，適合傾聽與陪伴，但也要記得分清「別人的情緒」與「自己的狀態」。",
    advice: "在照顧他人情緒的同時，也替自己的內心留一塊安靜空間。",
    reversedMeaning: "逆位時容易把別人的情緒往身上攬，或是自己陷入低潮卻不知道怎麼抽離與安撫。",
    reversedAdvice: "劃出清楚的情緒界線，別人的課題陪他面對就好，不必全扛在心上。"
  },
  {
    slug: "king", label: "國王", en: "King of Cups", imagery: "情緒穩重・深沉包容・內在平靜",
    keywords: "情緒穩定・成熟同理・沉著應對", reversedKeywords: "壓抑情緒・情緒波動・冷漠疏離",
    meaning: "即使周圍有情緒起伏，也能保持內在的平靜與成熟理解，用溫和卻穩定的方式陪伴與引導。",
    advice: "遇到情緒波動時，先穩住自己的呼吸與中心，再做回應。",
    reversedMeaning: "逆位可能代表把情緒壓抑在心底太久而突然爆發，或是用冷漠與抽離來掩飾內在的不安。",
    reversedAdvice: "找一個安全的方式釋放積壓的情緒，平靜不是壓抑而是能自在面對。"
  }
]);

const SWORDS_CARDS = createSuitCards("swords", "寶劍", "Swords", "風元素", [
  {
    slug: "ace", label: "王牌", en: "Ace of Swords", imagery: "鋒芒破霧・理智清明・真相洞見",
    keywords: "思路清晰・關鍵突破・直面核心", reversedKeywords: "思緒混亂・話說太重・判斷受阻",
    meaning: "思緒變得銳利而清楚，適合釐清迷霧、下定決心或把複雜的問題切開、找到核心癥結。",
    advice: "用簡短幾句話寫出問題的核心，別讓枝節模糊焦點。",
    reversedMeaning: "逆位時可能覺得思路打結、資訊還沒理清，或是溝通時因為太直接、太銳利而傷了和氣。",
    reversedAdvice: "先讓腦袋靜一靜再做判斷，說話前多留一點緩衝與溫度。"
  },
  {
    slug: "02", label: "二", en: "Two of Swords", imagery: "蒙眼持劍・兩難僵局・暫時觀望",
    keywords: "兩難抉擇・暫時迴避・等待明朗", reversedKeywords: "打破僵局・做出抉擇・看清盲點",
    meaning: "可能處於不想選、還沒準備好選，或資訊尚未明朗的僵局。一直卡在原地消耗精神，不如先釐清阻力在哪。",
    advice: "寫出你正在迴避的選擇，看看是缺了資訊還是怕承擔後果。",
    reversedMeaning: "逆位帶有僵局鬆動或不得不面對選擇的意味，原本被刻意忽略的資訊或情緒正在浮現。",
    reversedAdvice: "摘下眼罩看看真實選項，哪怕只是一個小決定也比一直僵持好。"
  },
  {
    slug: "03", label: "三", en: "Three of Swords", imagery: "心碎刺痛・直面失落・情緒釋放",
    keywords: "心痛釋放・誠實面對・療癒起點", reversedKeywords: "傷口癒合・逐步釋懷・放下刺痛",
    meaning: "可能觸及失望、誤會或感到委屈的時刻。承認難過並不是軟弱，而是讓真實的情緒被看見與梳理。",
    advice: "允許自己感到失落一會兒，先梳理事實與情緒，再決定下一步。",
    reversedMeaning: "逆位代表心裡的刺痛正在慢慢減輕，你開始願意從失望或誤會中走出來，尋找修復的空間。",
    reversedAdvice: "別急著逼自己立刻忘記，給復原一點時間，每天好一點就好。"
  },
  {
    slug: "04", label: "四", en: "Four of Swords", imagery: "靜臥休整・暫停喧囂・恢復心力",
    keywords: "休養生息・暫停思考・沉澱充電", reversedKeywords: "準備起身・休息不足・被迫停擺",
    meaning: "大腦與思緒需要按下暫停鍵。硬想未必有解，先好好休息與退一步，恢復精力後再重新出發。",
    advice: "今天給自己一段免於做重大決策與高強度腦力消耗的休整時間。",
    reversedMeaning: "逆位可能是休息得差不多準備重新出發，或是因為一直沒真正休息而感到身心透支、注意力渙散。",
    reversedAdvice: "確認自己是真的充好電了，還是只是硬撐著想趕進度。"
  },
  {
    slug: "05", label: "五", en: "Five of Swords", imagery: "爭贏代價・關係緊繃・得失反思",
    keywords: "避免硬爭・關係代價・看清得失", reversedKeywords: "放下爭執・修補關係・認清代價",
    meaning: "提醒你爭贏一時未必真的划算，有時過度堅持立場反而會讓關係或合作留下裂痕。",
    advice: "問自己：這場爭執值得付出關係或能量的代價嗎？",
    reversedMeaning: "逆位帶有不再糾纏、願意放下爭輸贏或修補裂痕的意味，開始看清什麼才是長遠划算的做法。",
    reversedAdvice: "放下一定要贏的執念，看看怎麼做才能讓事情真正往前走。"
  },
  {
    slug: "06", label: "六", en: "Six of Swords", imagery: "划向平靜・平穩過渡・離開風暴",
    keywords: "平穩過渡・走出混亂・逐步轉移", reversedKeywords: "過渡受阻・回頭眷戀・尚未抽離",
    meaning: "正在從動盪或緊繃的局面走向較為平靜的階段。雖然未必立刻抵達終點，但方向正朝著緩和移動。",
    advice: "帶著必要的經驗往前走，把已經過去的紛擾留在身後。",
    reversedMeaning: "逆位可能代表轉換過程遇到阻力，或是心裡還牽掛著舊環境、舊情緒，走得比較緩慢。",
    reversedAdvice: "接受過渡期本來就需要一點時間，穩穩划船、不急著回頭。"
  },
  {
    slug: "07", label: "七", en: "Seven of Swords", imagery: "策略迂迴・留一手・留意細節",
    keywords: "策略布局・保留空間・誠實檢視", reversedKeywords: "坦白面對・事情攤開・修正做法",
    meaning: "與策略、保留底牌或行事方式有關。今天適合用聰明的方法處理問題，但也要留意是否太過閃躲或忽略透明溝通。",
    advice: "檢視自己的做法是否穩妥，避免為了省事而埋下後續麻煩。",
    reversedMeaning: "逆位可能代表原本隱瞞或保留的部分浮上檯面，或是你決定不再閃躲，改用更坦誠、直接的方式處理。",
    reversedAdvice: "與其遮遮掩掩，不如把話說清楚或把漏洞補起來，心裡會更踏實。"
  },
  {
    slug: "08", label: "八", en: "Eight of Swords", imagery: "畫地自限・思緒受困・其實有路",
    keywords: "自我設限・跳脫框架・看見出路", reversedKeywords: "解開心結・看見出路・重獲自由",
    meaning: "看似被困住或沒有選擇，其實很多限制來自腦中的擔憂與假設。退一步看，出路往往比想像中多。",
    advice: "把「我不能／沒辦法」改成「如果可以，我還能怎麼做？」",
    reversedMeaning: "逆位象徵開始看清原本困住自己的其實是恐懼或假設，只要跨出一步就會發現其實有路可走。",
    reversedAdvice: "試著做一件以前覺得「不可能」的小嘗試，打破腦中的限制。"
  },
  {
    slug: "09", label: "九", en: "Nine of Swords", imagery: "深夜憂慮・反覆思量・放過自己",
    keywords: "過度焦慮・睡前內耗・回到當下", reversedKeywords: "焦慮緩解・尋求出口・放下擔憂",
    meaning: "思緒容易在深夜或安靜時放大煩惱，把還沒發生的事想得太嚴重。很多焦慮其實是疲憊造成的。",
    advice: "把腦中打轉的擔憂寫下來，提醒自己現在此刻是安全的。",
    reversedMeaning: "逆位代表沉重的焦慮開始鬆動，你願意向人求助或不再一個人死扛那些胡思亂想。",
    reversedAdvice: "把煩惱說給信任的人聽，或先去睡一覺，隔天看事情會不一樣。"
  },
  {
    slug: "10", label: "十", en: "Ten of Swords", imagery: "觸底反轉・徹底結束・黎明將至",
    keywords: "告別終點・不再硬撐・重新開始", reversedKeywords: "谷底回升・迎來轉機・不再重演",
    meaning: "代表某個折磨或舊局勢走到盡頭。雖然過程辛苦，但也意味著最沉重的一段正在結束，新的一頁即將翻開。",
    advice: "接受已經結束的事實，把心力留給接下來可以重建的地方。",
    reversedMeaning: "逆位帶有觸底反轉、慢慢爬出低谷的意味，最難熬的階段正在過去，轉機正在靠近。",
    reversedAdvice: "別再拿過去的傷口折磨自己，把注意力轉向接下來能重建的一步。"
  },
  {
    slug: "page", label: "侍者", en: "Page of Swords", imagery: "敏銳好奇・觀察提問・快速吸收",
    keywords: "敏銳觀察・求知提問・保持警覺", reversedKeywords: "道聽塗說・嘴快傷人・缺乏查證",
    meaning: "思維靈活、好奇心強，適合蒐集資訊、提問與觀察細節，但發言前先確認事實是否完整。",
    advice: "多問一個好問題，先弄清楚再下定論。",
    reversedMeaning: "逆位時容易聽到片面消息就急著傳遞或下判斷，或是說話太衝、缺乏查證而引起誤會。",
    reversedAdvice: "先查證消息來源與事實全貌，別被未經證實的說法帶著跑。"
  },
  {
    slug: "knight", label: "騎士", en: "Knight of Swords", imagery: "疾風衝刺・直言快語・行動果決",
    keywords: "迅速行動・直接溝通・注意語氣", reversedKeywords: "急躁冒進・得理不饒人・後勁不足",
    meaning: "想法與行動節奏都非常快，適合快速推進任務或把話說清楚，但要留意速度太快時容易忽略細節或傷及語氣。",
    advice: "保持效率的同時，送出訊息或做決定前多檢查一次語氣與細節。",
    reversedMeaning: "逆位可能代表衝得太快、說話太衝動，或是因為太急著把話說完而忽略了別人的感受與細節。",
    reversedAdvice: "放慢半拍、軟化語氣，效率加上細心才能走得更穩。"
  },
  {
    slug: "queen", label: "皇后", en: "Queen of Swords", imagery: "明察秋毫・界線清晰・獨立理性",
    keywords: "清醒洞察・界線分明・坦率溝通", reversedKeywords: "過度冷漠・吹毛求疵・防備心重",
    meaning: "具備清晰的判斷力與界線感，能不被情緒淹沒地看清問題，用直接而誠實的方式表達立場。",
    advice: "在保持理性與界線的同時，也保留一點溫和的表達方式。",
    reversedMeaning: "逆位時理性可能變成冷冰冰的距離感，或是對自己與他人標準太苛刻、容易挑剔。",
    reversedAdvice: "保有清楚原則的同時，別忘了留一點同理與溫度給自己和身邊的人。"
  },
  {
    slug: "king", label: "國王", en: "King of Swords", imagery: "邏輯秩序・公正決策・戰略清明",
    keywords: "理性決策・原則清晰・全局判斷", reversedKeywords: "剛愎自用・過度挑剔・邏輯僵化",
    meaning: "強調邏輯、原則與宏觀判斷力，適合處理需要制度、條理或冷靜決策的事務。",
    advice: "用清楚的標準與架構來做今天的重要決定。",
    reversedMeaning: "逆位可能代表過度依賴邏輯或原則而忽略人性溫度，或是固執己見、難以接受不同看法。",
    reversedAdvice: "在講道理與規則之外，也看看實際情況與人的感受是否能兼顧。"
  }
]);

const PENTACLES_CARDS = createSuitCards("pentacles", "錢幣", "Pentacles", "土元素", [
  {
    slug: "ace", label: "王牌", en: "Ace of Pentacles", imagery: "種子落地・務實機會・有形基礎",
    keywords: "踏實起點・現實機會・穩健投資", reversedKeywords: "機會錯失・缺乏規劃・落地延遲",
    meaning: "出現具體、可落地的機會，例如實質專案、健康習慣或財務/資源安排。適合把想法變成可操作的計畫。",
    advice: "挑一個具體可衡量的小目標，今天踏出第一步。",
    reversedMeaning: "逆位可能代表務實機會暫時還沒成熟，或是因為沒有做好準備、缺乏規劃而讓好機會擦身而過。",
    reversedAdvice: "先把基礎與預算/時間準備好，機會出現時才能穩穩接住。"
  },
  {
    slug: "02", label: "二", en: "Two of Pentacles", imagery: "靈活平衡・多方調度・順應節奏",
    keywords: "時間調度・彈性平衡・動態調整", reversedKeywords: "分身乏術・節奏失衡・顧此失彼",
    meaning: "手邊同時有幾件事需要兼顧或調整，重點不在一次做完，而在保持彈性與節奏，隨時微調重心。",
    advice: "排定今天的時間與精力分配，留一點緩衝空間應變。",
    reversedMeaning: "逆位時可能同時 juggling 太多事而感到手忙腳亂、顧此失彼，或是時間與金錢安排失去彈性。",
    reversedAdvice: "砍掉或暫停一兩件次要的事，先把重心拉回最重要的項目。"
  },
  {
    slug: "03", label: "三", en: "Three of Pentacles", imagery: "匠心協作・專業打磨・分工共創",
    keywords: "團隊合作・專業品質・精益求精", reversedKeywords: "配合卡關・標準不一・草率敷衍",
    meaning: "透過專業分工、彼此交流或細緻打磨作品，能讓成果品質更上一層樓。重視細節與合作默契會很有幫助。",
    advice: "與夥伴對齊標準，或把正在做的作品再打磨得更扎實一點。",
    reversedMeaning: "逆位可能代表合作中對品質或分工標準沒有共識，或是因為趕進度而忽略了細節打磨。",
    reversedAdvice: "先花幾分鐘把規格、分工與期望說清楚，避免做到一半才重工。"
  },
  {
    slug: "04", label: "四", en: "Four of Pentacles", imagery: "緊握資源・安全感需求・適度鬆手",
    keywords: "守成穩健・安全感・避免過度緊繃", reversedKeywords: "願意放手・重新流動・花費失衡",
    meaning: "想要守住既有資源或安全感是很自然的，但抓得太緊有時也會讓能量卡住、錯過良性流動。",
    advice: "檢視自己是否在某件事上抓得太緊，試著適度放鬆一點。",
    reversedMeaning: "逆位可能代表你準備鬆開原本抓得很緊的執念或資源，讓能量重新流動；但也需留意別因此花費過頭。",
    reversedAdvice: "在「守住底線」與「適度流動」之間找一個安心的平衡點。"
  },
  {
    slug: "05", label: "五", en: "Five of Pentacles", imagery: "寒風行進・資源緊繃・尋求支援",
    keywords: "狀態低谷・留意支援・別獨自硬扛", reversedKeywords: "走出低谷・獲得協助・資源回溫",
    meaning: "可能感到精力、時間或資源有些吃緊，容易產生孤立感。提醒你其實身邊或外界仍有可求助的資源與溫暖。",
    advice: "別把所有困難都自己悶著扛，適度尋求協助或照顧基本需求。",
    reversedMeaning: "逆位帶有緊繃狀態逐漸緩解、開始看見支援或轉機的意味，你不再需要獨自在寒風裡硬撐。",
    reversedAdvice: "留意身邊可以伸出援手的人或可用資源，別把求助當成軟弱。"
  },
  {
    slug: "06", label: "六", en: "Six of Pentacles", imagery: "天秤給予・資源共享・良性循環",
    keywords: "互助分享・公平分配・善意流動", reversedKeywords: "付出失衡・附帶條件・資源偏斜",
    meaning: "與給予、接受、資源分配或互助有關。無論是幫助他人或接受支持，在對等與尊重下都能形成好循環。",
    advice: "今天看看有哪些資源、經驗或時間可以適度分享或互相支持。",
    reversedMeaning: "逆位可能代表給予與接收之間失衡，或是付出時帶有期待回報、勉強自己的成分。",
    reversedAdvice: "檢視這段互動是否健康對等，量力而為才是長久的善意。"
  },
  {
    slug: "07", label: "七", en: "Seven of Pentacles", imagery: "駐足觀望・檢視進度・耐心等待",
    keywords: "階段檢視・耐心評估・調整耕耘", reversedKeywords: "缺乏耐心・急於見效・投入失焦",
    meaning: "在持續投入一段時間後停下來看看成果與進度，評估目前的做法是否值得繼續，或需要做微調。",
    advice: "花幾分鐘檢視最近投入的努力，決定要繼續加碼還是調整方向。",
    reversedMeaning: "逆位時可能因為看不到立即成果而感到焦躁、想放棄，或是把時間花在回報率不高的地方。",
    reversedAdvice: "別只看眼前短暫波動，冷靜評估這件事值不值得繼續投入時間。"
  },
  {
    slug: "08", label: "八", en: "Eight of Pentacles", imagery: "專注雕琢・熟能生巧・工匠精神",
    keywords: "刻意練習・專注細節・累積實力", reversedKeywords: "機械重複・缺乏熱情・忽略品質",
    meaning: "今天適合沉下心來反覆練習、優化流程或打磨技能。每一次專注的重複都在幫你累積真正的底氣。",
    advice: "選一項你想精進的技能或工作流程，專注雕琢其中的細節。",
    reversedMeaning: "逆位可能代表只是盲目重複卻沒有思考改進，或是對眼前的練習感到厭倦、心不在焉。",
    reversedAdvice: "換個小方法或調整練習節奏，找回專注打磨時的成就感。"
  },
  {
    slug: "09", label: "九", en: "Nine of Pentacles", imagery: "從容自在・自給自足・品味成果",
    keywords: "獨立從容・自我肯定・享受成果", reversedKeywords: "過度依賴・忽略享受・表面光鮮",
    meaning: "展現靠自己累積出來的從容與質感，適合享受一點屬於自己的美好時光，肯定獨立完成的能力。",
    advice: "為自己安排一件能提升生活品質或感到自在的小享受。",
    reversedMeaning: "逆位可能提醒你太忙著追求外在標準而忘了享受成果，或是對獨立與安全感還有一點缺乏自信。",
    reversedAdvice: "停下來感受一下自己已經做到的部分，給自己一點自在的空間。"
  },
  {
    slug: "10", label: "十", en: "Ten of Pentacles", imagery: "家族傳承・穩固基礎・長遠富足",
    keywords: "穩固根基・長期規劃・踏實收穫", reversedKeywords: "根基動搖・短視近利・家庭/制度摩擦",
    meaning: "聚焦在長期累積、現實基礎與可持續的成果上。今天適合檢視長遠計畫，建立更穩固的日常秩序。",
    advice: "檢視一項長期習慣或財務/生活安排，確認它是否能穩定走下去。",
    reversedMeaning: "逆位可能代表只看眼前方便而忽略了長期穩健，或是家庭、團隊與制度層面需要重新溝通調整。",
    reversedAdvice: "把眼光放長一點，確認眼前的做法是否能穩穩支撐未來。"
  },
  {
    slug: "page", label: "侍者", en: "Page of Pentacles", imagery: "虛心學習・務實探索・新技能起步",
    keywords: "踏實學習・新任務起點・好奇求知", reversedKeywords: "分心拖延・學習卡關・缺乏實作",
    meaning: "帶著學生般的謙虛與務實心態接觸新事物、新知識或新任務。不求一步登天，穩穩學會第一步就很棒。",
    advice: "今天花一點時間學習一個實用的新知識、技巧或工具操作。",
    reversedMeaning: "逆位時可能因為覺得難或容易分心而把學習拖延下來，或是光看資料卻沒有實際動手試試。",
    reversedAdvice: "先做 10 分鐘實作或記下一個重點，比囤積很多資料更有用。"
  },
  {
    slug: "knight", label: "騎士", en: "Knight of Pentacles", imagery: "穩健踏實・按部就班・可靠執行",
    keywords: "穩紮穩打・高度可靠・一步一腳印", reversedKeywords: "固執緩慢・缺乏彈性・陷入僵化",
    meaning: "不追求花俏捷徑，而是靠著耐心、紀律與可靠執行把事情一件件做好，是最讓人安心的推進力量。",
    advice: "選一件需要穩定推進的事，按部就班完成今天的進度。",
    reversedMeaning: "逆位時穩重可能變成太慢、太固執或抗拒微調，讓進度顯得沉悶甚至卡住。",
    reversedAdvice: "維持踏實步調的同時，也允許自己做一點聰明的微調與優化。"
  },
  {
    slug: "queen", label: "皇后", en: "Queen of Pentacles", imagery: "務實滋養・生活智慧・安穩照顧",
    keywords: "生活智慧・務實照料・安定能量", reversedKeywords: "忽略自身・過度操心・生活失衡",
    meaning: "兼具務實能力與溫暖照護的特質，能把日常起居、工作與身心狀態打理得有條理又舒服。",
    advice: "從照顧好吃飯、睡眠與生活環境開始，穩住今天的狀態。",
    reversedMeaning: "逆位可能代表把生活與家務/工作操心過頭，卻忘了讓自己好好休息與喘口氣。",
    reversedAdvice: "先把自己的基本需求顧好，你才有餘裕穩穩打理其他事。"
  },
  {
    slug: "king", label: "國王", en: "King of Pentacles", imagery: "穩固經營・長遠眼光・務實成就",
    keywords: "穩健經營・資源整合・踏實擔當", reversedKeywords: "過度計較・保守僵化・忽略變通",
    meaning: "代表成熟、務實且具長遠經營眼光的力量，適合做資源規劃、穩健決策或建立可長久運作的系統。",
    advice: "以長遠穩健為考量，為今天的重要事務做出務實安排。",
    reversedMeaning: "逆位時務實可能變成過於保守、斤斤計較或太怕風險，反而錯失了合理的調整與成長機會。",
    reversedAdvice: "守住穩健底線的同時，別讓過度算計或怕虧損綁住手腳。"
  }
]);

const RIDER_WAITE_CARDS = [
  ...MAJOR_ARCANA,
  ...WANDS_CARDS,
  ...CUPS_CARDS,
  ...SWORDS_CARDS,
  ...PENTACLES_CARDS
];

const SPREAD_CONFIG = {
  single: {
    label: "單張牌",
    positions: ["今日指引"]
  },
  three: {
    label: "三張牌陣（過去・現在・未來）",
    positions: ["過去", "現在", "未來"]
  }
};
