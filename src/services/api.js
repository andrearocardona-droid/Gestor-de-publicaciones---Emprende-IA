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

export function getPosts(options) {
  return request('/posts', options)
}

export function getPostsByUser(userId, options) {
  return request(`/users/${encodeURIComponent(userId)}/posts`, options)
}

export function createPost(postData, options) {
  return jsonRequest('/posts', 'POST', postData, options)
}

export function updatePost(postId, postData, options) {
  return jsonRequest(
    `/posts/${encodeURIComponent(postId)}`,
    'PATCH',
    postData,
    options
  )
}

export function deletePost(postId, options) {
  return request(`/posts/${encodeURIComponent(postId)}`, {
    ...options,
    method: 'DELETE',
  })
}
