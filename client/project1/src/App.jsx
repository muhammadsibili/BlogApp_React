import { useState } from 'react'
import './App.css'
import { Route,Routes } from 'react-router-dom'
import Register from './Components/Register'
import Login from './Components/Login'
import Home from './Components/Home'
import { ToastContainer } from 'react-toastify'
import ReaderHome from './Components/ReaderHome'
import WriterHome from './Components/WriterHome'
import BlogDetail from './Components/BlogDetail'
import ProfileList from './Components/ProfileList'
import ProfileDetail from './Components/ProfileDetail'
import UserProfile from './Components/UserProfile'
import WriterBlogDetail from './Components/WriterBlogDetail'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>

    <Routes>
      <Route path='register' element={<Register/>}/>
      <Route path='/' element={<Login/>}/>
      <Route path='home' element={<Home/>}/>
      <Route path='reader_home' element={<ReaderHome/>}/>
      <Route path='writer_home' element={<WriterHome/>}/>
      <Route path='blog/:id' element={<BlogDetail/>}/>
      <Route path='profile/list' element={<ProfileList/>}/>
      <Route path='profile/detail/:id' element={<ProfileDetail/>}/>
      <Route path='user/profile/:id' element={<UserProfile/>}/>
      <Route path='post/detail/:id' element={<WriterBlogDetail/>}/>
    </Routes>
    <ToastContainer position='top-left'/>
     
    </>
  )
}

export default App
