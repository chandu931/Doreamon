import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from '../crud/NavBar'
import AsideBar from '../crud/AsideBar'

const Layout = () => {
  return (
    <>
      <NavBar />
      <main className='mainContainer'>
        <AsideBar />
        <Outlet />
      </main>
    </>
  );
}
export default Layout