/**
 * 京都五天四夜秋季賞楓散策
 * 經典洛東・嵐山・洛北・宇治分區順遊計畫
 * 欄位說明請見 trips/_template.js
 */
TravelAtlas.registerTrip({
    id: 'kyoto-autumn-5d',
    region: 'japan',
    status: 'published',
    mapMode: 'google-embed', // 日本地區使用 Google Maps 路線預覽與導航連結

    // ---- 卡片 / 頁面基本資訊 ----
    title: '京都五日秋楓散策',
    pageTitle: '洛東秋韻｜京都五天四夜紅葉散策計畫',
    brand: '京都秋楓',
    area: '東山・嵐山・洛北・伏見・宇治',
    duration: '5 天 4 夜',
    transport: 'JR HARUKA・京阪電車・嵐電・市營地鐵與巴士',
    tags: ['清水寺', '嵐山小火車', '永觀堂夜楓', '金閣寺', '伏見稻荷', '宇治抹茶'],
    summary: '依京都東西南北分區順遊設計的秋日經典五日旅！串聯清水寺東山古街、嵐山溪谷小火車、永觀堂夜楓、洛北金銀閣與宇治茶香，從容收藏滿城楓紅。',
    cover: 'assets/images/region-japan.jpg',

    // ---- Hero ----
    hero: {
        tagline: 'Autumn Leaves in Kyoto',
        title: '京都五日<br>秋楓古都散策',
        description: '清晨走入微涼的寺社苔庭，午後乘著觀光列車穿越染紅的山谷。<br>不趕行程、不繞遠路，以剛好的步調細品千年古都的深秋層林與茶香餘韻。',
    },

    // ---- 旅程速查卡 ----
    snapshot: [
        { icon: 'fa-compass', label: '動線規劃', value: '東西南北分區順遊', note: '洛東、嵐山、洛北與伏見宇治各排一日不折返', color: 'accent1' },
        { icon: 'fa-train', label: '交通票券', value: 'JR HARUKA ＋ ICOCA', note: '搭配京都地鐵、京阪電車與嵐山線', color: 'accent2' },
        { icon: 'fa-leaf', label: '最佳賞楓期', value: '11 月中旬 ～ 12 月初', note: '洛北與嵐山較早轉紅，市區與宇治接棒', color: 'accent3' },
        { icon: 'fa-ticket', label: '必搶預約', value: '嵐山小火車・夜楓特別拜觀', note: '小火車建議提前 1 個月於官網預訂', color: 'accent4' },
    ],

    // ---- 移動軌跡 ----
    route: {
        title: '移動軌跡',
        subtitle: '分區順遊・東西南北流暢串聯的五日賞楓動線',
        stops: [
            { name: '關西機場', label: '抵達', color: 'accent2' },
            { name: '錦市場 / 先斗町', label: 'Day 1', icon: 'fa-torii-gate', note: '入京安頓與鴨川夜色', color: 'accent1' },
            { name: '清水寺 / 永觀堂', label: 'Day 2', icon: 'fa-leaf', note: '東山古街與夜間點燈', color: 'accent3' },
            { name: '嵐山 / 嵯峨野', label: 'Day 3', icon: 'fa-train', note: '保津川小火車與竹林', color: 'accent2' },
            { name: '金閣寺 / 哲學之道', label: 'Day 4', icon: 'fa-landmark', note: '洛北名剎與秋日水岸', color: 'accent1' },
            { name: '伏見 / 宇治 / 機場', label: 'Day 5', icon: 'fa-mug-hot', note: '千本鳥居、宇治茶與賦歸', color: 'accent3' },
        ],
    },

    // ---- 每日行程 ----
    days: [
        {
            id: 'day1',
            tab: '初秋入京',
            title: '初見古都・HARUKA 直達京都 ＆ 錦市場・鴨川先斗町夜散策',
            path: '關西國際機場 ➔ JR 特急 HARUKA ➔ 京都車站 ➔ 錦市場小食 ➔ 鴨川散步 ➔ 先斗町晚餐',
            color: 'accent1',
            overview: {
                slots: ['HARUKA 直達京都車站', '錦市場美食巡禮', '鴨川黃昏・先斗町晚餐'],
                transport: 'JR 特急 HARUKA（約 75 分）',
                pace: '節奏輕鬆・熟悉市區環境',
                alert: '錦市場建議 17:00 前逛完',
            },
            items: [
                {
                    time: '12:30 - 15:00',
                    category: '交通',
                    transport: 'JR HARUKA 關西機場直達京都（約 75 分）',
                    booking: '建議預購 HARUKA 電子票 ＋ ICOCA',
                    title: '關西機場抵達・搭乘 HARUKA 特急直奔京都',
                    desc: '通關領取行李後，於關西機場站換乘 JR 特急「HARUKA」，約 75 分鐘即可無轉乘直達京都車站。隨後轉乘市區地鐵或公車前往四條河原町一帶展開午後散策（若有隨身大件行李可先寄放京都車站置物櫃）。',
                    list: [
                        '💡 <strong>交通貼士：</strong>事先購買 HARUKA 電子車票搭配 ICOCA，現場掃碼即可快速進站。',
                        { label: '交通樞紐', name: '京都車站', url: 'https://maps.google.com/?q=Kyoto+Station', note: '：關西特急終點與全市交通轉乘核心。' },
                    ],
                },
                {
                    time: '15:30 - 17:30',
                    category: '美食',
                    transport: '地鐵四條／烏丸站步行約 5 分',
                    title: '錦市場「京都的廚房」・在地小吃巡禮',
                    desc: '步行前往有四百多年歷史的錦市場，在遮雨拱廊下悠閒穿梭。品嚐現煎高湯玉子燒、豆乳甜甜圈、熱呼呼的章魚串與漬物試吃，快速切換至京都慢旅節奏。',
                    list: [
                        { label: '必逛老街', name: '錦市場', url: 'https://maps.google.com/?q=Nishiki+Market+Kyoto', note: '：建議 17:00 前造訪，多數攤位約於傍晚收攤。' },
                    ],
                    rainPlan: '錦市場全程有遮雨棚，雨天也能舒適逛街與採買伴手禮。',
                },
                {
                    time: '18:00 - 20:30',
                    category: '美食',
                    transport: '沿四條通步行至鴨川約 10 分',
                    title: '鴨川黃昏散步 ＆ 先斗町燈籠晚餐',
                    desc: '沿著四條大橋漫步至鴨川河畔，欣賞秋日微涼的河岸暮色。晚餐走進狹長石板路的「先斗町通」，在暖黃燈籠與木造町家氛圍中享用京料理、串燒或溫暖的壽喜燒。',
                    list: [
                        { label: '夜散策', name: '先斗町通', url: 'https://maps.google.com/?q=Pontocho+Alley+Kyoto', note: '：保留傳統町家風情的人氣美食小巷。' },
                    ],
                },
            ],
            map: {
                title: 'Day 1 入京與鴨川周邊',
                icon: 'fa-torii-gate',
                desc: '京都車站 ➔ 四條烏丸 ➔ 錦市場 ➔ 先斗町通',
                stops: ['京都車站', '四條烏丸', '錦市場', '先斗町通'],
            },
        },
        {
            id: 'day2',
            tab: '東山楓紅',
            title: '洛東經典巡禮・清水寺晨景 ＆ 二三年坂 ＆ 永觀堂夜楓點燈',
            path: '清水寺 ➔ 二年坂・三年坂 ➔ 八坂神社・祇園 ➔ 南禪寺水路閣 ➔ 永觀堂賞夜楓',
            color: 'accent3',
            overview: {
                slots: ['清晨清水寺 ➔ 二三年坂', '祇園午餐 ➔ 南禪寺水路閣', '永觀堂夜間特別拜觀'],
                transport: '計程車上山 + 步行＋地鐵東西線',
                pace: '早起避人潮・全日步數較多',
                alert: '建議 07:30 前入清水寺',
            },
            items: [
                {
                    time: '07:30 - 10:00',
                    category: '景點',
                    transport: '建議搭計程車直達清水寺入口省力',
                    booking: '06:00 開門（建議 07:30 前入場）',
                    title: '清水寺清晨參拜・懸空舞台與紅楓海',
                    desc: '趁著觀光人潮尚未湧入前抵達清水寺。秋日陽光斜照在木造「清水舞台」與下方滿谷火紅楓葉上，遠眺京都市景與子安塔，感受最純粹寧靜的古剎氛圍。',
                    list: [
                        '💡 <strong>避開人潮：</strong>清水寺早上 06:00 即開門，07:30 前抵達能拍到清幽的舞台與楓林。',
                        { label: '世界遺產', name: '清水寺', url: 'https://maps.google.com/?q=Kiyomizu-dera+Kyoto', note: '：秋季特別開放時段可留意官網公告。' },
                    ],
                },
                {
                    time: '10:00 - 13:30',
                    category: '美食',
                    transport: '沿石板坡道順行步行約 1.5 公里',
                    title: '二年坂・三年坂石板坡道 ＆ 祇園花見小路午餐',
                    desc: '順著緩坡走過二年坂、三年坂，沿途逛逛清水燒陶器、抹茶甜點與和風雜貨；穿過寧寧之道與八坂神社後進入祇園，在町家餐廳享用京風湯豆腐或親子丼午餐。',
                    list: [
                        { label: '經典老街', name: '產寧坂（三年坂）', url: 'https://maps.google.com/?q=Sannenzaka+Kyoto', note: '：拍照與採買京都和果子的絕佳路段。' },
                        { label: '祇園地標', name: '八坂神社', url: 'https://maps.google.com/?q=Yasaka+Shrine+Kyoto', note: '：守護祇園的千年古社。' },
                    ],
                },
                {
                    time: '14:30 - 17:00',
                    category: '景點',
                    transport: '地鐵東西線至蹴上站步行約 10 分',
                    title: '南禪寺三門與紅磚水路閣',
                    desc: '搭車北上至南禪寺一帶。氣勢宏偉的三門被紅葉環抱，後方融合明治時期西式拱橋風格的「水路閣」更是秋日攝影必訪名景，也可順遊鄰近的蹴上傾斜鐵道。',
                    list: [
                        { label: '古剎秘境', name: '南禪寺水路閣', url: 'https://maps.google.com/?q=Nanzen-ji+Suirokaku+Kyoto', note: '：紅磚拱橋與楓紅交織的獨特景緻。' },
                    ],
                },
                {
                    time: '17:30 - 20:00',
                    category: '體驗',
                    transport: '由南禪寺步行約 5~8 分',
                    booking: '夜楓拜觀需另行購票排隊入場',
                    title: '「紅葉的永觀堂」夜間特別拜觀',
                    desc: '步行至距離南禪寺僅數分鐘的「永觀堂（禪林寺）」，這裡素有「秋之永觀堂」美譽，境內約三千株楓樹圍繞放生池。傍晚點燈後，水面倒映著絢麗夜楓與多寶塔，如夢似幻。',
                    list: [
                        { label: '夜楓首選', name: '永觀堂 禪林寺', url: 'https://maps.google.com/?q=Eikan-do+Zenrin-ji+Kyoto', note: '：京都最具代表性的賞夜楓聖地。' },
                    ],
                },
            ],
            map: {
                title: 'Day 2 洛東紅葉走廊',
                icon: 'fa-leaf',
                desc: '清水寺 ➔ 三年坂 ➔ 八坂神社 ➔ 南禪寺 ➔ 永觀堂',
                stops: ['清水寺', '產寧坂', '八坂神社', '南禪寺', '永觀堂'],
            },
        },
        {
            id: 'day3',
            tab: '嵐山溪谷',
            title: '嵐山嵯峨野・觀光小火車 ＆ 常寂光寺紅楓隧道 ＆ 竹林小徑',
            path: 'JR 馬堀站 ➔ 龜岡站搭乘嵯峨野小火車 ➔ 嵐山站 ➔ 常寂光寺 ➔ 竹林小徑 ➔ 天龍寺 ➔ 渡月橋',
            color: 'accent2',
            overview: {
                slots: ['嵯峨野小火車（龜岡➔嵐山）', '常寂光寺・竹林小徑', '天龍寺曹源池・渡月橋夕陽'],
                transport: 'JR 山陰本線 + 觀光小火車',
                pace: '單向不折返・自然風光滿點',
                alert: '小火車建議提前 1 個月搶 5 號車廂',
            },
            items: [
                {
                    time: '08:30 - 10:30',
                    category: '體驗',
                    transport: 'JR 山陰線至馬堀站（約 25 分）步行至龜岡站',
                    booking: '務必提前 1 個月官網預訂座位',
                    title: '嵯峨野遊覽小火車（龜岡 ➔ 嵐山）',
                    desc: '從京都車站搭 JR 山陰本線至馬堀站，步行至小火車龜岡站搭乘復古觀光小火車。列車沿著保津川溪谷緩緩行駛，兩側滿山紅黃交錯的楓林與翠綠溪水相映，尤其是 5 號「富貴號」開放式車廂最能感受秋風。',
                    list: [
                        '💡 <strong>購票提醒：</strong>賞楓旺季小火車極搶手，建議提前一個月於官網搶購「龜岡 ➔ 嵐山」方向座位。',
                        { label: '鐵道起點', name: '小火車龜岡站', url: 'https://maps.google.com/?q=Torokko+Kameoka+Station', note: '：順遊保津川峽谷至嵐山的最佳起點。' },
                    ],
                },
                {
                    time: '10:30 - 12:30',
                    category: '景點',
                    transport: '小火車嵐山站步行約 8~10 分',
                    title: '常寂光寺・落葉鋪成的紅毯石階',
                    desc: '於小火車嵐山站下車後，直接步行前往被譽為嵐山賞楓之最的「常寂光寺」。沿著青苔與紅楓覆蓋的茅草山門拾級而上，登頂多寶塔還可將整個嵯峨野平原與遠山秋色盡收眼底。',
                    list: [
                        { label: '賞楓名所', name: '常寂光寺', url: 'https://maps.google.com/?q=Jojakko-ji+Temple+Kyoto', note: '：苔庭、茅草屋頂與濃烈紅葉構成絕美構圖。' },
                    ],
                },
                {
                    time: '13:00 - 16:30',
                    category: '景點',
                    transport: '嵐山區全步行串聯（回程搭嵐電或 JR）',
                    title: '嵐山竹林小徑・天龍寺曹源池 ＆ 渡月橋午茶',
                    desc: '穿過高聳靜謐的竹林小徑，從北門進入世界遺產「天龍寺」，欣賞以嵐山為借景的曹源池迴遊式庭園。隨後前往嵐山商店街享用湯葉豆腐定食與濃郁抹茶冰淇淋，最後在渡月橋畔看夕陽餘暉映照桂川。',
                    list: [
                        { label: '世界遺產', name: '天龍寺', url: 'https://maps.google.com/?q=Tenryu-ji+Temple+Kyoto', note: '：北門鄰近竹林小徑，動線極為順暢。' },
                        { label: '嵐山地標', name: '渡月橋', url: 'https://maps.google.com/?q=Togetsukyo+Bridge+Kyoto', note: '：眺望整片嵐山山頭秋色的經典視角。' },
                    ],
                    rainPlan: '嵐山雨天可增加天龍寺大方丈室內迴廊賞景時間，或於車站旁「和服森林」與足湯休息。',
                },
            ],
            map: {
                title: 'Day 3 嵐山全覽動線',
                icon: 'fa-train',
                desc: '小火車龜岡站 ➔ 小火車嵐山站 ➔ 常寂光寺 ➔ 竹林小徑 ➔ 天龍寺 ➔ 渡月橋',
                stops: ['小火車龜岡站', '小火車嵐山站', '常寂光寺', '天龍寺', '渡月橋'],
            },
        },
        {
            id: 'day4',
            tab: '洛北詩意',
            title: '洛北名剎與水岸・金閣寺 ＆ 北野天滿宮 ＆ 銀閣寺哲學之道',
            path: '金閣寺 ➔ 北野天滿宮（御土居紅葉苑）➔ 銀閣寺 ➔ 哲學之道 ➔ 四條河原町購物',
            color: 'accent1',
            overview: {
                slots: ['金閣寺・北野天滿宮紅葉苑', '銀閣寺・哲學之道慢步', '四條河原町伴手禮＆晚餐'],
                transport: '市巴士 204/205 + 計程車橫越',
                pace: '上午寺院・下午水岸與逛街',
            },
            items: [
                {
                    time: '09:00 - 10:30',
                    category: '景點',
                    transport: '市區搭公車或計程車約 25~30 分',
                    title: '金閣寺（鹿苑寺）・金箔與紅葉的倒影畫卷',
                    desc: '開門不久即抵達金閣寺，在晨光中欣賞貼滿金箔的舍利殿倒映在平靜的「鏡湖池」中，四周點綴著火紅楓葉與蒼勁松柏，展現京都最華麗典雅的秋日代表畫面。',
                    list: [
                        { label: '經典必訪', name: '金閣寺（鹿苑寺）', url: 'https://maps.google.com/?q=Kinkaku-ji+Kyoto', note: '：上午陽光正面照射舍利殿，倒影最清晰。' },
                    ],
                },
                {
                    time: '11:00 - 13:00',
                    category: '景點',
                    transport: '市巴士約 10 分鐘',
                    booking: '御土居紅葉苑通常附茶點券',
                    title: '北野天滿宮・史跡御土居紅葉苑',
                    desc: '轉乘公車或步行前往「北野天滿宮」，秋季限定開放的「御土居紅葉苑」沿著紙屋川分布約 350 株古楓，跨越朱紅色的鶯橋，更能感受被紅葉包圍的深秋詩意。午餐可在周邊享用手工烏龍麵或京風漢堡排。',
                    list: [
                        { label: '秋限定苑', name: '北野天滿宮', url: 'https://maps.google.com/?q=Kitano+Tenmangu+Kyoto', note: '：入苑券通常附贈特製茶點與煎茶券。' },
                    ],
                },
                {
                    time: '14:00 - 17:00',
                    category: '景點',
                    transport: '搭市巴士 203/204 或計程車橫越洛北（約 25 分）',
                    title: '銀閣寺（慈照寺）＆ 哲學之道秋日漫步',
                    desc: '午後橫越洛北來到東山北端的「銀閣寺」，體驗與金閣寺截然不同的侘寂之美——精巧的白砂向月台與翠綠苔園在秋葉襯托下更顯沉靜。出寺後沿著疏水渠「哲學之道」散步，途經小巧咖啡館與雜貨店，享受悠閒午後。',
                    list: [
                        { label: '侘寂美學', name: '銀閣寺（慈照寺）', url: 'https://maps.google.com/?q=Ginkaku-ji+Kyoto', note: '：可從後山展望台俯瞰銀閣與京都市區。' },
                        { label: '散步名徑', name: '哲學之道', url: 'https://maps.google.com/?q=Philosopher%27s+Path+Kyoto', note: '：連結銀閣寺與熊野若王子神社的浪漫水岸小徑。' },
                    ],
                },
                {
                    time: '17:30 - 20:30',
                    category: '購物',
                    transport: '搭市巴士或計程車回四條河原町約 20 分',
                    title: '四條河原町・伴手禮採買與京都燒肉／拉麵晚餐',
                    desc: '傍晚回到熱鬧的四條河原町商圈（高島屋、藤井大丸、Loft），把京都限定抹茶點心、吸油面紙與質感器皿一次購足，晚上以道地和牛燒肉或京都濃厚雞白湯拉麵犒賞雙腿。',
                    mapUrl: 'https://maps.google.com/?q=Shijo+Kawaramachi+Kyoto',
                },
            ],
            map: {
                title: 'Day 4 洛北至洛東水岸',
                icon: 'fa-landmark',
                desc: '金閣寺 ➔ 北野天滿宮 ➔ 銀閣寺 ➔ 哲學之道 ➔ 四條河原町',
                stops: ['金閣寺', '北野天滿宮', '銀閣寺', '哲學之道', '四條河原町'],
            },
        },
        {
            id: 'day5',
            tab: '伏見宇治賦歸',
            title: '朱紅鳥居與茶香尾聲・伏見稻荷大社 ➔ 宇治平等院 ➔ HARUKA 賦歸',
            path: '京都車站寄放行李 ➔ 伏見稻荷大社 ➔ 宇治平等院・表參道抹茶 ➔ 京都車站 ➔ 關西機場',
            color: 'accent3',
            overview: {
                slots: ['伏見稻荷清晨千本鳥居', '宇治平等院・中村藤吉抹茶', '京都車站取行李・HARUKA 賦歸'],
                transport: 'JR 奈良線 ＋ HARUKA',
                pace: '一線到底不迷路・準時搭機',
                alert: '早上先於京都車站寄放大型行李',
            },
            items: [
                {
                    time: '08:00 - 10:00',
                    category: '景點',
                    transport: '京都車站先寄放行李，搭 JR 奈良線 5 分至稻荷站',
                    title: '伏見稻荷大社・清晨千本鳥居散策',
                    desc: '上午先將隨身大型行李寄放於京都車站置物櫃或人工寄放處，再搭 JR 奈良線（僅 2 站）前往「伏見稻荷大社」。趁早上八點左右光線柔和且遊客較少時，走入延綿山林的朱紅「千本鳥居」，感受神聖莊嚴的氣息。',
                    list: [
                        { label: '朱紅奇景', name: '伏見稻荷大社', url: 'https://maps.google.com/?q=Fushimi+Inari+Taisha+Kyoto', note: '：24 小時開放，越早造訪越能拍出靜謐空景。' },
                    ],
                },
                {
                    time: '10:30 - 14:30',
                    category: '美食',
                    transport: 'JR 奈良線往宇治站約 17 分，步行至表參道',
                    title: '宇治抹茶小鎮・平等院鳳凰堂 ＆ 百年茶屋甜點',
                    desc: '繼續搭乘 JR 奈良線南下至「宇治」，展開最療癒的茶香半日遊。先參觀刻畫於十圓硬幣上的世界遺產「平等院鳳凰堂」，倒映在水池與楓紅間優雅非凡；中午在平等院表參道品嚐茶蕎麥麵，並於「中村藤吉」或「伊藤久右衛門」享用現磨抹茶聖代。',
                    list: [
                        { label: '世界遺產', name: '平等院鳳凰堂', url: 'https://maps.google.com/?q=Byodoin+Temple+Uji', note: '：秋季池畔楓紅與鳳凰堂相映成畫。' },
                        { label: '百年茶屋', name: '中村藤吉平等院店', url: 'https://maps.google.com/?q=Nakamura+Tokichi+Byodoin', note: '：坐擁宇治川景觀的必訪抹茶名店。' },
                    ],
                },
                {
                    time: '15:30 - 17:30',
                    category: '交通',
                    transport: 'JR 奈良線回京都站轉乘 HARUKA（約 75 分往關西機場）',
                    booking: '預留班機起飛前 2.5~3 小時抵機場',
                    title: '返回京都車站・最後補貨 ＆ 搭乘 HARUKA 前往關西機場',
                    desc: '搭乘 JR 返回京都車站取回行李，在車站地下街或伊勢丹百貨購買宇治茶葉、八橋與限定和菓子，從容搭乘特急 HARUKA 前往關西機場辦理登機，滿載紅葉與茶香回憶溫暖賦歸。',
                    mapUrl: 'https://maps.google.com/?q=Kyoto+Station',
                },
            ],
            map: {
                title: 'Day 5 伏見宇治南線',
                icon: 'fa-mug-hot',
                desc: '京都車站 ➔ 伏見稻荷大社 ➔ 宇治平等院 ➔ 京都車站',
                stops: ['京都車站', '伏見稻荷大社', '平等院', '京都車站'],
            },
        },
    ],

    // ---- 導航地圖總覽 ----
    mapOverview: {
        title: '五日總路線圖',
        icon: 'fa-map',
        desc: '京都車站 ➔ 東山（清水寺／永觀堂）➔ 嵐山 ➔ 洛北（金閣／銀閣）➔ 伏見宇治',
        stops: ['京都車站', '清水寺', '嵐山渡月橋', '金閣寺', '平等院'],
    },

    // ---- AI 嚮導 ----
    ai: {
        name: '京都秋楓嚮導 AI',
        greeting: '哈囉！歡迎來到這趟「京都五日秋楓散策」🍁<br>想查詢紅葉預測、小火車訂票技巧或雨天備案，都可以直接問我喔！',
        suggestions: ['京都楓葉通常幾月最美？', '嵐山小火車怎麼買票最順？', '京都賞楓建議買哪種交通票券？'],
        context: `目前使用者正在瀏覽「京都五日秋楓散策（5天4夜）」。
行程重點（依東西南北分區順遊，無須考量住宿飯店位置；搭乘 JR HARUKA、JR 奈良線／山陰線、嵐電與市區公車）：
Day 1: 關西機場搭 HARUKA 抵達京都 ➔ 錦市場 ➔ 鴨川散步與先斗町晚餐。
Day 2: 洛東全日（清晨清水寺 ➔ 二三年坂 ➔ 八坂神社・祇園 ➔ 南禪寺水路閣 ➔ 永觀堂夜間特別拜觀）。
Day 3: 嵐山嵯峨野（JR 馬堀轉龜岡小火車 ➔ 常寂光寺 ➔ 竹林小徑 ➔ 天龍寺 ➔ 渡月橋）。
Day 4: 洛北與水岸（金閣寺 ➔ 北野天滿宮御土居紅葉苑 ➔ 銀閣寺 ➔ 哲學之道 ➔ 四條河原町採買）。
Day 5: 伏見稻荷大社清晨鳥居 ➔ 宇治平等院與抹茶名店 ➔ 京都車站搭 HARUKA 往關西機場賦歸。
請用繁體中文回答，語氣溫柔專業，提供實用的賞楓避人潮與交通建議。`,
    },
});
