import { getCollection } from 'astro:content';

export const author = 'xrak';
export const github = 'https://github.com/xianrenak';
export const xHandle = 'xianrenak';
export const xProfile = 'https://x.com/' + xHandle;
export const introLines = [
  '喜欢写代码、做工具，也喜欢像素世界。',
  '这里的雨，是一像素一像素下的。',
  '在 Vim 里按下 Esc，输入法也跟着切了。',
  '机器人做完饭，厨房谁收拾？',
  '那一箱玩具，我一件都不记得。',
];
export const description = '记录开发笔记、个人项目和生活随笔。';
export const href = (path = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path;
export const postUrl = (id: string) => href('posts/' + id + '/');
const calendar = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' });
export const dateStr = (date: Date) => calendar.format(date);
export const getPosts = async () =>
  (await getCollection('posts', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

// 只手动收录可公开展示的作品。来源限制见 README 和本地隐私约定。
export const projects = [
  { name: 'vim-im-auto-switch', url: github + '/vim-im-auto-switch', cover: 'forge/keys.png', summary: '在 Vim 里切换模式时自动切换 macOS 输入法。' },
] as const;
