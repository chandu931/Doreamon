import React from 'react'
import { NavLink } from 'react-router-dom'

const AsideBar = () => {
  return (
    <>
      <aside id="asideContainer">
        <ul>
          <NavLink to={"/create"}>
            <li>CREATE USER</li>
          </NavLink>
          <NavLink to={"/viewall"}>
            <li>DISPLAY ALL USER</li>
          </NavLink>
          <NavLink to={"/search"}>
            <li>SEARCH USER</li>
          </NavLink>
        </ul>
      </aside>
    </>
  );
}
export default AsideBar
