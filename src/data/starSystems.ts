export interface StarSystemEntry {
  id: string;
  name: string;
  nameCN: string;
  angle: number;
  distance: number;
  armIndex: number;
  type: string;
  typeCN: string;
  description: string;
  descriptionCN: string;
  /** Special marker for non-standard entries like Galactic Core or Solar System */
  isSpecial?: "core" | "solar";
}

export const starSystems: StarSystemEntry[] = [
  {
    id: "solar",
    name: "Solar System",
    nameCN: "太阳系",
    angle: 0.45,
    distance: 8.5,
    armIndex: 0,
    type: "G-type main-sequence",
    typeCN: "G型主序星",
    description:
      "Our home star system, located in the Orion Arm approximately 26,000 light-years from the Galactic Center. Contains 8 planets with Earth being the only known planet to harbor life.",
    descriptionCN:
      "我们的家园，位于猎户臂，距银河系中心约 26,000 光年。包含 8 颗行星，其中地球是唯一已知存在生命的星球。",
    isSpecial: "solar",
  },
  {
    id: "alpha-centauri",
    name: "Alpha Centauri",
    nameCN: "比邻星",
    angle: 0.35,
    distance: 7.8,
    armIndex: 0,
    type: "Triple star system",
    typeCN: "三合星系统",
    description:
      "The closest star system to Earth at 4.37 light-years away. Consists of three stars: Alpha Centauri A, Alpha Centauri B, and Proxima Centauri — a red dwarf that hosts at least two known exoplanets.",
    descriptionCN:
      "距离地球最近的恒星系，仅 4.37 光年。由三颗恒星组成：半人马座αA、半人马座αB 和比邻星——一颗拥有至少两颗已知系外行星的红矮星。",
  },
  {
    id: "sirius",
    name: "Sirius",
    nameCN: "天狼星",
    angle: Math.PI / 2 + 0.42,
    distance: 10.2,
    armIndex: 1,
    type: "Binary star system",
    typeCN: "双星系统",
    description:
      "The brightest star in Earth's night sky, located 8.6 light-years away. Sirius A is a main-sequence star twice as massive as the Sun, accompanied by white dwarf Sirius B.",
    descriptionCN:
      "地球夜空中最亮的恒星，距离 8.6 光年。天狼星A是一颗质量约为太阳两倍的主序星，伴星天狼星B是一颗白矮星。",
  },
  {
    id: "vega",
    name: "Vega",
    nameCN: "织女星",
    angle: Math.PI / 2 + 0.55,
    distance: 9.0,
    armIndex: 1,
    type: "A-type main-sequence",
    typeCN: "A型主序星",
    description:
      "One of the most studied stars, Vega is only 25 light-years away and was the first star after the Sun to be photographed. It has a debris disk suggesting a planetary system may be forming.",
    descriptionCN:
      "被研究最多的恒星之一，距地球仅 25 光年，是太阳之外第一颗被拍摄的恒星。其周围的碎片盘暗示可能正在形成行星系统。",
  },
  {
    id: "betelgeuse",
    name: "Betelgeuse",
    nameCN: "参宿四",
    angle: Math.PI + 0.5,
    distance: 13.5,
    armIndex: 2,
    type: "Red supergiant",
    typeCN: "红超巨星",
    description:
      "A red supergiant star in Orion, about 640 light-years away. One of the largest stars visible to the naked eye, it's expected to explode as a supernova within the next 100,000 years.",
    descriptionCN:
      "位于猎户座的红超巨星，距离约 640 光年。肉眼可见的最大恒星之一，预计在未来 10 万年内将以超新星爆发终结。",
  },
  {
    id: "rigel",
    name: "Rigel",
    nameCN: "参宿七",
    angle: Math.PI + 0.38,
    distance: 12.0,
    armIndex: 2,
    type: "Blue supergiant",
    typeCN: "蓝超巨星",
    description:
      "The brightest star in Orion, Rigel is a blue supergiant approximately 860 light-years from Earth. It is about 120,000 times more luminous than the Sun.",
    descriptionCN:
      "猎户座中最亮的恒星，距离地球约 860 光年的蓝超巨星。其亮度约为太阳的 120,000 倍。",
  },
  {
    id: "polaris",
    name: "Polaris",
    nameCN: "北极星",
    angle: (3 * Math.PI) / 2 + 0.6,
    distance: 13.2,
    armIndex: 3,
    type: "Cepheid variable",
    typeCN: "造父变星",
    description:
      "The current North Star, Polaris is a multiple star system about 433 light-years away. It sits nearly directly above Earth's north rotational axis, making it a crucial navigational beacon.",
    descriptionCN:
      "当前的北极星，距离约 433 光年的多星系统。它几乎位于地球自转轴正上方，是重要的导航标志。",
  },
  {
    id: "capella",
    name: "Capella",
    nameCN: "五车二",
    angle: (3 * Math.PI) / 2 + 0.3,
    distance: 11.5,
    armIndex: 3,
    type: "Binary star system",
    typeCN: "双星系统",
    description:
      "The brightest star in Auriga, Capella is actually a system of four stars — two giant binary pairs — located about 43 light-years from Earth.",
    descriptionCN:
      "御夫座最亮星，实际上是一个四星系统——两对巨星双星，距离地球约 43 光年。",
  },
  {
    id: "alnitak",
    name: "Alnitak",
    nameCN: "参宿一",
    angle: Math.PI + 0.6,
    distance: 12.5,
    armIndex: 2,
    type: "Blue supergiant",
    typeCN: "蓝超巨星",
    description:
      "The easternmost star of Orion's Belt, Alnitak (ζ Orionis) is a triple star system dominated by a blue supergiant about 1,260 light-years away. Its ultraviolet radiation ionizes the famous Flame Nebula (NGC 2024) and illuminates the Horsehead Nebula.",
    descriptionCN:
      "猎户座腰带最东侧的恒星，参宿一是一个三星系统，主星为蓝超巨星，距离约 1,260 光年。其强烈的紫外辐射电离了著名的火焰星云，并照亮了马头星云。",
  },
  {
    id: "alnilam",
    name: "Alnilam",
    nameCN: "参宿二",
    angle: Math.PI + 0.45,
    distance: 13.0,
    armIndex: 2,
    type: "Blue supergiant",
    typeCN: "蓝超巨星",
    description:
      "The central and brightest star of Orion's Belt, Alnilam (ε Orionis) is a blue supergiant approximately 2,000 light-years away. With a luminosity over 500,000 times that of the Sun, it is one of the most luminous stars known.",
    descriptionCN:
      "猎户座腰带正中最亮的恒星，参宿二是一颗蓝超巨星，距离约 2,000 光年。其光度超过太阳的 50 万倍，是已知最明亮的恒星之一。",
  },
  {
    id: "mintaka",
    name: "Mintaka",
    nameCN: "参宿三",
    angle: Math.PI + 0.3,
    distance: 12.2,
    armIndex: 2,
    type: "Binary star system",
    typeCN: "双星系统",
    description:
      "The westernmost star of Orion's Belt, Mintaka (δ Orionis) is a multiple star system about 1,200 light-years away. Its primary is a blue giant orbited by a close companion, with a more distant third star visible in small telescopes.",
    descriptionCN:
      "猎户座腰带最西侧的恒星，参宿三是一个多星系统，距离约 1,200 光年。主星为一颗蓝巨星，有一颗密近伴星绕转，小型望远镜中还能看到更远的第三颗星。",
  },
  {
    id: "antares",
    name: "Antares",
    nameCN: "心宿二",
    angle: (3 * Math.PI) / 2 + 0.15,
    distance: 10.8,
    armIndex: 3,
    type: "Red supergiant",
    typeCN: "红超巨星",
    description:
      "The brightest star in Scorpius, Antares (α Scorpii) is a red supergiant about 550 light-years away. Often called the 'Heart of the Scorpion' for its striking red hue, its radius is approximately 680 times that of the Sun — if placed at the solar system's center, it would extend beyond the orbit of Mars.",
    descriptionCN:
      "天蝎座中最亮的恒星，心宿二是一颗红超巨星，距离约 550 光年。因其醒目的红色被称为'天蝎之心'，半径约为太阳的 680 倍——若置于太阳位置，将延伸至火星轨道之外。",
  },
  {
    id: "arcturus",
    name: "Arcturus",
    nameCN: "大角星",
    angle: Math.PI / 2 + 0.7,
    distance: 8.0,
    armIndex: 1,
    type: "Orange giant",
    typeCN: "橙色巨星",
    description:
      "The brightest star in the northern celestial hemisphere and the fourth-brightest in the night sky, Arcturus (α Bootis) is an orange giant just 37 light-years away. It is in a late stage of stellar evolution, having exhausted its core hydrogen and expanded to about 25 times the Sun's diameter.",
    descriptionCN:
      "北天最亮、全天第四亮的恒星，大角星是一颗橙色巨星，距地球仅 37 光年。它处于恒星演化的晚期阶段，核心氢已耗尽，膨胀至太阳直径的约 25 倍。",
  },
  {
    id: "stephenson-2-18",
    name: "Stephenson 2-18",
    nameCN: "史蒂文森 2-18",
    angle: (3 * Math.PI) / 2 + 0.75,
    distance: 13.2,
    armIndex: 3,
    type: "Red hypergiant",
    typeCN: "红特超巨星",
    description:
      "One of the largest known stars in the universe, Stephenson 2-18 is a red hypergiant located in the open cluster Stephenson 2, roughly 20,000 light-years away. Its radius is estimated at 2,150 times that of the Sun — if placed at the center of the solar system, its photosphere would engulf Saturn's orbit.",
    descriptionCN:
      "已知宇宙中最大的恒星之一，史蒂文森 2-18 是一颗红特超巨星，位于疏散星团史蒂文森 2 中，距离约 20,000 光年。其半径估计为太阳的 2,150 倍——若置于太阳系中心，其光球层将吞没土星轨道。",
  },
  {
    id: "uy-scuti",
    name: "UY Scuti",
    nameCN: "盾牌座 UY",
    angle: Math.PI + 0.85,
    distance: 13.8,
    armIndex: 2,
    type: "Red supergiant",
    typeCN: "红超巨星",
    description:
      "Once considered the largest known star, UY Scuti is a pulsating red supergiant in the constellation Scutum, approximately 9,500 light-years away. Its radius varies but is estimated around 1,700 times that of the Sun. Despite its enormous size, UY Scuti has a relatively cool surface temperature of about 3,400 K.",
    descriptionCN:
      "曾被认定为已知最大恒星，盾牌座 UY 是一颗脉动红超巨星，位于盾牌座，距离约 9,500 光年。其半径虽有变化，但估计约为太阳的 1,700 倍。尽管体积惊人，其表面温度仅约 3,400 K。",
  },
  {
    id: "nml-cygni",
    name: "NML Cygni",
    nameCN: "天鹅座 NML",
    angle: Math.PI / 2 + 0.3,
    distance: 12.8,
    armIndex: 1,
    type: "Red hypergiant",
    typeCN: "红特超巨星",
    description:
      "NML Cygni is a red hypergiant in the constellation Cygnus, about 5,300 light-years from Earth. With an estimated radius of 1,640 solar radii, it is among the largest stars known. It is surrounded by a massive dust envelope and exhibits significant mass loss, losing the equivalent of the Sun's mass every 50,000 years.",
    descriptionCN:
      "天鹅座 NML 是一颗红特超巨星，位于天鹅座，距地球约 5,300 光年。估计半径约为太阳的 1,640 倍，是已知最大的恒星之一。其周围环绕着巨大的尘埃包层，质量损失显著——每 50,000 年损失相当于一个太阳的质量。",
  },
  {
    id: "altair",
    name: "Altair",
    nameCN: "牛郎星",
    angle: Math.PI / 2 + 0.85,
    distance: 7.5,
    armIndex: 1,
    type: "A-type main-sequence",
    typeCN: "A型主序星",
    description:
      "The brightest star in Aquila and the twelfth-brightest in the night sky, Altair (α Aquilae) is a rapidly rotating A-type main-sequence star just 17 light-years from Earth. It spins so fast — completing a rotation in about 10 hours — that its shape is significantly oblate, with an equatorial diameter 20% larger than its polar diameter. Together with Vega and Deneb, Altair forms the Summer Triangle.",
    descriptionCN:
      "天鹰座中最亮、夜空中第十二亮的恒星，牛郎星是一颗高速自转的 A 型主序星，距地球仅 17 光年。其自转速度极快——约 10 小时自转一周——导致其形状显著扁平，赤道直径比极直径大 20%。在中国神话中，牛郎星与织女星隔银河相望，共同构成了七夕传说的基础。",
  },
];
