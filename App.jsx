import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './routers/Home'
import About from './routers/About'
import Login from './routers/Login'
import Contact from './routers/Contact'
// import Header from './routers/Header'
import Header1 from './routers/header1'
function App() {
  return (
    <BrowserRouter>
    <Header1/>
      <Routes>
        <Route path='/home' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
