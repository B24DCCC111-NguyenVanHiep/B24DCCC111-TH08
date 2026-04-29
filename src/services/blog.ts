import type { Post, Tag, CreateTagDTO } from '@/models/blog';
let posts: Post[] = [
  {
    id: 1,
    title: 'Bài viết đầu tiên',
    slug: 'bai-viet-dau-tien',
    description: 'Mô tả ngắn...',
    content: '# Hello world',
    thumbnail: 'https://picsum.photos/300',
    tags: ['react'],
    status: 'published',
    views: 10,
    createdAt: new Date().toISOString(),
    author: 'Admin',
  },
];

let tags: Tag[] = [
  { id: 1, name: 'react' },
  { id: 2, name: 'javascript' },
];
const delay = (ms = 300) => new Promise((res) => setTimeout(res, ms));

export const getPosts = async ({
  keyword = '',
  tag = '',
  page = 1,
  pageSize = 9,
}: any) => {
  await delay();

  let data = [...posts];

  if (keyword) {
    data = data.filter((p) =>
      p.title.toLowerCase().includes(keyword.toLowerCase())
    );
  }

  if (tag) {
    data = data.filter((p) => p.tags.includes(tag));
  }

  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  return {
    data: data.slice(start, end),
    total: data.length,
  };
};

export const getPostDetail = async (slugOrId: any) => {
  await delay();

  const post =
    typeof slugOrId === 'string'
      ? posts.find((p) => p.slug === slugOrId)
      : posts.find((p) => p.id === Number(slugOrId));

  return { data: post };
};

export const createPost = async (data: Post) => {
  await delay();

  const newPost: Post = {
    ...data,
    id: Date.now(),
    views: 0,
    createdAt: new Date().toISOString(),
  };

  posts.unshift(newPost);
  return { data: newPost };
};

export const updatePost = async (id: number, data: Partial<Post>) => {
  await delay();

  posts = posts.map((p) =>
    p.id === Number(id) ? { ...p, ...data } : p
  );

  return { success: true };
};

export const deletePost = async (id: number) => {
  await delay();

  posts = posts.filter((p) => p.id !== id);

  return { success: true };
};

export const increaseView = async (slug: string) => {
  const post = posts.find((p) => p.slug === slug);
  if (post) post.views += 1;
};

export const getTags = async () => {
  await delay();
  return { data: tags };
};

export const createTag = async (data: CreateTagDTO) => {
  await delay();

  const newTag: Tag = {
    id: Date.now(),
    name: data.name,
  };

  tags.push(newTag);
  return { data: newTag };
};

export const updateTag = async (id: number, data: CreateTagDTO) => {
  await delay();

  tags = tags.map((t) =>
    t.id === id ? { ...t, ...data } : t
  );

  return { success: true };
};

export const deleteTag = async (id: number) => {
  await delay();

  // Remove tag from all posts
  posts = posts.map((p) => ({
    ...p,
    tags: p.tags.filter((t) => !tags.find((tag) => tag.id === id && tag.name === t)),
  }));

  tags = tags.filter((t) => t.id !== id);

  return { success: true };
};

export const getRelatedPosts = async (slug: string, limit = 3) => {
  await delay();

  const currentPost = posts.find((p) => p.slug === slug);
  if (!currentPost) return { data: [] };

  const related = posts
    .filter((p) => 
      p.slug !== slug && 
      p.status === 'published' &&
      p.tags.some((tag) => currentPost.tags.includes(tag))
    )
    .slice(0, limit);

  return { data: related };
};