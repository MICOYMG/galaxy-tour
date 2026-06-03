import { starSystems, StarSystemEntry } from "./starSystems";

export interface ScienceArticle {
  title: string;
  titleCN: string;
  content: string;
  contentCN: string;
  imageUrl: string;
  fallbackUrl?: string;
  imageCaption: string;
  imageCaptionCN: string;
  quickFacts: Array<{ label: string; value: string }>;
  quickFactsCN: Array<{ label: string; value: string }>;
}

const articles: Record<string, ScienceArticle> = {
  "galactic-core": {
    title: "Galactic Core",
    titleCN: "银河系中心",
    content:
      "The Galactic Center is the rotational center of the Milky Way galaxy, located approximately 26,000 light-years from Earth in the direction of the constellation Sagittarius. At its heart lies Sagittarius A* (Sgr A*), a supermassive black hole with a mass equivalent to approximately 4.3 million Suns, confirmed by decades of observations tracking the orbits of stars around it.\n\nSurrounding Sgr A* is an extremely dense region of stars, gas, and dust. The central parsec contains over a million stars — a density millions of times greater than in our solar neighborhood. Massive star clusters such as the Arches and Quintuplet clusters reside here, containing some of the most massive and luminous stars known.\n\nThe core is shrouded in visible light by dense dust lanes, but infrared and radio observations have revealed its dynamic nature. Powerful magnetic fields thread through the region, and occasional X-ray flares are detected, likely caused by material falling into the black hole. In 2022, the Event Horizon Telescope collaboration released the first image of Sgr A*, confirming its shadow against the glowing accretion disk.\n\nThe Galactic Center is one of the most extreme environments in the Milky Way — a natural laboratory for studying black hole physics, stellar dynamics, and the evolution of galactic nuclei.",
    contentCN:
      "银河系中心是银河系的旋转中心，位于人马座方向，距地球约 26,000 光年。其核心是人马座 A*（Sgr A*），一个超大质量黑洞，质量约为太阳的 430 万倍，这一结论已被数十年对其周围恒星轨道运动的观测所证实。\n\n人马座 A* 周围是极其密集的恒星、气体和尘埃区域。中心秒差距内包含超过一百万颗恒星，密度比太阳邻域高出数百万倍。拱门星团和五重星团等大质量星团坐落于此，其中包含已知质量最大、最明亮的恒星。\n\n银核在可见光波段被浓密的尘埃带遮蔽，但红外和射电观测揭示了其动态本质。强大的磁场贯穿该区域，偶尔探测到的 X 射线耀斑很可能是物质落入黑洞所致。2022 年，事件视界望远镜（EHT）合作组发布了人马座 A* 的首张图像，确认了其在发光吸积盘背景下的阴影。\n\n银河系中心是银河系中最极端的环境之一——是研究黑洞物理、恒星动力学和星系核演化的天然实验室。",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Milky_Way_IR_Spitzer.jpg/640px-Milky_Way_IR_Spitzer.jpg",
    fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/EHT_Saggitarius_A%2A_black_hole.tif/lossy-page1-640px-EHT_Saggitarius_A%2A_black_hole.tif.jpg",
    imageCaption: "Milky Way Galactic Center",
    imageCaptionCN: "银河系中心区域",
    quickFacts: [
      { label: "Distance", value: "26,000 light-years" },
      { label: "Central Object", value: "Sgr A* (SMBH)" },
      { label: "Black Hole Mass", value: "4.3 million M☉" },
      { label: "Star Density", value: ">1 million stars/pc³" },
      { label: "Constellation", value: "Sagittarius" },
    ],
    quickFactsCN: [
      { label: "距离", value: "26,000 光年" },
      { label: "中心天体", value: "人马座 A*（超大质量黑洞）" },
      { label: "黑洞质量", value: "430 万 M☉" },
      { label: "恒星密度", value: ">100 万颗/秒差距³" },
      { label: "所在星座", value: "人马座" },
    ],
  },
  "solar": {
    title: "Our Solar System",
    titleCN: "我们的太阳系",
    content:
      "The Solar System formed approximately 4.6 billion years ago from the gravitational collapse of a giant molecular cloud. The vast majority of the system's mass is in the Sun, with most of the remaining mass contained in Jupiter. The four inner terrestrial planets — Mercury, Venus, Earth, and Mars — are primarily composed of rock and metal. The four outer giant planets are substantially more massive: Jupiter and Saturn are gas giants, while Uranus and Neptune are ice giants.\n\nEarth is unique in the Solar System as the only known planet to harbor life. The system also contains the asteroid belt between Mars and Jupiter, the Kuiper Belt beyond Neptune, and the distant Oort Cloud, home to long-period comets. NASA's Voyager 1, launched in 1977, became the first human-made object to enter interstellar space in 2012.",
    contentCN:
      "太阳系约在 46 亿年前由一个巨大分子云的重力坍缩形成。系统绝大部分质量集中在太阳中，其余质量大部分由木星占据。四颗内层类地行星——水星、金星、地球和火星——主要由岩石和金属构成。四颗外层巨行星则庞大得多：木星和土星是气态巨行星，天王星和海王星是冰巨行星。\n\n地球在太阳系中独一无二，是唯一已知存在生命的行星。系统还包括火星与木星之间的小行星带、海王星之外的柯伊伯带，以及遥远的奥尔特云——长周期彗星的发源地。NASA 于 1977 年发射的旅行者 1 号于 2012 年成为首个进入星际空间的人造物体。",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg/640px-The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg",
    fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Planets2013.svg/640px-Planets2013.svg.png",
    imageCaption: "The Sun — NASA SDO (Solar Dynamics Observatory)",
    imageCaptionCN: "太阳 — NASA 太阳动力学天文台 (SDO) 拍摄",
    quickFacts: [
      { label: "Age", value: "4.6 billion years" },
      { label: "Stars", value: "1 (G-type)" },
      { label: "Planets", value: "8" },
      { label: "Distance to GC", value: "26,000 ly" },
      { label: "Orbital Period", value: "225-250 million years" },
    ],
    quickFactsCN: [
      { label: "年龄", value: "46 亿年" },
      { label: "恒星", value: "1 颗（G型）" },
      { label: "行星", value: "8 颗" },
      { label: "距银心距离", value: "26,000 光年" },
      { label: "公转周期", value: "2.25-2.5 亿年" },
    ],
  },
  "alpha-centauri": {
    title: "Alpha Centauri System",
    titleCN: "半人马座α星系",
    content:
      "Alpha Centauri is the closest star system to the Solar System at 4.37 light-years away. It is a triple star system consisting of Alpha Centauri A (Rigil Kentaurus), Alpha Centauri B (Toliman), and Proxima Centauri — a small, faint red dwarf. Proxima Centauri is actually the closest of the three, at 4.24 light-years, making it the nearest known star to the Sun.\n\nIn 2016, astronomers discovered Proxima b, an Earth-sized exoplanet orbiting within Proxima Centauri's habitable zone. This discovery sparked tremendous excitement in the search for extraterrestrial life. More recently, a second candidate planet, Proxima c, was identified — a super-Earth or mini-Neptune orbiting much farther out. The breakthrough Starshot initiative aims to send tiny light-sail spacecraft to the Alpha Centauri system within a generation.",
    contentCN:
      "半人马座α是距离太阳系最近的恒星系统，仅 4.37 光年。这是一个由三颗恒星组成的三合星系统：半人马座αA（南门二）、半人马座αB 和比邻星——一颗小而暗淡的红矮星。比邻星实际上是三者中最近的一颗，距太阳仅 4.24 光年，是已知距太阳最近的恒星。\n\n2016 年，天文学家发现了比邻星 b，一颗位于比邻星宜居带内的地球大小的系外行星。这一发现在地外生命探索领域引起了巨大轰动。最近，第二颗候选行星比邻星 c 被确认——一颗更远的超级地球或迷你海王星。突破摄星计划旨在在一代人的时间内向半人马座α系统发射微型光帆探测器。",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Alpha_Centauri_relative_sizes.svg/640px-Alpha_Centauri_relative_sizes.svg.png",
    fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Alpha_Centauri_AB_over_lunar_limb.jpg/640px-Alpha_Centauri_AB_over_lunar_limb.jpg",
    imageCaption: "Alpha Centauri — Bright Binary Stars",
    imageCaptionCN: "半人马座α——明亮双星系统",
    quickFacts: [
      { label: "Distance", value: "4.37 light-years" },
      { label: "Stars", value: "3 (triple system)" },
      { label: "Known Planets", value: "2+" },
      { label: "Habitable Zone", value: "Yes (Proxima b)" },
      { label: "Star Types", value: "G2V, K1V, M5.5Ve" },
    ],
    quickFactsCN: [
      { label: "距离", value: "4.37 光年" },
      { label: "恒星", value: "3 颗（三合星）" },
      { label: "已知行星", value: "2+ 颗" },
      { label: "宜居带", value: "有（比邻星 b）" },
      { label: "光谱类型", value: "G2V, K1V, M5.5Ve" },
    ],
  },
  "polaris": {
    title: "Polaris — The North Star",
    titleCN: "北极星——永恒的导航者",
    content:
      "Polaris, also designated Alpha Ursae Minoris, is the current North Star — positioned nearly directly above Earth's north rotational axis. It is a multiple star system located approximately 433 light-years away in the constellation Ursa Minor (Little Dipper).\n\nThe primary component, Polaris Aa, is a yellow-white supergiant (F7Ib) with a mass of approximately 5.4 solar masses and a luminosity roughly 1,260 times that of the Sun. Its radius is about 37.5 solar radii, meaning if placed at the Sun's position, it would extend beyond Mercury's orbit. Polaris Aa is also a classical Cepheid variable — the nearest and brightest of its kind — pulsating with a period of about 3.97 days, causing its brightness to vary by approximately 0.03 magnitudes.\n\n【Historical & Cultural Significance】\nFor millennia, Polaris has served as a crucial navigational beacon. Ancient Phoenicians used it for maritime navigation, and escaped slaves in the American South followed the 'Drinking Gourd' (Big Dipper) to find the North Star leading to freedom. In Chinese astronomy, Polaris is known as 勾陈一 (Gou Chen Yi) and was regarded as the celestial emperor's throne. The star's apparent fixed position made it a symbol of constancy and reliability across cultures.\n\n【Coordinates】RA: 2h 31m 49s | Dec: +89° 15′ 51″ — less than 1° from the true celestial north pole. Due to Earth's axial precession (a 26,000-year cycle), Polaris will not always be the North Star. Around 13,000 years from now, the brilliant Vega will take its place.",
    contentCN:
      `北极星（勾陈一），位于小熊座，距地球约 433 光年，是当前最接近北天极的亮星。它是一个多星系统，主要由北极星 Aa、Ab 和北极星 B 组成。\n\n主星北极星 Aa 是一颗黄白色超巨星（光谱型 F7Ib），质量约为太阳的 5.4 倍，光度约为太阳的 1,260 倍，半径约 37.5 倍太阳半径。若将其置于太阳位置，它将延伸到水星轨道之外。北极星 Aa 同时也是已知最近、最亮的经典造父变星，脉动周期约 3.97 天，亮度变化约 0.03 星等。\n\n【历史与文化意义】\n数千年来，北极星一直是至关重要的导航标志。古代腓尼基人利用它进行海上航行；在美国南方，逃亡的奴隶追随"饮水葫芦"（北斗七星）寻找北极星以获得自由。在中国古代天文学中，北极星被视为天帝的居所——紫微垣的中心，象征着至高无上的天极，故有"天上紫微宫，人间帝王家"之说。\n\n【坐标】赤经：2h 31m 49s | 赤纬：+89° 15′ 51″——距真北天极不足 1°。由于地球自转轴的进动（周期约 26,000 年），北极星并非永远是北极星。约 13,000 年后，明亮的织女星将取而代之成为新的北极星。`,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Polaris_and_Companions.jpg/640px-Polaris_and_Companions.jpg",
    fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Ursa_Minor_constellation_map.svg/640px-Ursa_Minor_constellation_map.svg.png",
    imageCaption: "Polaris — The North Star in Ursa Minor",
    imageCaptionCN: "北极星——小熊座中的指路明灯",
    quickFacts: [
      { label: "Distance", value: "433 light-years" },
      { label: "Mass", value: "5.4 M☉ (Aa)" },
      { label: "Luminosity", value: "1,260 L☉" },
      { label: "Radius", value: "37.5 R☉" },
      { label: "Variable Type", value: "Classical Cepheid" },
      { label: "Spectral Type", value: "F7Ib" },
    ],
    quickFactsCN: [
      { label: "距离", value: "433 光年" },
      { label: "质量", value: "5.4 M☉ (Aa)" },
      { label: "光度", value: "1,260 L☉" },
      { label: "半径", value: "37.5 R☉" },
      { label: "变星类型", value: "经典造父变星" },
      { label: "光谱类型", value: "F7Ib" },
    ],
  },
  "vega": {
    title: "Vega — Jewel of the Summer Sky",
    titleCN: "织女星——夏日天穹的明珠",
    content:
      "Vega (Alpha Lyrae) is the brightest star in the constellation Lyra and the fifth-brightest star in the night sky. Located just 25 light-years from Earth, it is one of the most thoroughly studied stars in astronomy. Vega is a bluish-white main-sequence star (A0Va) with a mass approximately 2.1 times that of the Sun and a luminosity about 40 times greater. Its radius is roughly 2.3 solar radii, and its surface temperature is about 9,600 K — significantly hotter than the Sun's 5,778 K.\n\nVega holds a special place in astronomical history: in 1850, it became the first star other than the Sun to be photographed, and in 1872, the first to have its spectrum recorded. In 1983, the IRAS satellite discovered an infrared excess around Vega, revealing a dusty debris disk — the first evidence of a circumstellar disk around another star, suggesting a planetary system may be forming or already exists.\n\n【The Legend of the Weaver Girl and the Cowherd】\nIn Chinese mythology, Vega represents 织女 (Zhīnǚ), the Weaver Girl — a celestial fairy who fell in love with 牛郎 (Niúláng), a mortal cowherd represented by the star Altair. Separated by the Queen Mother of the West, they were placed on opposite sides of the Silver River (the Milky Way). Once a year, on the seventh day of the seventh lunar month (七夕 Qixi Festival), magpies form a bridge across the Milky Way allowing the lovers to reunite. This romantic tale has been celebrated for over 2,600 years and is one of China's most beloved folk stories.\n\n【Coordinates】RA: 18h 36m 56s | Dec: +38° 47′ 01″. Vega, together with Deneb and Altair, forms the prominent Summer Triangle asterism visible in the northern summer sky.",
    contentCN:
      `织女星（天琴座α）是天琴座中最亮的恒星，也是夜空中第五亮的恒星。距地球仅 25 光年，是天文学中被研究得最透彻的恒星之一。织女星是一颗蓝白色主序星（光谱型 A0Va），质量约为太阳的 2.1 倍，光度约为太阳的 40 倍，半径约 2.3 倍太阳半径。其表面温度约 9,600 K，远高于太阳的 5,778 K。\n\n织女星在天文史上有特殊地位：1850 年，它成为太阳之外第一颗被拍摄的恒星；1872 年，又成为第一颗被记录光谱的恒星。1983 年，IRAS 红外天文卫星探测到织女星周围存在红外超量辐射，揭示了其尘埃碎片盘——这是人类首次在其他恒星周围发现星周盘的证据，暗示可能存在正在形成的行星系统。\n\n【牛郎织女的传说】\n在中国神话中，织女星代表织女——一位天上的仙女，她爱上了由牛郎星（Altair，河鼓二）代表的凡人牛郎。两人被西王母分隔在银河两岸，每年农历七月初七（七夕），喜鹊搭成鹊桥，让这对恋人得以重逢。这个浪漫的传说已流传超过 2,600 年，是中国最受喜爱的民间故事之一。\n\n【坐标】赤经：18h 36m 56s | 赤纬：+38° 47′ 01″。织女星与天津四（天鹅座α）和牛郎星（天鹰座α）共同构成了北半球夏季天空中最显著的"夏季大三角"。`,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Vega_Spitzer.jpg/640px-Vega_Spitzer.jpg",
    fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Lyra_constellation_map.svg/640px-Lyra_constellation_map.svg.png",
    imageCaption: "Vega — Blue-White Star in Lyra",
    imageCaptionCN: "织女星——天琴座中的蓝白明星",
    quickFacts: [
      { label: "Distance", value: "25 light-years" },
      { label: "Mass", value: "2.1 M☉" },
      { label: "Luminosity", value: "40 L☉" },
      { label: "Radius", value: "2.3 R☉" },
      { label: "Temperature", value: "9,600 K" },
      { label: "Spectral Type", value: "A0Va" },
    ],
    quickFactsCN: [
      { label: "距离", value: "25 光年" },
      { label: "质量", value: "2.1 M☉" },
      { label: "光度", value: "40 L☉" },
      { label: "半径", value: "2.3 R☉" },
      { label: "温度", value: "9,600 K" },
      { label: "光谱类型", value: "A0Va" },
    ],
  },
  "rigel": {
    title: "Rigel — The Blue Supergiant of Orion",
    titleCN: "参宿七——猎户座的蓝超巨星",
    content:
      "Rigel (Beta Orionis) is the brightest star in the constellation Orion and the seventh-brightest star in the night sky. Despite its Bayer designation 'Beta', it is almost always brighter than Betelgeuse (Alpha Orionis). Located approximately 860 light-years from Earth, Rigel is a blue-white supergiant (B8Ia) of extraordinary proportions.\n\nWith a mass of approximately 21 solar masses, Rigel shines with a staggering luminosity about 120,000 times that of the Sun, making it one of the most intrinsically luminous stars visible to the naked eye. If placed at the distance of Sirius (8.6 light-years), Rigel would appear as bright as a quarter of the full Moon. Its radius is roughly 79 times that of the Sun, and its surface temperature reaches about 12,100 K. Rigel is also a variable star with small irregular brightness fluctuations.\n\nRigel is actually a multiple star system. The primary component (Rigel A) is the blue supergiant, accompanied by Rigel B and Rigel C — a close binary pair of B-type main-sequence stars. There may also be a fourth component. The system is surrounded by a faint reflection nebula (IC 2118, the 'Witch Head Nebula') illuminated by Rigel's intense blue light.\n\n【Mythological Context】\nIn the Orion constellation, Rigel marks the hunter's left foot (or knee in some depictions). The Arabic name 'Rijl Jauzah al Yusrā' means 'the left foot of the central one.' In Chinese astronomy, Rigel is 参宿七 (Shēnxiù Qī) — the seventh star of the Three Stars asterism (参宿), representing one of the 28 Chinese lunar mansions. Ancient Chinese considered the Three Stars (Orion's Belt) as a celestial marker of seasonal change.\n\n【Coordinates】RA: 5h 14m 32s | Dec: −8° 12′ 06″. Rigel is expected to end its life in a spectacular supernova explosion within the next few million years, likely leaving behind a neutron star or black hole.",
    contentCN:
      `参宿七（猎户座β）是猎户座中最亮的恒星，也是夜空中第七亮的恒星。尽管其拜耳编号为"β"，但它几乎总是比参宿四（猎户座α）更亮。参宿七距地球约 860 光年，是一颗极其壮观的蓝白色超巨星（光谱型 B8Ia）。\n\n参宿七质量约为太阳的 21 倍，光度惊人地达到太阳的约 120,000 倍，是肉眼可见的最亮恒星之一。若将参宿七放在天狼星的距离（8.6 光年），它将亮如四分之一的满月。其半径约 79 倍太阳半径，表面温度约 12,100 K。参宿七也是一颗变星，存在不规则的小幅度亮度波动。\n\n参宿七实际上是一个多星系统。主星（参宿七 A）是蓝超巨星，伴星参宿七 B 和参宿七 C 是一对 B 型主序星组成的密近双星系统，可能还存在第四颗伴星。该系统周围被一片暗淡的反射星云（IC 2118，俗称"女巫头星云"）所环绕，由参宿七强烈的蓝光照亮。\n\n【文化意涵】\n在猎户座中，参宿七代表猎人的左脚。其阿拉伯语名称"Rijl Jauzah al Yusrā"意为"中央者的左脚"。在中国天文学中，参宿七属于二十八宿中的参宿，与参宿四、参宿五共同构成"参"字的三星主体。古人观参宿以定时节，《诗经》中"绸缪束薪，三星在天"即指参宿三星。\n\n【坐标】赤经：5h 14m 32s | 赤纬：−8° 12′ 06″。参宿七预计在未来几百万年内将以一场壮观的超新星爆发终结生命，很可能留下一颗中子星或黑洞。`,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Rigel_blue_supergiant.jpg/640px-Rigel_blue_supergiant.jpg",
    fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Orion_constellation_map.svg/640px-Orion_constellation_map.svg.png",
    imageCaption: "Rigel — Blue Supergiant in Orion",
    imageCaptionCN: "参宿七——猎户座中的蓝超巨星",
    quickFacts: [
      { label: "Distance", value: "860 light-years" },
      { label: "Mass", value: "21 M☉" },
      { label: "Luminosity", value: "120,000 L☉" },
      { label: "Radius", value: "79 R☉" },
      { label: "Temperature", value: "12,100 K" },
      { label: "Spectral Type", value: "B8Ia" },
    ],
    quickFactsCN: [
      { label: "距离", value: "860 光年" },
      { label: "质量", value: "21 M☉" },
      { label: "光度", value: "120,000 L☉" },
      { label: "半径", value: "79 R☉" },
      { label: "温度", value: "12,100 K" },
      { label: "光谱类型", value: "B8Ia" },
    ],
  },
  "capella": {
    title: "Capella — The Goat Star",
    titleCN: "五车二——御夫座的金色双星",
    content:
      "Capella (Alpha Aurigae) is the brightest star in the constellation Auriga (the Charioteer) and the sixth-brightest star in the night sky. Located just 43 light-years from Earth, it is actually a remarkable quadruple star system. The two primary components — Capella Aa and Capella Ab — are both yellow giant stars (G-type) in a tight binary orbit, each more than 10 times the diameter of the Sun.\n\nCapella Aa has a mass of approximately 2.7 solar masses with a luminosity about 79 times that of the Sun, while Capella Ab has about 2.5 solar masses and 73 solar luminosities. Their radii are approximately 12 and 9 solar radii respectively. The pair orbits each other at a distance of only about 0.73 AU — closer than Venus is to the Sun — with a period of 104 days. These two giants are in a transitional evolutionary phase, having exhausted their core hydrogen and now burning helium into carbon and oxygen.\n\nAbout 11,000 AU away orbits a second binary pair — Capella H and Capella L — two faint red dwarf stars (M-type) that complete an orbit around the main pair over millions of years. This hierarchical quadruple arrangement makes Capella one of the most architecturally fascinating stellar systems.\n\n【Mythological & Cultural Significance】\nCapella's name derives from the Latin 'capra,' meaning 'she-goat.' In Greek mythology, Auriga represents the charioteer Erichthonius, and Capella marks the goat Amalthea, who nursed the infant Zeus. In Chinese astronomy, Capella is known as 五车二 (Wŭ Chē Èr) — the second star of the Five Chariots asterism, part of the larger 毕宿 (Net) lunar mansion. Ancient Chinese astrologers associated it with military chariots and imperial power. In Hindu astronomy, Capella was identified as Brahmahridaya — the heart of Brahma.\n\n【Coordinates】RA: 5h 16m 41s | Dec: +45° 59′ 53″. Due to its high northern declination, Capella is circumpolar for observers north of 44°N latitude, meaning it never sets below the horizon throughout the year.",
    contentCN:
      `五车二（御夫座α）是御夫座中最亮的恒星，也是夜空中第六亮的恒星。距地球仅 43 光年，它实际上是一个非凡的四星系统。两颗主星——五车二 Aa 和五车二 Ab——均为黄色巨星（G 型），处于紧密的双星轨道中，直径均超过太阳的 10 倍。\n\n五车二 Aa 质量约为太阳的 2.7 倍，光度约为太阳的 79 倍；五车二 Ab 质量约 2.5 倍太阳质量，光度约 73 倍太阳光度。它们的半径分别约为太阳的 12 倍和 9 倍。这对巨星以仅约 0.73 天文单位（比金星到太阳的距离还近）的距离相互绕转，周期仅 104 天。这两颗巨星正处于演化的过渡阶段——核心氢已耗尽，目前正在通过氦聚变为碳和氧来产生能量。\n\n在约 11,000 天文单位外，还有第二对双星——五车二 H 和五车二 L——两颗暗淡的红矮星（M 型），绕主星对的公转周期长达数百万年。这种分层的四星结构使五车二成为宇宙中最迷人的多星系统之一。\n\n【神话与文化意义】\n"Capella"的名称源自拉丁语"山羊"。在希腊神话中，御夫座代表战车手厄里克托尼俄斯，而五车二则代表哺乳婴儿宙斯的母山羊阿玛尔忒亚。在中国天文学中，五车二属二十八宿中的毕宿，是"五车"星官的第二星，与古代战车和军力相关。《史记·天官书》有云："五车三星，一曰天库"。在印度天文学中，五车二被称为 Brahmahridaya——梵天之心。\n\n【坐标】赤经：5h 16m 41s | 赤纬：+45° 59′ 53″。由于北赤纬极高，在北纬 44° 以北地区，五车二全年不落，是名副其实的"拱极星"。`,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Capella.png/640px-Capella.png",
    fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Auriga_constellation_map.svg/640px-Auriga_constellation_map.svg.png",
    imageCaption: "Capella — Golden Binary System in Auriga",
    imageCaptionCN: "五车二——御夫座中的金色双星系统",
    quickFacts: [
      { label: "Distance", value: "43 light-years" },
      { label: "Mass (Aa+Ab)", value: "2.7 + 2.5 M☉" },
      { label: "Luminosity", value: "79 + 73 L☉" },
      { label: "Radius", value: "12 + 9 R☉" },
      { label: "Orbital Period", value: "104 days" },
      { label: "Spectral Type", value: "G3III + G0III" },
    ],
    quickFactsCN: [
      { label: "距离", value: "43 光年" },
      { label: "质量 (Aa+Ab)", value: "2.7 + 2.5 M☉" },
      { label: "光度", value: "79 + 73 L☉" },
      { label: "半径", value: "12 + 9 R☉" },
      { label: "轨道周期", value: "104 天" },
      { label: "光谱类型", value: "G3III + G0III" },
    ],
  },
  "alnitak": {
    title: "Alnitak — Guardian of the Flame Nebula",
    titleCN: "参宿一——火焰星云的守护者",
    content:
      "Alnitak (ζ Orionis) is the easternmost and faintest of the three stars forming Orion's Belt. Despite being the 'faintest' belt star, Alnitak is still a brilliant blue supergiant of spectral type O9.7Ib, approximately 1,260 light-years away. It is actually a triple star system: the primary (Alnitak Aa) is the O-type supergiant, with a close B-type companion (Alnitak Ab) completing an orbit every 2,687 days, plus a more distant B-type star (Alnitak B).\n\nAlnitak Aa is a truly impressive star — with a mass around 33 solar masses, it shines with a luminosity over 250,000 times that of the Sun. Its surface temperature reaches approximately 29,500 K, bathing surrounding nebulae in intense ultraviolet radiation. The star is expected to end its life as a spectacular supernova within a few million years.\n\n【Surrounding Nebulosity】\nAlnitak is intimately associated with two of the most photographed nebulae in the night sky. Immediately adjacent lies the Flame Nebula (NGC 2024), a glowing cloud of hydrogen gas ionized by Alnitak's intense radiation. Just to the south, the iconic Horsehead Nebula (Barnard 33) — a dark molecular cloud silhouetted against the bright emission nebula IC 434 — is also illuminated by this powerful star.\n\n【Cultural Context】\nIn Chinese astronomy, Alnitak is 参宿一 (Shēnxiù Yī) — the first star of the 参宿 (Three Stars) lunar mansion. Together with Alnilam and Mintaka, it forms the celestial 'Three Stars' mentioned in the ancient poem 'Shi Jing': 'Tightly bound are the firewood bundles, the Three Stars are in the sky.' These three belt stars have been used as seasonal markers by cultures worldwide, from ancient Egyptians aligning pyramids to Aboriginal Australian dreamtime stories.",
    contentCN:
      `参宿一（猎户座ζ）是猎户座腰带三星中最东侧、最暗的一颗。虽为"最暗"的腰带星，参宿一仍是一颗光谱型为 O9.7Ib 的明亮蓝超巨星，距地球约 1,260 光年。它实际上是一个三星系统：主星参宿一 Aa 是 O 型超巨星，有一颗 B 型近距伴星参宿一 Ab（轨道周期约 2,687 天），外加更远的 B 型恒星参宿一 B。\n\n参宿一 Aa 是一颗令人印象深刻的恒星——质量约 33 倍太阳质量，光度超过太阳的 25 万倍，表面温度高达约 29,500 K，以强烈的紫外线辐射沐浴着周围的星云。这颗恒星预计在未来数百万年内以壮观超新星爆发终结。\n\n【周围星云】\n参宿一与夜空中拍摄最多的两个星云密切相关。紧邻其旁的是火焰星云（NGC 2024），一片被参宿一强烈辐射电离的发光氢气云。其南侧则是著名的马头星云（Barnard 33）——一团在明亮发射星云 IC 434 映衬下的暗分子云，同样被这颗强大的恒星照亮。\n\n【文化意涵】\n在中国天文学中，参宿一是二十八宿中参宿的第一星。与参宿二、参宿三共同构成《诗经》中"绸缪束薪，三星在天"所指的"三星"。这三颗腰带星被世界各地文化用作季节标志——从古埃及金字塔的排列到澳大利亚原住民的梦幻时代故事。`,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Orion_Belt_2009-01-29.jpg/640px-Orion_Belt_2009-01-29.jpg",
    fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Orion_Head_to_Toe.jpg/640px-Orion_Head_to_Toe.jpg",
    imageCaption: "Alnitak — Blue Supergiant in Orion's Belt",
    imageCaptionCN: "参宿一——猎户座腰带中的蓝超巨星",
    quickFacts: [
      { label: "Distance", value: "1,260 light-years" },
      { label: "Mass", value: "33 M☉" },
      { label: "Luminosity", value: "250,000 L☉" },
      { label: "Temperature", value: "29,500 K" },
      { label: "Spectral Type", value: "O9.7Ib" },
      { label: "System", value: "Triple Star" },
    ],
    quickFactsCN: [
      { label: "距离", value: "1,260 光年" },
      { label: "质量", value: "33 M☉" },
      { label: "光度", value: "250,000 L☉" },
      { label: "温度", value: "29,500 K" },
      { label: "光谱类型", value: "O9.7Ib" },
      { label: "系统", value: "三合星" },
    ],
  },
  "alnilam": {
    title: "Alnilam — The Brilliant Center of Orion's Belt",
    titleCN: "参宿二——猎户腰带正中的璀璨明珠",
    content:
      "Alnilam (ε Orionis) is the central and brightest star of Orion's Belt. This blue supergiant of spectral type B0Ia is located approximately 2,000 light-years from Earth. Despite being the most distant of the three belt stars, Alnilam is the brightest — a testament to its staggering luminosity, which is estimated at over 537,000 times that of the Sun.\n\nWith a mass of approximately 40 solar masses, Alnilam is among the most massive stars visible to the naked eye. Its radius is about 32 times that of the Sun, and its surface temperature blazes at around 27,500 K. The star emits a powerful stellar wind — losing mass at a rate roughly 20 million times that of the Sun, with wind velocities reaching 2,000 km/s. This stellar wind has blown a vast bubble in the surrounding interstellar medium, and Alnilam is surrounded by the diffuse reflection nebula NGC 1990.\n\n【Evolution and Fate】\nAlnilam is only about 5.7 million years old — an infant in cosmic terms. Blue supergiants of this mass live fast and die young. Within the next million years, Alnilam will likely evolve into a red supergiant before ending its life in a core-collapse supernova, leaving behind a neutron star or black hole. Its current blue supergiant phase may be a transitional stage as it evolves from the main sequence.\n\n【Observational Significance】\nAlnilam's spectrum has been used as a standard for classifying other B-type supergiants. Its brightness makes it an important calibrator for astrophysical instruments. The star's intense radiation ionizes surrounding interstellar material, making it a key object for studying the interaction between massive stars and their environments. Alnilam is also slightly variable in brightness, exhibiting micro-variability typical of luminous blue supergiants.",
    contentCN:
      `参宿二（猎户座ε）是猎户座腰带正中最亮的一颗恒星。这颗光谱型为 B0Ia 的蓝超巨星距地球约 2,000 光年。虽然它是腰带三星中最远的一颗，参宿二却是最亮的——这充分证明了其惊人的光度，估计超过太阳的 537,000 倍。\n\n质量约 40 倍太阳质量，参宿二是肉眼可见的最大质量恒星之一。其半径约为太阳的 32 倍，表面温度约 27,500 K。该恒星发出强大的星风——物质损失率约为太阳的 2,000 万倍，风速高达每秒 2,000 公里。这股星风在周围星际介质中吹出了一个巨大的气泡，参宿二被弥漫的反射星云 NGC 1990 所环绕。\n\n【演化与命运】\n参宿二的年龄仅约 570 万年——以宇宙尺度而言尚在"婴儿期"。如此大质量的蓝超巨星生得快、死得早。在未来百万年内，参宿二很可能演化为红超巨星，最终以核心坍缩型超新星终结生命，留下一颗中子星或黑洞。其当前的蓝超巨星阶段可能是离开主序后的过渡时期。\n\n【观测意义】\n参宿二的光谱已被用作其他 B 型超巨星分类的标准。其亮度使其成为天文物理仪器的重要校准源。该恒星的强烈辐射电离着周围星际物质，使其成为研究大质量恒星与其环境相互作用的关键目标。参宿二的亮度还有轻微变化，表现出亮蓝超巨星典型的微变特征。`,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Orion_Belt_%281%29.jpg/640px-Orion_Belt_%281%29.jpg",
    fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Orion_Head_to_Toe.jpg/640px-Orion_Head_to_Toe.jpg",
    imageCaption: "Alnilam — Central Blue Supergiant in Orion's Belt",
    imageCaptionCN: "参宿二——猎户腰带中央最亮的蓝超巨星",
    quickFacts: [
      { label: "Distance", value: "2,000 light-years" },
      { label: "Mass", value: "40 M☉" },
      { label: "Luminosity", value: "537,000 L☉" },
      { label: "Temperature", value: "27,500 K" },
      { label: "Spectral Type", value: "B0Ia" },
      { label: "Age", value: "5.7 million years" },
    ],
    quickFactsCN: [
      { label: "距离", value: "2,000 光年" },
      { label: "质量", value: "40 M☉" },
      { label: "光度", value: "537,000 L☉" },
      { label: "温度", value: "27,500 K" },
      { label: "光谱类型", value: "B0Ia" },
      { label: "年龄", value: "570 万年" },
    ],
  },
  "mintaka": {
    title: "Mintaka — The Western Star of Orion's Belt",
    titleCN: "参宿三——猎户腰带西端的双星",
    content:
      "Mintaka (δ Orionis) is the westernmost star of Orion's Belt and the only belt star not classified as a single supergiant — it is instead a remarkable multiple star system. Located approximately 1,200 light-years away, Mintaka consists of at least five stellar components arranged in a hierarchical system.\n\nThe primary pair, Mintaka Aa and Ab, consists of an O-type bright giant (spectral type O9.5II) and a B-type star (B0.5III) in a tight 5.73-day orbit. This close binary spins so rapidly that the primary star has been significantly flattened. A more distant B-type companion (Mintaka B) orbits at roughly 0.26 arcseconds, visible in amateur telescopes as a 14th-magnitude point of light. Even further out lies a faint companion (Mintaka C) of 6.5 magnitude, easily resolved with binoculars.\n\n【Unique Eclipse】\nMintaka A's close binary nature makes it an eclipsing binary — the two stars periodically pass in front of each other from our line of sight, causing a slight but measurable dip in the system's total brightness. This occurs with a precise 5.732-day periodicity, making Mintaka a valuable calibrator for stellar evolution models.\n\n【Astrophysical Significance】\nMintaka's position almost exactly on the celestial equator (declination −0° 17′ 57″) makes it a historically important navigational star. Ancient astronomers used it to mark the celestial equator, and it has been employed for centuries in celestial navigation. The system's complex dynamics provide a natural laboratory for studying the evolution of massive multiple star systems and the effects of tidal interactions between closely orbiting massive stars.",
    contentCN:
      `参宿三（猎户座δ）是猎户座腰带最西侧的恒星，也是唯一不归类为单颗超巨星的腰带星——它是一个非凡的多星系统。距地球约 1,200 光年，参宿三至少包含五个恒星组分，排列成层级多星系统。\n\n主星对参宿三 Aa 和 Ab 由一颗 O 型亮巨星（光谱型 O9.5II）和一颗 B 型恒星（B0.5III）组成，以仅 5.73 天的周期紧密绕转。这对比邻双星旋转极快，主星已显著变扁。更远处有一颗 B 型伴星（参宿三 B）在约 0.26 角秒的距离绕转，业余望远镜中呈现为 14 等小光点。更外围还有一颗 6.5 等的暗淡伴星（参宿三 C），双筒望远镜即可轻易分辨。\n\n【独特的交食现象】\n参宿三 A 的密近双星特性使其成为一颗食双星——两颗恒星周期性地从我们视线方向上互相遮拦，导致系统总亮度出现微小但可测量的下降。这一现象以精确的 5.732 天周期重复，使参宿三成为恒星演化模型的宝贵校准源。\n\n【天体物理意义】\n参宿三几乎精确位于天赤道上（赤纬 −0° 17′ 57″），使其成为历史上重要的导航星。古代天文学家曾用其标记天赤道，数百年来被广泛应用于天文导航。该系统的复杂动力学为研究大质量多星系统演化以及密近大质量恒星间潮汐相互作用提供了天然实验室。`,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Mintaka_Star.jpg/640px-Mintaka_Star.jpg",
    fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Orion_constellation_map.svg/640px-Orion_constellation_map.svg.png",
    imageCaption: "Mintaka — Eclipsing Binary on the Celestial Equator",
    imageCaptionCN: "参宿三——天赤道上的食双星",
    quickFacts: [
      { label: "Distance", value: "1,200 light-years" },
      { label: "Mass (Aa+Ab)", value: "24 + 8 M☉" },
      { label: "Orbital Period", value: "5.73 days" },
      { label: "Spectral Type", value: "O9.5II + B0.5III" },
      { label: "Declination", value: "−0° 17′ 57″" },
      { label: "System", value: "Multiple (5+ stars)" },
    ],
    quickFactsCN: [
      { label: "距离", value: "1,200 光年" },
      { label: "质量 (Aa+Ab)", value: "24 + 8 M☉" },
      { label: "轨道周期", value: "5.73 天" },
      { label: "光谱类型", value: "O9.5II + B0.5III" },
      { label: "赤纬", value: "−0° 17′ 57″" },
      { label: "系统", value: "多星（5+ 颗）" },
    ],
  },
  "antares": {
    title: "Antares — The Heart of the Scorpion",
    titleCN: "心宿二——天蝎之心，火星的对手",
    content:
      "Antares (α Scorpii) is the brightest star in the constellation Scorpius and the fifteenth-brightest star in the night sky. Its name derives from the Greek 'Anti-Ares' meaning 'rival of Mars,' given its striking reddish hue that closely resembles the Red Planet. Located about 550 light-years away, Antares is a red supergiant of spectral type M1.5Iab-Ib, in the late stages of stellar evolution.\n\nAntares is a truly colossal star. Its radius is approximately 680 times that of the Sun — if placed at the center of our solar system, its surface would extend beyond the orbit of Mars. Despite its enormous volume, its mass is 'only' about 12-15 solar masses, meaning its average density is incredibly low — the outer layers are essentially a vacuum by terrestrial standards. Its surface temperature is a relatively cool 3,600 K, giving it its characteristic orange-red glow, yet its total luminosity exceeds 75,000 times that of the Sun.\n\n【Binary Companion】\nAntares has a hot blue-white companion star, Antares B (spectral type B2.5V), orbiting at a separation of about 529 AU. Antares B shines at magnitude 5.5 — visible in small telescopes — and appears green in contrast to the bright red primary, creating one of the most beautiful color contrasts in the night sky. The companion orbits with a period of about 2,500 years.\n\n【Chinese Astronomy — 心宿二】\nIn Chinese astronomy, Antares is 心宿二 (Xīnxiù Èr) — the second star of the Heart mansion (心宿), one of the 28 lunar mansions. It was also known as 大火 (Dà Huǒ), meaning 'Great Fire,' and was one of the most important seasonal marker stars. Ancient Chinese astrologers associated it with the emperor's right minister, and its heliacal rising marked the beginning of the agricultural season. The phrase '七月流火' (In July the Fire Star declines) in the Book of Songs refers to Antares moving westward after sunset, signaling the arrival of autumn.\n\n【Future Supernova】\nAntares is expected to explode as a core-collapse supernova within the next million years. The explosion will be visible in daylight from Earth and will briefly outshine the entire Milky Way galaxy. The remnant will likely be a neutron star, given its mass range.",
    contentCN:
      `心宿二（天蝎座α）是天蝎座中最亮的恒星，也是夜空中第十五亮的恒星。其名源自希腊语"Anti-Ares"，意为"火星的对手"，因其醒目的红色与火星极为相似。心宿二距地球约 550 光年，是一颗光谱型 M1.5Iab-Ib 的红超巨星，处于恒星演化的晚期阶段。\n\n心宿二是一颗真正巨大的恒星。其半径约为太阳的 680 倍——若置于太阳系中心，其表面将延伸至火星轨道之外。尽管体积惊人，其质量"仅"约 12-15 倍太阳质量，意味着平均密度极低——外层按地球标准基本上是真空。其表面温度相对较"凉"，约 3,600 K，赋予其特有的橙红色光芒，然而其总光度超过太阳 75,000 倍。\n\n【双星伴星】\n心宿二有一颗炽热的蓝白色伴星心宿二 B（光谱型 B2.5V），在约 529 天文单位的距离绕转。心宿二 B 亮度为 5.5 等——小型望远镜即可见——在明亮红色的主星旁呈现绿色，形成夜空中最美丽的色彩对比之一。伴星轨道周期约 2,500 年。\n\n【中国天文学——心宿二】\n在中国天文学中，心宿二是二十八宿中心宿的第二星，又称"大火"，是最重要的季节标志星之一。古代星占家将其与天子右相相联系，其晨出东方标志着农耕季节的开始。《诗经》中"七月流火"即指心宿二日落后西移，宣告秋天来临。\n\n【未来的超新星】\n心宿二预计在未来百万年内以核心坍缩超新星的形式爆发。爆炸将在白昼可见，亮度短暂超过整个银河系。考虑到其质量范围，遗骸很可能是一颗中子星。`,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Antares_and_its_surroundings.jpg/640px-Antares_and_its_surroundings.jpg",
    fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Scorpius_constellation_map.svg/640px-Scorpius_constellation_map.svg.png",
    imageCaption: "Antares — The Red Supergiant in Scorpius",
    imageCaptionCN: "心宿二——天蝎座中的红超巨星",
    quickFacts: [
      { label: "Distance", value: "550 light-years" },
      { label: "Mass", value: "12-15 M☉" },
      { label: "Radius", value: "680 R☉" },
      { label: "Luminosity", value: "75,000 L☉" },
      { label: "Temperature", value: "3,600 K" },
      { label: "Spectral Type", value: "M1.5Iab-Ib" },
    ],
    quickFactsCN: [
      { label: "距离", value: "550 光年" },
      { label: "质量", value: "12-15 M☉" },
      { label: "半径", value: "680 R☉" },
      { label: "光度", value: "75,000 L☉" },
      { label: "温度", value: "3,600 K" },
      { label: "光谱类型", value: "M1.5Iab-Ib" },
    ],
  },
  "arcturus": {
    title: "Arcturus — Guardian of the Bear",
    titleCN: "大角星——北天亮星，北斗的守望者",
    content:
      "Arcturus (α Bootis) is the brightest star in the northern celestial hemisphere and the fourth-brightest star in the entire night sky. Located just 37 light-years from Earth in the constellation Boötes (the Herdsman), Arcturus is an orange giant of spectral type K1.5III — a star that has evolved off the main sequence and entered its giant phase.\n\nWith a mass of approximately 1.1 solar masses, Arcturus was once a Sun-like star. Now, having exhausted its core hydrogen, it has expanded to about 25 times the Sun's diameter and shines with a luminosity roughly 170 times that of the Sun. Its surface temperature has cooled to about 4,300 K, giving it its characteristic golden-orange hue. Arcturus is a population II star, meaning it is metal-poor compared to the Sun, and it moves in a highly inclined galactic orbit — evidence that it may have originated from a smaller galaxy that merged with the Milky Way billions of years ago.\n\n【Arcturus Stream】\nArcturus is the brightest member of the 'Arcturus Stream' — a group of about 50 stars sharing similar motion through space. These stars are thought to be the remnants of a dwarf galaxy that was absorbed by the Milky Way. This makes Arcturus an extragalactic visitor, born in another galaxy before being captured by ours.\n\n【Historical Significance】\nArcturus has been known since antiquity. Its name comes from the Greek 'Arktouros,' meaning 'Guardian of the Bear,' referring to its position near the constellations Ursa Major and Ursa Minor. In ancient times, its heliacal rising marked the onset of spring. In 1933, light from Arcturus was focused through a telescope to trigger a photocell that switched on the lights of the Chicago World's Fair — a poetic use of ancient starlight that had begun its journey during the previous World's Fair in 1893.\n\n【Finding Arcturus】\nYou can locate Arcturus by following the arc of the Big Dipper's handle — a well-known astronomical mnemonic: 'Arc to Arcturus, then speed on to Spica.' Arcturus is unmistakable due to its bright orange color and prominence in the spring and summer evening sky of the Northern Hemisphere.",
    contentCN:
      `大角星（牧夫座α）是北天最亮的恒星，也是全天第四亮星。位于牧夫座，距地球仅 37 光年，大角星是一颗光谱型 K1.5III 的橙色巨星——这是一颗已离开主序进入巨星阶段的恒星。\n\n质量约 1.1 倍太阳质量，大角星曾经是一颗类似太阳的恒星。如今核心氢已耗尽，它已膨胀至太阳直径的约 25 倍，光度约为太阳的 170 倍。表面温度降至约 4,300 K，呈现特有的金橙色。大角星是一颗星族 II 恒星，意味着其金属含量远低于太阳，且在高度倾斜的银道轨道上运动——这暗示它可能起源于数十亿年前与银河系合并的一个较小星系。\n\n【大角星流】\n大角星是"大角星流"中最亮的成员——这是一个由约 50 颗在空间中共享相似运动轨迹的恒星组成的星群。这些恒星被认为是一个被银河系吸收的矮星系遗迹。这使得大角星成为一个来自河外星系的"访客"，诞生于另一个星系后被我们的银河系捕获。\n\n【历史意义】\n大角星自古便为人所知。其名源自希腊语"Arktouros"，意为"熊之守护者"，指其靠近大熊座和小熊座的位置。在古代，其偕日升标志着春季的开始。1933 年，来自大角星的光芒通过望远镜聚焦，触发光电管点亮了芝加哥世界博览会的灯光——这是一个诗意的运用，这些古老星光在上一次 1893 年世博会时便已踏上旅程。\n\n【如何找到大角星】\n你可以沿北斗七星斗柄的弧线找到大角星——著名的天文口诀："沿弧寻大角，疾驰至角宿。"大角星因其明亮的橙色和突出于北半球春夏夜空中而不可被误认。`,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Arcturus-star.jpg/640px-Arcturus-star.jpg",
    fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Bo%C3%B6tes_constellation_map.svg/640px-Bo%C3%B6tes_constellation_map.svg.png",
    imageCaption: "Arcturus — Bright Orange Giant in Boötes",
    imageCaptionCN: "大角星——牧夫座中明亮的橙色巨星",
    quickFacts: [
      { label: "Distance", value: "37 light-years" },
      { label: "Mass", value: "1.1 M☉" },
      { label: "Radius", value: "25 R☉" },
      { label: "Luminosity", value: "170 L☉" },
      { label: "Temperature", value: "4,300 K" },
      { label: "Spectral Type", value: "K1.5III" },
    ],
    quickFactsCN: [
      { label: "距离", value: "37 光年" },
      { label: "质量", value: "1.1 M☉" },
      { label: "半径", value: "25 R☉" },
      { label: "光度", value: "170 L☉" },
      { label: "温度", value: "4,300 K" },
      { label: "光谱类型", value: "K1.5III" },
    ],
  },
  "stephenson-2-18": {
    title: "Stephenson 2-18 — Among the Largest Known Stars",
    titleCN: "史蒂文森 2-18——已知最大恒星之一",
    content:
      "Stephenson 2-18 (St2-18) is a red hypergiant star located in the open cluster Stephenson 2 in the constellation Scutum, approximately 20,000 light-years from Earth. It is among the largest stars ever discovered, with an estimated radius of about 2,150 times that of the Sun — a volume so immense that if placed at the center of our solar system, its photosphere would extend beyond Saturn's orbit.\n\nDiscovered in 1990 by American astronomer Charles Bruce Stephenson, this star belongs to one of the most massive open clusters in the Milky Way. Stephenson 2-18 is a spectral type M6 star, with a surface temperature of only about 3,200 K — cooler than many brown dwarfs. Despite its low temperature, its sheer size makes its total luminosity approximately 440,000 times that of the Sun.\n\n【Evolutionary State】\nStephenson 2-18 is in an extremely late stage of stellar evolution. Having exhausted its core hydrogen and helium, it is now fusing heavier elements in shells around an increasingly dense core. The star experiences enormous mass loss through powerful stellar winds, ejecting the equivalent of our Sun's entire mass every few thousand years. It is shrouded in a thick envelope of expelled gas and dust, making precise measurements challenging.\n\n【Size in Perspective】\nTo comprehend the scale of Stephenson 2-18: light takes only 1.3 seconds to travel around the Sun's equator, but 14.4 minutes to circle St2-18. A commercial airliner flying along its surface would take over 1,100 years to complete one circumnavigation. The star's volume could contain about 10 billion Suns. Whether St2-18 truly holds the title of 'largest known star' remains debated — stellar radius measurements for such distant, enshrouded objects have significant uncertainties — but it is undoubtedly among the most voluminous stars cataloged.",
    contentCN:
      `史蒂文森 2-18（St2-18）是一颗红特超巨星，位于盾牌座的疏散星团史蒂文森 2 中，距地球约 20,000 光年。它是迄今发现的最大恒星之一，估计半径约为太阳的 2,150 倍——其体量之大，若置于太阳系中心，光球层将延伸至土星轨道之外。\n\n由美国天文学家查尔斯·布鲁斯·史蒂文森于 1990 年发现，这颗恒星属于银河系中质量最大的疏散星团之一。史蒂文森 2-18 光谱型为 M6，表面温度仅约 3,200 K——比许多褐矮星还冷。尽管温度低，其庞大的体量使总光度达到太阳的约 440,000 倍。\n\n【演化阶段】\n史蒂文森 2-18 处于恒星演化的极晚期阶段。核心氢和氦已耗尽，现正通过壳层燃烧融合更重的元素。该恒星通过强大的星风经历着巨大的质量损失，每几千年就喷出相当于一整个太阳的质量。它被甩出的气体和尘埃厚包层所笼罩，使得精确测量极具挑战性。\n\n【尺寸的透视】\n要理解史蒂文森 2-18 的尺度：光绕太阳赤道一周仅需 1.3 秒，而绕 St2-18 一周则需 14.4 分钟。一架商用客机沿其表面飞行需要超过 1,100 年才能完成一圈。该恒星的体积可容纳约 100 亿个太阳。St2-18 是否真正享有"已知最大恒星"的称号仍存争议——对于如此遥远且被尘埃包裹的天体，半径测量存在显著不确定性——但毫无疑问它是已被编录的体量最庞大的恒星之一。`,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Star-sizes.jpg/640px-Star-sizes.jpg",
    fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Comparison_of_star_sizes.jpg/640px-Comparison_of_star_sizes.jpg",
    imageCaption: "Stephenson 2-18 — Red Hypergiant Size Comparison",
    imageCaptionCN: "史蒂文森 2-18——红特超巨星大小对比（含其他著名恒星）",
    quickFacts: [
      { label: "Distance", value: "~20,000 light-years" },
      { label: "Radius", value: "~2,150 R☉" },
      { label: "Luminosity", value: "~440,000 L☉" },
      { label: "Temperature", value: "3,200 K" },
      { label: "Spectral Type", value: "M6 (Red Hypergiant)" },
      { label: "Volume", value: "~10 billion Suns" },
    ],
    quickFactsCN: [
      { label: "距离", value: "~20,000 光年" },
      { label: "半径", value: "~2,150 R☉" },
      { label: "光度", value: "~440,000 L☉" },
      { label: "温度", value: "3,200 K" },
      { label: "光谱类型", value: "M6（红特超巨星）" },
      { label: "体积", value: "~100 亿个太阳" },
    ],
  },
  "uy-scuti": {
    title: "UY Scuti — The Variable Giant of Scutum",
    titleCN: "盾牌座 UY——盾牌座中的脉动巨星",
    content:
      "UY Scuti is a pulsating red supergiant star in the constellation Scutum, approximately 9,500 light-years from Earth. It gained widespread fame in 2012 when a study estimated its radius at 1,708 solar radii — briefly making it the largest known star at that time. While more recent measurements suggest its radius may be somewhat smaller, around 755 solar radii, UY Scuti remains one of the most voluminous stars ever discovered.\n\nThe star is classified as a semiregular variable of spectral type M2-M4Ia-Iab. Its brightness varies with a period of approximately 740 days, fluctuating by about 2.5 magnitudes. This pulsation is characteristic of evolved red supergiants approaching the end of their lives. The star's surface temperature is a mere 3,400 K, yet its enormous surface area results in a bolometric luminosity about 340,000 times that of the Sun.\n\n【The Radius Controversy】\nThe debate over UY Scuti's true size highlights the challenges of measuring extremely large, distant stars. Red supergiants have diffuse, poorly defined surfaces that can vary significantly over time. Different measurement techniques — from direct interferometry to spectral modeling — can yield different results depending on the wavelength used and the assumptions made about the star's atmospheric structure. Rather than a single definitive radius, UY Scuti's size is better described as a range that changes with its pulsation cycle.\n\n【Mass Loss and Evolution】\nLike all red supergiants, UY Scuti is shedding mass at an enormous rate — approximately 5.8 × 10⁻⁵ solar masses per year. This material forms a dusty envelope around the star, contributing to the interstellar medium and eventually seeding future generations of stars and planets. UY Scuti is expected to end its life as a core-collapse supernova within the next million years, likely leaving behind a neutron star given its estimated initial mass of 7-10 solar masses.",
    contentCN:
      `盾牌座 UY 是一颗脉动红超巨星，位于盾牌座，距地球约 9,500 光年。2012 年一项研究估算其半径为 1,708 倍太阳半径后，它一度成为当时已知最大的恒星，名声大噪。尽管最新测量表明其半径可能更小，约 755 倍太阳半径，但它仍是迄今发现体量最庞大的恒星之一。\n\n该恒星被归类为光谱型 M2-M4Ia-Iab 的半规则变星。亮度以约 740 天的周期变化，波动幅度约 2.5 星等。这种脉动是接近生命终点的演化红超巨星的典型特征。恒星表面温度仅约 3,400 K，然而其巨大的表面积导致辐射热光度约为太阳的 340,000 倍。\n\n【半径之争】\n关于盾牌座 UY 真实大小的争论凸显了测量极远极大恒星的挑战。红超巨星具有弥散的、界限不清的表面，且随时间变化显著。不同的测量技术——从直接干涉测量到光谱建模——可能因波长选择和恒星大气结构假设不同而得出不同结果。与其说盾牌座 UY 有一个确定的半径值，不如说其大小是一个随脉动周期变化的范围。\n\n【质量损失与演化】\n与所有红超巨星一样，盾牌座 UY 正以巨大速率流失质量——每年约 5.8 × 10⁻⁵ 太阳质量。这些物质在恒星周围形成尘埃包层，为星际介质做出贡献，最终将成为下一代恒星和行星的种子。盾牌座 UY 预计在未来百万年内以核心坍缩超新星终结，考虑到其初始质量估计为 7-10 倍太阳质量，很可能留下一颗中子星。`,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/UY_Scuti_Size_Comparison.png/640px-UY_Scuti_Size_Comparison.png",
    fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Star-sizes.jpg/640px-Star-sizes.jpg",
    imageCaption: "UY Scuti — Size comparison with other giant stars",
    imageCaptionCN: "盾牌座 UY——与其他巨星的大小比较",
    quickFacts: [
      { label: "Distance", value: "~9,500 light-years" },
      { label: "Radius", value: "755-1,708 R☉ (pulsating)" },
      { label: "Luminosity", value: "340,000 L☉" },
      { label: "Temperature", value: "3,400 K" },
      { label: "Pulsation Period", value: "~740 days" },
      { label: "Spectral Type", value: "M2-M4Ia-Iab" },
    ],
    quickFactsCN: [
      { label: "距离", value: "~9,500 光年" },
      { label: "半径", value: "755-1,708 R☉（脉动）" },
      { label: "光度", value: "340,000 L☉" },
      { label: "温度", value: "3,400 K" },
      { label: "脉动周期", value: "~740 天" },
      { label: "光谱类型", value: "M2-M4Ia-Iab" },
    ],
  },
  "nml-cygni": {
    title: "NML Cygni — The Dust-Shrouded Hypergiant",
    titleCN: "天鹅座 NML——尘埃裹挟的红特超巨星",
    content:
      "NML Cygni (V1489 Cygni) is a red hypergiant star in the constellation Cygnus, approximately 5,300 light-years from Earth. It was discovered in 1965 by Neugebauer, Martz, and Leighton during an infrared sky survey — hence the name 'NML.' The star is among the most luminous cool stars known, with a bolometric luminosity approaching 270,000 times that of the Sun.\n\nNML Cygni is one of the largest stars by radius, estimated at approximately 1,640 solar radii. If it replaced the Sun, its surface would extend well past the orbit of Jupiter. Despite its enormous size, the star is invisible to the naked eye — not because it is faint, but because it is surrounded by an extremely thick cocoon of circumstellar dust that absorbs nearly all its visible light and re-emits it in the infrared. In fact, NML Cygni is one of the brightest objects in the sky at infrared wavelengths.\n\n【Titanic Mass Loss】\nNML Cygni's most remarkable characteristic is its staggering mass loss rate — approximately 2 × 10⁻⁴ solar masses per year, among the highest known for any star. At this rate, it loses the equivalent mass of the Sun every 5,000 years. The expelled material forms a complex, asymmetric nebula rich in molecules such as H₂O, SiO, and CO, making it a prime target for astrochemistry studies. Understanding how such extreme mass loss occurs is crucial for models of late-stage stellar evolution.\n\n【Chemistry Laboratory in Space】\nThe dense shell around NML Cygni contains a rich variety of molecules, including water vapor, silicon monoxide, carbon monoxide, hydrogen cyanide, and complex organic compounds. This chemical factory in space provides astronomers with a unique opportunity to study the formation of molecules in circumstellar environments — the very processes that eventually enrich the interstellar medium with the building blocks for planets and life.",
    contentCN:
      `天鹅座 NML（V1489 Cygni）是一颗位于天鹅座的红特超巨星，距地球约 5,300 光年。它于 1965 年由 Neugebauer、Martz 和 Leighton 在一次红外巡天中发现——"NML"即由此得名。该恒星是已知最明亮的低温恒星之一，辐射热光度接近太阳的 270,000 倍。\n\n天鹅座 NML 是已知半径最大的恒星之一，估计约 1,640 倍太阳半径。若取代太阳，其表面将远超出木星轨道。然而尽管体量巨大，该星肉眼不可见——并非因其暗淡，而是因为它被极厚的星周尘埃包层所包裹，吸收了几乎所有可见光并以红外线重新辐射。事实上，天鹅座 NML 在红外波段是天空中最明亮的天体之一。\n\n【巨量质量损失】\n天鹅座 NML 最显著的特征是其惊人的质量损失率——每年约 2 × 10⁻⁴ 太阳质量，为已知恒星中最高之一。照此速度，每 5,000 年便损失相当于整个太阳的质量。被甩出的物质形成了富含 H₂O、SiO 和 CO 等分子的复杂不对称星云，使其成为天体化学研究的首要目标。理解如此极端的质量损失如何发生，对于晚期恒星演化模型至关重要。\n\n【太空中的化学实验室】\n天鹅座 NML 周围的致密壳层包含丰富的分子种类，包括水蒸气、一氧化硅、一氧化碳、氰化氢以及复杂的有机化合物。这座太空中的化学工厂为天文学家提供了研究星周环境中分子形成的独特机会——这些过程最终以行星和生命的基本建造砖块丰富了星际介质。`,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/NML_Cygni_visual_band.jpg/640px-NML_Cygni_visual_band.jpg",
    fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Cygnus_constellation_map.svg/640px-Cygnus_constellation_map.svg.png",
    imageCaption: "NML Cygni — Infrared View of the Hypergiant",
    imageCaptionCN: "天鹅座 NML——红特超巨星的红外观测",
    quickFacts: [
      { label: "Distance", value: "~5,300 light-years" },
      { label: "Radius", value: "~1,640 R☉" },
      { label: "Luminosity", value: "270,000 L☉" },
      { label: "Mass Loss Rate", value: "2×10⁻⁴ M☉/yr" },
      { label: "Temperature", value: "3,300 K" },
      { label: "Spectral Type", value: "M4.5-M7.9I" },
    ],
    quickFactsCN: [
      { label: "距离", value: "~5,300 光年" },
      { label: "半径", value: "~1,640 R☉" },
      { label: "光度", value: "270,000 L☉" },
      { label: "质量损失率", value: "2×10⁻⁴ M☉/年" },
      { label: "温度", value: "3,300 K" },
      { label: "光谱类型", value: "M4.5-M7.9I" },
    ],
  },
  "altair": {
    title: "Altair — The Rapidly Spinning Star of the Eagle",
    titleCN: "牛郎星——高速自转的天鹰之星",
    content:
      "Altair (α Aquilae) is the brightest star in the constellation Aquila (the Eagle) and the twelfth-brightest star in the night sky. Located just 16.7 light-years from Earth, it is one of our closest stellar neighbors. Altair is an A-type main-sequence star (spectral type A7V) with a mass approximately 1.8 times that of the Sun and a luminosity about 10.6 times greater. Its surface temperature reaches approximately 7,700 K, giving it a brilliant white appearance.\n\n【Extreme Rotation】\nAltair's most extraordinary feature is its incredibly rapid rotation. While the Sun completes one rotation in about 27 days, Altair spins with an equatorial velocity of approximately 286 km/s — completing a full rotation in just 8.9 hours. This extreme rotation has physically deformed the star into an oblate spheroid: Altair's equatorial diameter is about 20-25% larger than its polar diameter. In 2007, astronomers using the CHARA Array interferometer successfully resolved Altair's flattened shape — the first direct image of stellar oblateness.\n\nThis rapid rotation also creates a phenomenon known as gravity darkening: the poles are significantly hotter and brighter than the equator. Altair's poles reach temperatures of about 8,500 K, while the equator is a relatively cooler 6,900 K. The star is spinning at roughly 90% of its breakup velocity — any faster, and centrifugal forces would tear it apart.\n\n【Altair in the Summer Triangle】\nAltair forms the southern vertex of the Summer Triangle asterism, along with Vega (织女星) and Deneb (天津四). This prominent triangle dominates the northern summer sky and serves as a guidepost for locating constellations in the summer Milky Way. Altair is flanked by two fainter stars, Alshain (β Aquilae) and Tarazed (γ Aquilae), creating a distinctive line that makes the Eagle easy to identify.\n\n【The Legend of the Cowherd and Weaver Girl】\nIn Chinese mythology, Altair represents 牛郎 (Niúláng), the Cowherd. He was a mortal who fell deeply in love with 织女 (Zhīnǚ), the Weaver Girl represented by Vega — a celestial fairy and daughter of the Heavenly Emperor. The lovers were forcibly separated by the Queen Mother of the West, who used her hairpin to create the Silver River (the Milky Way) between them. However, touched by their devotion, the magpies of the world took pity and once a year, on the seventh day of the seventh lunar month (七夕 Qixi Festival), they form a bridge across the Milky Way so the lovers can reunite for a single night. This romantic tale, dating back over 2,600 years to the Han Dynasty, is one of China's Four Great Folktales and continues to be celebrated as a festival of love.",
    contentCN:
      `牛郎星（天鹰座α）是天鹰座中最亮的恒星，也是夜空中第十二亮的恒星。距地球仅 16.7 光年，是我们最近的恒星邻居之一。牛郎星是一颗 A 型主序星（光谱型 A7V），质量约为太阳的 1.8 倍，光度约 10.6 倍。表面温度约 7,700 K，呈现璀璨的白色光芒。\n\n【极速自转】\n牛郎星最非凡的特征是其惊人的高速自转。太阳约 27 天自转一周，而牛郎星的赤道自转速度约为每秒 286 公里——仅需 8.9 小时即可完成一次自转。这一极端自转已将恒星物理变形为扁球体：牛郎星的赤道直径比极直径大约 20-25%。2007 年，天文学家使用 CHARA 阵列干涉仪成功解析出牛郎星的扁平形状——这是人类首次直接拍摄到恒星的扁率。\n\n这种高速自转还产生了一种称为"重力昏暗"的现象：两极比赤道更热更亮。牛郎星两极温度约达 8,500 K，而赤道则相对"凉爽"，约 6,900 K。该恒星正以约 90% 的极限解体速度旋转——再快一点，离心力就会将其撕裂。\n\n【夏季大三角中的牛郎星】\n牛郎星与织女星（天琴座α）和天津四（天鹅座α）共同构成了夏季大三角星群的南顶点。这个突出的大三角主宰着北半球夏季夜空，是定位夏季银河中各星座的绝佳路标。牛郎星两侧是两颗较暗的恒星——河鼓一（天鹰座β）和河鼓三（天鹰座γ），形成一道独特的直线，使天鹰座易于辨认。\n\n【牛郎织女的传说】\n在中国神话中，牛郎星代表牛郎——一位凡间牧牛少年。他深深爱上了由织女星代表的织女——一位天上的仙女，天帝的女儿。西王母强行将这对恋人分开，用发簪在他们之间划出一道银河。然而，被他们的深情所感动，天下喜鹊心生怜悯，每年农历七月初七（七夕），喜鹊们在银河上搭起鹊桥，让这对恋人得以一夜重逢。这个浪漫的传说可追溯至汉朝，距今已有 2,600 多年历史，是中国四大民间传说之一，至今仍作为爱情的节日广为庆祝。`,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Altair-Chara.jpg/640px-Altair-Chara.jpg",
    fallbackUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Aquila_constellation_map.svg/640px-Aquila_constellation_map.svg.png",
    imageCaption: "Altair — The Rapidly Rotating Star in Aquila",
    imageCaptionCN: "牛郎星——天鹰座中高速自转的恒星",
    quickFacts: [
      { label: "Distance", value: "16.7 light-years" },
      { label: "Mass", value: "1.8 M☉" },
      { label: "Rotation Period", value: "8.9 hours" },
      { label: "Equator Velocity", value: "286 km/s" },
      { label: "Luminosity", value: "10.6 L☉" },
      { label: "Spectral Type", value: "A7V" },
    ],
    quickFactsCN: [
      { label: "距离", value: "16.7 光年" },
      { label: "质量", value: "1.8 M☉" },
      { label: "自转周期", value: "8.9 小时" },
      { label: "赤道速度", value: "286 km/s" },
      { label: "光度", value: "10.6 L☉" },
      { label: "光谱类型", value: "A7V" },
    ],
  },
};

export function getScienceArticle(starId: string): ScienceArticle | null {
  return articles[starId] || null;
}

export function getStarSystemInfo(starId: string): StarSystemEntry | null {
  if (starId === "galactic-core") {
    return {
      id: "galactic-core",
      name: "Galactic Core",
      nameCN: "银核",
      angle: 0,
      distance: 0,
      armIndex: -1,
      type: "Supermassive Black Hole",
      typeCN: "超大质量黑洞",
      description:
        "The Galactic Center is the rotational center of the Milky Way, home to Sagittarius A* — a supermassive black hole with a mass of approximately 4.3 million solar masses. Surrounded by dense star clusters, gas clouds, and intense radiation, it is one of the most energetic regions in our galaxy.",
      descriptionCN:
        "银河系中心是银河系的旋转中心，人马座 A* 的超大质量黑洞坐落于此，质量约为太阳的 430 万倍。周围环绕着密集的星团、气体云和强烈辐射，是本星系中最活跃的区域之一。",
      isSpecial: "core",
    };
  }
  return starSystems.find((s) => s.id === starId) || null;
}
