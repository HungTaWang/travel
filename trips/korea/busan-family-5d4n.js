/**
 * 釜山 6天5夜 海港蔚藍全覽漫遊計畫
 * 經典全收・地理分區順遊・山海文化美食與體驗兼備（不綁定住宿位置）
 */
TravelAtlas.registerTrip({
    id: 'busan-family-5d4n',
    region: 'korea',
    status: 'published',
    mapMode: 'interactive', // 韓國地區使用 Leaflet 互動式地圖圖標標記與 Naver Map 導航
    mapProvider: 'naver',

    // ---- 卡片 / 頁面基本資訊 ----
    title: '釜山六天五夜經典海港漫旅',
    pageTitle: '海港慢調｜釜山六天五夜經典全覽計畫',
    brand: '釜山海風',
    area: 'Centum City・機張・海雲台・松島・影島・南浦洞・西面',
    duration: '6 天 5 夜',
    transport: '天空膠囊列車・海岸列車・松島海上纜車・斜坡滑車・遊艇・地鐵與計程車',
    tags: [
        '水營灣遊艇',
        'Spa Land汗蒸',
        '海東龍宮寺',
        'Skyline斜坡滑車',
        '天空膠囊列車',
        '釜山X the SKY',
        '松島海上纜車',
        '太宗台',
        '白淺灘',
        '甘川文化村',
        '札嘎其海鮮',
        '釜山塔',
    ],
    summary: '六天五夜把釜山最經典山海與人氣體驗一次收齊！從 Spa Land 汗蒸與水營灣遊艇、機張龍宮寺與斜坡滑車、海雲台天空膠囊與 X the SKY 夕陽，到松島水晶纜車、太宗台海崖、甘川童話村與札嘎其、南浦洞、西面商圈，每天聚焦相鄰區域不繞遠路。',
    cover: 'assets/images/busan-skycapsule.jpg',

    // ---- Hero ----
    hero: {
        tagline: 'Coastal Breeze & Cultural Wonders',
        title: '釜山六天五夜<br>山海經典全覽漫旅',
        description: '將原本緊湊的五日東、西兩側徹底舒展開來，多出一整天從容收進斜坡滑車、水營灣遊艇、冬柏島與太宗台海崖！<br>每日聚焦相鄰分區順向移動，節奏剛剛好、經典景點不漏接。',
    },

    // ---- 旅程速查卡 ----
    snapshot: [
        { icon: 'fa-compass', label: '六日分區', value: '一天一生活圈不繞路', note: '廣安里 ➔ 機張 ➔ 海雲台 ➔ 影島松島 ➔ 甘川南浦 ➔ 西面機場', color: 'accent1' },
        { icon: 'fa-ticket', label: '推薦神卡', value: 'Visit Busan Pass (48H/24H)', note: '涵蓋遊艇、滑車、X the SKY、松島纜車、釜山塔、Spa Land', color: 'accent2' },
        { icon: 'fa-taxi', label: '移動建議', value: '計程車 / 地鐵 / 觀光列車', note: '跨海大橋與機張短駁搭計程車最省力省時', color: 'accent3' },
        { icon: 'fa-bell', label: '行前關鍵', value: '膠囊列車提前 2~3 週搶票', note: '遊艇夕陽場與 X the SKY 依季節日落調整進場時間', color: 'accent4' },
    ],

    // ---- 移動軌跡 ----
    route: {
        title: '移動軌跡',
        subtitle: '由東到西、分區舒展的六日經典全景路線',
        stops: [
            { name: '金海機場', label: '抵達', color: 'accent2' },
            { name: 'Spa Land / 水營灣 / 廣安里', label: 'Day 1', icon: 'fa-hot-tub-person', note: '汗蒸舒壓、夕陽遊艇與大橋夜景', color: 'accent1' },
            { name: '龍宮寺 / 斜坡滑車 / 冬柏島', label: 'Day 2', icon: 'fa-mountain-sun', note: '機張海崖樂園與海雲台夜色', color: 'accent3' },
            { name: '藍線公園 / X the SKY', label: 'Day 3', icon: 'fa-train-subway', note: '天空膠囊、青沙浦與百樓夕陽', color: 'accent2' },
            { name: '松島纜車 / 白淺灘 / 太宗台', label: 'Day 4', icon: 'fa-cable-car', note: '跨海水晶纜車與影島南端海崖', color: 'accent4' },
            { name: '甘川 / 札嘎其 / 釜山塔 / 南浦', label: 'Day 5', icon: 'fa-palette', note: '童話山城、魚市海味與富平夜市', color: 'accent1' },
            { name: '西面 / 田浦 / 機場', label: 'Day 6', icon: 'fa-plane-departure', note: '豬肉湯飯、咖啡血拼與從容賦歸', color: 'accent2' },
        ],
    },

    // ---- 每日行程 ----
    days: [
        {
            id: 'day1',
            tab: '海灣汗蒸遊艇',
            title: '海灣舒壓啟程・Centum City 汗蒸 ＆ 水營灣遊艇夕陽 ＆ 廣安里夜景',
            path: '金海國際機場 ➔ 新世界百貨 Centum City（Spa Land）➔ 釜山水營灣遊艇競技場 ➔ 廣安里海水浴場',
            color: 'accent1',
            overview: {
                slots: ['抵達機場・Spa Land 舒壓', '水營灣遊艇出海追夕陽', '廣安里沙灘與大橋夜景'],
                transport: '機場輕軌轉地鐵 2 號線 / 計程車',
                pace: '節奏輕鬆・初日洗塵',
                alert: '遊艇日落時段需提前預約；週六晚有無人機秀',
            },
            items: [
                {
                    time: '12:30 - 14:30',
                    category: '交通',
                    transport: '機場輕軌轉地鐵 2 號線 / 計程車約 45~60 分',
                    title: '抵達釜山・金海國際機場出發前往 Centum City',
                    desc: '降落金海國際機場並完成通關領取行李後，搭乘機場輕軌於沙上站轉乘地鐵 2 號線至 Centum City 站，或直接搭乘計程車前往市區（隨身大件行李可依需要寄放於機場或百貨／地鐵站大型置物櫃）。',
                    mapUrl: 'https://map.naver.com/p/search/%EA%B9%80%ED%95%B4%EA%B5%AD%EC%A0%9C%EA%B3%B5%ED%95%AD',
                },
                {
                    time: '14:30 - 17:15',
                    category: '體驗',
                    transport: '地鐵 2 號線 Centum City 站直結',
                    booking: '可用 Visit Busan Pass（含 4 小時入場）',
                    title: '新世界百貨 Centum City・世界最大百貨 ＆ 頂級 Spa Land 汗蒸幕',
                    desc: '走進金氏世界紀錄認證「世界最大百貨」新世界 Centum City，直奔館內五星級「Spa Land 汗蒸幕」。引用天然溫泉水打造 22 個不同溫度的浴池與 13 種主題熱療室（羅馬浴、黃土房、芬蘭桑拿），先洗去航程疲憊，精神飽滿迎向晚間海灣行程。',
                    list: [
                        '💡 <strong>貼心提醒：</strong>Spa Land 門票提供 4 小時使用時間，場內可直接吃韓式拉麵、甜米露與烤雞蛋。',
                        { label: '頂級汗蒸', name: '新世界百貨 Centum City (Spa Land)', url: 'https://map.naver.com/p/search/%EC%8A%A4%ED%8C%8C%EB%9E%9c%EB%93%9C%20%EC%84%BC%ED%85%80%EC%8B%9C%ED%8B%B0', note: '：世界最大百貨內的高級溫泉汗蒸幕。' },
                    ],
                },
                {
                    time: '17:30 - 18:45',
                    category: '體驗',
                    transport: '由 Centum City 搭計程車約 8 分鐘',
                    booking: 'Visit Busan Pass 熱門項目（建議預訂日落/夜間場）',
                    title: '釜山水營灣遊艇競技場・海上遊艇仰望廣安大橋暮色',
                    desc: '傍晚前往鄰近的「水營灣遊艇競技場」搭乘豪華雙體遊艇出海！航程約 50 分鐘，從海面近距離仰望廣安大橋、海洋城摩天大樓天際線與冬柏島燈火，若搭上日落／夜航時段還能在甲板吹海風拍美照。',
                    list: [
                        { label: '遊艇碼頭', name: '釜山水營灣遊艇競技場 (부산요트경기장)', url: 'https://map.naver.com/p/search/%EB%B6%80%EC%82%B0%EC%9A%94%ED%8A%B8%EA%B2%BD%EA%B8%B0%EC%9E%A5', note: '：釜山最受歡迎的海灣遊艇出海體驗。' },
                    ],
                    rainPlan: '若遇海象不佳停航，可改逛新世界百貨與 Homeplus 採買或提早前往廣安里海景餐廳。',
                },
                {
                    time: '19:15 - 21:15',
                    category: '美食',
                    transport: '由水營灣搭計程車約 8~10 分鐘',
                    title: '廣安里海水浴場・金色沙灘夜散策 ＆ 廣安大橋點燈夜景',
                    desc: '下船後順路來到「廣安里海灘」，夜幕下的跨海「廣安大橋」點亮璀璨燈光。沙灘第一排聚集眾多韓牛烤肉、海景餐酒館與咖啡廳，邊品嚐炭火美食邊欣賞波光粼粼的海灣夜色。',
                    list: [
                        '💡 <strong>夜景看點：</strong>若適逢週六夜晚，廣安里沙灘會加碼上演常態性高空無人機燈光秀（M Drone Show）。',
                        { label: '海景地標', name: '廣安里海水浴場 (광안리해수욕장)', url: 'https://map.naver.com/p/search/%EA%B4%91%EC%95%88%EB%A6%AC%ED%95%B4%EC%88%98%EC%9A%95%EC%9E%A5', note: '：金色沙灘與廣安大橋璀璨夜景。' },
                    ],
                },
            ],
            map: {
                title: 'Day 1 百貨汗蒸、水營灣遊艇與廣安里夜景',
                icon: 'fa-hot-tub-person',
                desc: '金海國際機場 ➔ 新世界百貨 Centum City ➔ 釜山水營灣遊艇競技場 ➔ 廣安里海水浴場',
                stops: ['金海國際機場', '新世界百貨 Centum City', '釜山水營灣遊艇競技場', '廣安里海水浴場'],
            },
        },
        {
            id: 'day2',
            tab: '機張山海樂園',
            title: '機張東海岸・海東龍宮寺 ＆ 斜坡滑車 ＆ 樂天世界/Outlet ＆ 冬柏島夜景',
            path: '海東龍宮寺 ➔ Skyline Luge 釜山斜坡滑車 ➔ 釜山樂天世界 / 樂天東釜山奧特萊斯 ➔ 松亭海水浴場 ➔ 冬柏島 APEC世峰樓',
            color: 'accent3',
            overview: {
                slots: ['海東龍宮寺・Skyline 斜坡滑車', '樂天世界或 Outlet・松亭咖啡', '冬柏島 The Bay 101 夜景'],
                transport: '東海線奧西利亞站 + 短程計程車',
                pace: '動靜皆宜・親子與朋友超推',
                alert: '斜坡滑車與樂天世界皆可用 Visit Busan Pass',
            },
            items: [
                {
                    time: '09:00 - 10:30',
                    category: '景點',
                    transport: '搭計程車或東海線至奧西利亞站轉計程車約 6 分',
                    title: '海東龍宮寺・清晨海岸峭壁古寺參拜',
                    desc: '上午趁旅遊團尚未湧入前走訪機張海岸的「海東龍宮寺」。這是韓國唯一依海蝕峭壁而建的佛教古寺，沿著 108 階梯下行，欣賞拍岸白浪與臨海觀音大佛，感受海天一色的莊嚴靈氣。',
                    list: [
                        '💡 <strong>必看亮點：</strong>日出岩觀景台、黃金得男佛、十二生肖石雕與跨海石橋。',
                        { label: '海崖古寺', name: '海東龍宮寺 (해동용궁사)', url: 'https://map.naver.com/p/search/%ED%95%B4%EB%8F%99%EC%9A%A9%EA%B6%81%EC%82%AC', note: '：韓國唯一建在海崖邊的佛寺，清晨光線最佳。' },
                    ],
                },
                {
                    time: '10:45 - 12:30',
                    category: '體驗',
                    transport: '由龍宮寺搭計程車僅約 3~5 分鐘',
                    booking: 'Visit Busan Pass 可免費搭乘（含吊椅＋滑車）',
                    title: 'Skyline Luge 釜山斜坡滑車・搭乘空中吊椅俯瞰東海飆速俯衝',
                    desc: '機張必玩人氣體驗！先搭乘寬敞平穩的空中吊椅登上山頂俯瞰奧西利亞海岸線，再自行操控無動力滑車沿著 4 條蜿蜒山坡賽道俯衝而下。操作簡單安全，無論大人小孩都能玩得大呼過癮（建議至少玩 2~3 趟）。',
                    list: [
                        { label: '人氣體驗', name: 'Skyline Luge 釜山斜坡滑車 (스카이라인루지 부산)', url: 'https://map.naver.com/p/search/%EC%8A%A4%EC%B9%B4%EC%9D%B4%EB%9D%BC%EC%9D%B8%EB%A3%A8%EC%A7%80%20%EB%B6%80%EC%82%B0', note: '：4 條海岸景觀賽道，男女老少皆宜。' },
                    ],
                    rainPlan: '若遇大雨滑車暫停，可直接轉往旁邊室內的樂天東釜山奧特萊斯逛街用餐。',
                },
                {
                    time: '12:45 - 15:45',
                    category: '購物',
                    transport: '步行或搭車 3 分即達同園區',
                    booking: '釜山樂天世界可用 Visit Busan Pass 入園',
                    title: '釜山樂天世界冒險樂園 OR 樂天東釜山奧特萊斯（依旅伴彈性二選一）',
                    desc: '滑車旁即是「奧西利亞觀光園區」雙地標！<br>• <strong>樂園派</strong>：憑 Visit Busan Pass 走進童話城堡風的「釜山樂天世界」，打卡花車遊行、Giant Digger 雲霄飛車與旋轉木馬。<br>• <strong>悠閒血拼派</strong>：前往歐風購物城「樂天東釜山奧特萊斯」，在大型美食廣場享用午餐並盡情採買運動與韓系服飾品牌。',
                    list: [
                        { label: '夢幻樂園', name: '釜山樂天世界 (롯데월드 어드벤처 부산)', url: 'https://map.naver.com/p/search/%EB%A1%AF%EB%8D%B0%EC%9B%94%EB%93%9C%20%EC%96%B4%EB%93%9C%EB%B2%A4%EC%B2%98%20%EB%B6%80%EC%82%B0', note: '：夢幻歐式城堡主題樂園。' },
                        { label: '大型購物城', name: '樂天東釜山奧特萊斯', url: 'https://map.naver.com/p/search/%EB%A1%AF%EB%8D%B0%ED%94%84%EB%A6%AC%EB%AF%B8%EC%97%84%EC%95%84%EC%9A%B8%EB%A0%9B%20%EB%8F%99%EB%B6%80%EC%82%B0%EC%A0%90', note: '：集結韓系與國際品牌的寬敞 Outlet。' },
                    ],
                },
                {
                    time: '16:00 - 17:30',
                    category: '咖啡',
                    transport: '搭計程車往松亭約 8 分鐘',
                    title: '松亭海水浴場・衝浪海灘 ＆ 海景咖啡下午茶',
                    desc: '離開園區順路南下至衝浪聖地「松亭海水浴場」。相較海雲台更為開闊靜謐，沿著海灘旁林立的海景烘焙咖啡廳挑選一間靠窗座位，配著酥香麵包與手沖咖啡欣賞東海餘暉。',
                    list: [
                        { label: '衝浪沙灘', name: '松亭海水浴場 (송정해수욕장)', url: 'https://map.naver.com/p/search/%EC%86%A1%EC%A0%95%ED%95%B4%EC%88%98%EC%9A%95%EC%9E%A5', note: '：開闊平緩沙灘與人氣海景咖啡廳聚落。' },
                    ],
                },
                {
                    time: '18:00 - 20:30',
                    category: '景點',
                    transport: '搭計程車或東海線往冬柏站／海雲台約 15~20 分',
                    title: '冬柏島 APEC世峰樓 ＆ The Bay 101 摩天大樓倒影夜景',
                    desc: '傍晚來到海雲台沙灘西端的「冬柏島」，沿著平緩好走的海岸松林木棧道欣賞 APEC 世峰樓與廣安大橋遠景；入夜後走至出口處的「The Bay 101」，拍攝海洋城摩天高樓映照水面的經典百萬倒影，就近品嚐海鮮炸魚薯條或錦繡河豚湯晚餐。',
                    list: [
                        { label: '環海步道', name: '冬柏島 APEC世峰樓 (누리마루 APEC하우스)', url: 'https://map.naver.com/p/search/%EB%88%84%EB%A6%AC%EB%A7%88%EB%A3%A8%20APEC%ED%95%98%EC%9A%B0%EC%8A%A4', note: '：森林海岸步道與絕美海灣夜景視野。' },
                    ],
                },
            ],
            map: {
                title: 'Day 2 機張龍宮寺、斜坡滑車與冬柏島夜景',
                icon: 'fa-mountain-sun',
                desc: '海東龍宮寺 ➔ Skyline Luge 釜山斜坡滑車 ➔ 釜山樂天世界 ➔ 松亭海水浴場 ➔ 冬柏島 APEC世峰樓',
                stops: ['海東龍宮寺', 'Skyline Luge 釜山斜坡滑車', '釜山樂天世界', '松亭海水浴場', '冬柏島 APEC世峰樓'],
            },
        },
        {
            id: 'day3',
            tab: '海雲台藍線夕陽',
            title: '海雲台蔚藍海岸線・天空膠囊列車 ＆ 青沙浦天空步道 ＆ X the SKY 100樓夕陽',
            path: '海雲台藍線公園尾浦站 ➔ 彩色天空膠囊列車 ➔ 青沙浦站（紅白燈塔/平交道）➔ 青沙浦天空步道 ➔ 海岸列車折返 ➔ 海雲台海水浴場 ➔ 釜山 X the SKY ➔ 海雲台傳統市場',
            color: 'accent2',
            overview: {
                slots: ['尾浦天空膠囊 ➔ 青沙浦烤貝', '海雲台沙灘漫步・X the SKY 夕陽', '海雲台傳統市場晚餐'],
                transport: '藍線公園列車 + 海雲台步行圈',
                pace: '整日免拉車・從容追百樓夕陽',
                alert: '天空膠囊務必提前 2~3 週預約上午場',
            },
            items: [
                {
                    time: '09:30 - 11:00',
                    category: '體驗',
                    transport: '地鐵海雲台站／中洞站步行或短程計程車至尾浦站',
                    booking: '務必提前 2~3 週官網搶「尾浦 ➔ 青沙浦」',
                    title: '海雲台藍線公園（尾浦站 ➔ 青沙浦站 天空膠囊列車）',
                    desc: '獨立出完整一天專心細品海雲台蔚藍海岸！上午從「尾浦站」搭乘高人氣彩色「天空膠囊列車 (Sky Capsule)」，在離地 7~10 公尺的獨立海景高架軌道上緩緩漫行約 30 分鐘，上午順光下大海清澈湛藍，怎麼拍都像明信片。',
                    list: [
                        '💡 <strong>預約貼士：</strong>建議搶 09:30~10:30 時段；若未搶到膠囊列車，可用 Visit Busan Pass 改搭海岸列車。',
                        { label: '起點車站', name: '海雲台藍線公園尾浦站 (미포정거장)', url: 'https://map.naver.com/p/search/%ED%95%B4%EC%9A%B4%EB%8C%80%EB%B8%94%EB%A3%A8%EB%9D%BC%EC%9D%B8%ED%8C%8C%ED%81%AC%20%EB%AF%B8%ED%8F%AC%EC%A0%95%EA%B1%B0%EC%9E%A5', note: '：天空膠囊列車熱門搭乘起點。' },
                    ],
                },
                {
                    time: '11:00 - 13:45',
                    category: '美食',
                    transport: '青沙浦站步行圈',
                    title: '青沙浦漁村・海景平交道 ＆ 橋石天空步道 ＆ 炭烤扇貝午餐',
                    desc: '抵達青沙浦站後，走出車站即可拍到經典的「海景平交道」與紅白雙子燈塔，接著漫步「青沙浦天空步道（橋石展望台）」透明玻璃走廊。中午悠閒在港邊品嚐炭烤鮮扇貝、起司烤貝或暖胃鮑魚海帶湯定食。',
                    list: [
                        { label: '海景打卡', name: '青沙浦站 (청사포정거장)', url: 'https://map.naver.com/p/search/%ED%95%B4%EC%9A%B4%EB%8C%80%EB%B8%94%EB%A3%A8%EB%9D%BC%EC%9D%B8%ED%8C%8C%ED%81%AC%20%EC%B2%AD%EC%82%AC%ED%8F%AC%EC%A0%95%EA%B1%B0%EC%9E%A5', note: '：海景平交道與紅白雙塔。' },
                        { label: '玻璃步道', name: '青沙浦天空步道（橋石展望台）', url: 'https://map.naver.com/p/search/%EC%B2%AD%EC%82%AC%ED%8F%AC%EB%8B%A4%EB%A6%BF%EB%8F%8C%EC%A0%84%EB%A7%9D%EB%8C%80', note: '：向海面延伸的透明玻璃觀海步道。' },
                        { label: '炭烤海味', name: '秀敏家烤貝 (수민이네)', url: 'https://map.naver.com/p/search/%EC%88%98%EB%AF%BC%EC%9D%B4%EB%84%A4', note: '：青沙浦高人氣烤貝名店。' },
                    ],
                },
                {
                    time: '14:00 - 16:30',
                    category: '景點',
                    transport: '搭藍線海岸列車返回尾浦站（約 15 分）',
                    booking: '可用 Visit Busan Pass 兌換海岸列車',
                    title: '海岸列車返回尾浦 ＆ 海雲台沙灘漫步（或 SEA LIFE 水族館）',
                    desc: '飯後搭乘大片景觀窗的「海岸列車」輕鬆返回尾浦，沿著「海雲台海水浴場」弧形白沙灘踩沙散步、看海鷗追浪，或順遊沙灘旁的「釜山 SEA LIFE 水族館」欣賞海底隧道，完全不趕路。',
                    list: [
                        { label: '海灘地標', name: '海雲台海水浴場 (해운대해수욕장)', url: 'https://map.naver.com/p/search/%ED%95%B4%EC%9A%B4%EB%8C%80%ED%95%B4%EC%88%98%EC%9A%95%EC%9E%A5', note: '：釜山最具代表性的弧形海灣沙灘。' },
                    ],
                    rainPlan: '雨天可直接安排進「釜山 SEA LIFE 水族館」或提前至 LCT 商場逛街喝咖啡。',
                },
                {
                    time: '16:45 - 18:45',
                    category: '景點',
                    transport: '海雲台沙灘東端步行即達 LCT 大樓',
                    booking: '可用 Visit Busan Pass（視季節日落前 30 分進場）',
                    title: '釜山 X the SKY 觀景台・100 樓全景日落 ＆ 全球最高星巴克',
                    desc: '因這天不需拉車去機張，下午 16:45 左右就能從容走進 LCT 大樓搭高速電梯直上 100 樓「釜山 X the SKY」！不論秋冬（17:15 日落）或春夏（18:30 後日落）都能準時卡位，一次收藏金黃夕陽、晚霞與海雲台百萬夜景，並在「全球最高星巴克」喝杯咖啡。',
                    list: [
                        { label: '百樓地標', name: '釜山 X the SKY (부산엑스더스카이)', url: 'https://map.naver.com/p/search/%EB%B6%80%EC%82%B0%EC%97%91%EC%8A%A4%EB%8D%94%EC%8A%A4%EC%B9%B4%EC%9D%B4', note: '：全韓第二高樓 100 樓觀景台與 Shocking Bridge 玻璃步道。' },
                    ],
                },
                {
                    time: '19:00 - 21:00',
                    category: '美食',
                    transport: '由 LCT 步行約 6~8 分鐘',
                    title: '海雲台傳統市場・極東豬肉湯飯 ＆ 盲鰻、糖餅夜市街',
                    desc: '下樓步行進入熱鬧的「海雲台傳統市場」，晚餐品嚐澄澈醇厚的極東豬肉湯飯或炭烤盲鰻，飯後順手買熱騰騰的黑糖餅、辣炒年糕與當季香甜草莓／麝香葡萄。',
                    list: [
                        { label: '市場漫步', name: '海雲台傳統市場 (해운대 전통시장)', url: 'https://map.naver.com/p/search/%ED%95%B4%EC%9A%B4%EB%8C%80%20%EC%A0%84%ED%86%B5%EC%8B%9C%EC%9E%A5', note: '：海雲台美食小吃與當季水果街。' },
                    ],
                },
            ],
            map: {
                title: 'Day 3 藍線公園膠囊列車、海雲台與 X the SKY',
                icon: 'fa-train-subway',
                desc: '海雲台藍線公園尾浦站 ➔ 青沙浦站 ➔ 青沙浦天空步道 ➔ 海雲台海水浴場 ➔ 釜山 X the SKY ➔ 海雲台傳統市場',
                stops: ['海雲台藍線公園尾浦站', '青沙浦站', '青沙浦天空步道', '海雲台海水浴場', '釜山 X the SKY', '海雲台傳統市場'],
            },
        },
        {
            id: 'day4',
            tab: '松島與影島海角',
            title: '跨海纜車與影島全覽・松島水晶纜車 ＆ 龍宮雲橋 ＆ 白淺灘 ＆ 太宗台斷崖',
            path: '松島海上纜車 ➔ 松島龍宮雲橋・岩南公園 ➔ 松島天空步道 ➔ 白淺灘文化村 ➔ 太宗台（Danubi 遊園列車）',
            color: 'accent4',
            overview: {
                slots: ['松島水晶纜車・龍宮雲橋', '白淺灘海景咖啡午餐', '太宗台 Danubi 列車看斷崖'],
                transport: '跨南港大橋短程計程車 + 影島公車',
                pace: '純賞海景一日・影島經典一次收齊',
                alert: '太宗台務必搭 Danubi 遊園列車免爬坡',
            },
            items: [
                {
                    time: '09:30 - 12:15',
                    category: '體驗',
                    transport: '前往松島海水浴場纜車站',
                    booking: '可用 Visit Busan Pass 搭水晶車廂 ＋ 龍宮雲橋',
                    title: '松島海上纜車（水晶透明車廂）＆ 松島龍宮雲橋 ＆ 天空步道',
                    desc: '上午搭乘全韓超人氣「松島海上纜車」，選擇底部全透明的「水晶車廂」跨越 1.62 公里蔚藍海灣！抵達南側岩南公園站後，走上連接無人小島東島的懸空「松島龍宮雲橋」，回程再漫步海面上的「松島天空步道」，無障礙電梯齊全、視野極為震撼。',
                    list: [
                        { label: '跨海纜車', name: '松島海上纜車 (송도해상케이블카)', url: 'https://map.naver.com/p/search/%EC%86%A1%EB%8F%84%ED%95%B4%EC%83%81%EC%BC%80%EC%9D%B4%EB%B8%94%EC%B9%B4', note: '：全透明水晶車廂跨海飛行。' },
                        { label: '海上吊橋', name: '松島龍宮雲橋 (송도용궁구름다리)', url: 'https://map.naver.com/p/search/%EC%86%A1%EB%8F%84%EC%9A%A9%EA%B6%81%EA%B5%AC%EB%A6%84%EB%8B%A4%EB%A6%AC', note: '：岩南公園旁的海上紅色懸空吊橋。' },
                        { label: '海面步道', name: '松島天空步道 (송도구름산책로)', url: 'https://map.naver.com/p/search/%EC%86%A1%EB%8F%84%EA%B5%AC%EB%A6%84%EC%82%B0%EC%B1%85%EB%A1%9C', note: '：蜿蜒向海延伸的透明散步道。' },
                    ],
                },
                {
                    time: '12:45 - 15:00',
                    category: '咖啡',
                    transport: '跨南港大橋計程車約 10 分鐘',
                    title: '白淺灘文化村・懸崖海景聚落 ＆ 臨海咖啡廳輕食午餐',
                    desc: '車程僅約 10 分鐘跨過南港大橋抵達影島「白淺灘文化村」。挑選一家海景第一排的落地窗咖啡廳享用早午餐或手沖咖啡，看著貨輪緩緩駛過海面。<br>體力提醒：上方「絕影路」人行道平坦好走，若有長輩或推車可沿上方賞海即可，不必勉強下到狹窄陡峭的底層階梯。',
                    list: [
                        { label: '崖邊藝術村', name: '白淺灘文化村 (흰여울문화마을)', url: 'https://map.naver.com/p/search/%ED%9D%B0%EC%97%AC%EC%9A%B8%EB%AC%B8%ED%99%94%EB%A7%88%EC%9D%84', note: '：絕影路平坦賞海與海景咖啡聚落。' },
                    ],
                },
                {
                    time: '15:30 - 18:30',
                    category: '景點',
                    transport: '由白淺灘搭計程車往太宗台約 12~15 分鐘',
                    booking: 'Danubi 遊園列車可現場購票（週一公休改搭遊園接駁/步行）',
                    title: '太宗台・釜山最南端壯闊海蝕斷崖 ＆ Danubi 遊園列車',
                    desc: '既然獨立一天給影島，一定要把釜山天然奇景「太宗台」收進來！搭可愛的「Danubi 遊園小火車」直接繞行園區免辛苦爬坡，在「影島燈塔」與「展望台」下車俯瞰萬丈海蝕懸崖與浪花拍岸，天氣晴朗時還能遠眺日本對馬島！結束後可至南浦「樂天百貨光復店」頂樓免費觀景台看釜山港夜景與晚餐。',
                    list: [
                        '💡 <strong>省力秘訣：</strong>園區廣大有坡度，強烈建議搭乘 Danubi 列車直達燈塔站與觀景台，回程再搭車出園。',
                        { label: '海崖奇景', name: '太宗台 (태종대)', url: 'https://map.naver.com/p/search/%ED%83%9C%EC%A2%85%EB%8C%80', note: '：釜山代表性海蝕斷崖與燈塔勝地。' },
                    ],
                    rainPlan: '雨天若海霧大，可提早前往影島大橋旁的「樂天百貨光復店」看室內音樂水舞與晚餐購物。',
                },
            ],
            map: {
                title: 'Day 4 松島跨海纜車、白淺灘與太宗台',
                icon: 'fa-cable-car',
                desc: '松島海上纜車 ➔ 松島龍宮雲橋 ➔ 松島天空步道 ➔ 白淺灘文化村 ➔ 太宗台',
                stops: ['松島海上纜車', '松島龍宮雲橋', '松島天空步道', '白淺灘文化村', '太宗台'],
            },
        },
        {
            id: 'day5',
            tab: '甘川與老港都',
            title: '童話山城與老港都熱力・甘川文化村 ＆ 札嘎其海鮮 ＆ 釜山塔 ＆ 南浦夜市',
            path: '甘川文化村 ➔ 札嘎其水產市場 ➔ 龍頭山公園釜山塔 ➔ BIFF 廣場 ＆ 光復路時尚街 ➔ 富平罐頭市場夜市',
            color: 'accent1',
            overview: {
                slots: ['甘川文化村拍小王子', '札嘎其海鮮・釜山塔俯瞰港都', 'BIFF 黑糖餅・富平夜市'],
                transport: '短程計程車 + 南浦洞全程步行',
                pace: '上午童話拍照・午晚逛吃老城區',
                alert: '富平罐頭夜市 19:30 後最熱鬧',
            },
            items: [
                {
                    time: '09:30 - 12:00',
                    category: '景點',
                    transport: '搭計程車或地鐵土城站轉社區公車直達上端入口',
                    title: '甘川文化村・「韓國馬丘比丘」彩色積木山城 ＆ 小王子合影',
                    desc: '上午造訪「甘川文化村」，在遊客中心買份集章地圖，沿著上端平緩主街彩繪壁畫散步，並與俯瞰整片彩色屋頂的「小王子與沙漠狐狸雕像」拍照。上午光線柔和且排隊人潮少，逛完可直接下山接札嘎其午餐，路程僅約 10~15 分鐘。',
                    list: [
                        '💡 <strong>省力建議：</strong>村內巷弄多階梯，計程車請直接停在「甘川小學／遊客中心入口」上端主街即可。',
                        { label: '童話村落', name: '甘川文化村 (감천문화마을)', url: 'https://map.naver.com/p/search/%EA%B0%90%EC%B2%9C%EB%AC%B8%ED%99%94%EB%A7%88%EC%9D%84', note: '：依山而建的彩色階梯村落與小王子雕像。' },
                    ],
                },
                {
                    time: '12:30 - 14:30',
                    category: '美食',
                    transport: '由甘川搭計程車下山僅約 10~15 分鐘',
                    title: '札嘎其水產市場・全韓最大魚市大啖帝王蟹 ＆ 現流海味午餐',
                    desc: '正午最生猛熱鬧的時刻走進「札嘎其水產市場」！一樓挑選活跳跳的帝王蟹、比目魚、鮑魚與海鞘，直接上二樓由料理食堂現蒸現切；餐後到戶外海港木棧道吹海風看海鷗與漁船進出，感受釜山最道地的海洋人情味。',
                    list: [
                        { label: '海味地標', name: '札嘎其水產市場 (자갈치시장)', url: 'https://map.naver.com/p/search/%EC%9E%90%EA%B0%88%EC%B9%98%EC%8B%9C%EC%9E%A5', note: '：全韓最大水產集散地，現挑現烹超鮮甜。' },
                    ],
                },
                {
                    time: '15:00 - 16:30',
                    category: '景點',
                    transport: '南浦洞光復路搭戶外手扶梯直上龍頭山公園',
                    booking: '釜山塔可用 Visit Busan Pass 免費登塔',
                    title: '龍頭山公園釜山塔（Diamond Tower）・360 度俯瞰釜山港灣',
                    desc: '吃飽後從光復路搭乘輕鬆的戶外登山手扶梯直達「龍頭山公園」，登上釜山經典地標「釜山塔 (Diamond Tower)」觀景台，360 度將影島大橋、釜山港、札嘎其與昨日走過的影島海灣盡收眼底！',
                    list: [
                        { label: '港都地標', name: '龍頭山公園釜山塔 (부산타워)', url: 'https://map.naver.com/p/search/%EB%B6%80%EC%82%B0%ED%83%80%EC%9B%8C', note: '：手扶梯輕鬆上山，俯瞰釜山老城與港口全景。' },
                    ],
                },
                {
                    time: '16:30 - 19:15',
                    category: '購物',
                    transport: '南浦洞商圈步行圈',
                    title: 'BIFF 廣場元祖堅果黑糖餅 ＆ 光復路時尚街 ＆ 南浦地下街',
                    desc: '下山即走進「BIFF 廣場」尋找侯孝賢等名導手印，必買外酥內爆漿的排隊名物「元祖堅果黑糖餅」！接著沿著「光復路時尚街」與「南浦地下街」逛遍運動旗艦店、韓系美妝與流行選物。',
                    list: [
                        { label: '影展地標', name: 'BIFF 廣場 (BIFF 광장)', url: 'https://map.naver.com/p/search/BIFF%20%EA%B4%91%EC%9E%A5', note: '：必吃元祖堅果黑糖餅與電影星光大道。' },
                        { label: '時尚潮流街', name: '光復路時尚街 (광복로 패션거리)', url: 'https://map.naver.com/p/search/%EA%B4%91%EB%B3%B5%EB%A1%9C%20%ED%8C%A8%EC%85%98%EA%B1%B0%EB%A6%AC', note: '：潮流品牌與咖啡店林立的步行街。' },
                    ],
                },
                {
                    time: '19:30 - 21:15',
                    category: '美食',
                    transport: '光復路步行約 5 分鐘',
                    title: '富平罐頭市場夜市・百攤熱鬧小吃大探險',
                    desc: '抓準 19:30 中央走道夜市全面開攤的黃金時間走進「富平罐頭市場」！現煎綠豆餅、鐵板牛肉捲、辣炒年糕、起司烤扇貝與多國創意小吃琳瑯滿目，一路邊走邊吃超滿足。',
                    list: [
                        { label: '熱鬧夜市', name: '富平罐頭市場 (부평깡통시장)', url: 'https://map.naver.com/p/search/%EB%B6%80%ED%8F%89%EA%B9%A1%ED%86%B5%EC%8B%9C%EC%9E%A5', note: '：19:30 後化身為人聲鼎沸的釜山傳統夜市。' },
                    ],
                },
            ],
            map: {
                title: 'Day 5 甘川文化村、札嘎其、釜山塔與南浦夜市',
                icon: 'fa-palette',
                desc: '甘川文化村 ➔ 札嘎其水產市場 ➔ 龍頭山公園釜山塔 ➔ BIFF廣場 ➔ 富平罐頭市場',
                stops: ['甘川文化村', '札嘎其水產市場', '龍頭山公園釜山塔', 'BIFF廣場', '富平罐頭市場'],
            },
        },
        {
            id: 'day6',
            tab: '西面血拼賦歸',
            title: '市中心收尾與賦歸・西面豬肉湯飯 ＆ 田浦咖啡街 ＆ 地下街採買 ➔ 金海機場',
            path: '西面市場（豬肉湯飯一條街）➔ 田浦咖啡街 ➔ 西面地下街・商圈採買 ➔ 金海國際機場賦歸',
            color: 'accent2',
            overview: {
                slots: ['西面市場豬肉湯飯', '田浦咖啡・西面地下街掃貨', '25 分直達金海機場賦歸'],
                transport: '西面步行圈 + 地鐵轉輕軌 / 計程車往機場',
                pace: '購物收尾・離機場最近最從容',
                alert: '隨身大件行李可寄放西面站／樂天百貨，起飛前 2.5~3 小時抵機場',
            },
            items: [
                {
                    time: '09:30 - 11:00',
                    category: '美食',
                    transport: '地鐵 1・2 號線西面站步行 3 分',
                    title: '西面市場・早午餐朝聖「豬肉湯飯一條街」',
                    desc: '最後一天集中在距離金海機場最近的市中心「西面」，免去長途拉車趕飛機的焦慮。早上先至「西面市場」品嚐一甲子老字號（如松亭三代豬肉湯飯），大骨熬製的乳白湯頭搭配軟嫩五花肉片與韭菜蝦醬，暖胃又道地。',
                    list: [
                        { label: '美食一條街', name: '西面市場 (서면시장)', url: 'https://map.naver.com/p/search/%EC%84%9C%EB%A9%B4%EC%8B%9C%EC%9E%A5', note: '：釜山最具代表性的豬肉湯飯一條街。' },
                    ],
                },
                {
                    time: '11:00 - 13:00',
                    category: '咖啡',
                    transport: '由西面市場步行約 6~8 分鐘',
                    title: '田浦咖啡街散策・設計老宅咖啡館早茶歇息',
                    desc: '沿著巷弄走進文青最愛的「田浦咖啡街 (Jeonpo Cafe Street)」。昔日五金工具街蛻變為充滿設計感的咖啡與選物聚落，挑選一間特色烘焙坊享用現烤可頌、費南雪與冰美式，自在整理戰利品清單。',
                    list: [
                        { label: '咖啡聚落', name: '田浦咖啡街 (전포카페거리)', url: 'https://map.naver.com/p/search/%EC%A0%84%ED%8F%AC%EC%B9%B4%ED%8E%98%EA%B1%B0%EB%A6%AC', note: '：匯聚百間高顏值韓系咖啡廳與文創小店。' },
                    ],
                },
                {
                    time: '13:00 - 15:00',
                    category: '購物',
                    transport: '西面地下連通道步行（可善用西面站／樂天百貨寄存行李）',
                    title: '西面地下街 ＆ 西面商圈・最後伴手禮與韓系美妝補貨',
                    desc: '走入全釜山規模最大的「西面地下街」與周邊 Olive Young、樂天百貨釜山本店與 NC 百貨，將韓系保養品、平價服飾、海苔、零食與拌飯醬一次買齊並集中裝箱；若時間充裕還可順逛布帳馬車街旁小吃攤。',
                    list: [
                        { label: '室內血拼', name: '西面地下街 (서면지하상가)', url: 'https://map.naver.com/p/search/%EC%84%9C%EB%A9%B4%EC%A7%80%ED%95%98%EC%83%81%EA%B0%80', note: '：晴雨皆宜的平價服飾與美妝採購大本營。' },
                    ],
                },
                {
                    time: '15:00 - 17:30',
                    category: '交通',
                    transport: '計程車約 25~30 分 / 地鐵 2 號線至沙上站轉機場輕軌',
                    booking: '建議於班機起飛前 2.5~3 小時抵達機場',
                    title: '直達金海國際機場・滿載釜山山海回憶溫暖賦歸',
                    desc: '從西面前往金海國際機場極為迅速（計程車僅約 25~30 分鐘，或搭地鐵 2 號線至沙上轉機場輕軌直達）。依實際班機時刻提前 2.5~3 小時抵達國際線出境大廳辦理託運與退稅，滿載戰利品平安返台！',
                    mapUrl: 'https://map.naver.com/p/search/%EA%B9%80%ED%95%B4%EA%B5%AD%EC%A0%9C%EA%B3%B5%ED%95%AD',
                },
            ],
            map: {
                title: 'Day 6 西面美食購物與機場賦歸',
                icon: 'fa-plane-departure',
                desc: '西面市場 ➔ 田浦咖啡街 ➔ 西面地下街 ➔ 金海國際機場',
                stops: ['西面市場', '田浦咖啡街', '西面地下街', '金海國際機場'],
            },
        },
    ],

    // ---- 導航地圖總覽 ----
    mapOverview: {
        title: '釜山經典六日總路線圖',
        icon: 'fa-map',
        desc: '六天路線各自一個顏色，圖標數字代表第幾天。滑過地圖左上圖例可高亮當天路線，點擊即切換到單日地圖；點擊單日即可展開逐段 Naver 導航。',
        byDay: true, // 由 days[].map.stops 自動組成總覽，不需另列 stops
    },

    // ---- AI 嚮導 ----
    ai: {
        name: '釜山經典漫遊 AI',
        greeting: '您好！我是您的釜山旅行 AI 顧問 🌊<br>這份「釜山六天五夜經典全覽計畫」把所有必去山海地標一次收齊，想問票券（Visit Busan Pass）、膠囊列車搶票或美食推薦都歡迎問我！',
        suggestions: [
            'Visit Busan Pass 買 48 小時券怎麼用最划算？',
            '天空膠囊列車建議提早多久預訂？',
            '機張斜坡滑車與樂天世界適合排在同一天嗎？',
            '甘川文化村和白淺灘怎麼走最省腳力？',
        ],
        context: `你是一個精通釜山地理與文化的「釜山經典漫遊 AI 顧問」。
目前使用者正在瀏覽「釜山六天五夜山海經典全覽漫旅計畫」。
本行程依地理分區順路規劃（不綁定住宿飯店位置），六天分別聚焦相鄰生活圈，囊括最多釜山經典必去景點：
- Day 1: 抵達金海機場 ➔ 新世界百貨 Centum City（Spa Land 頂級溫泉汗蒸幕）➔ 釜山水營灣遊艇競技場（海上夕陽/夜航遊艇）➔ 廣安里海水浴場（金色沙灘、廣安大橋夜景與週六無人機秀）
- Day 2: 機張東海岸 ➔ 海東龍宮寺（清晨海崖古寺）➔ Skyline Luge 釜山斜坡滑車 ➔ 釜山樂天世界冒險樂園 OR 樂天東釜山奧特萊斯 ➔ 松亭海水浴場（衝浪沙灘海景咖啡）➔ 冬柏島 APEC世峰樓 & The Bay 101 倒影夜景
- Day 3: 海雲台蔚藍海岸 ➔ 藍線公園尾浦站（天空膠囊列車 ➔ 青沙浦）➔ 青沙浦燈塔、平交道與橋石天空步道、烤貝午餐 ➔ 海岸列車折返尾浦 ➔ 海雲台海水浴場（或 SEA LIFE 水族館）➔ 釜山 X the SKY（100樓夕陽夜景與全球最高星巴克）➔ 海雲台傳統市場（極東豬肉湯飯）
- Day 4: 松島與影島全覽 ➔ 松島海上纜車（水晶車廂）➔ 松島龍宮雲橋（岩南公園）➔ 松島天空步道 ➔ 白淺灘文化村（上方絕影路平坦賞海與海景咖啡午餐）➔ 太宗台（搭 Danubi 遊園列車看海蝕斷崖）
- Day 5: 山城與老港都 ➔ 甘川文化村（上端平緩入口拍小王子與彩繪村）➔ 札嘎其水產市場（正午吃帝王蟹與生猛海鮮）➔ 龍頭山公園釜山塔（搭戶外手扶梯上山俯瞰港景）➔ BIFF 廣場（元祖堅果黑糖餅）& 光復路時尚街 & 南浦地下街 ➔ 富平罐頭市場夜市（19:30 後開攤）
- Day 6: 西面血拼與賦歸 ➔ 西面市場（豬肉湯飯一條街）➔ 田浦咖啡街 ➔ 西面地下街 & 商圈最後掃貨 ➔ 前往金海國際機場（車程僅 25~30 分）賦歸
請用繁體中文回答，語氣親切熱情、具專業旅遊嚮導風格，提供實用的景點交通銜接、Visit Busan Pass 攻略、省力走法與美食推薦。`,
    },
});
