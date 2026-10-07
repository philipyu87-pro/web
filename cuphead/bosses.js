/* ============================================================
   茶杯头 Cuphead — BOSS 图鉴 数据源
   共 40 位 BOSS（本体 28 + DLC 12）
   阶段数均以「常规模式」为准
   ============================================================ */

const ISLES = {
  isle1: { name: '墨水瓶岛 · 一', short: '岛一', subInkwell: 'INKWELL ISLE ONE' },
  isle2: { name: '墨水瓶岛 · 二', short: '岛二', subInkwell: 'INKWELL ISLE TWO' },
  isle3: { name: '墨水瓶岛 · 三', short: '岛三', subInkwell: 'INKWELL ISLE THREE' },
  hell:  { name: '墨水瓶地狱', short: '地狱', subInkwell: 'INKWELL HELL' },
  dlc:   { name: '墨水瓶岛 · 四', short: 'DLC', subInkwell: 'THE DELICIOUS LAST COURSE' },
  leap:  { name: '国王的跳跃', short: '王跳', subInkwell: "THE KING'S LEAP" }
};

const BOSSES = [
  /* ---------------- 墨水瓶岛 一 ---------------- */
  {
    id: 'root-pack', cn: '根茎三人组', en: 'The Root Pack',
    levelEn: 'Botanic Panic!', levelCn: '植物恐慌',
    group: 'isle1', phases: 3, difficulty: 1, motif: 'root', accent: '#7a8f3c',
    tagline: '菜园里的开场三连击',
    intro: '新手村三兄弟：土豆萨尔先吐泥巴，洋葱奥利在天上哭，胡萝卜霍勒斯用念力推波。依次出场，逐个击破。',
    attacks: ['土豆：从地下钻出，喷射泥块与可格挡的粉色蠕虫', '洋葱：悬在屏幕上方，落下成串泪滴', '胡萝卜：搓额头蓄力，释放横扫全屏的念力波', '三人同时出现：脚下地面会周期性塌陷'],
    parries: ['土豆吐出的粉色蠕虫', '洋葱落下的最大那滴眼泪'],
    tips: ['打土豆时左右小步移动躲泥块，顺手格挡蠕虫攒必杀', '洋葱阶段看准泪滴落点，横向提前让位', '胡萝卜蓄力后站到它正下方输出，念力波贴地扫过时会直接落空'],
    loadout: '豌豆枪 Peashooter + 心之环（新手建议 Smoke Bomb 冲刺无敌）'
  },
  {
    id: 'goopy', cn: '黏液大王 · 古比', en: 'Goopy Le Grande',
    levelEn: 'Ruse of an Ooze', levelCn: '黏液诡计',
    group: 'isle1', phases: 3, difficulty: 1, motif: 'goopy', accent: '#8f5fa8',
    tagline: '一坨会打拳的史莱姆',
    intro: '蹦蹦跳跳的黏液怪，越打越大。第三阶段直接变成一块会碾压的墓碑——这也是全游戏最好懂的「读招练习关」。',
    attacks: ['弹跳过场，落点带小范围溅射', '压扁身体蓄力后挥出重拳', '变大后跳跃砸地，冲击波向两侧扩散', '终局：化作巨型墓碑，沿固定路线左右碾压'],
    parries: ['他跳跃到最高点时身上的粉色黏液'],
    tips: ['贴着他站会被跳过头顶，反而安全', '他一下压扁就是要出拳，蹲下即可躲过', '墓碑阶段走固定路线，别站在正中央，跟着空档往外挪'],
    loadout: '散射 Spread（近身糊脸收益极高）'
  },
  {
    id: 'ribby-croaks', cn: '瑞比与克罗克斯', en: 'Ribby and Croaks',
    levelEn: 'Clip Joint Calamity', levelCn: '拳击俱乐部大灾难',
    group: 'isle1', phases: 3, difficulty: 2, motif: 'frogs', accent: '#3f8f6f',
    tagline: '两只青蛙的拳台恩怨',
    intro: '擂台上的两只青蛙，招式就是一套标准拳击套路：直拳、上勾拳、转轮盘。规矩很死，所以背下来就能过。',
    attacks: ['单人轮流出拳：直拳、上勾拳、蓄力大摆拳', '风扇把玩家吹向一侧，需要逆风走位', '合体成老虎机，吐出可格挡的筹码', '终局：变身拳击机，从四个方向连打'],
    parries: ['老虎机吐出的粉色筹码', '合体形态下的粉色拳套'],
    tips: ['风扇阶段别硬顶，提前往反方向挪', '老虎机阶段是免费回血/回必杀的窗口，多格挡', '最后形态站在场地中下方，看拳套方向左右微调即可'],
    loadout: '回旋弹 Roundabout（反向打脸，本体伤害高）'
  },
  {
    id: 'hilda', cn: '希尔达 · 伯格', en: 'Hilda Berg',
    levelEn: "Threatenin' Zeppelin", levelCn: '威胁飞艇',
    group: 'isle1', phases: 2, difficulty: 3, motif: 'zeppelin', accent: '#4a7fb5',
    tagline: '天上那艘不讲道理的飞艇',
    intro: '第一位空中 BOSS。她把飞艇变成十二星座轮番砸你，金牛座冲刺、双子座双弹、射手座射箭……节奏很快但没有地面落差干扰。',
    attacks: ['飞艇形态：扫地式的激光与冲刺撞击', '星座形态：金牛、双子、狮子、射手依次变换', '双子座分裂出两个分身夹击', '外星人形态：召唤小外星人从两侧包抄'],
    parries: ['飞艇形态下投出的粉色星星', '星座变换瞬间出现的粉色光球'],
    tips: ['飞艇阶段保持在屏幕下半部，横移躲冲撞', '射手座射箭时看箭的落点缝隙，不要乱跳', '把她当第一堂「空中关走位课」，练熟了对后面 Warbles、Werman 很有用'],
    loadout: '追踪弹 Chaser（省心）或蓄能 Charge（打大体积）'
  },
  {
    id: 'cagney', cn: '康乃馨 · 卡格尼', en: 'Cagney Carnation',
    levelEn: 'Floral Fury', levelCn: '花之狂怒',
    group: 'isle1', phases: 2, difficulty: 3, motif: 'flower', accent: '#c8574a',
    tagline: '新手墙之一，花拳绣腿全是杀招',
    intro: '岛一的毕业考。会喷种子、甩鞭子、变食人花，还会把你脚下的土打没。击败它才能开启骰子屋，通往岛二。',
    attacks: ['弹幕种子雨，从花心扇形喷出', '藤蔓长鞭横扫地面', '变身为大嘴食人花，从侧面啃咬', '召唤瓢虫平台，同时抽走平台下的泥土'],
    parries: ['花心吐出的粉色种子', '第二阶段出现的粉色花盆'],
    tips: ['一开始就在最左侧与瓢虫平台之间活动，给自己留出退路', '尽量保持滞空，土被抽走时不会掉下去', '食人花阶段优先躲，别贪刀，等它探头的硬直再打'],
    loadout: '散射 Spread + 烟雾弹 Smoke Bomb'
  },

  /* ---------------- 墨水瓶岛 二 ---------------- */
  {
    id: 'von-bon-bon', cn: '冯 · 邦邦男爵夫人', en: 'Baroness Von Bon Bon',
    levelEn: 'Sugarland Shimmy', levelCn: '糖国摇摆',
    group: 'isle2', phases: 2, difficulty: 2, motif: 'candy', accent: '#d2648f',
    tagline: '糖果王国的轮盘赌',
    intro: '先随机派五个糖果小兵车轮战（软糖、华夫饼、口香糖、糖果玉米、薄荷糖），最后她本人坐着移动城堡压过来。',
    attacks: ['轮盘随机召唤糖果小兵，每个小兵一套独立招式', '城堡形态：从塔楼发射巧克力弹幕', '城堡会横向移动，逼迫玩家跟着跑位', '最后阶段：糖果雨 + 激光眼'],
    parries: ['轮盘指针上的粉色位置', '薄荷糖小兵的粉色弹'],
    tips: ['场地很窄，尽量少动，靠小碎步调整', '小兵阶段留满必杀槽，别急着用', '城堡阶段专打露在外面的塔楼/头部，跟城堡同向移动会更安全'],
    loadout: '回旋弹 Roundabout + 心之环'
  },
  {
    id: 'beppi', cn: '小丑贝皮', en: 'Beppi the Clown',
    levelEn: 'Carnival Kerfuffle', levelCn: '嘉年华骚乱',
    group: 'isle2', phases: 4, difficulty: 3, motif: 'clown', accent: '#e0a12c',
    tagline: '四段形态的游乐园噩梦',
    intro: '从骑木马的小丑，到气球狗、过山车、再到巨型碰碰车。四段形态风格完全不同，是岛二最长的战斗之一。',
    attacks: ['木马冲锋，附带弹跳的小丑鼻子', '气球狗：吐出会追踪的气球', '过山车：从屏幕两侧冲出的小丑脸', '碰碰车形态：全场弹跳 + 召唤旋转木马攻击'],
    parries: ['他头顶的粉色气球', '过山车阶段冲过来的粉色车厢'],
    tips: ['木马阶段贴地走，看他抬蹄就跳', '气球狗阶段优先清掉追踪气球，别让屏幕被填满', '碰碰车阶段保持在场地中下部，用冲刺躲撞击'],
    loadout: '追踪弹 Chaser + 双心 Twin Heart'
  },
  {
    id: 'djimmi', cn: '伟大占美', en: 'Djimmi the Great',
    levelEn: 'Pyramid Peril', levelCn: '金字塔危机',
    group: 'isle2', phases: 5, difficulty: 5, motif: 'genie', accent: '#2f8f96',
    tagline: '全游戏阶段最多的 BOSS，整整五段',
    intro: '空中关的究极考验：人面柱、8 字弹幕、木偶帽子、三座旋转金字塔，最后还要躲他的猫。五段形态，一段比一段离谱。',
    attacks: ['人面柱：柱子分节射击，需逐节敲碎', '8 字形弹幕：中间有安全缝隙', '木偶形态：他的帽子会发射多方向子弹', '三座金字塔轮流睁眼，射出十字光柱', '最终形态：召唤猫与宝箱，全屏扫射'],
    parries: ['8 字弹幕中心的粉色球', '木偶帽子上的粉色装饰', '金字塔睁眼瞬间的粉色核心'],
    tips: ['人面柱只打「脸」的部分，逐节推进', '8 字弹幕从正中间穿过去最稳', '金字塔阶段站在睁开那只眼的斜对角，十字光柱打不到', '最后阶段优先躲，血线比输出重要'],
    loadout: '追踪弹 Chaser + 烟雾弹 Smoke Bomb（空中关保命首选）'
  },
  {
    id: 'wally', cn: '沃利 · 沃布尔斯', en: 'Wally Warbles',
    levelEn: 'Aviary Action', levelCn: '鸟舍行动',
    group: 'isle2', phases: 3, difficulty: 3, motif: 'bird', accent: '#5f8fbf',
    tagline: '鸟爸爸、鸟宝宝、还有那颗蛋',
    intro: '打完鸟爸爸打鸟宝宝，最后鸟宝宝破壳变成一窝小鸟。招式温柔但走位空间极小，需要耐心。',
    attacks: ['鸟爸爸：从鸟巢里探头，射出羽毛弹', '召唤小鸟从两侧飞过', '鸟宝宝阶段：蛋壳弹跳 + 弹幕', '终局：破壳成群的小鸟环形扫射'],
    parries: ['鸟爸爸吐出的粉色羽毛', '破壳瞬间出现的粉色蛋壳'],
    tips: ['鸟巢是安全屋，站在巢下方可以少挨弹', '小鸟从哪边飞出就往哪边下方钻', '最后阶段别贴边，环型弹幕在角落最密'],
    loadout: '蓄能 Charge（定点高伤）+ 磨刀石 Whetstone'
  },
  {
    id: 'grim', cn: '阴郁火柴龙', en: 'Grim Matchstick',
    levelEn: 'Fiery Frolic', levelCn: '火焰嬉戏',
    group: 'isle2', phases: 3, difficulty: 4, motif: 'dragon', accent: '#d2603a',
    tagline: '会喷火的火柴盒小龙',
    intro: '岛二最终关之一。三段形态：地面喷火、空中火球、最后是变成火柴盒的追踪战。打火机打火的声音就是它的预警。',
    attacks: ['三连火柱，从地面依次喷起', '空中形态：扇形火球雨', '追踪火球，会跟着你横向移动', '终局：化身巨大火柴盒，全屏火焰墙'],
    parries: ['火球中夹杂的粉色火苗', '他头顶摩擦出的粉色火星'],
    tips: ['三连火柱看地面预警的裂缝，按顺序跨过去', '空中阶段保持在最下层，火球会往上飘', '最后阶段跟着火焰墙的缺口跑，别急着回头输出'],
    loadout: '回旋弹 Roundabout + 双心 Twin Heart'
  },

  /* ---------------- 墨水瓶岛 三 ---------------- */
  {
    id: 'rumor', cn: '流言 · 哈妮波顿斯', en: 'Rumor Honeybottoms',
    levelEn: 'Honeycomb Herald', levelCn: '蜂巢先驱',
    group: 'isle3', phases: 2, difficulty: 3, motif: 'bee', accent: '#d9a520',
    tagline: '蜂巢里的女老板，桌面很滑',
    intro: '踩在会滑的蜂蜡地面上打一只胖蜜蜂，她会召唤工蜂、吐蜂蜡、还会变成巨大的蜂巢砸下来。',
    attacks: ['召唤工蜂从两侧螺旋飞来', '喷出蜂蜡，让地面打滑', '释放追踪的蜂蜜弹', '终局：变身为巨型蜂巢，从上方砸落'],
    parries: ['她投出的粉色蜂蜜球', '工蜂身上的粉色尾刺'],
    tips: ['滑地时提前减速，别做长距离移动', '工蜂螺旋有固定缝，跟着缝走', '蜂巢砸落有阴影预警，看到影子就横向跑'],
    loadout: '追踪弹 Chaser + 心之环（多格挡回血）'
  },
  {
    id: 'brineybeard', cn: '咸胡子船长', en: 'Captain Brineybeard',
    levelEn: "Shootin n' Lootin", levelCn: '射击与掠夺',
    group: 'isle3', phases: 2, difficulty: 2, motif: 'pirate', accent: '#3f7f9f',
    tagline: '打不死的独腿老海狗',
    intro: '他坐在桶里不出来，只能打他身边的章鱼、鲨鱼和船锚。独腿、假肢、木桶——全是漏洞，但全都在动。',
    attacks: ['章鱼触手从下方缠绕', '鲨鱼跃出海面冲咬', '投掷船锚与炮弹', '终局：召唤幽灵船与旋转的锚链'],
    parries: ['桶上跳起的粉色鱼', '章鱼吐出的粉色泡泡'],
    tips: ['优先清掉章鱼，触手会封走位', '鲨鱼出水有浪花预警，往反方向走', '他本体一直在桶里，专心打召唤物即可'],
    loadout: '散射 Spread（同时打多个召唤物）'
  },
  {
    id: 'cala', cn: '卡拉 · 玛丽亚', en: 'Cala Maria',
    levelEn: 'High Seas Hi-Jinx!', levelCn: '深海恶作剧',
    group: 'isle3', phases: 3, difficulty: 3, motif: 'mermaid', accent: '#2f8f7f',
    tagline: '会石化的美人鱼（其实更像海蛇）',
    intro: '前半场在水下打她的上半身，后半场她变大，召唤小怪、发射石化射线，最后变成蛇发女妖的头。',
    attacks: ['召唤水母与小鱼从两侧游过', '石化射线：需要背对或躲进掩体', '吐出追踪的鱼群弹幕', '终局：巨大化的头颅，发射横向石化光柱'],
    parries: ['水下阶段的粉色水母', '她召唤出的粉色海星'],
    tips: ['石化射线来时躲到岩石后面，或者靠移动躲开', '小鱼阶段保持在中层，上下都有缝', '最后阶段专打额头，蛇发会甩但打不到中间'],
    loadout: '追踪弹 Chaser + 烟雾弹 Smoke Bomb'
  },
  {
    id: 'kahl', cn: '卡尔博士的机器人', en: "Dr. Kahl's Robot",
    levelEn: 'Junkyard Jive!', levelCn: '垃圾场摇摆',
    group: 'isle3', phases: 3, difficulty: 4, motif: 'robot', accent: '#7f8f9f',
    tagline: '三段式变形机械，全屏乱飞',
    intro: '垃圾场里的巨型机器人：先是胸口吐弹，再是脑袋飞出去当飞机，最后变成一台搅拌机。每一段都换一套操作逻辑。',
    attacks: ['胸口炮台发射扇形弹幕', '手臂变成锤子砸地', '头部脱离机身，变成分裂的飞机形态', '终局：搅拌机形态，吐出旋转的齿轮与火焰'],
    parries: ['胸口的粉色核心（打开时）', '头部形态下暴露的粉色螺丝'],
    tips: ['胸口打开时是主要输出窗口，其余时间专心躲', '头部形态弹幕最多，走位优先于输出', '搅拌机阶段别站在正下方，齿轮会往下掉'],
    loadout: '蓄能 Charge（打暴露核心）+ 磨刀石 Whetstone'
  },
  {
    id: 'werner', cn: '维尔纳 · 韦尔曼', en: 'Werner Werman',
    levelEn: 'Murine Corps', levelCn: '鼠军团',
    group: 'isle3', phases: 3, difficulty: 4, motif: 'rat', accent: '#9f7f5f',
    tagline: '开着易拉罐坦克的老鼠，最后变成猫',
    intro: '先打易拉罐坦克，再打他「钻进两层楼」的形态，最后他把自己变成一只机械猫。招式密集，是岛三最烦的一场。',
    attacks: ['易拉罐坦克横冲直撞，需要踩粉色弹板跳过', '双层形态：他在上一层，你在下一层，瓶盖飞旋', '投掷手雷与炮弹', '终局：猫形态，一只手臂横扫 + 天花板上掉碎片'],
    parries: ['粉色弹板', '瓶盖中夹杂的粉色盖子', '猫形态下的粉色爪子'],
    tips: ['坦克冲锋时用粉色弹板起跳，别硬躲', '双层阶段不要和他待在同一层，看准瓶盖间隙换位', '猫形态站在他伸手的反侧，只打头'],
    loadout: '回旋弹 Roundabout + 双心 Twin Heart'
  },
  {
    id: 'sally', cn: '莎莉 · 斯特奇普雷', en: 'Sally Stageplay',
    levelEn: 'Dramatic Fanatic', levelCn: '戏剧狂热',
    group: 'isle3', phases: 4, difficulty: 4, motif: 'actress', accent: '#b54f8f',
    tagline: '百老汇女演员的四幕剧',
    intro: '四段舞台剧：踢踏舞、变小兵冲锋、变巨浪、最后玫瑰雨配旋转雨伞。招式花哨，但每一幕都有明确的安全位。',
    attacks: ['斜向飞踢，落点带冲击', '瞬移并在落点释放小兵冲锋', '巨大化：召唤海浪，浪上有粉色星星', '终局：头顶掉玫瑰，脚下旋转雨伞横扫'],
    parries: ['海浪上方的粉色星星（踩上去可翻越）', '她投出的粉色飞吻'],
    tips: ['斜踢有起手动作，看到抬腿就往斜下方走', '小兵冲锋跳过去就行，别站着打', '海浪阶段踩粉色星星翻过去，别硬吃', '玫瑰雨阶段冲过雨伞的缺口，边走边打'],
    loadout: '追踪弹 Chaser + 烟雾弹 Smoke Bomb'
  },
  {
    id: 'phantom', cn: '幽灵特快', en: 'Phantom Express',
    levelEn: 'Railroad Wrath', levelCn: '铁路之怒',
    group: 'isle3', phases: 4, difficulty: 4, motif: 'train', accent: '#8f5f4f',
    tagline: '通往地狱的末班车',
    intro: '岛三的最终关。在一列会甩车箱的幽灵火车上，一边躲飞过来的枕木与铁轨，一边打车头。打完它，地狱赌场就开门了。',
    attacks: ['车头吐出的蒸汽弹幕', '车厢被甩出，需要跳过间隙', '枕木与铁轨从侧面飞来', '终局：车头变形，召唤幽灵与旋转的轮子'],
    parries: ['飞来的粉色枕木', '幽灵身上的粉色核心'],
    tips: ['车厢间隙固定，跟着节奏跳即可，别慌', '优先处理飞来的枕木，它最偷血', '最后阶段保持在车头前方，绕着输出'],
    loadout: '散射 Spread + 双心 Twin Heart'
  },

  /* ---------------- 墨水瓶地狱：骰子王小兵 ---------------- */
  {
    id: 'tipsy', cn: '醉鬼三人组', en: 'Tipsy Troop',
    levelEn: 'All Bets Are Off!', levelCn: '赌局第一关',
    group: 'hell', phases: 1, difficulty: 1, motif: 'glasses', accent: '#9fbf5f',
    tagline: '骰子王棋盘第一格',
    intro: '三只喝醉的杯子，吐着酒气摇摇晃晃。骰子王赌局的第一关，用来热身。',
    attacks: ['三只杯子轮流吐出酒弹', '横向摇晃冲撞', '高处落下的冰块'],
    parries: ['粉色酒杯'],
    tips: ['站在屏幕一侧，逐个点掉即可', '格挡粉杯顺手攒必杀，留给后面'],
    loadout: '豌豆枪 Peashooter'
  },
  {
    id: 'chips', cn: '赌徒奇普斯 · 贝蒂根', en: 'Chips Bettigan',
    levelEn: 'All Bets Are Off!', levelCn: '赌局第二关',
    group: 'hell', phases: 1, difficulty: 2, motif: 'cards', accent: '#bf5f5f',
    tagline: '会扔扑克的赌徒',
    intro: '第二格。他不断从袖子里甩出扑克牌，牌会散开再收拢，缝隙很小但规律。',
    attacks: ['扇形扑克弹幕', '大牌飞出后分裂成三张', '头顶掉下的筹码'],
    parries: ['粉色的王牌'],
    tips: ['看大牌分裂的缝隙，从中间穿过去', '别贴他太近，起手很快'],
    loadout: '散射 Spread'
  },
  {
    id: 'wheezy', cn: '喘息先生', en: 'Mr. Wheezy',
    levelEn: 'All Bets Are Off!', levelCn: '赌局第三关',
    group: 'hell', phases: 1, difficulty: 2, motif: 'cigar', accent: '#a07f4f',
    tagline: '一根会咳嗽的雪茄',
    intro: '第三格。这根雪茄吸一口就吐烟圈，烟圈会变大扩散，最后把自己烧成灰。',
    attacks: ['吐出不断扩散的烟圈', '点燃的火星四溅', '熄灭后的灰烬雨'],
    parries: ['粉色烟圈'],
    tips: ['烟圈中心是安全的，从圆心穿过去', '火星落点有阴影提示'],
    loadout: '追踪弹 Chaser'
  },
  {
    id: 'pip-dot', cn: '皮普与多特', en: 'Pip and Dot',
    levelEn: 'All Bets Are Off!', levelCn: '赌局第四关',
    group: 'hell', phases: 1, difficulty: 3, motif: 'domino', accent: '#5f7f9f',
    tagline: '会分家的多米诺骨牌',
    intro: '第四格。两块多米诺先分开再合体，合体时会横扫全场，是第一个有点难度的小兵。',
    attacks: ['两块骨牌分头撞击', '合体后横扫地面', '从上方掉落的骨牌堆'],
    parries: ['分开时的粉色骨牌'],
    tips: ['它们分开时各打各的，趁机输出', '合体前有明显停顿，提前跳到高处'],
    loadout: '回旋弹 Roundabout'
  },
  {
    id: 'hopus', cn: '兔子胡普斯 · 波库斯', en: 'Hopus Pocus',
    levelEn: 'All Bets Are Off!', levelCn: '赌局第五关',
    group: 'hell', phases: 1, difficulty: 3, motif: 'rabbit', accent: '#8f7fbf',
    tagline: '礼帽里蹦出来的兔子',
    intro: '第五格。兔子从礼帽里钻出来，把帽子当回旋镖扔，还会召唤小兔子。',
    attacks: ['礼帽回旋镖来回两次', '从帽子里连续掏出小兔子', '原地弹跳砸地'],
    parries: ['粉色礼帽'],
    tips: ['帽子飞回时蹲下或跳起躲', '小兔子优先清掉，否则场面会很乱'],
    loadout: '散射 Spread'
  },
  {
    id: 'phear-lap', cn: '疾驰菲尔 · 拉普', en: 'Phear Lap',
    levelEn: 'All Bets Are Off!', levelCn: '赌局第六关',
    group: 'hell', phases: 1, difficulty: 3, motif: 'horse', accent: '#a05f3f',
    tagline: '跑得飞快的赛马幽灵',
    intro: '第六格。一匹骷髅赛马带着骑手横冲直撞，速度快但路线直。',
    attacks: ['直线冲刺撞击', '骑手投掷障碍物', '马蹄扬起的尘土弹幕'],
    parries: ['骑手投出的粉色障碍物'],
    tips: ['他冲刺前会原地刨蹄，跳起来就能躲', '保持在屏幕边侧，别站中路'],
    loadout: '追踪弹 Chaser'
  },
  {
    id: 'pirouletta', cn: '皮鲁莱塔', en: 'Pirouletta',
    levelEn: 'All Bets Are Off!', levelCn: '赌局第七关',
    group: 'hell', phases: 1, difficulty: 3, motif: 'ballerina', accent: '#bf6f9f',
    tagline: '旋转不停的芭蕾陀螺',
    intro: '第七格。一只不停旋转的芭蕾陀螺，转得越快弹幕越散，还会召唤旋转木马。',
    attacks: ['旋转时向四面发射芭蕾舞鞋', '召唤两圈反向旋转的木马', '原地加速，形成环形弹幕'],
    parries: ['粉色舞鞋'],
    tips: ['木马反向旋转，站在两圈之间的空档', '她加速时别乱跑，跟着弹幕的缺口挪'],
    loadout: '蓄能 Charge'
  },
  {
    id: 'mangosteen', cn: '山竹', en: 'Mangosteen',
    levelEn: 'All Bets Are Off!', levelCn: '赌局第八关',
    group: 'hell', phases: 1, difficulty: 4, motif: 'eightball', accent: '#3f3f4f',
    tagline: '最难缠的小兵：8 号台球',
    intro: '第八格，也是公认最难的小兵。这颗 8 号球出手不频繁，但粉笔提示完全随机，撞上去还掉血。',
    attacks: ['随机方向的撞击', '粉笔线预警后突然冲刺', '分裂成两颗球夹击'],
    parries: ['偶尔出现的粉色粉笔球'],
    tips: ['站在最左或最右，撞上来也有缓冲', '没有十足把握就不要贪格挡，先保命', '它出手慢，站下方输出能更快打完'],
    loadout: '豌豆枪 Peashooter + 烟雾弹 Smoke Bomb'
  },
  {
    id: 'chimes', cn: '钟声先生', en: 'Mr. Chimes',
    levelEn: 'All Bets Are Off!', levelCn: '赌局第九关',
    group: 'hell', phases: 1, difficulty: 3, motif: 'monkey', accent: '#c8912f',
    tagline: '敲钹的猴子，赌局最后一位',
    intro: '第九格，小兵战的最后一关。猴子敲一下钹就放一圈音波，钹还会变成两片飞轮。',
    attacks: ['敲钹放出同心圆音波', '钹分成两片来回飞', '尾巴甩出的音符弹'],
    parries: ['粉色音符'],
    tips: ['音波有中心安全点，站在钹的正下方', '钹分飞时看它们的交汇点，从中间穿过'],
    loadout: '散射 Spread'
  },
  {
    id: 'king-dice', cn: '骰子王', en: 'King Dice',
    levelEn: 'All Bets Are Off!', levelCn: '一切赌注作废',
    group: 'hell', phases: 3, difficulty: 4, motif: 'kingdice', accent: '#c8372c',
    tagline: '魔鬼的左右手，赌场主持人',
    intro: '打完九位小兵才能见他。他自己不下场，先扔燃烧的骰子让你格挡，再从地下抽出扑克兵，最后亲自上阵。本关不可打简单模式。',
    attacks: ['燃烧骰子：必须格挡才能造成伤害', '从地面抽出的扑克兵向你冲锋', '本人形态：巨型骰子脸，全屏弹幕与横扫'],
    parries: ['燃烧的骰子（核心机制）', '扑克兵中的粉色牌'],
    tips: ['骰子阶段是必修课，格挡失败就没有输出窗口', '扑克兵阶段优先走位，等冲锋结束再打', '最后阶段留一次必杀，血线低时清场保命', '本关与最终 BOSS 都只能在「常规」及以上难度挑战'],
    loadout: '追踪弹 Chaser + 双心 Twin Heart'
  },
  {
    id: 'devil', cn: '魔鬼', en: 'The Devil',
    levelEn: 'One Hell of a Time', levelCn: '一段地狱时光',
    group: 'hell', phases: 4, difficulty: 5, motif: 'devil', accent: '#8f1f1f',
    tagline: '四段形态的最终 BOSS',
    intro: '一切的终点。先是巨大的山羊形态，再变蜘蛛、变蛇、最后变成那张会飞的巨型笑脸。四段形态，每一段都有全新的弹幕。',
    attacks: ['山羊形态：召唤火焰柱与恶魔小兵', '蜘蛛形态：八条腿轮流砸地 + 网弹', '蛇形态：缠绕全场的身体 + 追踪火球', '终局：巨型笑脸，扇形火焰 + 全屏扫射'],
    parries: ['火焰中的粉色火苗', '小恶魔头上的粉色角', '笑脸吐出的粉色球'],
    tips: ['四段形态连打，务必留一个必杀到新形态开场', '蜘蛛阶段站在腿的间隙，别贪刀', '蛇形态优先躲，绕圈跑比站桩安全', '最后阶段是纯走位考试，活着就是输出'],
    loadout: '回旋弹 Roundabout / 追踪弹 Chaser + 双心 Twin Heart'
  },

  /* ---------------- DLC：美味最后一道菜 ---------------- */
  {
    id: 'glumstone', cn: '格鲁姆斯通巨人', en: 'Glumstone the Giant',
    levelEn: 'Gnome Way Out', levelCn: '侏儒之路',
    group: 'dlc', phases: 3, difficulty: 2, motif: 'gnome', accent: '#7f9f5f',
    tagline: '花园 gnome 复活成了石头巨人',
    intro: 'DLC 的第一位 BOSS。一座会动的石头巨人，招式大开大合，非常适合用来熟悉 Ms. Chalice 的新操作。',
    attacks: ['双拳轮流砸地', '从嘴里吐出的石块弹幕', '小小的园艺工具从两侧飞来', '终局：崩解成碎石，从四面砸落'],
    parries: ['石块中的粉色水晶', '他头顶长出的粉色小花'],
    tips: ['他出手很慢，看抬手就走', '小工具阶段优先清掉，避免场面混乱', '用 Chalice 的翻滚可以从弹幕里直接穿过去'],
    loadout: '散射 Spread + 星月饼干 Astral Cookie（用 Chalice 打）'
  },
  {
    id: 'moonshine', cn: '私酒帮', en: 'Moonshine Mob',
    levelEn: 'Bootlegger Boogie', levelCn: '走私客摇摆',
    group: 'dlc', phases: 3, difficulty: 3, motif: 'jug', accent: '#9f6f3f',
    tagline: '一窝蜘蛛 + 一坛私酒',
    intro: '一只蜘蛛扛着一坛私酒，还要应付一群小蜘蛛和虫群。拿到第二份材料前必须过的一关。',
    attacks: ['蜘蛛腿轮流横扫', '从酒坛里倒出的酒液弹幕', '召唤小蜘蛛与飞虫', '终局：酒坛爆炸，全屏喷溅'],
    parries: ['酒坛口的粉色软木塞', '小蜘蛛身上的粉色斑点'],
    tips: ['蜘蛛腿扫过来时蹲下最省事', '小蜘蛛优先清，否则会叠满屏幕', '酒液弹幕有固定缺口，跟着缺口移动'],
    loadout: '追踪弹 Chaser + 心之环'
  },
  {
    id: 'mortimer', cn: '莫蒂默 · 弗里兹', en: 'Mortimer Freeze',
    levelEn: 'Snow Cult Scuffle', levelCn: '雪教冲突',
    group: 'dlc', phases: 3, difficulty: 3, motif: 'snow', accent: '#5f9fbf',
    tagline: '冰原上的邪教冰箱',
    intro: '一台会施法的冰箱，召唤雪人小兵、扔雪球、最后变成一台巨大的制冷机。场地很冷，也很窄。',
    attacks: ['召唤雪人小兵列队冲来', '雪球弹幕，落地会碎成小块', '冰锥从天花板落下', '终局：制冷机形态，全屏寒气与旋转雪花'],
    parries: ['雪球中的粉色冰晶', '雪人头上的粉色胡萝卜'],
    tips: ['雪人从哪边来就往哪边跳，别退到底', '冰锥有地面阴影预警', '最后阶段保持在场地中部，两侧都有缝'],
    loadout: '散射 Spread + 烟雾弹 Smoke Bomb'
  },
  {
    id: 'esther', cn: '埃斯特 · 温彻斯特', en: 'Esther Winchester',
    levelEn: 'High-Noon Hoopla', levelCn: '正午狂欢',
    group: 'dlc', phases: 3, difficulty: 3, motif: 'western', accent: '#bf7f3f',
    tagline: '西部荒野的牛仔奶牛',
    intro: '一头牛仔奶牛，先骑飞驴、再开火车、最后变大。也是刷「不杀小兵」成就最方便的一关。',
    attacks: ['骑着飞驴投掷马蹄铁', '召唤牛仔小兵与秃鹫', '变成火车头横冲直撞', '终局：巨大化，全屏弹幕 + 飞踢'],
    parries: ['飞驴身上的粉色鞍具', '马蹄铁中的粉色款'],
    tips: ['第一阶段的飞驴不用打，能拿「不杀小兵」成就', '火车阶段看车头的高度决定跳还是蹲', '最后阶段贴着她的下盘打，弹幕多在上半屏'],
    loadout: '回旋弹 Roundabout + 双心 Twin Heart'
  },
  {
    id: 'howling-aces', cn: '咆哮王牌', en: 'The Howling Aces',
    levelEn: 'Doggone Dogfight', levelCn: '狗牌空战',
    group: 'dlc', phases: 3, difficulty: 4, motif: 'plane', accent: '#4f7f9f',
    tagline: '空战关的终极版，三只飞狗轮番上',
    intro: 'DLC 的空中关。三只飞行员狗轮流驾驶不同飞机，从散弹到轰炸到变形机，密度比本体空中关高一个档次。',
    attacks: ['散弹机：扇形子弹雨', '轰炸机：从上方投下的炸弹', '双翼机：横穿屏幕的冲锋', '终局：三机合体的巨型轰炸机'],
    parries: ['飞机投下的粉色炸弹', '编队中心的粉色骨头'],
    tips: ['散弹阶段找扇形缺口，别乱飞', '轰炸阶段看炸弹落点，横移而不是上下躲', '合体阶段优先躲，血线比输出重要'],
    loadout: '追踪弹 Chaser + 烟雾弹 Smoke Bomb'
  },
  {
    id: 'saltbaker', cn: '主厨盐贝克', en: 'Chef Saltbaker',
    levelEn: 'A Dish to Die For', levelCn: '致命料理',
    group: 'dlc', phases: 3, difficulty: 5, motif: 'chef', accent: '#cf5f2f',
    tagline: '整部 DLC 的最终 BOSS，还会背叛你',
    intro: '表面上是请你帮忙做「奇迹塔」的好心厨师，最后为了配方翻脸。三段形态：盐罐、面团怪兽、烤箱。不可用简单模式。',
    attacks: ['盐罐形态：撒出盐粒弹幕与盐柱', '面团形态：拉伸的长臂横扫全场', '召唤配料小兵与飞来的厨具', '终局：烤箱形态，火焰墙 + 全屏冲击波'],
    parries: ['撒出的粉色盐粒', '面团伸出的粉色拳头', '烤箱里的粉色火苗'],
    tips: ['盐柱有预警，横向提前让位', '面团的长臂扫过来时跳到最高点', '最后阶段留一次必杀，配合 Chalice 的护盾硬吃一轮', '本关不能在简单模式挑战'],
    loadout: '追踪弹 Chaser / 回旋弹 Roundabout + 星月饼干 Astral Cookie'
  },
  {
    id: 'angel-demon', cn: '天使与恶魔', en: 'Angel and Demon',
    levelEn: 'One Hell Of A Dream', levelCn: '一场地狱之梦',
    group: 'dlc', phases: 1, difficulty: 5, motif: 'angel', accent: '#8f6fbf',
    tagline: 'DLC 隐藏 BOSS，全游戏最难',
    intro: '需要先在商店买「破碎遗物」护符，再解开墓园的三块墓碑谜题才能进入。左右各站着天使与恶魔，会不断交换位置。虽然只有一个阶段，但被公认为全游戏最难的战斗。',
    attacks: ['天使与恶魔同时发射火球，并瞬移换边', '云层平台上下起伏，云下的闪电会打你', '蓝色光柱横扫，偶尔变成火柱', '粉色火球需要看轮廓颜色判断能否格挡'],
    parries: ['天使的光环', '粉色轮廓的火球'],
    tips: ['用 Chalice 的无敌翻滚同时穿过火柱与闪电', '带追踪武器（Crackshot / Chaser），专心走位也能有输出', '没把握的格挡就不要做，火球会凭空消失', '屏幕左右边缘掉下去直接扣血，别贴边', '打赢后获得「诅咒遗物」护符：1 血、格挡收益极低、武器随机'],
    loadout: 'Crackshot / Twist-Up + 星月饼干 Astral Cookie'
  },

  /* ---------------- 国王的跳跃：棋盘五杰 ---------------- */
  {
    id: 'chess-pawn', cn: '棋子 · 兵', en: 'Chess Pawn',
    levelEn: "The King's Leap", levelCn: '国王的跳跃',
    group: 'leap', phases: 1, difficulty: 2, motif: 'pawn', accent: '#6f6f7f',
    tagline: '棋盘挑战第一关',
    intro: '国际象棋王的第一位卫兵。头顶的部分可以格挡，也是主要输出点。',
    attacks: ['列队推进撞击', '头顶弹出后可格挡的球体', '分裂成两只小兵'],
    parries: ['兵头顶的粉色圆头'],
    tips: ['格挡头部后趁硬直猛输出', '分裂时优先解决其中一只，别被夹击'],
    loadout: '豌豆枪 Peashooter'
  },
  {
    id: 'chess-knight', cn: '棋子 · 马', en: 'Chess Knight',
    levelEn: "The King's Leap", levelCn: '国王的跳跃',
    group: 'leap', phases: 1, difficulty: 3, motif: 'knight', accent: '#7f6f6f',
    tagline: '棋盘挑战第二关',
    intro: '马头上的羽饰可以格挡。冲锋路线是标准的「日」字，看着乱其实有规律。',
    attacks: ['日字形跳跃冲撞', '落地砸出的冲击波', '羽饰弹射出的子弹'],
    parries: ['马头上的粉色羽饰'],
    tips: ['它跳之前会先抬前蹄，看准落点让开', '格挡羽饰能直接打断冲锋'],
    loadout: '散射 Spread'
  },
  {
    id: 'chess-bishop', cn: '棋子 · 象', en: 'Chess Bishop',
    levelEn: "The King's Leap", levelCn: '国王的跳跃',
    group: 'leap', phases: 1, difficulty: 3, motif: 'bishop', accent: '#8f7f6f',
    tagline: '棋盘挑战第三关',
    intro: '主教帽的头部可以格挡。会沿对角线滑行，并在路径上留下弹幕。',
    attacks: ['对角线滑行撞击', '沿途生成的十字弹幕', '帽子分裂出的小球'],
    parries: ['主教帽顶的粉色球'],
    tips: ['它的滑行路线是斜线，站到另一条对角线上就安全', '帽顶格挡后输出窗口很长'],
    loadout: '追踪弹 Chaser'
  },
  {
    id: 'chess-rook', cn: '棋子 · 车', en: 'Chess Rook',
    levelEn: "The King's Leap", levelCn: '国王的跳跃',
    group: 'leap', phases: 1, difficulty: 4, motif: 'rook', accent: '#6f7f6f',
    tagline: '棋盘挑战第四关',
    intro: '麻烦的一关：只有靠格挡它弹出的头才能造成伤害，正面子弹完全无效。',
    attacks: ['直线冲撞', '从顶部弹出可被格挡的头', '城墙炮台发射的弹幕'],
    parries: ['弹出的粉色头（唯一伤害来源）'],
    tips: ['不打它的身体，只等头弹出来', '格挡后头会飞出去，跟着补几枪', '耐心比输出重要，这关很容易打崩心态'],
    loadout: '蓄能 Charge（格挡后一发大伤害）'
  },
  {
    id: 'chess-queen', cn: '棋子 · 后', en: 'Chess Queen',
    levelEn: "The King's Leap", levelCn: '国王的跳跃',
    group: 'leap', phases: 1, difficulty: 4, motif: 'queen', accent: '#9f6f8f',
    tagline: '棋盘挑战最终关',
    intro: '最强的棋子。只有格挡触发的炮弹才能真正造成伤害，否则打不动。',
    attacks: ['皇冠发射的环形弹幕', '召唤小兵从两侧包抄', '横扫全场的权杖'],
    parries: ['格挡后触发的粉色炮弹（唯一有效伤害）'],
    tips: ['先格挡拿到炮弹，再打她本体', '小兵会干扰判断，优先清掉', '权杖横扫用跳跃躲，别在地面晃'],
    loadout: '回旋弹 Roundabout + 磨刀石 Whetstone'
  }
];
