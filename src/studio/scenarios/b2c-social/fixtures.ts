export type ArtVariant = "sunrise" | "coffee" | "gallery" | "coast" | "vinyl" | "forest" | "rooftop" | "studio"

export type SocialUser = {
  id: string
  name: string
  handle: string
  bio: string
  location: string
  tone: "blue" | "mocha" | "iris" | "amber" | "sage"
  cover: ArtVariant
  followers: number
  following: number
  likes: number
  tag: string
}

export type SocialComment = {
  id: string
  authorId: string
  time: string
  text: string
  likes: number
  liked?: boolean
  replyTo?: string
}

export type SocialPost = {
  id: string
  authorId: string
  time: string
  location?: string
  text: string
  tags: string[]
  category: string
  media: { variant: ArtVariant; caption: string }[]
  likes: number
  bookmarks: number
  shares: number
  visibility: "public" | "friends" | "private"
  comments: SocialComment[]
}

export type MomentItem = {
  id: string
  userId: string
  status: string
  time: string
  art: ArtVariant
  note: string
}

export type ActivityItem = {
  id: string
  kind: "like" | "comment" | "follow"
  actorId: string
  time: string
  summary: string
  excerpt?: string
  postId?: string
  unread: boolean
}

export type ChatMessage = {
  id: string
  fromMe: boolean
  text: string
  time: string
}

export type ChatThread = {
  id: string
  peerId: string
  unread: number
  online: boolean
  messages: ChatMessage[]
}

export const currentUserId = "suhe"

export const initialUsers: SocialUser[] = [
  {
    id: "suhe",
    name: "苏禾",
    handle: "@suhe.lens",
    bio: "用镜头记录城市里的慢时刻，手冲咖啡与晨间光影重度爱好者。",
    location: "上海 · 静安",
    tone: "blue",
    cover: "sunrise",
    followers: 1284,
    following: 186,
    likes: 8640,
    tag: "胶片记录",
  },
  {
    id: "luli",
    name: "陆离",
    handle: "@luli.walk",
    bio: "城市漫游者，收集每一个转角的光斑和建筑立面。",
    location: "杭州 · 西湖",
    tone: "iris",
    cover: "gallery",
    followers: 3420,
    following: 214,
    likes: 19200,
    tag: "城市建筑",
  },
  {
    id: "baitao",
    name: "白桃",
    handle: "@baitao.cafe",
    bio: "周末探店与家庭手冲实验，偏爱浅烘花果调。",
    location: "成都 · 玉林",
    tone: "mocha",
    cover: "coffee",
    followers: 2190,
    following: 142,
    likes: 11800,
    tag: "手冲咖啡",
  },
  {
    id: "chengyu",
    name: "程屿",
    handle: "@chengyu.fm",
    bio: "黑胶、合成器与雨天歌单整理师。",
    location: "厦门 · 思明",
    tone: "amber",
    cover: "vinyl",
    followers: 4860,
    following: 98,
    likes: 26500,
    tag: "黑胶音乐",
  },
  {
    id: "linzhi",
    name: "林知",
    handle: "@linzhi.studio",
    bio: "独立平面与器物设计，分享日常桌搭和配色灵感。",
    location: "深圳 · 南山",
    tone: "sage",
    cover: "studio",
    followers: 1740,
    following: 165,
    likes: 9320,
    tag: "设计灵感",
  },
]

export const moments: MomentItem[] = [
  { id: "m1", userId: "luli", status: "晨光", time: "12 分钟前", art: "sunrise", note: "七点半的梧桐树影，今天风很轻。" },
  { id: "m2", userId: "baitao", status: "手冲", time: "28 分钟前", art: "coffee", note: "试了新到的耶加雪菲，柑橘尾韵很干净。" },
  { id: "m3", userId: "chengyu", status: "听歌", time: "1 小时前", art: "vinyl", note: "阴天循环一张老爵士，窗外刚下起小雨。" },
  { id: "m4", userId: "linzhi", status: "桌搭", time: "2 小时前", art: "studio", note: "把桌面色调换成了静谧云蓝，专注度拉满。" },
  { id: "m5", userId: "suhe", status: "海岸", time: "3 小时前", art: "coast", note: "整理上周末在海边拍的胶片扫描件。" },
]

