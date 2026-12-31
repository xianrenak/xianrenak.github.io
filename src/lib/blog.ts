import { getCollection } from 'astro:content';

export const author = 'xrak';
export const github = 'https://github.com/xianrenak';
export const xHandle = 'xianrenak';
export const xProfile = 'https://x.com/' + xHandle;
// Line breaks become spaces on wide screens.
export const introLines = [
  // Linus Torvalds — https://lkml.iu.edu/0008.3/0272.html
  'Talk is cheap.\nShow me the code.',
  // Dieter Rams — https://www.vitsoe.com/us/about/good-design
  'Less, but better.',
  // The Whole Earth Catalog — https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says
  'Stay hungry.\nStay foolish.',
  // Tim Peters — https://peps.python.org/pep-0020/
  'Simple is better\nthan complex.',
  // William Shakespeare — https://www.folger.edu/explore/shakespeares-works/as-you-like-it/read/2/7/
  'All the world’s\na stage.',
];
export const description = `${author} 的个人博客`;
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
