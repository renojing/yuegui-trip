// 行程数据
const tripData = [
    {
        day: 'D1',
        date: '4月29日（周二）',
        badgeClass: 'd1',
        title: '深圳 → 云浮新兴',
        route: '深圳 → 云浮新兴',
        driveInfo: '全程驾驶约3小时+',
        driveIcon: 'ri-car-line',
        theme: '禅宗文化 · 温泉养生',
        heroImg: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/24033d53-38d1-4e0d-9ded-785495f8877f/2c22241f1a5e4401b8559ad1aa257244.png',
        timeline: [
            { time: '09:30', content: '从深圳出发，开启粤桂自驾之旅' },
            { time: '13:00', content: '抵达云浮新兴，吃中饭' },
            { time: '14:00', content: '入住禅泉度假酒店，稍作休息' },
            { time: '15:30', content: '参观禅宗圣地——国恩寺' },
            { time: '18:00', content: '返回酒店，享用晚餐' },
            { time: '19:30', content: '晚泡温泉，放松身心' }
        ],
        spots: [
            {
                name: '国恩寺',
                tag: '文化',
                tagClass: 'culture',
                img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/24033d53-38d1-4e0d-9ded-785495f8877f/2c22241f1a5e4401b8559ad1aa257244.png',
                desc: '禅宗六祖惠能大师的故居与圆寂之所，始建于唐弘道元年（683年），被誉为"岭南第一圣域"，与广州光孝寺、韶关南华寺并称中国禅宗三大祖庭。'
            },
            {
                name: '禅泉温泉',
                tag: '休闲',
                tagClass: 'leisure',
                img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/24033d53-38d1-4e0d-9ded-785495f8877f/2c22241f1a5e4401b8559ad1aa257244.png',
                desc: '新兴龙山温泉水温74℃，富含多种矿物质。在禅意环境中泡温泉，洗去旅途疲惫，开启身心放松之旅。'
            }
        ],
        hotel: '禅泉度假酒店',
        foods: []
    },
    {
        day: 'D2',
        date: '4月30日（周三）',
        badgeClass: 'd2',
        title: '新兴 → 柳州',
        route: '新兴 → 柳州',
        driveInfo: '全程驾驶约4小时50分',
        driveIcon: 'ri-car-line',
        theme: '禅修体验 · 柳州美食 · 夜游柳江',
        heroImg: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/5c3b0284-b15a-4a12-b2d5-b0201e110c45/ff7e067a5ae447d2b28b380c2e401ee7.png',
        timeline: [
            { time: '自然醒', content: '睡到自然醒，吃酒店广式早餐，超丰富' },
            { time: '上午', content: '体验禅修5选1（抄经/打坐/行禅/茶禅/花禅）' },
            { time: '12:00', content: '退房（可和酒店商量延迟退房）' },
            { time: '下午5点-6点', content: '才可抵达柳州。入住柳州天龙湾璞悦酒店' },
            { time: '18:30', content: '出门觅食，品尝柳州地道美食' }
        ],
        spots: [
            {
                name: '柳州火车站',
                tag: '交通',
                tagClass: 'culture',
                img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/5c3b0284-b15a-4a12-b2d5-b0201e110c45/ff7e067a5ae447d2b28b380c2e401ee7.png',
                desc: '柳州重要交通枢纽，从新兴自驾约4小时50分可达。'
            },
            {
                name: '柳州螺蛳粉',
                tag: '美食',
                tagClass: 'food',
                img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/5618e6d2-eaa0-4969-9f86-f3a3fed2db8d/210e7b1f4fa34b54a1918ac1bef37a65.png',
                desc: '柳州最具地方特色的名小吃，具有辣、爽、鲜、酸、烫的独特风味。2008年入选广西非物质文化遗产名录，是来柳州必吃的美食。'
            }
        ],
        hotel: '柳州天龙湾璞悦酒店',
        foods: ['天山牛杂', '阿彬烧烤', '胜利烧烤城', '新翔螺蛳粉', '乾跃螺蛳粉', '客来香蕉粉', '蒙记豆浆油条', '雷记潮牛火锅', '融水滤粉', '刘伯娘桂林米粉', '荔枝木烤鸡']
    },
    {
        day: 'D3',
        date: '5月1日（周四）',
        badgeClass: 'd3',
        title: '柳州一日游',
        route: '柳州市内或近郊',
        driveInfo: '市内驾车约20-30分钟',
        driveIcon: 'ri-car-line',
        theme: '山水风光 · 工业历史 · 城市全景',
        heroImg: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/a5f9b4da-2fe4-4e43-afa3-6979dd9f3dda/82bacd473b724e1284dbf2246dd26ec9.png',
        timeline: [
            { time: '特种兵早起', content: '前往参观龙潭公园' },
            { time: '从市中心驾车约20-30分钟', content: '游玩需2-3小时' },
            { time: '下午', content: '参观柳州工业博物馆，了解工业名城发展历史；' },
            { time: '', content: '' },
            { time: '傍晚登马鞍山或蟠龙山', content: '俯瞰城市全景' },
            { time: '可以坐游船', content: '夜游柳江（南车渡码头，晚7点多、晚8点半）' },
            { time: '继续住', content: '柳州天龙湾璞悦酒店' }
        ],
        spots: [
            {
                name: '龙潭公园',
                tag: '自然',
                tagClass: 'nature',
                img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/a5f9b4da-2fe4-4e43-afa3-6979dd9f3dda/82bacd473b724e1284dbf2246dd26ec9.png',
                desc: '国家4A级景区，集喀斯特山水景观、南方少数民族风情文化、亚热带岩溶植物景观于一体。"山青水秀、洞奇石美"，龙潭湖清澈见底。'
            },
            {
                name: '夜游柳江（坐游船）',
                tag: '自然',
                tagClass: 'nature',
                img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/5c3b0284-b15a-4a12-b2d5-b0201e110c45/ff7e067a5ae447d2b28b380c2e401ee7.png',
                desc: '柳江夜景被央视点赞，誉为"小香港"。每晚19:40灯光准时亮起，乘坐游船欣赏两岸流光溢彩的城市夜景，文惠桥、红光桥如飞虹横跨江面。'
            },
            {
                name: '柳州工业博物馆',
                tag: '历史',
                tagClass: 'history',
                img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/a5f9b4da-2fe4-4e43-afa3-6979dd9f3dda/82bacd473b724e1284dbf2246dd26ec9.png',
                desc: '全国首家城市综合性工业博物馆，国家一级博物馆。占地11万平方米，展出超3.4万件工业文物，记录柳州百年工业发展历程。'
            },
            {
                name: '马鞍山观景台',
                tag: '自然',
                tagClass: 'nature',
                img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/5c3b0284-b15a-4a12-b2d5-b0201e110c45/ff7e067a5ae447d2b28b380c2e401ee7.png',
                desc: '柳州全景最佳观赏点。登顶俯瞰，柳江在此拐弯将老城区围绕，高楼大厦与江景共同构成柳州最美的景色。'
            }
        ],
        hotel: '柳州天龙湾璞悦酒店（继续住）',
        foods: []
    },
    {
        day: 'D4',
        date: '5月2日（周五）',
        badgeClass: 'd4',
        title: '柳州 → 南宁',
        route: '柳州 → 南宁',
        driveInfo: '全程驾驶约3小时',
        driveIcon: 'ri-car-line',
        theme: '民族风情 · 古街夜市 · 打铁花',
        heroImg: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/7700242b-5d5e-45dd-95e5-ea8243cc17e7/7aeaaedf69ea4f6f870e25c6acc9f1dd.png',
        timeline: [
            { time: '可选', content: '但性价比一般——柳州鹿寨香桥岩溶国家地质公园' },
            { time: '从柳州市区出发，单程约1.5小时', content: '游玩需3~4小时' },
            { time: '', content: '' },
            { time: '建议，早上休息一下吃吃喝喝', content: '就出发去南宁。' },
            { time: '🔴 可以去茶麸洗头后', content: '再出发' },
            { time: '', content: '' },
            { time: '下午到南宁：', content: '' },
            { time: '', content: '广西民族博物馆（已预约、提前确认上上午的预约可否下午入场）' },
            { time: '晚上南宁夜生活', content: '三街两巷→畅游阁' },
            { time: '可选', content: '打铁花表演' },
            { time: '晚上住', content: '南宁会展豪生大酒店' }
        ],
        spots: [
            {
                name: '广西民族博物馆',
                tag: '文化',
                tagClass: 'culture',
                img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/7700242b-5d5e-45dd-95e5-ea8243cc17e7/7aeaaedf69ea4f6f870e25c6acc9f1dd.png',
                desc: '国家一级博物馆，建筑外形取材于广西特色铜鼓，是南宁地标性建筑。收藏展示广西12个世居民族传统文化，"铜鼓王"为镇馆之宝。'
            },
            {
                name: '三街两巷',
                tag: '文化',
                tagClass: 'culture',
                img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/8de45c71-ced7-4558-aa7a-ed1f08af5b39/609cc25af0f546fc81a34ab8b647f1d7.png',
                desc: '承载古邕州最厚重的历史记忆，始于宋代的街区。青砖青瓦清水墙的仿古建筑，夜幕降临华灯初上，市井气息扑面而来。'
            }
        ],
        hotel: '南宁会展豪生大酒店',
        foods: []
    },
    {
        day: 'D5',
        date: '5月3日（周六）',
        badgeClass: 'd5',
        title: '南宁一日游 → 罗定',
        route: '南宁 → 罗定',
        driveInfo: '傍晚出发，全程驾驶约4小时',
        driveIcon: 'ri-car-line',
        theme: '生态绿肺 · 自然花海',
        heroImg: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/f202cc1f-a1d8-4e53-91e5-8cd426fe2ea5/75e6617b56ed4597b7a8442bbcf0ce68.png',
        timeline: [
            { time: '无早，带面包', content: '' },
            { time: '特种兵早起', content: '青秀山' },
            { time: '上午', content: '游览青秀山风景区，赏花观景' },
            { time: '12:00', content: '午餐' },
            { time: '下午', content: '自由活动，逛逛南宁' },
            { time: '傍晚', content: '出发前往罗定，全程驾驶约4小时' },
            { time: '晚上', content: '抵达罗定，入住酒店休息' }
        ],
        spots: [
            {
                name: '青秀山',
                tag: '自然',
                tagClass: 'nature',
                img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/f202cc1f-a1d8-4e53-91e5-8cd426fe2ea5/75e6617b56ed4597b7a8442bbcf0ce68.png',
                desc: '国家5A级景区，被誉为"南宁市的巨肺"。群峰叠翠、泉清石奇，拥有千年苏铁园、中国最大自然生态兰花专类园、龙象塔等经典景观。'
            }
        ],
        hotel: '罗定酒店',
        foods: []
    },
    {
        day: 'D6',
        date: '5月4日（周日）',
        badgeClass: 'd6',
        title: '罗定 → 深圳',
        route: '罗定 → 深圳',
        driveInfo: '全程驾驶约3小时+',
        driveIcon: 'ri-car-line',
        theme: '古迹探访 · 归途',
        heroImg: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/b6c6a800-89d0-4506-9794-564d4800cfdc/84f154c074354ffeaa9f1d0b0f71c899.png',
        timeline: [
            { time: '上午', content: '罗定半日游：罗定学宫、罗定文塔转转' },
            { time: '', content: '或吃吃喝喝逛逛' },
            { time: '下午', content: '可出发回深圳' }
        ],
        spots: [
            {
                name: '罗定学宫',
                tag: '历史',
                tagClass: 'history',
                img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/b6c6a800-89d0-4506-9794-564d4800cfdc/84f154c074354ffeaa9f1d0b0f71c899.png',
                desc: '始建于清顺治四年（1647年），广东西南地区保存最完整、规模最大的学宫。大成殿飞檐翘角，红墙黛瓦间"黄榜花"迎风盛放。'
            }
        ],
        hotel: '',
        foods: []
    }
];

// 统计数据
const statsData = [
    { icon: '🚗', value: '~1500km', label: '总行驶里程' },
    { icon: '📅', value: '6天5夜', label: '行程天数' },
    { icon: '🏙️', value: '5座', label: '途经城市' },
    { icon: '🎯', value: '12+', label: '打卡景点' }
];

// 贴士数据
const tipsData = [
    {
        icon: '🚗',
        title: '自驾须知',
        content: '全程高速为主，建议提前检查车况。广西段部分路段弯道较多，注意控制车速。五一期间高速免费，注意避开高峰时段出行。建议下载离线地图以备不时之需。'
    },
    {
        icon: '🌤️',
        title: '天气穿搭',
        content: '4月底5月初广西气温约25-33℃，建议穿轻薄透气衣物。带好防晒霜、遮阳帽和雨具（广西多阵雨）。登山景点建议穿运动鞋。温泉记得带泳衣。'
    },
    {
        icon: '🍜',
        title: '美食攻略',
        content: '柳州螺蛳粉是必吃项目，推荐新翔、乾跃等老字号。南宁老友粉也不容错过。广西菜偏酸辣，肠胃敏感者可适当准备肠胃药。建议错峰用餐避免排队。'
    }
];

export { tripData, statsData, tipsData };
