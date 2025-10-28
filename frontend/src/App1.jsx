import React from 'react'
import {Route,Router, Routes}from 'react-router-dom'
import About from './components/About'
import Contact from './components/Contact'
import Home from './components/Home'

const App1 = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/contact' element={<Contact/>}/>
            <Route path='/about' element={<About/>}/>
        </Routes>
    </div>
  )
}

export default App1