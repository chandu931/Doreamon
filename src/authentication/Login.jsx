import axios from "axios"; //? axios libarary
import React, { useState } from "react";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

const Login = () => {
  let [formData, setFormData] = useState({
    useremail: "",
    userpass: "",
    token:uuidv4()
  });

  let { useremail, userpass, token } = formData;
  
  let [showPass, setShowPass] = useState(false);
  let [step, setStep] = useState("credentials");
  let [otp, setOtp] = useState("");
  let [generatedOtp, setGeneratedOtp] = useState("");
  let [verifiedUser, setVerifiedUser] = useState(null);

  let navigate = useNavigate();

  let handleChange = e => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  let createOtp = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  let handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    try {
        //! checking whether user already regitered or not
        let {data} = await axios.get("http://localhost:5000/register");
        console.log("registerd data", data);
        let matchedVal=data.filter((val) => {
            // console.log("filter registerd data", val);//obj
            return formData.useremail === val.useremail && formData.userpass === val.userpass
        })

        console.log("Already registered",matchedVal);
        
        if (matchedVal.length > 0) {
            let newOtp = createOtp();
            setGeneratedOtp(newOtp);
            setVerifiedUser(matchedVal[0]);

            await axios.post("http://localhost:3001/otp", {
              email: useremail,
              otp: newOtp,
            });

            setStep("otp");
            toast.success(`OTP sent to ${useremail}. Demo OTP: ${newOtp}`);
        } else {
            navigate("/login")
           toast.error("Invalid credentials");
        }
        
    } catch (e) {
      console.log(e);
      toast.error("Login failed. Please check that the register and OTP servers are running.");
    } finally {
      if (step === "credentials") {
        setFormData(form => ({
          ...form,
          userpass: "",
        }));
      }
    }
  };

  let handleOtpSubmit = e => {
    e.preventDefault();

    if (!verifiedUser) {
      toast.error("Please verify your email and password first");
      setStep("credentials");
      return;
    }

    if (otp === generatedOtp) {
      localStorage.setItem("TOKEN", token);
      toast.success("OTP verified. Successfully LoggedIn!");
      navigate("/viewall");
      setFormData({
        useremail: "",
        userpass: "",
        token: uuidv4(),
      });
      setOtp("");
      setGeneratedOtp("");
      setVerifiedUser(null);
      setStep("credentials");
    } else {
      toast.error("Invalid OTP");
    }
  };
    
  return (
    <>
      <section className="pageSection authSection">
        <h1>{step === "credentials" ? "LOGIN" : "VERIFY OTP"}</h1>
        {step === "credentials" && <form onSubmit={handleSubmit}>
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
            <span onClick={()=>{setShowPass(!showPass)}} className='pass'>{showPass? "HIDE" :"SHOW"}</span>
          </div>
          <div>
            <button>LOGIN</button>
          </div>
          <NavLink className="formLink" to="/forgot-password">
            Forgot password?
          </NavLink>
        </form>}

        {step === "otp" && <form onSubmit={handleOtpSubmit}>
          <div>
            <label htmlFor="otp">OTP : </label>
            <input
              type="text"
              id="otp"
              name="otp"
              value={otp}
              onChange={e => setOtp(e.target.value)}
              placeholder="Enter OTP sent to email"
              maxLength="6"
            />
          </div>
          <div>
            <button>VERIFY OTP</button>
          </div>
        </form>}
      </section>
    </>
  );
};

export default Login;
