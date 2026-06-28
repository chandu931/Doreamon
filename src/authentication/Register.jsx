import axios from 'axios'//? axios libarary
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { BiSolidShow } from "react-icons/bi";
import { BiSolidHide } from "react-icons/bi";

const Register = () => {
    let [formData, setFormData] = useState({
        useremail: "",
        userpass:""
    })

    let { useremail, userpass } = formData

   let [showPass,setShowPass]=useState(false)
  
    let navigate=useNavigate()
    
    let handleChange = (e) => {
        let { name, value } = e.target
        setFormData({...formData,[name]:value})
    }

    let handleSubmit = (e) => {
        e.preventDefault()
        console.log(formData);
        try {
            let payload=formData
            axios.post("http://localhost:5000/register", payload);
          navigate("/login");
          toast.success("Successfully Registered!");
        } catch (e) {
            console.log(e);
        } finally {
            setFormData({
              useremail: "", //converting email input back to empty
              userpass: "", //converting password input back to empty
            });
        }
    }
  return (
    <>
      <section className="pageSection authSection">
        <h1>REGISTER</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email">EMAIL : </label>
            <input
              type="text"
              id="email"
              name="useremail"
              value={useremail}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="pass">PASSWORD : </label>
            <input
              type={showPass?"text":"password"}
              id="pass"
              name="userpass"
              value={userpass}
              onChange={handleChange}
            />
            <span onClick={()=>{setShowPass(!showPass)}} className='pass'>{showPass? <BiSolidHide /> :<BiSolidShow />}</span>
          </div>
          <div>
            <button>REGISTER</button>
          </div>
        </form>
      </section>
    </>
  );
}

export default Register
