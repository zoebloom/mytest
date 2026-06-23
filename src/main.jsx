import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Coins,
  Fish,
  Gift,
  Heart,
  Leaf,
  MapPinned,
  Search,
  Sprout,
  Star,
  Sun,
  Users,
} from 'lucide-react';
import './styles.css';

const seasons = ['全部', '春', '夏', '秋', '冬'];

const needs = [
  {
    title: '新手开荒不迷路',
    detail: '快速知道第一周该做什么、钱和体力怎么花、哪些任务先做。',
    tag: '开局路线',
  },
  {
    title: '每天打开就能决策',
    detail: '按季节、天气、日期查看今天适合种什么、钓什么、送谁礼物。',
    tag: '日历驱动',
  },
  {
    title: '低成本查资料',
    detail: '用搜索和筛选快速定位作物、鱼类、NPC 礼物偏好和地点。',
    tag: '资料速查',
  },
  {
    title: '面向不同目标规划',
    detail: '围绕赚钱、社区中心、好感、钓鱼、矿洞等目标生成优先级。',
    tag: '目标路径',
  },
];

const cropGuides = [
  {
    name: '防风草',
    season: '春',
    days: 4,
    sell: 35,
    use: '开局任务、低成本扩种',
    tip: '第一天免费种子直接下地，回本快，适合熟悉浇水节奏。',
  },
  {
    name: '土豆',
    season: '春',
    days: 6,
    sell: 80,
    use: '春季前期赚钱',
    tip: '有概率额外收成，适合第一周攒钱升级背包。',
  },
  {
    name: '草莓',
    season: '春',
    days: 8,
    sell: 120,
    use: '复活节后中期收益',
    tip: '节日买种子后越早种越好，第二年春天可提前准备。',
  },
  {
    name: '蓝莓',
    season: '夏',
    days: 13,
    sell: 50,
    use: '夏季长期现金流',
    tip: '多次收获，越早下地越赚，适合配合洒水器。',
  },
  {
    name: '蔓越莓',
    season: '秋',
    days: 7,
    sell: 75,
    use: '秋季核心经济作物',
    tip: '多次收获，收益稳定，是秋季扩张的优先选择。',
  },
  {
    name: '冬季种子',
    season: '冬',
    days: 7,
    sell: 30,
    use: '冬季觅食与耕种衔接',
    tip: '冬天也能维持耕地节奏，适合补觅食收集包。',
  },
];

const fishGuides = [
  {
    name: '鲶鱼',
    season: '春',
    weather: '雨天',
    time: '6:00-24:00',
    place: '河流、秘密森林',
    difficulty: '高',
    tip: '前期难度偏高，建议鱼竿升级或钓鱼等级提高后再集中尝试。',
  },
  {
    name: '大嘴鲈鱼',
    season: '全部',
    weather: '任意',
    time: '6:00-19:00',
    place: '山区湖泊',
    difficulty: '中',
    tip: '社区中心湖鱼收集包常用，晴雨都能规划。',
  },
  {
    name: '河豚',
    season: '夏',
    weather: '晴天',
    time: '12:00-16:00',
    place: '海洋',
    difficulty: '高',
    tip: '时间窗口很短，建议提前带好食物并直奔海边。',
  },
  {
    name: '鳗鱼',
    season: '春 / 秋',
    weather: '雨天',
    time: '16:00-2:00',
    place: '海洋',
    difficulty: '中',
    tip: '雨天傍晚顺路钓，适合和鲶鱼做同一天雨天规划。',
  },
  {
    name: '午夜鲤鱼',
    season: '秋 / 冬',
    weather: '任意',
    time: '22:00-2:00',
    place: '山区湖泊、森林池塘',
    difficulty: '中',
    tip: '深夜鱼类，注意回家时间和体力。',
  },
];

const villagerGuides = [
  {
    name: '阿比盖尔',
    birthday: '秋 13',
    loves: ['紫水晶', '南瓜', '巧克力蛋糕'],
    schedule: '常在皮埃尔杂货店、山区湖泊附近活动。',
    angle: '前期可用矿洞产物刷好感。',
  },
  {
    name: '海莉',
    birthday: '春 14',
    loves: ['椰子', '向日葵', '粉红蛋糕'],
    schedule: '常在镇南、家中、喷泉附近活动。',
    angle: '夏秋种向日葵后礼物会稳定很多。',
  },
  {
    name: '莱纳斯',
    birthday: '冬 3',
    loves: ['椰子', '仙人掌果子', '山药'],
    schedule: '帐篷、山区湖泊、温泉附近。',
    angle: '觅食向玩家很容易顺路送礼。',
  },
  {
    name: '罗宾',
    birthday: '秋 21',
    loves: ['意大利面', '山羊奶酪', '桃子'],
    schedule: '木匠店白天营业，周二常去健身。',
    angle: '建造升级路线玩家需要频繁拜访，可顺手送礼。',
  },
];

