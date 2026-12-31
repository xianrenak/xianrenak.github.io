import { getPosts, projects, postUrl } from '../lib/blog';

export async function GET() {
  const posts = await getPosts();
  return Response.json([
    ...posts.map(({ id, data, body }) => ({
      title: data.title, kind: '文章', url: postUrl(id),
      text: [data.summary, ...data.tags, body].join(' '),
    })),
    ...projects.map(p => ({
      title: p.name, kind: '项目', url: p.url, text: p.summary,
    })),
  ]);
}
