import React from 'react'
import toast from 'react-hot-toast';
import { NavLink, useNavigate } from 'react-router-dom'
import { LiaCashRegisterSolid } from "react-icons/lia";
import { IoMdLogIn } from "react-icons/io";
import { RiLogoutCircleFill } from "react-icons/ri";

const NavBar = () => {

    let navigate=useNavigate()

    let token = localStorage.getItem("TOKEN");
    console.log("token of logdin", token);
    
    let handleLogout = () => {
        localStorage.removeItem("TOKEN");
        navigate("/login")
       toast.success("Successfully LoggedOut!");
    }
    
  return (
    <>
      <nav id="navContainer">
        <aside>
          <h1>LOGO</h1>
        </aside>
        <aside>
          {token ? (
            <div>
              <button onClick={handleLogout}>
                <span>LOGOUT</span>
                <span>
                  <RiLogoutCircleFill />
                </span>
              </button>
            </div>
          ) : (
            <div>
              <NavLink to={"/register"}>
                <button>
                  <span>REGISTED</span>
                  <span>
                    <LiaCashRegisterSolid />
                  </span>
                </button>
              </NavLink>
              <NavLink to={"/login"}>
                <button>
                  <span>LOGIN</span>
                  <span>
                    <IoMdLogIn />
                  </span>
                </button>
              </NavLink>
            </div>
          )}
        </aside>
      </nav>
    </>
  );
}
export default NavBar