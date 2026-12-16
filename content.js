window.GAME_CONTENT = {
  title: "暮烬王座",
  subtitle: "The Ashen Crown",
  chapter: {
    number: "卷一",
    title: "无声钟楼"
  },

  characters: [
    {
      id: "wujin",
      name: "陆无烬",
      title: "天裂孤锋",
      en: "LU WUJIN",
      color: "#4c5554",
      accent: "#d8e3dc",
      hair: "#171a1a",
      cloak: "#111414",
      maxHp: 126,
      speed: 198,
      damage: 31,
      attackCooldown: 0.5,
      range: 210,
      weapon: "劫余",
      weaponType: "断长生直剑",
      skill: "一剑断长生",
      skillDesc: "剑意越过肉身，斩出一条贯穿敌阵的苍白雷痕。",
      skillKind: "worldCleave",
      skillCooldown: 7.2,
      attackKind: "swordArc",
      link: { name: "万剑归一", kind: "swordRain", desc: "唤来十二道残剑意象，轮转斩击周身敌人。" },
      oath: "不求长生，只求此剑有敌",
      quote: "天上神明若肯低头，我便问他们，头颅是否也怕剑。",
      bio: "来自东方失落剑州的最后一名守墓人。他曾在雪夜里以一剑截断天河，也因此被自己的宗门放逐。无冠之门召见他时，他只问了一个问题：门后是否有一个值得出剑的对手。他不信王权，也不信神谕，只相信剑锋落下的那一刻，众生终于诚实。",
      combatStyle: "居中剑意",
      difficulty: "均衡",
      glyph: "刃",
      art: { sheet: "assets/portraits/sheet-01-04.webp", cell: 0 },
      portrait: { skin: "#c8b6a3", hair: "#171a1a", eye: "#d7e8e2", cloth: "#101313", metal: "#d6ded8", accent: "#dfebe7" }
    },
    {
      id: "feideng",
      name: "绯灯",
      title: "终幕伶人",
      en: "FEI DENG",
      color: "#8f2638",
      accent: "#e5c17d",
      hair: "#201517",
      cloak: "#3d111a",
      maxHp: 94,
      speed: 226,
      damage: 16,
      attackCooldown: 0.5,
      range: 300,
      weapon: "妄言",
      weaponType: "纸牌与短匕",
      skill: "满堂皆疯",
      skillDesc: "向四周抛洒血色纸牌，命中的敌人陷入短暂混乱。",
      skillKind: "madCarnival",
      skillCooldown: 6.8,
      attackKind: "cardFan",
      link: { name: "谢幕礼", kind: "curtainCall", desc: "纸牌与匕首围成剧场，所有敌人被迫向舞台中央鞠躬。" },
      oath: "让每一场葬礼都有掌声",
      quote: "世界是一座漏雨的剧场，而我最爱看观众忘了自己坐在哪一边。",
      bio: "绯灯记得自己死过三次，也记得每一次谢幕时观众的笑声。她曾是王国最受宠的宫廷伶人，后来成了烧毁剧院的纵火者。她将每个人的人生视作即兴悲剧，唯独王冠让她觉得乏味：一顶帽子活了七百年，却从未学会一个像样的笑话。",
      combatStyle: "远程弹幕",
      difficulty: "诡变",
      glyph: "♠",
      art: { sheet: "assets/portraits/sheet-01-04.webp", cell: 1 },
      portrait: { skin: "#d8c9c0", hair: "#201517", eye: "#dc2f43", cloth: "#6b1726", metal: "#d1b473", accent: "#ef4b63" }
    },
    {
      id: "seville",
      name: "赛维尔·拉·曼却",
      title: "迟暮誓骑士",
      en: "SEVILLE LA MANCHA",
      color: "#46647a",
      accent: "#c7d4d5",
      hair: "#4d3b2b",
      cloak: "#263a4d",
      maxHp: 142,
      speed: 184,
      damage: 24,
      attackCooldown: 0.46,
      range: 165,
      weapon: "黎明之后",
      weaponType: "誓约刺剑",
      skill: "不落的决斗",
      skillDesc: "向前贯穿一线，并以骑士誓约震退两侧敌人。",
      skillKind: "honorLance",
      skillCooldown: 7.5,
      attackKind: "rapierThrust",
      link: { name: "骑士与风车", kind: "windmillOath", desc: "以刺剑画出巨大风车圆阵，将敌人卷入迟来的正义。" },
      oath: "即使风车是巨人，也要刺穿它",
      quote: "若正义已经迟到，就让我的剑替它编一个体面的借口。",
      bio: "赛维尔来自一个已经灭亡三十年的骑士团。他守着一套无人承认的誓约，替村庄驱赶并不存在的恶龙，也替死者给国王写信。很多人笑他疯癫，却没人能否认：当真正的不义站在面前时，他是十二人中最先拔剑的那个。",
      combatStyle: "突刺反击",
      difficulty: "坚韧",
      glyph: "✧",
      art: { sheet: "assets/portraits/sheet-01-04.webp", cell: 2 },
      portrait: { skin: "#bda58f", hair: "#4d3b2b", eye: "#9cc4d0", cloth: "#31506a", metal: "#b9c2c0", accent: "#8bb9ce" }
    },
    {
      id: "auguste",
      name: "奥古斯特·V·莫尔",
      title: "黄铜眼绅士",
      en: "AUGUSTE V. MORE",
      color: "#284d3a",
      accent: "#d0b46f",
      hair: "#292b28",
      cloak: "#182c22",
      maxHp: 88,
      speed: 174,
      damage: 27,
      attackCooldown: 0.56,
      range: 255,
      weapon: "蠕行之钥",
      weaponType: "禁忌仪式杖",
      skill: "不可名状注脚",
      skillDesc: "在战场写下禁忌批注，触须拖拽并腐蚀周围敌人。",
      skillKind: "forbiddenFootnote",
      skillCooldown: 8.4,
      attackKind: "occultOrb",
      link: { name: "群星错页", kind: "starMisprint", desc: "翻动不存在的星图，让所有敌人短暂看见自己的错误结局。" },
      oath: "将所有禁忌编入索引",
      quote: "理智只是给未知贴上的廉价标签。撕开后，底下还有一张笑脸。",
      bio: "奥古斯特曾是皇家图书馆第九书库的编目员。他在一本没有封面的书里读到了自己的出生、死亡，以及王冠真正的名字。从此他戴上一枚会自行转动的黄铜单片镜，致力于把不可理解之物写成脚注。他并不疯狂，至少他本人如此坚持。",
      combatStyle: "范围咒术",
      difficulty: "危险",
      glyph: "目",
      art: { sheet: "assets/portraits/sheet-01-04.webp", cell: 3 },
      portrait: { skin: "#c9b8a4", hair: "#292b28", eye: "#d8bd72", cloth: "#244534", metal: "#b49b60", accent: "#d6ba74" }
    },
    {
      id: "seranthia",
      name: "瑟兰希雅·伊露恩",
      title: "荆棘王女",
      en: "SERANTHIA ILUNE",
      color: "#506a3a",
      accent: "#f0da8a",
      hair: "#dfbb57",
      cloak: "#3e5938",
      maxHp: 102,
      speed: 214,
      damage: 21,
      attackCooldown: 0.48,
      range: 315,
      weapon: "长青哀歌",
      weaponType: "荆棘长弓",
      skill: "月桂刑庭",
      skillDesc: "召来月桂与荆棘的审判，连续贯穿并束缚敌人。",
      skillKind: "laurelCourt",
      skillCooldown: 7.6,
      attackKind: "thornArrow",
      link: { name: "森罗万象", kind: "worldTree", desc: "脚下展开古老树轮，治疗全队并以根须绞杀敌群。" },
      oath: "森林不为王座提供木材",
      quote: "你们用一代人的时间加冕，我用一千年记得王冠如何腐烂。",
      bio: "瑟兰希雅是沉没精灵国的末代王女。她放弃永生，只为亲眼见证人类王朝如何偿还对森林欠下的债。她说话礼貌得近乎冷酷，擅长把几百年的战争讲成一句轻描淡写的天气。她加入队伍，是因为王冠的重量里含有精灵古树被焚后的灰。",
      combatStyle: "远程贯穿",
      difficulty: "精密",
      glyph: "叶",
      art: { sheet: "assets/portraits/sheet-05-08.webp", cell: 0 },
      portrait: { skin: "#e5d4bf", hair: "#dfbb57", eye: "#5d8e55", cloth: "#627c48", metal: "#c9bc7b", accent: "#e8d68e" }
    },
    {
      id: "gensai",
      name: "雨宫玄斋",
      title: "无明浪人",
      en: "AMAMIYA GENSAI",
      color: "#25435e",
      accent: "#8cdcef",
      hair: "#d5d8d3",
      cloak: "#1b2a3a",
      maxHp: 116,
      speed: 232,
      damage: 34,
      attackCooldown: 0.49,
      range: 195,
      weapon: "无明",
      weaponType: "居合打刀",
      skill: "一刀·寂",
      skillDesc: "瞬身掠过前方，斩击路径上的所有敌人。",
      skillKind: "silentIai",
      skillCooldown: 6.6,
      attackKind: "iaiSlash",
      link: { name: "十方斩", kind: "tenDirections", desc: "十道刀光从不同方向同时收束，斩尽被标记的敌影。" },
      oath: "不斩无名之人，不赦有名之罪",
      quote: "刀出鞘时，胜负已成旧事。活下来的人只负责写墓志铭。",
      bio: "雨宫玄斋曾为一位被神选中的少年担任影武者，替他背负所有不可见光的杀业。少年成神后，玄斋却发现自己无法再回到人间。他用黑带遮住能看见未来刀路的右眼，以免在拔刀前就知道自己会失去谁。",
      combatStyle: "近身爆发",
      difficulty: "凌厉",
      glyph: "斩",
      art: { sheet: "assets/portraits/sheet-05-08.webp", cell: 1 },
      portrait: { skin: "#c9ad96", hair: "#d8d9d2", eye: "#8ed8eb", cloth: "#24405d", metal: "#829da4", accent: "#8ed8eb" }
    },
    {
      id: "yuki",
      name: "川上由歧",
      title: "百鬼姬巫女",
      en: "KAWAKAMI YUKI",
      color: "#8f2636",
      accent: "#e7d9c5",
      hair: "#131113",
      cloak: "#4b121b",
      maxHp: 96,
      speed: 208,
      damage: 23,
      attackCooldown: 0.56,
      range: 270,
      weapon: "狐火薙刀",
      weaponType: "神乐薙刀",
      skill: "百鬼夜行·红月",
      skillDesc: "展开红月鬼域，鬼火与纸符追逐敌人并留下妖火。",
      skillKind: "nightParade",
      skillCooldown: 8.2,
      attackKind: "foxTalisman",
      link: { name: "黄泉纸宴", kind: "underworldFeast", desc: "纸人抬轿而过，百鬼分食敌人身上的恐惧与生命。" },
      oath: "以我之名，送百鬼归籍",
      quote: "我不是从月亮来的。我是月亮不敢照见的那一部分。",
      bio: "川上由歧生于一座每年都要献出一名巫女的村庄。她连续七次从献祭井中爬出，面容一次比一次年轻。有人说她已被辉夜姬的残月附身，也有人说她体内住着整条百鬼夜行的名册。她总是温柔地听人说完遗言，然后让纸人替死者盖上眼睛。",
      combatStyle: "追踪妖术",
      difficulty: "妖异",
      glyph: "狐",
      art: { sheet: "assets/portraits/sheet-05-08.webp", cell: 2 },
      portrait: { skin: "#e5d9ce", hair: "#131113", eye: "#b21e31", cloth: "#8e2635", metal: "#d7cab6", accent: "#e5c4a1" }
    },
    {
      id: "qasem",
      name: "斯坦图赛姆",
      title: "沙海狼嗣",
      en: "STANTUSAIM",
      color: "#64512e",
      accent: "#e9c360",
      hair: "#201a18",
      cloak: "#2c2620",
      maxHp: 132,
      speed: 220,
      damage: 26,
      attackCooldown: 0.5,
      range: 225,
      weapon: "日蚀双刃",
      weaponType: "王族弯刃",
      skill: "王沙葬列",
      skillDesc: "沙暴化作狼群奔袭，连续撕咬前方敌人。",
      skillKind: "sandDynasty",
      skillCooldown: 7.4,
      attackKind: "khopeshTwin",
      link: { name: "诸王残阳", kind: "sunCrown", desc: "金色狼影与古王残阳一同降临，灼烧并击溃敌阵。" },
      oath: "王血不跪，狼群不葬",
      quote: "每一粒沙都是一个被忘记的臣民。风一起，整个王国便向我跪拜。",
      bio: "斯坦图赛姆是双生王国的末代狼王子。他的兄长夺走王位，将他的名字从每一座方尖碑上削去。他带着会吞食记忆的金狼潜入王陵，却发现历代先祖早已把王冠的秘密刻在自己的骨头上。他骄傲、狡猾，也固执得不肯让任何同伴替他赴死。",
      combatStyle: "近身连斩",
      difficulty: "凶悍",
      glyph: "狼",
      art: { sheet: "assets/portraits/sheet-05-08.webp", cell: 3 },
      portrait: { skin: "#7b5a43", hair: "#201a18", eye: "#e8c460", cloth: "#3a3024", metal: "#b99545", accent: "#e4bc55" }
    },
    {
      id: "admetos",
      name: "阿德墨托斯",
      title: "断神角斗士",
      en: "ADMETOS",
      color: "#7a3128",
      accent: "#c78a62",
      hair: "#2b2522",
      cloak: "#4e211c",
      maxHp: 176,
      speed: 166,
      damage: 38,
      attackCooldown: 0.47,
      range: 180,
      weapon: "血誓长矛",
      weaponType: "战神长矛",
      skill: "温泉关的回声",
      skillDesc: "以盾阵震地，长矛横扫四周并大幅击退敌人。",
      skillKind: "lastStand",
      skillCooldown: 8.8,
      attackKind: "spearSweep",
      link: { name: "以寡敌众", kind: "threeHundred", desc: "三百道英灵枪影越过队列，越是被包围越为锋利。" },
      oath: "不退，不降，不为神让路",
      quote: "众神喜欢数人数。斯巴达人只数伤口。",
      bio: "阿德墨托斯曾率领三百人守住一道只容一人通过的隘口，直到众神亲自把山移开。他拒绝战死，因为死后会被写进神明的史诗，而他对被谁歌颂没有兴趣。他来到雾槛城，只想找到那顶让无数人跪下的王冠，再用长矛证明它不是神。",
      combatStyle: "重装横扫",
      difficulty: "强硬",
      glyph: "矛",
      art: { sheet: "assets/portraits/sheet-09-12.webp", cell: 0 },
      portrait: { skin: "#a96f50", hair: "#2b2522", eye: "#d4b08c", cloth: "#6d2b23", metal: "#a2835d", accent: "#bd7356" }
    },
    {
      id: "valerian",
      name: "塞巴斯蒂安",
      title: "人形灾厄",
      en: "SEBASTIAN",
      color: "#5b4324",
      accent: "#edb84e",
      hair: "#201b17",
      cloak: "#191715",
      maxHp: 148,
      speed: 192,
      damage: 30,
      attackCooldown: 0.53,
      range: 240,
      weapon: "黄金瞳",
      weaponType: "龙血爪剑",
      skill: "逆鳞化龙",
      skillDesc: "短暂显现龙翼，喷吐贯穿前方并灼烧敌人的龙息。",
      skillKind: "dragonApotheosis",
      skillCooldown: 9,
      attackKind: "dragonClaw",
      link: { name: "龙息焚约", kind: "dragonBreath", desc: "以真名唤醒龙焰，将敌人的陷阱、盾牌与誓言一并烧穿。" },
      oath: "宁可失控，不做宠物",
      quote: "我体内睡着一头龙。它梦见自己才是人，而我只是梦的鳞片。",
      bio: "塞巴斯蒂安出生时，整座王城的黄金熔成了液体。他既是龙裔，也是旧王族用来威胁邻国的活体兵器。他能听见每条龙死前留下的遗言，因此很少安睡。王冠让他来，是因为王冠知道龙也会渴望被谁统治，只要那个人足够值得畏惧。",
      combatStyle: "中距吐息",
      difficulty: "狂暴",
      glyph: "龍",
      art: { sheet: "assets/portraits/sheet-09-12.webp", cell: 1 },
      portrait: { skin: "#9b7459", hair: "#201b17", eye: "#f0b945", cloth: "#2d251d", metal: "#b88836", accent: "#eeb74b" }
    },
    {
      id: "jesse",
      name: "杰米·李",
      title: "黄昏送葬客",
      en: "JAMIE LEE",
      color: "#6d3b2d",
      accent: "#d1a26b",
      hair: "#3b322a",
      cloak: "#322923",
      maxHp: 108,
      speed: 212,
      damage: 22,
      attackCooldown: 0.44,
      range: 330,
      weapon: "七发安魂",
      weaponType: "命定左轮",
      skill: "七步安魂",
      skillDesc: "锁定四周目标连续速射，每发子弹自动寻找敌人。",
      skillKind: "sevenGraves",
      skillCooldown: 6.9,
      attackKind: "revolver",
      link: { name: "死眼审判", kind: "deadEye", desc: "时间像烟一样慢下来，六道枪线同时索命，最后一发留给王座。" },
      oath: "欠债还钱，欠命还命",
      quote: "这地方讲血统、王冠和古神。我的回答是六颗子弹，剩一颗留给谈判。",
      bio: "杰米·李来自一个没有魔法、只有债务与铁路的西部世界。他追捕一名能把契约变成瘟疫的骗子，一路追到无冠之门前。他不懂精灵的礼仪，也懒得分辨古神的性别，但他能一眼看穿谁在队伍里偷偷藏了谎言。枪里第七发从不装填，那是留给谈判的。",
      combatStyle: "超远速射",
      difficulty: "精准",
      glyph: "✦",
      art: { sheet: "assets/portraits/sheet-09-12.webp", cell: 3 },
      portrait: { skin: "#b78f72", hair: "#3b322a", eye: "#aa7a4d", cloth: "#4a3328", metal: "#9c8c78", accent: "#c68c58" }
    },
    {
      id: "zhuheng",
      name: "祝蘅",
      title: "万蛊苗疆圣女",
      en: "ZHU HENG",
      color: "#413067",
      accent: "#a9c1de",
      hair: "#17151d",
      cloak: "#251c3a",
      maxHp: 92,
      speed: 202,
      damage: 19,
      attackCooldown: 0.54,
      range: 285,
      weapon: "同心蛊瓮",
      weaponType: "银蛊弯刃",
      skill: "万蛊听令",
      skillDesc: "放出蛊群追踪敌人，持续噬咬并把生命送回施术者。",
      skillKind: "guSwarm",
      skillCooldown: 8.1,
      attackKind: "guDart",
      link: { name: "子母连心", kind: "linkedHearts", desc: "三名同行者的伤势被蛊线暂时联结，敌人承受同等的反噬。" },
      oath: "一命偿一命，半命偿爱",
      quote: "你们说爱是誓言。蛊不这么说。蛊说，活着时互相听见，死时一起安静。",
      bio: "祝蘅是苗疆三十六峒共同推举的守蛊人。她体内养着子母同心蛊，能感知所有同行者的疼痛，也能把敌人的杀意原路送回。她不认为蛊是邪术。蛊只是比人更诚实的共生：你要它活着，就得先承认自己也需要另一个生命。",
      combatStyle: "追踪吸血",
      difficulty: "持续",
      glyph: "蛊",
      art: { sheet: "assets/portraits/sheet-09-12.webp", cell: 2 },
      portrait: { skin: "#d5c2b4", hair: "#17151d", eye: "#8e9ed6", cloth: "#3a2c59", metal: "#b9c7d6", accent: "#8da7cc" }
    }
  ],

  story: {
    chapterNo: "序章",
    chapterTitle: "灰烬来客",
    intro: {
      wujin: [
        { speaker: "旁白", text: "雾槛城的雨下了十七年。今夜，它第一次落下灰烬。", left: "wujin" },
        { speaker: "陆无烬", text: "钟声从西边来。那里没有山，也没有神，只有一顶饿了太久的冠。", left: "wujin" },
        { speaker: "无面童", text: "剑客哥哥，你也是来抢王冠的吗？", left: "wujin", right: "child" },
        { speaker: "陆无烬", text: "我追一柄剑。它曾斩断天河，如今却在这座城的哭声里生锈。", left: "wujin", right: "child" },
        { speaker: "旁白", text: "他拔剑一寸。灰烬停在半空，像无数被斩断后仍不肯落地的雨。", left: "wujin", right: "child" },
        { speaker: "陆无烬", text: "带路。若门后没有对手，我便替这座城斩了那顶帽子。", left: "wujin", right: "child" }
      ],
      feideng: [
        { speaker: "旁白", text: "第七声钟响落下时，全城的乌鸦同时学会了鼓掌。", left: "feideng" },
        { speaker: "绯灯", text: "多好的开场。死人当观众，活人当布景，王冠负责坐在包厢里假装自己不是道具。", left: "feideng" },
        { speaker: "无面童", text: "姐姐，你不怕吗？", left: "feideng", right: "child" },
        { speaker: "绯灯", text: "怕呀。可恐惧是最老练的喜剧演员，越怕，它越知道该在哪里停顿。", left: "feideng", right: "child" },
        { speaker: "旁白", text: "她从袖中抽出一张黑桃王后。纸牌上的脸缓慢转过来，朝钟楼眨了眨眼。", left: "feideng", right: "child" },
        { speaker: "绯灯", text: "走吧。今晚要是没人谢幕，我就把整座王国烧成舞台灯。", left: "feideng", right: "child" }
      ],
      seville: [
        { speaker: "旁白", text: "旧史书说，真正的骑士会在王国灭亡后继续巡逻，直到最后一个需要保护的人死去。", left: "seville" },
        { speaker: "赛维尔", text: "史书漏了一句：最后一个人死后，骑士还得替他的墓碑挡风。", left: "seville" },
        { speaker: "无面童", text: "骑士先生，王冠是恶龙吗？", left: "seville", right: "child" },
        { speaker: "赛维尔", text: "不是。恶龙至少会承认自己想要金子。王冠把贪欲叫作秩序。", left: "seville", right: "child" },
        { speaker: "旁白", text: "他将刺剑横在胸前，剑身映出一座并不存在的白色城堡。", left: "seville", right: "child" },
        { speaker: "赛维尔", text: "我以无人承认的誓约起誓：今晚，迟到的正义也要赶上钟声。", left: "seville", right: "child" }
      ],
      auguste: [
        { speaker: "旁白", text: "皇家图书馆第九书库没有门。只有记得自己曾读过它的人，才会在梦里找到入口。", left: "auguste" },
        { speaker: "奥古斯特", text: "第七声钟响，王冠苏醒，城市开始反刍自己的历史。很好，和我批注的一样。", left: "auguste" },
        { speaker: "无面童", text: "先生，你的影子为什么有三只手？", left: "auguste", right: "child" },
        { speaker: "奥古斯特", text: "因为它比你更早读完那本书。别担心，它只偷走不太重要的器官。", left: "auguste", right: "child" },
        { speaker: "旁白", text: "黄铜单片镜自行旋转。镜片背后，无数细小的眼睛同时看向钟楼。", left: "auguste", right: "child" },
        { speaker: "奥古斯特", text: "王冠并非圣物，而是一条尚未写完的脚注。让我们去给它补上句号。", left: "auguste", right: "child" }
      ],
      seranthia: [
        { speaker: "旁白", text: "精灵历法中，雾槛城只存在了一个下午。可这个下午已经让她等了九百年。", left: "seranthia" },
        { speaker: "瑟兰希雅", text: "人类总把短命叫作勇气，把遗忘叫作宽恕。王冠正是从这两种美德里长出来的。", left: "seranthia" },
        { speaker: "无面童", text: "公主殿下，你也想当女王吗？", left: "seranthia", right: "child" },
        { speaker: "瑟兰希雅", text: "我做过女王。那是一份每天都要替森林决定哪一棵树先死的差事。", left: "seranthia", right: "child" },
        { speaker: "旁白", text: "她拉开荆棘长弓。弦上没有箭，只有一线月光与古树被焚烧时的年轮。", left: "seranthia", right: "child" },
        { speaker: "瑟兰希雅", text: "带我去钟楼。我要亲自清点人类欠下森林的灰。", left: "seranthia", right: "child" }
      ],
      gensai: [
        { speaker: "旁白", text: "无冠之门前没有脚印。每一个来到这里的人，都仿佛从故事中途被剪下的一页。", left: "gensai" },
        { speaker: "雨宫玄斋", text: "右眼看见七条未来。六条通向尸山，第七条里，我正和你说话。", left: "gensai" },
        { speaker: "无面童", text: "那哪一条是真的？", left: "gensai", right: "child" },
        { speaker: "雨宫玄斋", text: "都不真。刀落下之后，未来才不得不选边站。", left: "gensai", right: "child" },
        { speaker: "旁白", text: "黑带末端被风掀起。布下并无眼睛，只有一道像刀伤一样发亮的旧疤。", left: "gensai", right: "child" },
        { speaker: "雨宫玄斋", text: "走吧。若钟楼里那东西自称神，我会让它记住凡人的刀也很快。", left: "gensai", right: "child" }
      ],
      yuki: [
        { speaker: "旁白", text: "红月升起时，城里的每口井都传来送亲的铃声。", left: "yuki" },
        { speaker: "川上由歧", text: "别听太久。那不是新娘，是百鬼在清点今晚可以借用的名字。", left: "yuki" },
        { speaker: "无面童", text: "巫女姐姐，你的脸为什么和井里的人一样？", left: "yuki", right: "child" },
        { speaker: "川上由歧", text: "因为我每次死掉，都会从井里带一张更年轻的脸回来。井说我还有债没还。", left: "yuki", right: "child" },
        { speaker: "旁白", text: "纸符无风自动。每一张上都写着同一个名字：川上由歧。", left: "yuki", right: "child" },
        { speaker: "川上由歧", text: "今夜百鬼夜行，缺一位执灯人。王冠愿意坐轿，还是由我送它入土？", left: "yuki", right: "child" }
      ],
      qasem: [
        { speaker: "旁白", text: "沙海没有吹进雾槛城。是城里所有人同时梦见了同一片沙海。", left: "qasem" },
        { speaker: "斯坦图赛姆", text: "王冠把我的名字削下方尖碑时，忘了狼会把每一道刻痕咬进骨头。", left: "qasem" },
        { speaker: "无面童", text: "王子殿下，你的狼为什么没有影子？", left: "qasem", right: "child" },
        { speaker: "斯坦图赛姆", text: "它把影子留在王陵替我守门。我不需要一个继续跪拜死人的影子。", left: "qasem", right: "child" },
        { speaker: "旁白", text: "金色沙粒沿双刃逆流而上，短暂拼出一座比他记忆更古老的王座。", left: "qasem", right: "child" },
        { speaker: "斯坦图赛姆", text: "走吧。今晚若王冠想要一具尸体，我会让它先学会向狼低头。", left: "qasem", right: "child" }
      ],
      admetos: [
        { speaker: "旁白", text: "城门外有一尊没有头的石像。它手里仍举着盾，仿佛战败只是另一种站岗。", left: "admetos" },
        { speaker: "阿德墨托斯", text: "众神把我的三百人写进史诗，却把我的名字写错了。所以我不再向神报名。", left: "admetos" },
        { speaker: "无面童", text: "那你为什么来？", left: "admetos", right: "child" },
        { speaker: "阿德墨托斯", text: "王冠让几十万人跪下。我想看看，它挨一矛时会不会也跪。", left: "admetos", right: "child" },
        { speaker: "旁白", text: "他把圆盾立在地上。盾面的裂纹像一条被尸体填满的狭路。", left: "admetos", right: "child" },
        { speaker: "阿德墨托斯", text: "孩子，退后。接下来不是神话，是些很旧、很吵、很诚实的事。", left: "admetos", right: "child" }
      ],
      valerian: [
        { speaker: "旁白", text: "他进城时，所有铜器同时变热。王国的旧血统在铁与金之间认出了一种更古老的王。", left: "valerian" },
        { speaker: "塞巴斯蒂安", text: "别害怕龙。龙至少不会一边吃人，一边宣称自己做的是国事。", left: "valerian" },
        { speaker: "无面童", text: "你眼睛里为什么有火？", left: "valerian", right: "child" },
        { speaker: "塞巴斯蒂安", text: "那是我母亲临终前留下的最后一口气。龙不会哭，只会把悲伤烧成金色。", left: "valerian", right: "child" },
        { speaker: "旁白", text: "他的影子在墙上张开双翼，比钟楼更早地覆盖了整座城。", left: "valerian", right: "child" },
        { speaker: "塞巴斯蒂安", text: "带路。若王冠敢朝我低头，我就把它当作挑衅。", left: "valerian", right: "child" }
      ],
      jesse: [
        { speaker: "旁白", text: "雾槛城没有太阳。可杰米·李进门时，所有玻璃都短暂映出了一轮暗红色的西部落日。", left: "jesse" },
        { speaker: "杰米·李", text: "我追一个骗子，穿过三场雪、两条国境线，还有一扇明显不该用酒馆后门钥匙打开的门。", left: "jesse" },
        { speaker: "无面童", text: "你相信王冠的诅咒吗？", left: "jesse", right: "child" },
        { speaker: "杰米·李", text: "我信铅。它比诅咒便宜，也比国王更不挑对象。", left: "jesse", right: "child" },
        { speaker: "旁白", text: "他转了转左轮。六个弹巢里，却响起七声轻响。", left: "jesse", right: "child" },
        { speaker: "杰米·李", text: "走吧。要是王冠能替自己辩护，我允许它先说完，再开枪。", left: "jesse", right: "child" }
      ],
      zhuheng: [
        { speaker: "旁白", text: "她踏进雾槛城时，墙缝里所有冬眠的虫子都醒了一次。", left: "zhuheng" },
        { speaker: "祝蘅", text: "这座城病得很重。死人还在走路，活人却早把自己的名字吐干净了。", left: "zhuheng" },
        { speaker: "无面童", text: "姐姐，你手里的虫会咬人吗？", left: "zhuheng", right: "child" },
        { speaker: "祝蘅", text: "会。但蛊从不无缘无故开饭。它们只吃背誓的人、装死的人，还有把爱叫作债的人。", left: "zhuheng", right: "child" },
        { speaker: "旁白", text: "一只银蓝蛊蝶落在孩子肩上，片刻后衔出一缕不属于活人的黑气。", left: "zhuheng", right: "child" },
        { speaker: "祝蘅", text: "带路吧。王冠若想寄生整座王国，得先问我这些小家伙答不答应。", left: "zhuheng", right: "child" }
      ]
    },

    teamPrelude: [
      { speaker: "旁白", text: "无冠之门不欢迎英雄。它只欢迎那些心里仍有一件东西，值得拿整座王国的灰烬来交换的人。", left: "hero" },
      { speaker: "ally1", text: "先说清楚。我不替陌生人挡刀，也不把背后交给疯子。", left: "hero", right: "ally1" },
      { speaker: "ally2", text: "巧了。我最擅长站在疯子旁边，这样至少显得我比较正常。", left: "hero", right: "ally2" },
      { speaker: "hero", text: "我们没有共同誓言，也没有共同故乡。今夜唯一相同的，是都想活着看见钟楼倒塌。", left: "hero" },
      { speaker: "旁白", text: "三道影子在灰烬里短暂重叠。门后传来一声很轻的笑，像有人替这场临时同盟写下了第一笔债。", left: "hero", right: "ally1" },
      { speaker: "hero", text: "记住彼此的名字。若谁倒下，剩下的人负责把他从钟声里抢回来。", left: "hero", right: "ally2" }
    ],

    teamBanters: [
      [
        { speaker: "ally1", text: "你出手太讲排场。敌人还没死，舞台先搭好了。", right: "ally2" },
        { speaker: "ally2", text: "排场也是防线。至少死人知道该从哪里开始害怕。", left: "ally1" }
      ],
      [
        { speaker: "ally1", text: "他们说王冠能实现一个愿望。你打算许什么？", right: "ally2" },
        { speaker: "ally2", text: "让许愿的人先看完所有因愿望而死的人。你呢？", left: "ally1" },
        { speaker: "ally1", text: "把问题留给下一个活着的人。", right: "ally2" }
      ],
      [
        { speaker: "ally2", text: "若我变成钟声的一部分，你会听我的命令吗？", left: "ally1" },
        { speaker: "ally1", text: "会。然后当场违抗。你一向需要有人提醒自己还活着。", right: "ally2" }
      ],
      [
        { speaker: "ally1", text: "你那种打法不像求生，像在逼命运先眨眼。", right: "ally2" },
        { speaker: "ally2", text: "命运只有两只眼睛。只要我够快，它总得眨一只。", left: "ally1" }
      ],
      [
        { speaker: "ally2", text: "我们像不像俄耳甫斯？明知回头会失去，还偏要确认身后的人仍在。", left: "ally1" },
        { speaker: "ally1", text: "不像。俄耳甫斯还会唱歌。你只会一边流血一边讲冷笑话。", right: "ally2" }
      ],
      [
        { speaker: "ally1", text: "若王冠能赦免一个人的所有罪，你会替谁求赦？", left: "ally2" },
        { speaker: "ally2", text: "谁也不替。赦免若只从王座落下，那它只是另一种定价。", left: "ally1" },
        { speaker: "ally1", text: "那你为什么还和我一起往塔上走？", right: "ally2" },
        { speaker: "ally2", text: "因为总得有人站到定价的人面前，把他的价目表撕了。", left: "ally1" }
      ],
      [
        { speaker: "ally2", text: "这里的每一扇门都说自己通往唯一真相。听着像那些互相诅咒的祭司。", left: "ally1" },
        { speaker: "ally1", text: "真相若只剩一条路，通常是因为其他路都被修成了坟。", right: "ally2" }
      ],
      [
        { speaker: "ally1", text: "你怕死吗？", left: "ally2" },
        { speaker: "ally2", text: "怕。更怕死后被写成一句很方便引用的英雄遗言。", left: "ally1" },
        { speaker: "ally1", text: "那就活着。活着的人说话麻烦，史官最难裁成一句。", right: "ally2" }
      ],
      [
        { speaker: "ally2", text: "我们杀了这么多死人，他们会不会也觉得自己是在保卫故乡？", left: "ally1" },
        { speaker: "ally1", text: "会。所以别把杀戮说成干净的事。我们只是选择让活人先拥有明早。", right: "ally2" }
      ],
      [
        { speaker: "ally1", text: "若最后只剩一人能走下钟楼，你希望是谁？", left: "ally2" },
        { speaker: "ally2", text: "我希望这个问题永远得不到王冠喜欢的答案。", left: "ally1" },
        { speaker: "ally1", text: "那就一起下。让它的悲剧预言失业一次。", right: "ally2" }
      ]
    ],

    road: [
      {
        speaker: "旁白",
        text: "通往钟楼的道路被埋在旧城的肋骨里。墓碑像牙齿一样向前延伸，每一块都刻着同一个名字：莫德雷。",
        left: "hero"
      },
      {
        speaker: "奥索·盲钟",
        text: "别再往前了。钟楼只在两种时候开门：国王加冕，或者王国埋葬。",
        left: "hero",
        right: "osric"
      },
      {
        speaker: "hero",
        text: "那今晚是哪一种？",
        left: "hero",
        right: "osric"
      },
      {
        speaker: "奥索·盲钟",
        text: "都是。王冠饿了，死者正把自己端上桌。",
        left: "hero",
        right: "osric"
      }
    ],

    waveOneStart: [
      { speaker: "hero", text: "墓土在动。别踩到刻字的地方，那是他们的名字。", left: "hero" },
      { speaker: "奥索·盲钟", text: "现在名字比人命值钱。没名字的，才会站起来找你。", left: "hero", right: "osric" }
    ],

    waveOneEnd: {
      chapterNo: "第一钟",
      chapterTitle: "跪者无名",
      scenes: [
        {
          speaker: "旁白",
          text: "敌潮退去后，只剩一个钟仆跪在墓碑间。他的脸被铜钟熔成了一整块光滑的皮，却能准确看向你。",
          left: "hero",
          right: "servant"
        },
        {
          speaker: "钟仆",
          text: "我有罪。我替王敲了第七声。请给我名字，或者给我结局。",
          left: "hero",
          right: "servant"
        }
      ],
      choices: [
        {
          id: "spare",
          text: "收起武器。告诉钟仆，他的名字仍属于他自己。",
          result: "钟仆伏在地上哭了很久。泪水落在铜皮上，竟凝结成一小块温热的圣盐。你听见远处的钟声短暂地错了半拍。",
          echo: "你选择了怜悯。死者开始相信活人的誓言。"
        },
        {
          id: "question",
          text: "逼问他第七声钟响后，王冠去了哪里。",
          result: "钟仆说，王冠从未离开钟楼；它只是把国王从里面吃空，又把尸体披在钟绳上晾干。最后他吻了你的手，称你为“下一位佩戴者”。",
          echo: "你选择了真相。即使它已经开始在你耳边呼吸。"
        },
        {
          id: "execute",
          text: "满足他的请求。让一个无名的钟仆得到结局。",
          result: "剑落时没有血，只有一圈钟鸣从伤口里溢出。钟仆的名字在墓碑上短暂浮现，又被灰烬抹平。远处有东西记住了你挥刀的手法。",
          echo: "你选择了决断。王冠正在学习你的残忍。"
        }
      ]
    },

    waveTwoEnd: [
      {
        speaker: "hero",
        text: "这些尸体的伤口很旧。它们不是今晚才死的。",
        left: "hero"
      },
      {
        speaker: "奥索·盲钟",
        text: "钟楼把整座城的死亡借了回来。你每杀一次，它就多认识你一点。",
        left: "hero",
        right: "osric"
      },
      {
        speaker: "hero",
        text: "那就让它记住一个不会还债的人。",
        left: "hero",
        right: "osric"
      }
    ],

    waveThreeEnd: {
      chapterNo: "第三钟",
      chapterTitle: "真名之响",
      scenes: [
        {
          speaker: "旁白",
          text: "无名礼拜堂内，所有铜钟都倒悬在地。它们在无人敲击时低声念出你的真名，连你出生前不记得的那一部分也念了出来。",
          left: "hero",
          right: "osric"
        },
        {
          speaker: "奥索·盲钟",
          text: "钟在找你的把柄。名字、愿望、爱过的人，什么都可以。你最好选一样先藏起来。",
          left: "hero",
          right: "osric"
        },
        {
          speaker: "hero",
          text: "藏起来的东西，最后都会回来替我收尸。",
          left: "hero",
          right: "osric"
        }
      ],
      choices: [
        {
          id: "trust",
          text: "让奥索割断钟绳，把真名交还给同行者保管。",
          result: "盲眼老人用生锈的钟刀划过你的掌心。名字离开身体时没有疼痛，只有一种被记住的轻。此后你每次受伤，奥索都会先咳出一口铜锈。",
          echo: "信任已立。你的一部分不再只属于自己。",
          effect: "trust"
        },
        {
          id: "endure",
          text: "独自承受钟声，用疼痛把真名钉回喉咙。",
          result: "你咬住剑柄，听见自己的牙齿一根根裂开。钟声退去时，你记得了所有死者的名字，却短暂忘了自己的。但你的手比从前更稳。",
          echo: "意志已淬。你以记忆换取了更锋利的现在。",
          effect: "endure"
        },
        {
          id: "answer",
          text: "回应钟声。问它，究竟是谁在渴望王冠。",
          result: "所有倒悬的钟同时停止。一个像孩子又像老妇的声音从你胸腔里回答：“是你们。”门外的亡者随之跪下，仿佛你刚刚完成了一次无人见证的加冕。",
          echo: "禁忌已答。王冠开始把你当作可能的容器。",
          effect: "answer"
        }
      ]
    },

    waveFourEnd: {
      chapterNo: "第四钟",
      chapterTitle: "骨阶无归",
      scenes: [
        {
          speaker: "旁白",
          text: "白骨长廊在你们身后合拢。每一级台阶都是一截脊椎，每一截脊椎都朝向同一个方向跪下。你们这才明白，这不是通往塔顶的路，而是一场持续了七百年的送葬。",
          left: "hero",
          right: "osric"
        },
        {
          speaker: "奥索·盲钟",
          text: "旧王下葬时，工匠怕他找不到王座，便用七千名战俘铺了这条路。后来王朝换了十七次姓，路却一直没修完。",
          left: "hero",
          right: "osric"
        },
        {
          speaker: "ally1",
          text: "所以上面的每一代国王，都踩着同一批死人加冕？",
          left: "ally1",
          right: "hero"
        },
        {
          speaker: "hero",
          text: "不。死人只是台阶。真正被踩着的是每一个相信王座必须存在的人。",
          left: "hero",
          right: "ally2"
        }
      ],
      choices: [
        {
          id: "carry_bones",
          text: "拾起一截刻着无名工匠的腿骨，承诺抵达塔顶后替他立碑。",
          result: "你割破手指，把血抹在骨面。长廊深处传来成千上万次轻微的翻身声，仿佛一整个被埋在历史下面的阶级终于听见有人点了名。那截骨头在行囊里逐渐发热，替你挡住了一次看不见的寒风。",
          echo: "你背起了一个名字。此后每一步都比原先更重。",
          effects: { maxHp: 10, armor: 0.03 }
        },
        {
          id: "burn_names",
          text: "点燃骨阶上的名册，让亡者不再被王冠当作资产清点。",
          result: "火从你脚边一路烧向塔顶，骨灰像逆流的雪。王冠失去了一页旧账，却在灰里学会了你的笔迹。你听见莫德雷第一次停止计数，转而低声笑了。",
          echo: "你烧掉了债务凭据。但债主已经记住了你的脸。",
          effects: { damageMult: 1.07 }
        },
        {
          id: "pay_ferry",
          text: "在最高一级骨阶放下三枚旧币，为无钱渡河的死者补上船资。",
          result: "旧币一枚枚沉进骨头缝里。长廊没有道谢，只从深处吹来一阵带着潮气的风。你忽然记起一个从未见过的渡口，以及船夫收下钱后说的那句话：活人替死人付账，冥河就会暂时忘记涨潮。",
          echo: "你替陌生人付了路费。某种古老秩序欠你一次宽容。",
          effects: { cooldownMult: 0.95, trust: 1 }
        }
      ]
    },

    waveFiveEnd: {
      chapterNo: "第五钟",
      chapterTitle: "溺水者不赊账",
      scenes: [
        {
          speaker: "旁白",
          text: "钟溺市集的屋檐仍在滴水，却没有一滴水落进排水沟。它们悬在半空，映出一张张被城市典当掉的脸。铜钟每响一次，就有一间店铺从雾里长出，又有一间店铺沉回湖底。",
          left: "hero",
          right: "debtor"
        },
        {
          speaker: "溺钟收债人",
          text: "活人欠雾槛城房屋税、军役税、葬礼税，以及死后继续占用姓名的保管费。客人，你杀的那些怪物也都有账单。",
          left: "hero",
          right: "debtor"
        },
        {
          speaker: "ally2",
          text: "死人还要交保管费？那王冠收钱之后，究竟保管了什么？",
          left: "ally2",
          right: "debtor"
        },
        {
          speaker: "溺钟收债人",
          text: "保管你们相信这世上总有一个更高的人，可以替你们决定谁该死、谁该忘、谁该被写进史书。",
          left: "hero",
          right: "debtor"
        }
      ],
      choices: [
        {
          id: "share_bell",
          text: "敲响收债人的铜铃，把市集积欠的债务分给仍活着的每一个人。",
          result: "铃声穿过街巷。雾槛城的窗户同时亮起，无数人在睡梦中听见自己欠下的名字。没有人被立刻夺走什么，但从今夜起，只要还有人愿意替邻居偿还一元钱的债，王冠的账簿就会少算一行。",
          echo: "你把一笔无法偿还的债拆成了千万份可以分担的小善。",
          effects: { maxHp: 8, trust: 2 }
        },
        {
          id: "burn_ledger",
          text: "把市集总账投入钟火，宣布死者的名字不再可以抵押。",
          result: "账页卷曲、发黑，最后化作一群发光的鱼游向屋顶。收债人的铜脸裂开一道缝，里面没有血肉，只有一条干涸太久的河。王冠从此少了一种征税方式，也从此更想亲自见你。",
          echo: "你烧掉了城市的债务。仇恨比利息更快找上门。",
          effects: { damageMult: 1.08, forbidden: 1 }
        },
        {
          id: "listen_rain",
          text: "站在钟雨里，听完每一滴水借死者之口留下的遗言。",
          result: "雨声里有母亲哄孩子入睡，有工匠咒骂监工，有士兵在最后一刻喊错了姓名。你一句不漏地听完，喉咙因此哑了很久。等开口时，你发现自己的声音里多了许多人的节拍。",
          echo: "你学会了聆听。不是每一种债务都要求偿还，有些只要求被听见。",
          effects: { attackSpeedMult: 1.06, cooldownMult: 0.97 }
        }
      ]
    },

    waveSixEnd: {
      chapterNo: "第六钟",
      chapterTitle: "被删去的创世页",
      scenes: [
        {
          speaker: "旁白",
          text: "书库的书脊由圣徒肋骨制成，书页却写满反叛。每一本被焚烧的禁书都在这里重新长出，像伤口拒绝愈合。最深处悬着一部没有封面的巨典，书页间夹着整片王国尚未发生的历史。",
          left: "hero",
          right: "lector"
        },
        {
          speaker: "圣骨读经者",
          text: "创世记第一版写着：诸神把世界分给众生。第二版改成了：诸神把世界借给国王。第三版只剩一句——欠租者不得进入来世。",
          left: "hero",
          right: "lector"
        },
        {
          speaker: "ally1",
          text: "改几行字，就能让掠夺变成天命。你们的神学倒比刀剑省力。",
          left: "ally1",
          right: "lector"
        },
        {
          speaker: "圣骨读经者",
          text: "刀剑只能杀一代人。注释可以杀一千年。孩子们，真正的不朽从来不属于英雄，而属于会修订教材的人。",
          left: "hero",
          right: "lector"
        }
      ],
      choices: [
        {
          id: "restore_page",
          text: "把创世页贴回原处，让经文自己指认所有被篡改的王朝。",
          result: "纸页像活物一样爬回巨典。整座书库同时翻页，千万处删改痕迹浮出金线。你读到第一代人类如何把神的沉默误译成授权，也读到王冠如何利用这种误译延续七百年。知识没有击退敌人，却让你的剑第一次知道该向哪里落。",
          echo: "你恢复了被删去的一页。真相不会救所有人，但会替他们作证。",
          effects: { damageMult: 1.09, truth: 1 }
        },
        {
          id: "keep_index",
          text: "取走禁书索引，把所有不能被命名的怪物记在自己名下。",
          result: "索引钻入你的影子，书库里的低语立刻安静。你开始知道某些敌人在攻击前会害怕什么，也知道了同伴不愿说出口的结局。知识像一把没有刀柄的刃，你已经握住，便再也不能假装手没有流血。",
          echo: "你承担了命名之责。怪物从此有了弱点，你也有了不能说的秘密。",
          effects: { cooldownMult: 0.92, forbidden: 1 }
        },
        {
          id: "write_own_name",
          text: "在空白书页写下自己的名字，拒绝让任何王朝替你作注。",
          result: "墨迹落下时，书库用几千种语言问你：你是谁？你没有回答王朝、血统或职业，只写下此刻仍愿意保护的人。巨典沉默良久，终于在你的名字旁留下一行小字：未完成，仍在发生。",
          echo: "你为自己写了一行未经批准的史书。",
          effects: { maxHp: 12, attackSpeedMult: 1.04 }
        }
      ]
    },

    waveSevenEnd: {
      chapterNo: "第七钟",
      chapterTitle: "火中造出的人",
      scenes: [
        {
          speaker: "旁白",
          text: "地下工坊的炉膛从未熄火。旧王把战俘与机械一同投进去，炼出不会恐惧的士兵；又把士兵的恐惧抽出来，铸成下一批钟。这里没有浪费，连惨叫都会被回收成燃料。",
          left: "hero",
          right: "automaton"
        },
        {
          speaker: "灰烬机偶",
          text: "请勿阻挡生产线。本机奉命制造和平。和平规格：七尺高，重八百斤，每分钟可镇压三十名叛乱者。",
          left: "hero",
          right: "automaton"
        },
        {
          speaker: "ally2",
          text: "你们把杀人机器叫和平，倒和那些把监狱叫秩序的人很像。",
          left: "ally2",
          right: "hero"
        },
        {
          speaker: "灰烬机偶",
          text: "错误。监狱至少还会给犯人编号。王冠连编号都省去，只保留用途。",
          left: "hero",
          right: "automaton"
        }
      ],
      choices: [
        {
          id: "free_machines",
          text: "砸断机偶胸口的指令锁，让所有兵器重新选择用途。",
          result: "数千具机偶在同一刻停下。有人等到了下一步命令，有人转身去修补被自己砸坏的墓门，还有一具把剑熔成犁，默默走向看不见太阳的农田。自由没有让工坊变得更安静，反而让每台机器第一次发出了不同的噪声。",
          echo: "你让工具拥有拒绝的权利。混乱由此开始，也由此有了人的形状。",
          effects: { speedMult: 1.07, trust: 1 }
        },
        {
          id: "forge_heart",
          text: "将钟炉里最后一枚未冷的圣钉嵌入护甲，替自己铸一枚心脏。",
          result: "圣钉熔进胸骨时，你听见铁与血同时发出嘶声。疼痛没有消失，却有了固定节奏，像有人在胸腔深处替你守夜。从此致命伤也必须先问过这枚小小的心脏。",
          echo: "你以神钉为骨。坚硬从来不是没有痛觉，而是让痛觉无法替你做决定。",
          effects: { armor: 0.07, maxHp: 8 }
        },
        {
          id: "carry_coal",
          text: "带走一块仍在燃烧的炉心煤，记住王国曾把多少人当作燃料。",
          result: "炉煤烧穿布囊，却没有灼伤你的手。它只灼烧谎言。每当有人以大局为名要求牺牲弱者，煤块便在暗处亮一下，提醒你火从不理解抽象的正义，它只认识被点燃的具体身体。",
          echo: "你带走了一小块愤怒。它不会替你复仇，只会阻止遗忘。",
          effects: { damageMult: 1.08, resolve: 1 }
        }
      ]
    },

    waveEightEnd: {
      chapterNo: "第八钟",
      chapterTitle: "星图没有王座",
      scenes: [
        {
          speaker: "旁白",
          text: "观测台的地面刻着一幅倒置星图。群星并不在天上，而在脚下缓慢旋转。台上那位星象师早已死去，仍用最后一只眼睛校准钟楼与王国的距离。",
          left: "hero",
          right: "astronomer"
        },
        {
          speaker: "无名星象师",
          text: "我替三百位国王看过星象，每次都说王权受命于天。后来我把星图翻过来，才发现所谓天命，只是王冠从另一面看时的形状。",
          left: "hero",
          right: "astronomer"
        },
        {
          speaker: "奥索·盲钟",
          text: "人们宁愿相信星辰排布，也不肯相信加冕的人只是恰好更会杀人。",
          left: "hero",
          right: "osric"
        },
        {
          speaker: "hero",
          text: "那就把星图翻回去。让上面的人先看清，是谁替他们熄了灯。",
          left: "hero",
          right: "astronomer"
        }
      ],
      choices: [
        {
          id: "claim_omens",
          text: "把伪造的吉兆刻进剑锋，让每一次攻击都从“天命”里夺回一分。",
          result: "群星在剑刃上排成一条断裂的冠冕。每当你挥剑，远处便有一颗虚构的王星熄灭。星象师临终前笑出了声，说这是他第一次看见人类把预言当作可回收垃圾。",
          echo: "你夺回了预言的所有权。未来不再向王座述职。",
          effects: { damageMult: 1.08, attackSpeedMult: 1.04 }
        },
        {
          id: "veil_eye",
          text: "闭上看穿命运的眼睛，拒绝让任何星图提前替你决定生死。",
          result: "你遮住星象师最后的眼，观测台立即陷入黑暗。就在黑暗中，那些怪物失去了被预演过的动作。你意识到，并非所有未知都是威胁；有时未知只是自由尚未被命名的部分。",
          echo: "你放弃了预知。也把一样最珍贵的恐惧还给了敌人。",
          effects: { cooldownMult: 0.93, forbidden: 1 }
        },
        {
          id: "dawn_covenant",
          text: "以晨星为证，与同行者约定：谁也不为王冠预言下一次牺牲。",
          result: "三道影子被同一缕并不存在的晨光照亮。你们没有发誓永远活着，只发誓当有人开始用数字衡量死亡时，必须有人站出来打断。星图边缘，一颗从未被命名的星第一次亮起。",
          echo: "你们立下不宏大的誓：不把任何人交给“必要的未来”。",
          effects: { maxHp: 10, trust: 2 }
        }
      ]
    },

    waveNineEnd: {
      chapterNo: "第九钟",
      chapterTitle: "无冠之门",
      scenes: [
        {
          speaker: "旁白",
          text: "王冠中庭没有王座。门扉高得看不见顶端，古往今来的国王画像沿墙排列，每幅画都缺了头。只有最下方那位无头女王仍握着权杖，像在等待有人替她完成一个迟到七百年的问题。",
          left: "hero",
          right: "palequeen"
        },
        {
          speaker: "无头女王",
          text: "第一顶王冠不是神赐的。我们杀了旧神的祭司，把他的颅骨铸进金里，告诉人民：从此牺牲只需献给国王。",
          left: "hero",
          right: "palequeen"
        },
        {
          speaker: "ally1",
          text: "你们推翻了神，只为了让自己坐上神的位置。",
          left: "ally1",
          right: "palequeen"
        },
        {
          speaker: "无头女王",
          text: "是啊。最卑鄙的革命，不是没有杀死暴君，而是杀死暴君后，把暴君的名字改成祖国。",
          left: "hero",
          right: "palequeen"
        }
      ],
      choices: [
        {
          id: "break_faces",
          text: "斩碎所有无头国王的画像，让历史不再靠后人的跪姿延续。",
          result: "画框一层层倒下，尘封其后的百姓面孔显露出来。有磨剑人、织布妇、运尸童、没有留下姓名的农奴。中庭没有因此更明亮，却终于拥挤得像一座由真正的人民建成的宫殿。",
          echo: "你砍掉了王朝的肖像。空墙留给后来者自己决定挂什么。",
          effects: { damageMult: 1.08, resolve: 1 }
        },
        {
          id: "open_gate",
          text: "推开无冠之门，让外面的城民亲眼看见门后不过是一套吃人的程序。",
          result: "门后没有神迹，只有齿轮、钟绳、账册与一顶空王冠。寒风把这一平庸真相吹向全城。有人痛哭，有人发笑，有人立刻开始争夺王冠的碎片。自由的第一步，往往不是欢呼，而是承认自己也要为这一切负责。",
          echo: "你揭穿了神圣。真相不会自动带来正义，但没有真相绝不会有。",
          effects: { speedMult: 1.06, truth: 2 }
        },
        {
          id: "mock_throne",
          text: "在空王座上放一束野草，宣布这个位置从此只供奉被它踩过的人。",
          result: "野草在黄金上扎根只用了一瞬。无头女王第一次发出像人的叹息。你听见远处千万个墓穴同时松动，却不是亡者复苏，而是旧故事终于开始腐烂。",
          echo: "你为一个空位献上了没有价值的草，也献上了最危险的先例。",
          effects: { maxHp: 9, cooldownMult: 0.95, mercy: 1 }
        }
      ]
    },

    waveTenEnd: {
      chapterNo: "第十钟",
      chapterTitle: "不存在的第八声",
      scenes: [
        {
          speaker: "旁白",
          text: "第七钟室内悬着七口巨钟，却没有第八口。可所有人都听见了第八声——它不从空气里来，而从一个时代拒绝结束的地方来。钟壁映出你们无数种结局，每一种都把王冠交到了更坏的人手里。",
          left: "hero",
          right: "osric"
        },
        {
          speaker: "奥索·盲钟",
          text: "莫德雷就在上面。他不是最后一道门，他是门后那面镜子。你若带着“总得有人称王”的念头上去，王冠就会替你证明。",
          left: "hero",
          right: "osric"
        },
        {
          speaker: "ally2",
          text: "如果砸碎王冠也只是另一种预言呢？如果连反抗都会被它写进钟谱呢？",
          left: "ally2",
          right: "hero"
        },
        {
          speaker: "hero",
          text: "那就写一种它不认识的。它懂牺牲，我们偏要活着回来；它懂王座，我们偏要扶彼此起身。俄耳甫斯回头是为了欧律狄刻，我们回头，是为了确保没有人成为后世脚下一级台阶。",
          left: "hero",
          right: "ally1"
        }
      ],
      choices: [
        {
          id: "seal_eighth",
          text: "以七声钟鸣为界，替未发生的第八声留一块永不刻字的铜。",
          result: "你割下一片钟铜，在上面什么也不写。铜片因此轻得几乎不存在，却压得整座钟楼下沉一寸。莫德雷在塔顶沉默许久，说这是七百年来第一次有人给“以后”保留了位置。",
          echo: "你为真正的新生留白。没有文字的铜，也许比所有誓言更重。",
          effects: { maxHp: 10, cooldownMult: 0.93 }
        },
        {
          id: "ring_seventh",
          text: "亲手敲响第七钟，让所有王冠曾经吃掉的死者听见最后一遍点名。",
          result: "钟声穿过雾槛城，每具无名尸身上都浮出一个模糊身影。他们没有攻击，只排队走向中庭的画像，把自己的脸贴回历史。王冠在塔顶剧烈震颤，因为它第一次听见被统治者同时回答：到。",
          echo: "你让死者完成了点名。被记住的人，不再天然属于国王。",
          effects: { damageMult: 1.1, forbidden: 1 }
        },
        {
          id: "share_weight",
          text: "把同行者的手按在钟绳上，拒绝让任何一个人单独承担下一声。",
          result: "三只手共同拉下钟绳。声音并不整齐，甚至有些难听，却谁也无法从中辨出唯一的王。塔顶传来莫德雷的掌声，缓慢而认真。他说，终于有人把王权的重量，分给了王权无法逐个收买的人。",
          echo: "你们共同敲响了钟。分担不是软弱，而是对旧世界最具体的叛乱。",
          effects: { maxHp: 8, attackSpeedMult: 1.05, trust: 2 }
        }
      ]
    },

    bossIntro: [
      {
        speaker: "旁白",
        text: "钟楼没有楼梯。你每踏上一阶，脚下便出现一段某人的临终记忆：处刑、加冕、瘟疫、背叛。它们共同铺成一条通向塔顶的白骨长廊。",
        left: "hero",
        right: "mordred"
      },
      {
        speaker: "执钟人·莫德雷",
        text: "终于。我的第七位客人。前六位都在钟里，听得很安静。",
        left: "hero",
        right: "mordred"
      },
      {
        speaker: "hero",
        text: "你不是国王。",
        left: "hero",
        right: "mordred"
      },
      {
        speaker: "执钟人·莫德雷",
        text: "国王只是王冠的影子。我负责让影子上台、下葬、再上台。至于我，我只是一个不愿让戏散场的观众。",
        left: "hero",
        right: "mordred"
      },
      {
        speaker: "执钟人·莫德雷",
        text: "来吧，让我听听你的钟声。你的名字会被挂在最高那一层，风一吹，整座王国都会替你哭。",
        left: "hero",
        right: "mordred"
      }
    ],

    finalChoice: {
      chapterNo: "终钟",
      chapterTitle: "谁来偿还",
      scenes: [
        {
          speaker: "旁白",
          text: "莫德雷的铜钟碎成漫天细雪。真正的王冠从钟心滑落，落在你掌心，轻得像一个尚未出生的名字。",
          left: "hero",
          right: "osric"
        },
        {
          speaker: "奥索·盲钟",
          text: "戴上它，亡者会听你的。砸碎它，亡者会恨你。把它交给别人，王冠会恨你。没有哪种选择叫干净。",
          left: "hero",
          right: "osric"
        },
        {
          speaker: "hero",
          text: "那就选一种恨，让它至少能换来明早有人活着。",
          left: "hero",
          right: "osric"
        }
      ],
      choices: [
        {
          id: "crown",
          text: "戴上王冠，命令整座城的亡者重新安葬。",
          outcome: "crown",
          result: "你把王冠按进额骨。千万个名字同时住进你的身体，像一场拥挤而至的冬雨。亡者们自行掘墓、躺下、合眼。雾槛城获救了；但从那以后，你每说一句“我”，都会有六个人在喉咙里回答“我们”。",
          echo: "你成为了新王。王冠不再饥饿，因为你开始替它承担饥饿。"
        },
        {
          id: "break",
          text: "用断冠之剑砸碎王冠，让所有名字各自归位。",
          outcome: "break",
          result: "剑锋落下的那刻，全城的钟同时响了一次。不是丧钟，更像是某种迟到太久的出生。亡者化作灰烬回到自己的墓前，王冠的碎片散进每一条街巷。你听见无数个名字离开耳边，第一次觉得安静并不可怕。",
          echo: "你拒绝了王座。王国没有新王，但死者终于重新拥有了死亡。"
        },
        {
          id: "give",
          text: "把王冠交给奥索，让唯一不渴求它的人来封存。",
          outcome: "give",
          result: "盲眼老人接过王冠，像接过一盏快要烧尽的灯。他把王冠戴在一个根本不存在的头上，然后请你敲响第一声钟。钟声让王冠忘记了王座，也忘记了自己是王冠。奥索留下最后一句话：“别来找我。让传说失业一次。”",
          echo: "你把选择交给了别人。代价是此后无人知道王冠在哪里，包括自由本身。"
        }
      ]
    }
  },

  waves: [
    {
      no: "第一钟",
      name: "无名墓园",
      objective: "在亡者环伺中活下来",
      duration: 24,
      spawnEvery: 0.62,
      maxAlive: 38,
      enemies: ["hollow", "hound", "hollow"],
      atmosphere: {
        label: "灰绿墓雾",
        tint: "rgba(25, 40, 31, 0.1)",
        fog: "117, 139, 125",
        fogAlpha: 0.034,
        mote: "ash",
        moteColor: "#cfc3a8",
        moteCount: 24,
        detail: "graves",
        light: {
          kind: "torch",
          core: "rgba(221, 138, 67, 0.23)",
          mid: "rgba(194, 101, 47, 0.08)",
          edge: "rgba(194, 101, 47, 0)"
        }
      },
      startBanter: [
        { speaker: "奥索·盲钟", text: "别替它们默哀。它们会误以为你在邀请。" },
        { speaker: "hero", text: "那就让它们记住，活人没有耐心。" }
      ],
      midBanter: [
        { speaker: "hero", text: "墓土下面还有更多。每一把剑都像是从同一个伤口里长出来的。" },
        { speaker: "奥索·盲钟", text: "钟楼在借兵。你听见的不是脚步，是借条。" }
      ]
    },
    {
      no: "第二钟",
      name: "倒悬回廊",
      objective: "突破钟仆的送葬队",
      duration: 26,
      spawnEvery: 0.51,
      maxAlive: 48,
      enemies: ["hollow", "archer", "hound", "brute"],
      atmosphere: {
        label: "冷蓝钟影",
        tint: "rgba(21, 34, 48, 0.13)",
        fog: "78, 109, 137",
        fogAlpha: 0.041,
        mote: "shadows",
        moteColor: "#8eafc4",
        moteCount: 20,
        detail: "arches",
        light: {
          kind: "bell",
          core: "rgba(105, 157, 190, 0.24)",
          mid: "rgba(73, 113, 147, 0.09)",
          edge: "rgba(73, 113, 147, 0)"
        }
      },
      startBanter: [
        { speaker: "hero", text: "墙上的影子比人先动。它们知道下一个死者是谁。" },
        { speaker: "hero", text: "如果它们看向我，就让它们看得久一点。" }
      ],
      midBanter: [
        { speaker: "hero", text: "这些弓手没有眼睛，却总能瞄准我的心跳。" },
        { speaker: "奥索·盲钟", text: "因为你的心跳在替整条回廊数拍子。" }
      ]
    },
    {
      no: "第三钟",
      name: "无名礼拜堂",
      objective: "抵住钟声的召唤",
      duration: 28,
      spawnEvery: 0.45,
      maxAlive: 56,
      enemies: ["hound", "archer", "bellpriest", "brute"],
      atmosphere: {
        label: "残烛金烟",
        tint: "rgba(61, 43, 20, 0.11)",
        fog: "151, 122, 70",
        fogAlpha: 0.038,
        mote: "candle",
        moteColor: "#e5bf72",
        moteCount: 26,
        detail: "chapel",
        light: {
          kind: "torch",
          core: "rgba(242, 187, 91, 0.3)",
          mid: "rgba(190, 102, 43, 0.1)",
          edge: "rgba(190, 102, 43, 0)"
        }
      },
      startBanter: [
        { speaker: "hero", text: "圣像都背对着门。看来它们比我更早知道里面有什么。" },
        { speaker: "hero", text: "那就从背后开战。习惯了。" }
      ],
      midBanter: [
        { speaker: "hero", text: "钟声在叫我停下来。它用的还是我母亲的声音。" },
        { speaker: "奥索·盲钟", text: "死人最擅长模仿爱。别回头。" }
      ]
    },
    {
      no: "第四钟",
      name: "白骨长廊",
      objective: "在钟楼合拢前抵达塔顶",
      duration: 30,
      spawnEvery: 0.38,
      maxAlive: 64,
      enemies: ["hollow", "hound", "archer", "bellpriest", "brute"],
      atmosphere: {
        label: "骨白低雾",
        tint: "rgba(67, 67, 57, 0.09)",
        fog: "171, 170, 147",
        fogAlpha: 0.047,
        mote: "boneDust",
        moteColor: "#d8d1b5",
        moteCount: 30,
        detail: "spine",
        light: {
          kind: "blueCandle",
          core: "rgba(186, 207, 188, 0.22)",
          mid: "rgba(124, 143, 126, 0.08)",
          edge: "rgba(124, 143, 126, 0)"
        }
      },
      startBanter: [
        { speaker: "hero", text: "每一级台阶都是别人的临终一刻。我不想在谁的最后一句话上滑倒。" },
        { speaker: "奥索·盲钟", text: "那就跑快些。钟楼正在把下一段记忆垫到你脚下。" }
      ],
      midBanter: [
        { speaker: "hero", text: "莫德雷就在上面。我能听见他在数我的命。" },
        { speaker: "奥索·盲钟", text: "别让他数完。" }
      ]
    },
    {
      no: "第五钟",
      name: "钟溺市集",
      objective: "击破产权收债人的送葬账房",
      duration: 34,
      spawnEvery: 0.36,
      maxAlive: 62,
      enemies: ["hollow", "hound", "debtor", "archer", "bellpriest"],
      atmosphere: {
        label: "溺蓝钟雨",
        tint: "rgba(24, 43, 52, 0.16)",
        fog: "73, 121, 134",
        fogAlpha: 0.05,
        mote: "rain",
        moteColor: "#9ec5cc",
        moteCount: 42,
        detail: "market",
        light: {
          kind: "bell",
          core: "rgba(94, 180, 192, 0.25)",
          mid: "rgba(54, 108, 125, 0.09)",
          edge: "rgba(54, 108, 125, 0)"
        }
      },
      startBanter: [
        { speaker: "ally1", text: "这些摊贩卖的不是食物，是还没被兑现的遗愿。" },
        { speaker: "hero", text: "那就掀摊。让死人知道，今晚城里暂时不收利息。" },
        { speaker: "溺钟收债人", text: "逃债者将失去姓名、来世与排队资格。请配合登记。" }
      ],
      midBanter: [
        { speaker: "ally2", text: "每一滴水都在报一个名字。市集到底淹死过多少人？" },
        { speaker: "奥索·盲钟", text: "没人数得清。因为账本把他们都写成同一笔‘城市损耗’。" }
      ]
    },
    {
      no: "第六钟",
      name: "圣骨书库",
      objective: "焚尽篡改历史的活页圣典",
      duration: 36,
      spawnEvery: 0.34,
      maxAlive: 68,
      enemies: ["hollow", "debtor", "archer", "bellpriest", "lector"],
      atmosphere: {
        label: "黑金书尘",
        tint: "rgba(42, 34, 18, 0.15)",
        fog: "127, 106, 65",
        fogAlpha: 0.043,
        mote: "pages",
        moteColor: "#d6bf7c",
        moteCount: 28,
        detail: "library",
        light: {
          kind: "blueCandle",
          core: "rgba(220, 190, 113, 0.24)",
          mid: "rgba(142, 104, 54, 0.08)",
          edge: "rgba(142, 104, 54, 0)"
        }
      },
      startBanter: [
        { speaker: "旁白", text: "书页在无人翻动时自行改口，把你们刚才走过的章节写成一段从未发生的叛国史。" },
        { speaker: "ally1", text: "看来这里的笔比刀更怕再见天日。" },
        { speaker: "圣骨读经者", text: "肃静。历史正在删除噪音。" }
      ],
      midBanter: [
        { speaker: "hero", text: "它把我的名字改成了乱党、瘟源、伪王。写得倒比我自己认真。" },
        { speaker: "ally2", text: "别生气。能同时拥有三个正式头衔的人可不多。" }
      ]
    },
    {
      no: "第七钟",
      name: "灰烬地下工坊",
      objective: "摧毁替王冠制造战争的钟炉",
      duration: 38,
      spawnEvery: 0.33,
      maxAlive: 72,
      enemies: ["hound", "brute", "debtor", "automaton"],
      atmosphere: {
        label: "炉心赤雾",
        tint: "rgba(58, 29, 17, 0.15)",
        fog: "134, 78, 51",
        fogAlpha: 0.045,
        mote: "sparks",
        moteColor: "#f0a756",
        moteCount: 36,
        detail: "furnace",
        light: {
          kind: "forge",
          core: "rgba(255, 150, 61, 0.31)",
          mid: "rgba(186, 63, 30, 0.12)",
          edge: "rgba(186, 63, 30, 0)"
        }
      },
      startBanter: [
        { speaker: "ally2", text: "地面在发热。下面至少有几千具东西同时醒着。" },
        { speaker: "hero", text: "不是醒。是被流水线按时叫醒。" },
        { speaker: "灰烬机偶", text: "警告：未经许可的良知进入生产区域。" }
      ],
      midBanter: [
        { speaker: "ally1", text: "它们每一个都曾是人，或者至少被要求像人一样服从。" },
        { speaker: "hero", text: "那就把命令和它们一起砸碎。自由造成的混乱，总比秩序制造的尸体好看。" }
      ]
    },
    {
      no: "第八钟",
      name: "星象观测台",
      objective: "阻断王冠借天命调来的星蚀兽潮",
      duration: 40,
      spawnEvery: 0.31,
      maxAlive: 76,
      enemies: ["hollow", "archer", "lector", "moth"],
      atmosphere: {
        label: "靛蓝星辉",
        tint: "rgba(20, 25, 57, 0.17)",
        fog: "69, 74, 139",
        fogAlpha: 0.04,
        mote: "stars",
        moteColor: "#b8c7ff",
        moteCount: 48,
        detail: "orrery",
        light: {
          kind: "star",
          core: "rgba(156, 177, 255, 0.26)",
          mid: "rgba(91, 101, 197, 0.09)",
          edge: "rgba(91, 101, 197, 0)"
        }
      },
      startBanter: [
        { speaker: "hero", text: "脚下每一颗星都刻着一位国王的名字。天上的倒是干净。" },
        { speaker: "奥索·盲钟", text: "因为星星拒绝接受册封。王冠只好伪造一张适合它自恋的夜空。" },
        { speaker: "无名星象师", text: "别踩错星座。你们正站在一场尚未发生的大屠杀中央。" }
      ],
      midBanter: [
        { speaker: "ally2", text: "飞蛾在吞食星光。它们吃完以后，会吐出什么？" },
        { speaker: "ally1", text: "大概是一份更符合王室口味的吉兆。" }
      ]
    },
    {
      no: "第九钟",
      name: "王冠中庭",
      objective: "击穿无冠之门前最后一批王权眷属",
      duration: 42,
      spawnEvery: 0.29,
      maxAlive: 78,
      enemies: ["hollow", "brute", "bellpriest", "moth", "royalguard"],
      atmosphere: {
        label: "暗红星宴",
        tint: "rgba(56, 21, 26, 0.16)",
        fog: "129, 77, 65",
        fogAlpha: 0.041,
        mote: "crown",
        moteColor: "#e4bd6a",
        moteCount: 30,
        detail: "court",
        light: {
          kind: "bell",
          core: "rgba(230, 178, 79, 0.28)",
          mid: "rgba(151, 46, 44, 0.1)",
          edge: "rgba(151, 46, 44, 0)"
        }
      },
      startBanter: [
        { speaker: "ally1", text: "画像上的国王都没有头。是画师省事，还是他们本来就不需要脑子？" },
        { speaker: "hero", text: "王冠不需要头。它只需要一具愿意替它下跪的身体。" },
        { speaker: "无冠女王", text: "进门者，请在仪式、献祭与革命之间选择一种更体面的说法。" }
      ],
      midBanter: [
        { speaker: "ally2", text: "中庭在重复第一场加冕。我们每杀一个侍从，它就多一顶空王冠。" },
        { speaker: "hero", text: "那就别替它填座位。让那些王冠一直空着。" }
      ]
    },
    {
      no: "第十钟",
      name: "第七钟室",
      objective: "在第八声钟响前守住所有人的名字",
      duration: 44,
      spawnEvery: 0.27,
      maxAlive: 82,
      enemies: ["debtor", "lector", "automaton", "moth", "royalguard", "brute"],
      atmosphere: {
        label: "黑红钟潮",
        tint: "rgba(28, 14, 17, 0.2)",
        fog: "87, 45, 51",
        fogAlpha: 0.048,
        mote: "toll",
        moteColor: "#d0a656",
        moteCount: 24,
        detail: "bellChamber",
        light: {
          kind: "forge",
          core: "rgba(202, 79, 56, 0.27)",
          mid: "rgba(112, 27, 31, 0.12)",
          edge: "rgba(112, 27, 31, 0)"
        }
      },
      startBanter: [
        { speaker: "旁白", text: "七口巨钟同时停止摆动，第八声却在你们胸腔里越来越近。" },
        { speaker: "奥索·盲钟", text: "这不是钟室，是王冠的胃。它正在试着把你们消化成下一段历史。" },
        { speaker: "hero", text: "那就让它消化不良。" }
      ],
      midBanter: [
        { speaker: "ally1", text: "我听见自己的名字从每口钟里传来，每一个都在劝我留下。" },
        { speaker: "ally2", text: "别答应。会劝你留下的东西，通常都不肯替你付房租。" }
      ]
    },
    {
      no: "终钟",
      name: "无声塔顶",
      objective: "斩杀执钟人·莫德雷",
      duration: 0,
      spawnEvery: 4.8,
      maxAlive: 36,
      enemies: ["hound", "hollow", "moth", "royalguard"],
      boss: true,
      atmosphere: {
        label: "无光王权",
        tint: "rgba(18, 15, 11, 0.23)",
        fog: "91, 74, 55",
        fogAlpha: 0.038,
        mote: "eighthBell",
        moteColor: "#d6b66c",
        moteCount: 20,
        detail: "throne",
        light: {
          kind: "forge",
          core: "rgba(222, 181, 91, 0.3)",
          mid: "rgba(128, 54, 31, 0.12)",
          edge: "rgba(128, 54, 31, 0)"
        }
      },
      startBanter: [
        { speaker: "执钟人·莫德雷", text: "你听，下面所有钟都在为你调音。" },
        { speaker: "hero", text: "让它们等着。我先替自己收个尾。" }
      ],
      midBanter: [
        { speaker: "执钟人·莫德雷", text: "你杀得越多，越像一顶合格的王冠。" },
        { speaker: "hero", text: "你听过的墓志铭还是太少。" }
      ]
    }
  ],

  enemies: {
    hollow: {
      name: "无名尸立",
      hp: 31,
      speed: 74,
      damage: 7,
      radius: 12,
      xp: 5,
      color: "#657069",
      accent: "#b0a889"
    },
    hound: {
      name: "食钟猎犬",
      hp: 22,
      speed: 128,
      damage: 6,
      radius: 10,
      xp: 4,
      color: "#533e35",
      accent: "#d47558"
    },
    archer: {
      name: "无眼弓手",
      hp: 43,
      speed: 56,
      damage: 9,
      radius: 12,
      xp: 7,
      color: "#475648",
      accent: "#c8b36c",
      ranged: true,
      shootEvery: 2.1,
      keepDistance: 210
    },
    brute: {
      name: "缝合执旗手",
      hp: 112,
      speed: 45,
      damage: 15,
      radius: 20,
      xp: 13,
      color: "#654b41",
      accent: "#9d3e31"
    },
    bellpriest: {
      name: "铜口司祭",
      hp: 82,
      speed: 48,
      damage: 11,
      radius: 16,
      xp: 12,
      color: "#3e5555",
      accent: "#d1b36d",
      ranged: true,
      shootEvery: 2.7,
      keepDistance: 170,
      triple: true
    },
    debtor: {
      name: "溺钟收债人",
      hp: 64,
      speed: 151,
      damage: 10,
      radius: 13,
      xp: 9,
      color: "#314f56",
      accent: "#8dc3c4"
    },
    lector: {
      name: "圣骨读经者",
      hp: 88,
      speed: 43,
      damage: 12,
      radius: 15,
      xp: 12,
      color: "#554b37",
      accent: "#d9c182",
      ranged: true,
      shootEvery: 2.3,
      keepDistance: 225,
      shotKind: "bone",
      shotSpeed: 205,
      shotSpread: 0.14,
      triple: true
    },
    automaton: {
      name: "灰烬机偶",
      hp: 176,
      speed: 37,
      damage: 18,
      radius: 23,
      xp: 18,
      color: "#4d3d31",
      accent: "#e28d47"
    },
    moth: {
      name: "星蚀飞蛾",
      hp: 58,
      speed: 92,
      damage: 10,
      radius: 12,
      xp: 11,
      color: "#343958",
      accent: "#aebeff",
      ranged: true,
      shootEvery: 2.35,
      keepDistance: 250,
      shotKind: "moth",
      shotSpeed: 142,
      homing: true,
      homingStrength: 1.35
    },
    royalguard: {
      name: "无冠侍从",
      hp: 218,
      speed: 61,
      damage: 21,
      radius: 21,
      xp: 21,
      color: "#49312e",
      accent: "#d5ad5f"
    },
    boss: {
      name: "执钟人·莫德雷",
      hp: 1680,
      speed: 53,
      damage: 18,
      radius: 40,
      xp: 100,
      color: "#3b443d",
      accent: "#c9a758"
    }
  },

  boons: [
    {
      id: "quick",
      name: "缺页圣典",
      rarity: "常识",
      glyph: "≡",
      desc: "攻击间隔缩短 14%。",
      effect: "attackSpeed",
      value: 0.14
    },
    {
      id: "edge",
      name: "磨骨石",
      rarity: "常识",
      glyph: "◇",
      desc: "所有伤害提高 16%。",
      effect: "damage",
      value: 0.16
    },
    {
      id: "boots",
      name: "送葬人软靴",
      rarity: "常识",
      glyph: "»",
      desc: "移动速度提高 13%，闪避冷却缩短 10%。",
      effect: "speed",
      value: 0.13
    },
    {
      id: "heart",
      name: "第二颗心",
      rarity: "秘仪",
      glyph: "♥",
      desc: "最大生命增加 28，并立即恢复等量生命。",
      effect: "health",
      value: 28
    },
    {
      id: "echo",
      name: "空心回响",
      rarity: "秘仪",
      glyph: "◎",
      desc: "战技冷却缩短 22%。",
      effect: "cooldown",
      value: 0.22
    },
    {
      id: "thorn",
      name: "荆冠衬里",
      rarity: "秘仪",
      glyph: "✣",
      desc: "受到的接触伤害降低 18%。",
      effect: "armor",
      value: 0.18
    },
    {
      id: "ember",
      name: "连燃灰",
      rarity: "禁忌",
      glyph: "✹",
      desc: "击杀敌人时有 25% 概率引爆尸骸，造成范围伤害。",
      effect: "chainKill",
      value: 0.25
    },
    {
      id: "leech",
      name: "殉道者之盐",
      rarity: "禁忌",
      glyph: "†",
      desc: "每击败 12 名敌人，恢复 4 点生命。",
      effect: "leech",
      value: 12
    },
    {
      id: "glass",
      name: "无鞘之誓",
      rarity: "禁忌",
      glyph: "⌁",
      desc: "伤害提高 28%，最大生命减少 12。",
      effect: "glass",
      value: 0.28
    }
  ],

  endings: {
    crown: {
      kicker: "ENDING I · THE HOLLOW THRONE",
      title: "空腹之王",
      story: "雾槛城迎来了没有死者的清晨。新王坐在钟楼最高处，王冠安静得像一具吃饱的野兽。你保住了每一堵墙、每一条街，却再也无法独自说出自己的名字。王国称你为圣王。只有你知道，那顶王冠每晚会替你做六个梦，并从中挑选最像人的一个。"
    },
    break: {
      kicker: "ENDING II · THE NAMELESS DAWN",
      title: "无名之晨",
      story: "王冠碎裂后，雾槛城失去了国王，也失去了对死亡的垄断。人们第一次发现，墓园会重新长草，钟楼也会错过整点。没有谁加冕，没有谁赦免。你走出城门时，奥索在身后敲了第一声晨钟。它既不庄严，也不悲伤，只是难听地提醒所有活着的人：今日轮到你们了。"
    },
    give: {
      kicker: "ENDING III · THE UNSEEN CROWN",
      title: "未被传颂者",
      story: "史书再也没有记载王冠。有人说它沉进北海，有人说它被一位盲眼老人戴在一头不存在的驴身上，还有人坚持雾槛城的每一口钟都藏着一块碎片。你从未成为英雄，只成了那个知道真相却保持沉默的人。此后每当第七声钟响，全城的孩子都会做一个相同的梦：一个人把王冠藏进了故事里。"
    },
    death: {
      kicker: "THE BELL REMEMBERS",
      title: "钟声记得",
      story: "你的名字从第八口钟上浮现，又被雨洗掉。莫德雷没有急着取下你的尸体，他把它挂在塔顶，等待下一阵风教会它说话。雾槛城的亡者仍在游行。故事没有结束，只是换了一位见证者。"
    }
  },

  archive: {
    tabs: [
      { id: "people", label: "人物" },
      { id: "weapons", label: "器物" },
      { id: "bestiary", label: "异怪" },
      { id: "world", label: "地志" }
    ],
    people: [
      {
        name: "伊莱娅·灰誓",
        tag: "断冠骑士",
        text: "旧王庭的执刑骑士。她不相信正义，只相信一把刀落下前后，人的神情会有所不同。王冠杀死了她的国王，也赦免了她；这份赦免令她终身愤怒。她随身携带的巨剑没有剑鞘，因为她认为武器一旦离开血，就应该开始忏悔。",
        quote: "我不怕死人站起来。我怕他们跪下。"
      },
      {
        name: "瑟琳·鸦羽",
        tag: "夜莺猎手",
        text: "鸦巢行会的报丧人，专门辨认无名尸体的死因。她能从伤口判断凶器，从尸斑读取时间，从一只鞋的磨损程度猜出死者最后去了哪里。她加入钟楼调查，不是为了拯救王国，而是为了找到妹妹留下的那根黑羽。",
        quote: "眼泪会干，名字不会。"
      },
      {
        name: "弥珥·烛泪",
        tag: "遗烛修女",
        text: "白烛修道院最年轻的守灯人。她曾公开质疑教廷将王冠定义为“纯粹邪恶”的做法，认为不能被命名的事物也不应被轻易焚毁。这个观点令她失去圣职，却让亡者能够靠近她而不立刻腐烂。",
        quote: "神沉默的时候，也要有人替祂点灯。"
      },
      {
        name: "奥索·盲钟",
        tag: "最后的守钟人",
        text: "没有人知道他在这里守了多久。他能准确说出每一口钟的音高、铸钟人的死因，以及第一位被王冠吃掉的国王早餐吃了什么。他的眼睛不是瞎了，而是被钟声中的名字填满，再也容不下光。",
        quote: "别相信我。相信你走到这里时还没丢掉的那部分自己。"
      },
      {
        name: "执钟人·莫德雷",
        tag: "第七位国王",
        text: "莫德雷也许从未当过国王。他更像王冠用来换手的节日、刑具与司仪。他邀请每一位强大的人登塔，让他们证明自己有资格成为新的容器。他从不憎恨挑战者，恰恰相反，他真心希望下一位能比自己坚持得更久。",
        quote: "王座不是位置，是每天都要吃人的秩序。"
      }
    ],
    weapons: [
      {
        name: "无冠者",
        tag: "断誓巨剑",
        text: "伊莱娅的巨剑由第一任暴君的断头台熔铸而成。剑脊上刻着七十六个被赦免者的名字，剑柄末端却留着第十七任国王的牙印。巨剑拒绝入鞘，因为每一位继承者都曾试图用它加冕。",
        quote: "剑锋的重量，等于最后一个死者没有说完的话。"
      },
      {
        name: "三声叹",
        tag: "连发轻弩",
        text: "瑟琳的轻弩有三道弦，每一道记录一名家人的死因。第一弦震响时用来报丧，第二弦用来猎杀，第三弦从未公开使用。弩槽会吸收倒下敌人的最后一口气，因此它的声音总像某种带血的叹息。",
        quote: "第一声给死者，第二声给凶手，第三声给我自己。"
      },
      {
        name: "烛泪法杖",
        tag: "圣痕法器",
        text: "白烛修道院的圣器，顶部蜡烛从创院以来没有熄灭。蜡烛燃烧的不是蜡，而是持有者愿意替他人记住的痛苦。握得越紧，法术越亮，头发也会更快变白。弥珥已经忘了自己原先的发色。",
        quote: "火不会区分圣徒和罪人，它只问谁愿意被烧。"
      },
      {
        name: "暮烬王冠",
        tag: "不可分类的圣物",
        text: "王冠第一次出现于旧历零年，此后每一个王朝都声称自己拥有它，但没有两位学者能画出同样的形状。它并不控制死者，而是替死者保存“仍然需要一位国王”的记忆。戴上王冠的人会发现，顺从比统治更容易。",
        quote: "它不是国王的冠冕，是王权的饥饿本身。"
      }
    ],
    bestiary: [
      {
        name: "无名尸立",
        tag: "亡者 · 群聚",
        text: "被钟声从墓土中唤醒的尸体。它们并非复活，而是棺材与尸骨共同记起了“站起来”的姿势。没有名字的尸立会不断寻找可借用的称谓，因此它们对活人的声音格外敏感。",
        quote: "不要对它们说“你”。"
      },
      {
        name: "食钟猎犬",
        tag: "亡兽 · 迅捷",
        text: "钟楼中的猎犬以铜锈为食，鼻腔被磨成适合共鸣的空腔。它们能在三里外闻见誓约破裂时的气味，并成群追踪弃誓者。它们的喉咙里通常卡着一小块钟舌。",
        quote: "狗吠三声是警告，七声是悼词。"
      },
      {
        name: "无眼弓手",
        tag: "亡者 · 远程",
        text: "生前多为守城弓兵。王冠取走眼睛后，把他们的听觉磨成一种更残酷的瞄准方式：他们不追身影，只追心跳。被他们瞄准时会感到胸腔内部轻轻发紧，那是弓弦在同你共振。",
        quote: "闭上眼睛，你会射得更准。"
      },
      {
        name: "缝合执旗手",
        tag: "亡者 · 重甲",
        text: "由数名战场上尸首拼成的执旗者。每具身体都属于同一面军旗，因此它们极少彼此排斥。旗上绣着的不是徽记，而是一份仍在增加的死亡税清单。",
        quote: "旗子没有倒下，只是被尸体举得更高。"
      },
      {
        name: "铜口司祭",
        tag: "亡者 · 术法",
        text: "死前吞下铜钟碎片的司祭。他们的口腔被改造成小型钟室，可以同时诵唱三位死者的祷告。铜口司祭不攻击肉体，而是试图把听者写成一份可以反复吟唱的葬礼。",
        quote: "虔诚是一种回声。"
      },
      {
        name: "执钟人·莫德雷",
        tag: "王冠眷属 · 灾厄",
        text: "王冠创造的守门人。他收集国王、圣徒与英雄的失败，并将它们铸成同一口钟。每当有人试图毁掉王冠，莫德雷就会从钟声中醒来，邀请那个人成为下一段钟声。",
        quote: "我不是看守，我是门本身。"
      },
      {
        name: "溺钟收债人",
        tag: "亡者 · 追猎",
        text: "雾槛城建城时第一批债奴的集体尸骸。城市把他们欠下的工钱记成逾期税款，又让钟声替账房继续催收。它们跑得极快，因为每停顿一秒，债务就会多生一厘利息。",
        quote: "死亡不免债，只把还款期限延长到永远。"
      },
      {
        name: "圣骨读经者",
        tag: "亡者 · 术法",
        text: "把自己的肋骨削成书签的读经人。它们不背诵原文，只背诵已经被王室批准的修订版历史。被它们射中的伤口会浮现一行注释，说明你为何死得符合时代需要。",
        quote: "先改历史，再杀证人，顺序不能反。"
      },
      {
        name: "灰烬机偶",
        tag: "造物 · 重甲",
        text: "旧王工坊以战俘骨灰、圣钉和报废钟铜制造的战争机器。每具机偶胸腔里都有一张被熔毁的人脸，仍会在听见孩子哭声时短暂停止。王室把这称为“需要维护的故障”。",
        quote: "它不害怕死亡，因为它从未被允许拥有自己的生活。"
      },
      {
        name: "星蚀飞蛾",
        tag: "星兽 · 追踪",
        text: "以伪造星图为食的夜行异兽。翅膀上的眼斑其实是尚未实现的灾难预兆。它们吐出的磷火会追逐活人的名字，因此无论躲到哪里，只要仍记得自己是谁，就无法彻底甩开。",
        quote: "它不是追你的身体，是追你在世上的称呼。"
      },
      {
        name: "无冠侍从",
        tag: "王权眷属 · 精锐",
        text: "自愿削去头顶、只为替王冠留出位置的禁卫。它们不承认自己跪着，因为整套宫廷礼仪都称这个姿势为“接近天意”。铠甲内侧刻着每一任主人的名字，最后一栏永远空着。",
        quote: "王冠太重，不适合由有脸的人来戴。"
      }
    ],
    world: [
      {
        name: "雾槛城",
        tag: "王国旧都",
        text: "雾槛城建于一座填平的湖上，因此每座地基下面都埋着没有迁走的死者。十七年前，王室为了偿还战争债，把城市上层卖给商会，把下层墓园租给炼金术师。第七声钟响之后，债务终于开始用另一种方式上门催收。",
        quote: "这里连雨都要缴税。"
      },
      {
        name: "无声钟楼",
        tag: "核心地标",
        text: "钟楼没有固定高度。每一夜，它会根据城中死者的数量多长出一层。塔内共有七口主钟，分别代表召唤、审判、遗忘、饥饿、继承、偿还与加冕。没有第八口钟，因为王冠拒绝承认故事会结束。",
        quote: "第七声不是最后的钟，只是最早醒来的那一声。"
      },
      {
        name: "暮烬王冠",
        tag: "王国传说",
        text: "古老传说称，王冠由第一位国王的饥饿铸成。它并不会让人不死，而是让整个王国无法忘记死者仍需要一个统治者。只要这种渴望存在，王冠就能找到新的继承人。",
        quote: "权力最持久的形态，是一群人相信有人必须坐在上面。"
      },
      {
        name: "白烛修道院",
        tag: "失落教团",
        text: "以替无名死者守灯为戒律的教团。修道院相信，人被记住并不需要墓碑、血统或国王，只需要还有一个人愿意为他点燃一根蜡烛。钟声降临当夜，修道院所有圣像同时背身，只有弥珥的蜡烛没有熄灭。",
        quote: "一根蜡烛也是一座很小的王国。"
      },
      {
        name: "鸦巢行会",
        tag: "报丧人组织",
        text: "负责收尸、报丧与清理贵族丑闻的半地下行会。鸦巢人会用黑羽毛标记无名尸体，用红羽毛标记被谋杀者，用白羽毛标记那些明明该死却仍然活着的人。瑟琳的箭袋里至今留着一根褪色的白羽。",
        quote: "我们不让死人说话，只让活人闭嘴。"
      },
      {
        name: "七钟谱",
        tag: "王权仪轨",
        text: "七口主钟并非为报时而铸。第一钟召唤无主的死者，第二钟审判不肯服从的活人，第三钟遗忘失败的王朝，第四钟制造饥饿，第五钟指定继承者，第六钟向城市征收寿命，第七钟完成加冕。谱上从未写第八钟，因为任何真正的结尾都会让王权失去下一顿饭。",
        quote: "钟谱只有七页，王冠却已经吃了七百年。"
      },
      {
        name: "雾槛建城债",
        tag: "旧历零年 · 国家债务",
        text: "雾槛城原本是湖心七座渔村。第一位国王答应保护村民免受军阀劫掠，条件是所有土地、湖泊与死者永久归王室支配。洪水来临时，王室开闸淹没村舍，解释说只有把整个王国抵押给王冠，才能借到重建的黄金。城市因此建立，第一笔国债也从死者的名字开始计息。",
        quote: "每一座伟大首都的地下，都有一份没人签过字的抵押合同。"
      },
      {
        name: "第一次加冕",
        tag: "旧历元年 · 失落的仪式",
        text: "史书称第一位国王受神启示加冕。被焚毁的异端版本却记载：饥荒中的贵族杀死最后一位旧神祭司，将其头骨镀金，戴在军阀头上。祭司临死时没有诅咒，只说了一句话：‘从此你们每次需要神，就只能创造敌人。’",
        quote: "王权的第一顶冠冕，出自一次以自由为名的谋杀。"
      },
      {
        name: "月桂旧债",
        tag: "精灵 · 森林盟约",
        text: "人类第一王朝曾向沉没精灵国借来三千年生长的古木，用以建造钟楼核心。契约规定每伐一树须归还一片可养活百年的森林。十七代国王后，债只剩一句话仍被双方记得：森林不要黄金，森林要树。瑟兰希雅来雾槛，不只是为了一支临时队伍。",
        quote: "人类把永远拆成木材，再怪森林记性太好。"
      },
      {
        name: "金瞳龙墓",
        tag: "东方山脉 · 龙裔",
        text: "传说最后一条古龙把自己的死藏在黄金瞳里，以免人类拿龙骨铸造新的王权。每一位拥有金瞳的龙裔都继承了一部分墓地坐标，也继承了一个矛盾：化龙能守护自由，却也会让凡人再次跪向力量。瓦勒里安寻找的从来不是宝藏，而是如何不成为另一种王冠。",
        quote: "真正的宝藏，是证明力量不必自动成为统治。"
      },
      {
        name: "沙海狼王朝",
        tag: "南方荒原 · 失国王朝",
        text: "沙海诸部曾以狼群方式推举共主：头狼没有世袭权，年老或专断时必须在无月之夜接受挑战。后来一位共主把挑战改成世袭，把狼牙铸进黄金面具，又宣称狼神只向血统低语。王朝因饥荒灭亡时，最后一批臣民仍相信王冠会从沙里长出雨水。",
        quote: "王冠最喜欢做的第一件事，就是修改选举规则。"
      },
      {
        name: "无魔西境",
        tag: "西洋诸国 · 契约",
        text: "大陆西侧魔力稀薄，人们转而向银行、公会与 duel 法庭购买力量。那里没有法力税，却有更昂贵的利息、保险与名誉抵押。赛维尔的骑士团曾拒绝把正义交给合同，最终被债主与领主共同宣布为不存在。他仍在替这份不存在守誓。",
        quote: "在没有魔法的国度，黄金也能施展让万人下跪的法术。"
      },
      {
        name: "三生蛊脉",
        tag: "苗疆 · 血亲网络",
        text: "苗疆诸寨把记忆、毒性与承诺养在活物体内。蛊不是绝对服从的刑具，更像一份双方都能违约的契约。祝蘅的银蓝蛊蝶能辨认谎言，是因为它们先吃过她自己的秘密。她离开群山时带走了母蛊，整个寨子因此知道她还活着，也随时知道她是否开始变成王冠的一部分。",
        quote: "蛊咬住两个人，不是为了让他们服从，而是让他们无法假装彼此无关。"
      },
      {
        name: "白烛裂教",
        tag: "宗教史 · 修道院",
        text: "白烛修道院最初由无名死者的家属建立，主张记忆不需要圣徒认证。教廷收编后删去创始人姓名，把免费守灯改成赎罪券，再由王室抽税。弥珥公开反对时，圣像集体背身，并非神迹，而是教廷预先安装的机械表决。那一夜她真正失去的，是对机构仍会自动站在善一边的幻想。",
        quote: "神也许没有背过身。只是替祂说话的人先转了头。"
      },
      {
        name: "无冠之门",
        tag: "钟楼核心 · 空白王座",
        text: "无冠之门通往王冠真正的制造处：不是宝库，而是一套由税吏、史官、教团、军队与饥荒共同运转的机器。门上没有锁。王冠从不强迫任何人进入，它只需要让所有人都相信，门外必须有某个人替大家承担决定的后果。",
        quote: "门一直开着。最难推开的从来不是门，而是心里那张空王座。"
      }
    ]
  }
};

window.GAME_CONTENT.story.chapterEnds = [
  window.GAME_CONTENT.story.waveOneEnd,
  {
    chapterNo: "第二钟",
    chapterTitle: "送葬进行曲",
    scenes: window.GAME_CONTENT.story.waveTwoEnd
  },
  window.GAME_CONTENT.story.waveThreeEnd,
  window.GAME_CONTENT.story.waveFourEnd,
  window.GAME_CONTENT.story.waveFiveEnd,
  window.GAME_CONTENT.story.waveSixEnd,
  window.GAME_CONTENT.story.waveSevenEnd,
  window.GAME_CONTENT.story.waveEightEnd,
  window.GAME_CONTENT.story.waveNineEnd,
  window.GAME_CONTENT.story.waveTenEnd
];
