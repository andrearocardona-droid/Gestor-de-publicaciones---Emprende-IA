import {
  adaptPosts,
  getCategoryMeta,
} from '../utils/editorialCatalog.js'

const BASE_URL = 'https://jsonplaceholder.typicode.com'

/**
 * Performs an HTTP request against the JSONPlaceholder API.
 * Throws a descriptive error on non-OK HTTP responses.
 */
async function request(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, options)

  if (!response.ok) {
    throw new Error(
      `Error HTTP ${response.status} al consultar ${endpoint}`
    )
  }

  if (response.status === 204) {
    return null
  }

  const text = await response.text()
  return text ? JSON.parse(text) : null
}

function jsonRequest(endpoint, method, body, options = {}) {
  return request(endpoint, {
    ...options,
    method,
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
      ...options.headers,
    },
    body: JSON.stringify(body),
  })
}

export function getUsers(options) {
  return request('/users', options)
}

export function getUserById(userId, options) {
  return request(`/users/${encodeURIComponent(userId)}`, options)
}

export async function getPosts(options) {
  const data = await request('/posts', options)
  return adaptPosts(data)
}

export async function getPostsByUser(userId, options) {
  const data = await request(
    `/users/${encodeURIComponent(userId)}/posts`,
    options
  )
  return adaptPosts(data)
}

export async function createPost(postData, options) {
  const created = await jsonRequest('/posts', 'POST', postData, options)
  const categoryMeta = getCategoryMeta(postData.category)

  return {
    ...created,
    category: categoryMeta.id,
    categoryLabel: categoryMeta.label,
    coverImage: categoryMeta.coverImage,
    readTime: '3 min',
  }
}

export async function updatePost(postId, postData, options) {
  const updated = await jsonRequest(
    `/posts/${encodeURIComponent(postId)}`,
    'PATCH',
    postData,
    options
  )
  const categoryMeta = postData.category
    ? getCategoryMeta(postData.category)
    : null

  return {
    ...updated,
    ...(categoryMeta
      ? {
          category: categoryMeta.id,
          categoryLabel: categoryMeta.label,
          coverImage: categoryMeta.coverImage,
        }
      : {}),
  }
}

export function deletePost(postId, options) {
  return request(`/posts/${encodeURIComponent(postId)}`, {
    ...options,
    method: 'DELETE',
  })
}
