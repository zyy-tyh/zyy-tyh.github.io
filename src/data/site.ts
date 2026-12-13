export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export const SITE = {
  name: '齐伊',
  title: '齐伊 · 个人生活与审美小刊',
  tagline: '个人生活、审美切片与碎碎念',
  description:
    '这里没有头衔和简历，只记录齐伊觉得好看的东西、零碎的念头、生活爱好，以及去日本的理想。',
  url: 'https://zyy-tyh.github.io',
  email: '3342994504hiu@gmail.com',
  volumeLabel: 'VOL. 2026 / 个人生活与审美记录',
  // 以后如果想加上小红书、微信、B站或 X，可以按下面格式取消注释并填写：
  socials: [
    // { label: '小红书', href: 'https://www.xiaohongshu.com/user/profile/...', handle: '@齐伊' },
    // { label: 'B站', href: 'https://space.bilibili.com/...', handle: '齐伊' },
  ] as SocialLink[],
} as const;

export const NAV_ITEMS = [
  { label: '首页', href: '/' },
  { label: '全部收录', href: '/archive' },
  { label: '去日本', href: '/japan' },
  { label: '声音情绪', href: '/sound' },
  { label: '关于与联系', href: '/about' },
] as const;

export const CATEGORIES = {
  aesthetic: '审美与器物',
  thought: '道理与假设',
  musing: '碎碎念',
  japan: '去日本',
  life: '生活与爱好',
} as const;

export type CategoryKey = keyof typeof CATEGORIES;

export const KINDS = {
  visual: '审美图卡',
  note: '随想便签',
  essay: '专栏手记',
} as const;

export type KindKey = keyof typeof KINDS;