export const exploreCategories = ["全部", "城市光影", "手冲咖啡", "设计灵感", "周末出逃", "胶片日记"] as const

export const trendingTopics = [
  { tag: "#今日光影切片", count: "2.4 万参与", category: "城市光影" },
  { tag: "#周末咖啡图鉴", count: "1.8 万参与", category: "手冲咖啡" },
  { tag: "#我的桌面美学", count: "1.3 万参与", category: "设计灵感" },
] as const

export const composeMediaPresets: { variant: ArtVariant; label: string; caption: string }[] = [
  { variant: "sunrise", label: "晨间天际", caption: "清晨云蓝天际线" },
  { variant: "coffee", label: "手冲特写", caption: "琥珀色手冲咖啡" },
  { variant: "gallery", label: "美术馆光影", caption: "极简建筑光影" },
  { variant: "coast", label: "午后海岸", caption: "温柔蓝调海岸线" },
  { variant: "vinyl", label: "黑胶角落", caption: "暖光黑胶唱机" },
  { variant: "forest", label: "山野呼吸", caption: "周末绿意山谷" },
]

export const initialPosts: SocialPost[] = [
  {
    id: "morning-light",
    authorId: "luli",
    time: "18 分钟前",
    location: "梧桐街区 · 晴 22°C",
    text: "早晨八点的阳光斜着穿过百叶窗，把白墙切出了一整排温柔的冷暖色带。刻意放慢了十分钟出门，用胶片留住这一格安静。",
    tags: ["#今日光影切片", "#胶片日记"],
    category: "城市光影",
    media: [
      { variant: "sunrise", caption: "百叶窗与晨雾云蓝光带" },
      { variant: "gallery", caption: "转角美术馆白色立面" },
    ],
    likes: 184,
    bookmarks: 62,
    shares: 19,
    visibility: "public",
    comments: [
      { id: "c1", authorId: "baitao", time: "12 分钟前", text: "第一张的蓝调光影好通透！是用 400 度卷拍的吗？", likes: 14 },
      { id: "c2", authorId: "luli", time: "9 分钟前", text: "对，欠曝半档拍的，高光刚好保留住细节。", likes: 8, replyTo: "白桃" },
      { id: "c3", authorId: "linzhi", time: "4 分钟前", text: "太适合拿来做手机锁屏配色参考了，收藏！", likes: 6 },
    ],
  },
  {
    id: "pour-over-notes",
    authorId: "baitao",
    time: "1 小时前",
    location: "玉林小院",
    text: "把研磨度调粗了一格、水温降到 90°C，这支水洗埃塞终于冲出清亮的茉莉花香。顺手把冲煮参数记成卡片，周末来喝的朋友直接抄作业。",
    tags: ["#周末咖啡图鉴", "#手冲咖啡"],
    category: "手冲咖啡",
    media: [{ variant: "coffee", caption: "90°C 三段式手冲记录" }],
    likes: 129,
    bookmarks: 94,
    shares: 27,
    visibility: "public",
    comments: [
      { id: "c4", authorId: "suhe", time: "42 分钟前", text: "明天下午刚好路过，提前预约一杯冰手冲！", likes: 9 },
    ],
  },
  {
    id: "desk-refresh",
    authorId: "linzhi",
    time: "3 小时前",
    location: "南山工作室",
    text: "重新整理了工作台的视觉噪音：把杂物都收进雾面亚克力盒，只留一盏暖光台灯、键盘和玻璃水杯，整个下午的思路都轻盈了很多。",
    tags: ["#我的桌面美学", "#设计灵感"],
    category: "设计灵感",
    media: [
      { variant: "studio", caption: "雾面玻璃与云蓝配色桌搭" },
      { variant: "vinyl", caption: "书架角落的听歌区" },
      { variant: "rooftop", caption: "傍晚窗外的暮光天空" },
    ],
    likes: 246,
    bookmarks: 158,
    shares: 34,
    visibility: "public",
    comments: [
      { id: "c5", authorId: "chengyu", time: "2 小时前", text: "亚克力收纳盒的磨砂质感跟台灯超搭。", likes: 11 },
    ],
  },
  {
    id: "coast-weekend",
    authorId: "suhe",
    time: "昨天 19:20",
    location: "环岛路西段",
    text: "趁着日落前四十分钟赶到海边，潮水退去后沙滩像一面浅灰蓝的镜子。什么都没想，只听着海浪坐到了天黑。",
    tags: ["#周末出逃", "#今日光影切片"],
    category: "周末出逃",
    media: [{ variant: "coast", caption: "日落前四十分钟的蓝调海岸" }],
    likes: 312,
    bookmarks: 119,
    shares: 41,
    visibility: "public",
    comments: [
      { id: "c6", authorId: "luli", time: "昨天 20:05", text: "海平面的留白构图绝了。", likes: 18 },
    ],
  },
  {
    id: "rainy-vinyl",
    authorId: "chengyu",
    time: "2 天前",
    location: "思明老屋",
    text: "挑了五张适合雨夜循环的爵士黑胶，第一轨唱针落下的时候，整间屋子瞬间慢了半拍。",
    tags: ["#胶片日记", "#周末出逃"],
    category: "胶片日记",
    media: [{ variant: "forest", caption: "雨夜窗外的浅雾绿意" }],
    likes: 175,
    bookmarks: 88,
    shares: 23,
    visibility: "public",
    comments: [],
  },
]

