export interface JapanWishItem {
  season: string;
  place: string;
  note: string;
  status: 'wish' | 'done';
  sample?: boolean;
}

export const JAPAN_WISHLIST: JapanWishItem[] = [
  {
    season: '雨天清晨',
    place: '一间尺寸刚刚好的单身公寓',
    note: '在蓝调时刻醒来，听窗外不紧不慢的雨声和远处始发电车的低鸣，不用急着起床，也不用急着成为任何了不起的大人。',
    status: 'wish',
    sample: false,
  },
  {
    season: '春雨之后',
    place: '山脚安静的小镇与街角便利店',
    note: '和喜欢的人撑着透明雨伞走过长满青苔的石阶，去暖黄灯光的便利店买限定草莓布丁、饭团、热关东煮和梅子酒。',
    status: 'wish',
    sample: false,
  },
  {
    season: '放晴的日子',
    place: '坐新干线去一座没去过的海边小城',
    note: '不做攻略，走到哪儿算哪儿，想吃什么就吃什么。看一次安静的海面和傍晚淡淡的晚霞。',
    status: 'wish',
    sample: false,
  },
  {
    season: '任意季节',
    place: '京都 · 镰仓 · 北海道',
    note: '去京都的清晨走一走，去镰仓听电车声，去北海道看海和雪夜里的路灯。',
    status: 'wish',
    sample: false,
  },
];
