import { Route, Routes } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import HomePage from '../pages/HomePage.jsx'
import PostsPage from '../pages/PostsPage.jsx'
import UserDetailPage from '../pages/UserDetailPage.jsx'
import UsersPage from '../pages/UsersPage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="usuarios" element={<UsersPage />} />
        <Route path="usuarios/:id" element={<UserDetailPage />} />
        <Route path="publicaciones" element={<PostsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default AppRouter
