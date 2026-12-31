import { getCollection } from 'astro:content';

export const author = 'xrak';
export const github = 'https://github.com/xianrenak';
export const xHandle = 'xianrenak';
export const xProfile = 'https://x.com/' + xHandle;
export const intro = '喜欢写代码、做工具，也喜欢像素世界。';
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
  { name: 'WildType', url: github + '/wildtype', cover: 'forge/keyboard.png', summary: '狂野打字，跟着节奏敲出连击。' },
  { name: 'FontCutLite', url: github + '/font_cut_lite', cover: 'forge/type.png', summary: '把网格图片转换成游戏用的位图字体。' },
  { name: 'ugly_godot', url: github + '/ugly_godot', cover: 'forge/cube.png', summary: '为 Godot 项目生成可运行的混淆副本。' },
  { name: 'vim-im-auto-switch', url: github + '/vim-im-auto-switch', cover: 'forge/keys.png', summary: '在 Vim 里切换模式时自动切换 macOS 输入法。' },
] as const;