export const initialActivities: ActivityItem[] = [
  { id: "a1", kind: "like", actorId: "luli", time: "6 分钟前", summary: "赞了你的动态", excerpt: "趁着日落前四十分钟赶到海边…", postId: "coast-weekend", unread: true },
  { id: "a2", kind: "comment", actorId: "baitao", time: "24 分钟前", summary: "回复了你的评论", excerpt: "好呀！明天下午给你留最新烘好的那支豆子～", postId: "pour-over-notes", unread: true },
  { id: "a3", kind: "follow", actorId: "chengyu", time: "1 小时前", summary: "开始关注你", unread: true },
  { id: "a4", kind: "like", actorId: "linzhi", time: "3 小时前", summary: "收藏了你的动态", excerpt: "日落前四十分钟的蓝调海岸", postId: "coast-weekend", unread: false },
  { id: "a5", kind: "follow", actorId: "linzhi", time: "昨天", summary: "开始关注你", unread: false },
]

export const initialThreads: ChatThread[] = [
  {
    id: "t-luli",
    peerId: "luli",
    unread: 2,
    online: true,
    messages: [
      { id: "msg-1", fromMe: false, text: "你昨天海边那张蓝调胶片太出片了，是用 35mm 镜头拍的吗？", time: "20:14" },
      { id: "msg-2", fromMe: true, text: "对！35mm 定焦，天快黑前那十分钟的色调真的自带滤镜。", time: "20:16" },
      { id: "msg-3", fromMe: false, text: "周末要不要一起去滨江美术馆那边扫街？听说新展的光影很好拍。", time: "20:18" },
    ],
  },
  {
    id: "t-baitao",
    peerId: "baitao",
    unread: 1,
    online: true,
    messages: [
      { id: "msg-4", fromMe: false, text: "刚拆了一包花魁日晒，明天来喝手冲吗？", time: "18:40" },
      { id: "msg-5", fromMe: true, text: "必须去！我顺便带几张新洗好的明信片给你。", time: "18:45" },
    ],
  },
  {
    id: "t-linzhi",
    peerId: "linzhi",
    unread: 0,
    online: false,
    messages: [
      { id: "msg-6", fromMe: false, text: "上次问的雾面玻璃收纳盘链接我整理好放收藏夹啦。", time: "昨天" },
      { id: "msg-7", fromMe: true, text: "太贴心了，刚好周末想整理一下书桌！", time: "昨天" },
    ],
  },
]

export const quickReplies = ["好呀，周末见！", "太出片了", "发我定位"] as const