const routeCards = [
  {
    title: '第一周稳健路线',
    icon: Sprout,
    steps: ['种完防风草并每日浇水', '优先修桥和扩背包', '雨天钓鱼，晴天觅食和砍树', '第 5 天后开始矿洞推进'],
  },
  {
    title: '春季现金流路线',
    icon: Coins,
    steps: ['土豆过渡到草莓', '保留部分作物做任务和收集包', '雨天集中钓鲶鱼或鳗鱼', '早做箱子降低背包压力'],
  },
  {
    title: '社区中心优先路线',
    icon: Star,
    steps: ['按季节列出不可错过作物', '每个雨天先检查鱼类需求', '矿洞材料优先补锅炉房', '生日礼物只做顺路项'],
  },
];

const todayTasks = [
  { label: '查看电视天气，雨天预留钓鱼计划', type: '日常' },
  { label: '作物先浇水，再决定矿洞或钓鱼', type: '体力' },
  { label: '检查生日和每周送礼次数', type: '好感' },
  { label: '睡前卖出低价值鱼，保留收集包物品', type: '背包' },
];

function seasonMatches(itemSeason, activeSeason) {
  return activeSeason === '全部' || itemSeason.includes(activeSeason) || itemSeason === '全部';
}

function App() {
  const [activeSeason, setActiveSeason] = useState('春');
  const [query, setQuery] = useState('');
  const [focus, setFocus] = useState('赚钱');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCrops = useMemo(
    () =>
      cropGuides.filter((item) => {
        const text = `${item.name} ${item.season} ${item.use} ${item.tip}`.toLowerCase();
        return seasonMatches(item.season, activeSeason) && text.includes(normalizedQuery);
      }),
    [activeSeason, normalizedQuery],
  );

  const filteredFish = useMemo(
    () =>
      fishGuides.filter((item) => {
        const text = `${item.name} ${item.season} ${item.weather} ${item.place} ${item.tip}`.toLowerCase();
        return seasonMatches(item.season, activeSeason) && text.includes(normalizedQuery);
      }),
    [activeSeason, normalizedQuery],
  );

  const filteredVillagers = useMemo(
    () =>
      villagerGuides.filter((item) => {
        const text = `${item.name} ${item.birthday} ${item.loves.join(' ')} ${item.angle}`.toLowerCase();
        return text.includes(normalizedQuery);
      }),
    [normalizedQuery],
  );

  return (
    <main className="app-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow">
            <Leaf size={16} />
            非官方 Stardew Valley 攻略站 MVP
          </div>
          <h1>星露谷每日决策台</h1>
          <p>
            面向新手和回坑玩家，把季节、作物、钓鱼、送礼和路线规划收拢到同一个页面。目标不是复刻 Wiki，
            而是让玩家在游戏当天更快做决定。
          </p>
          <div className="hero-actions" aria-label="核心功能概览">
            <a href="#planner" className="primary-action">
              <CalendarDays size={18} />
              查看今日计划
            </a>
            <a href="#database" className="secondary-action">
              <Search size={18} />
              资料速查
            </a>
          </div>
        </div>

        <div className="farm-panel" aria-label="MVP 状态预览">
          <div className="farm-sky">
            <span className="sun-mark" />
            <span className="cloud cloud-one" />
            <span className="cloud cloud-two" />
          </div>
          <div className="farm-ground">
            {Array.from({ length: 24 }).map((_, index) => (
              <span key={index} className={index % 4 === 0 ? 'sprout tall' : 'sprout'} />
            ))}
          </div>
          <div className="farm-status">
            <span>
              <Sun size={16} />
              春 5 晴
            </span>
            <span>
              <Clock3 size={16} />
              12:30
            </span>
            <span>
              <Coins size={16} />
              2,150g
            </span>
          </div>
        </div>
      </section>

      <section className="analysis-section" aria-labelledby="needs-title">
        <div className="section-heading">
          <span className="section-kicker">用户需求分析</span>
          <h2 id="needs-title">玩家真正需要解决的问题</h2>
        </div>
        <div className="needs-grid">
          {needs.map((item) => (
            <article className="need-card" key={item.title}>
              <span>{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="planner-section" id="planner">
        <div className="planner-header">
          <div>
            <span className="section-kicker">每日计划</span>
            <h2>按目标组织一天，而不是翻十几个页面</h2>
          </div>
          <div className="focus-tabs" aria-label="选择规划目标">
            {['赚钱', '收集包', '好感'].map((item) => (
              <button
                key={item}
                className={focus === item ? 'active' : ''}
                onClick={() => setFocus(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="planner-layout">
          <div className="today-list">
            <h3>{focus}优先的今日检查</h3>
            {todayTasks.map((task) => (
              <div className="task-row" key={task.label}>
                <CheckCircle2 size={18} />
                <span>{task.label}</span>
                <b>{task.type}</b>
              </div>
            ))}
          </div>
          <div className="route-grid">
            {routeCards.map((route) => {
              const Icon = route.icon;
              return (
                <article className="route-card" key={route.title}>
                  <div className="route-title">
                    <Icon size={22} />
                    <h3>{route.title}</h3>
                  </div>
                  <ol>
                    {route.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="database-section" id="database">
        <div className="database-top">
          <div>
            <span className="section-kicker">资料速查</span>
            <h2>作物、鱼类、送礼放在同一套筛选里</h2>
          </div>
          <label className="search-box">
            <Search size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索：鲶鱼、草莓、阿比盖尔..."
            />
          </label>
        </div>

        <div className="season-filter" aria-label="季节筛选">
          {seasons.map((season) => (
            <button
              key={season}
              type="button"
              className={activeSeason === season ? 'active' : ''}
              onClick={() => setActiveSeason(season)}
            >
              {season}
            </button>
          ))}
        </div>

        <div className="data-columns">
          <GuideColumn title="作物收益" icon={Sprout} emptyText="没有匹配作物">
            {filteredCrops.map((item) => (
              <article className="data-card" key={item.name}>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.use}</p>
                </div>
                <div className="card-meta">
                  <span>{item.season}季</span>
                  <span>{item.days} 天</span>
                  <span>{item.sell}g</span>
                </div>
                <p className="tip">{item.tip}</p>
              </article>
            ))}
          </GuideColumn>

          <GuideColumn title="鱼类窗口" icon={Fish} emptyText="没有匹配鱼类">
            {filteredFish.map((item) => (
              <article className="data-card" key={item.name}>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.place}</p>
                </div>
                <div className="card-meta">
                  <span>{item.season}</span>
                  <span>{item.weather}</span>
                  <span>{item.time}</span>
                </div>
                <p className="tip">{item.tip}</p>
              </article>
            ))}
          </GuideColumn>

          <GuideColumn title="村民送礼" icon={Gift} emptyText="没有匹配村民">
            {filteredVillagers.map((item) => (
              <article className="data-card" key={item.name}>
                <div>
                  <h3>{item.name}</h3>
                  <p>生日：{item.birthday}</p>
                </div>
                <div className="gift-list">
                  {item.loves.map((gift) => (
                    <span key={gift}>
                      <Heart size={13} />
                      {gift}
                    </span>
                  ))}
                </div>
                <p className="tip">{item.angle}</p>
              </article>
            ))}
          </GuideColumn>
        </div>
      </section>

      <section className="roadmap-section">
        <div className="section-heading">
          <span className="section-kicker">MVP 后续</span>
          <h2>下一步最值得补的能力</h2>
        </div>
        <div className="roadmap-grid">
          <RoadmapItem icon={CalendarDays} title="完整日历" text="录入生日、节日、天气条件鱼类和作物末班车提醒。" />
          <RoadmapItem icon={MapPinned} title="地图索引" text="按地点聚合作物商店、鱼点、NPC 日程和矿洞层数。" />
          <RoadmapItem icon={Users} title="个人进度" text="让玩家勾选已完成收集包、博物馆、技能等级和配方。" />
        </div>
      </section>
    </main>
  );
}

function GuideColumn({ title, icon: Icon, children, emptyText }) {
  const hasChildren = React.Children.count(children) > 0;

  return (
    <div className="guide-column">
      <div className="column-title">
        <Icon size={21} />
        <h3>{title}</h3>
      </div>
      {hasChildren ? children : <div className="empty-state">{emptyText}</div>}
    </div>
  );
}

function RoadmapItem({ icon: Icon, title, text }) {
  return (
    <article className="roadmap-item">
      <Icon size={22} />
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

createRoot(document.getElementById('root')).render(<App />);
