import React from 'react'
import Navbar from './components/layout/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './components/layout/Footer'

const App = () => {
  return (
    <div className='flex flex-col overflow-x-hidden'>
      <Navbar/>
      <main className='flex-1 pt-16'>
        <Outlet/>
      </main>
      <Footer/>
    </div>
  )
}

export default App