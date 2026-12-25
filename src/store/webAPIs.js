// region 1. Platform Libraries
import axios from 'axios';
import Cookies from 'js-cookie';
// end-region

// region 2. Project Libraries
import staticPosts from './staticPosts';
// end-region

// TODO: Change to use firebase
const LIDEMY_STUDENT_URL = 'https://student-json-api.lidemy.me';
const BLOG_PATH = '/posts';
const WRONG_BLOG_PATH = '/poss';

const headers = function () {
  const loginState = Cookies.get('loginState')
  const { lidemyToken } = JSON.parse(loginState);
  return loginState ? { headers: { Authorization: `Bearer ${lidemyToken}` } } : {};
};

export const createPost = (post) => (axios.post(`${LIDEMY_STUDENT_URL}${BLOG_PATH}`, post, headers()));

// 讀取文章改用寫死在專案裡的資料，回傳格式維持跟 axios 一樣（{ data }），呼叫的地方不用改
export const getPosts = () => (
  Promise.resolve({ data: [...staticPosts].sort((a, b) => b.id - a.id) })
);

export const getPost = (postId) => {
  const post = staticPosts.find(({ id }) => id === Number(postId)); // 網址來的 postId 是字串
  return post ? Promise.resolve({ data: post }) : Promise.reject(new Error(`找不到文章 ${postId}`));
};

export const updatePost = (post) => (axios.put(`${LIDEMY_STUDENT_URL}${BLOG_PATH}/${post.id}`, post, headers()));

export const deletePost = (postId) => (axios.delete(`${LIDEMY_STUDENT_URL}${BLOG_PATH}/${postId}`));

// wrong API
export const errorCreatePost = (post) => (axios.post(`${LIDEMY_STUDENT_URL}${WRONG_BLOG_PATH}`, post));

export const errorUpdatePost = (post) => (axios.put(`${LIDEMY_STUDENT_URL}${WRONG_BLOG_PATH}/${post.id}`, post));

export const errorDeletePost = (postId) => (axios.delete(`${LIDEMY_STUDENT_URL}${WRONG_BLOG_PATH}/${postId}`));

// member
export const logInLidemy = (user) => (axios.post(`${LIDEMY_STUDENT_URL}/login`, user));
