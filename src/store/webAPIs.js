// region 2. Project Libraries
import staticPosts from './staticPosts';
// end-region

// 原本的練習用 API（student-json-api.lidemy.me）已經連不到，文章改存在訪客自己的瀏覽器。
// 每個人只會看到、改到自己這份。回傳格式維持跟 axios 一樣（{ data }），呼叫的地方不用改。
const STORAGE_KEY = 'react_blog_posts';

const readPosts = () => {
  try {
    const posts = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(posts) ? posts : staticPosts;
  } catch (err) { // 瀏覽器不給用 localStorage 或內容壞掉時，至少還看得到初始文章
    return staticPosts;
  }
};

const writePosts = (posts) => localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));

// 包成 Promise，裡面丟出的錯誤（例如存不進去）會變成 reject，由畫面顯示錯誤
const request = (action) => new Promise((resolve) => resolve({ data: action() }));

const findPost = (posts, postId) => {
  const post = posts.find(({ id }) => id === Number(postId)); // 網址來的 postId 是字串
  if (!post) throw new Error(`找不到文章 ${postId}`);
  return post;
};

export const createPost = ({ title, author, body }) => request(() => {
  const posts = readPosts();
  const post = {
    id: Math.max(0, ...posts.map(({ id }) => id)) + 1,
    title,
    author,
    body,
    createdAt: Date.now(),
  };
  writePosts([...posts, post]);
  return post;
});

export const getPosts = () => request(() => [...readPosts()].sort((a, b) => b.id - a.id));

export const getPost = (postId) => request(() => findPost(readPosts(), postId));

export const updatePost = ({ id, title, author, body }) => request(() => {
  const posts = readPosts();
  const post = { ...findPost(posts, id), title, author, body }; // 發布時間維持原本的
  writePosts(posts.map((item) => (item.id === post.id ? post : item)));
  return post;
});

export const deletePost = (postId) => request(() => {
  const posts = readPosts();
  const post = findPost(posts, postId);
  writePosts(posts.filter(({ id }) => id !== post.id));
  return {};
});

// 給畫面上的「錯誤測試」按鈕用，一定會失敗
const errorRequest = () => request(() => { throw new Error('這是錯誤測試'); });

export const errorCreatePost = errorRequest;

export const errorUpdatePost = errorRequest;

export const errorDeletePost = errorRequest;
