export const site = {
  title: '个人成长主页',
  description: '记录生活、学习进展和阶段性思考，每个月认真回望一次。',
  author: 'Haojun',
};

export const categories = {
  life: {
    label: '生活',
    description: '身体、关系、日常节奏，以及那些让生活变得更真实的片刻。',
    accent: 'var(--color-life)',
  },
  study: {
    label: '学习',
    description: '课程、项目、阅读、技能练习，以及正在形成的方法。',
    accent: 'var(--color-study)',
  },
  thinking: {
    label: '思考',
    description: '困惑、观察、复盘、价值判断，以及慢慢长出来的答案。',
    accent: 'var(--color-thinking)',
  },
} as const;

export type CategoryKey = keyof typeof categories;
