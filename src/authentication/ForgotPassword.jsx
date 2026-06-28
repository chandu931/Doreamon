import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  let [formData, setFormData] = useState({
    useremail: "",
    userpass: "",
    confirmPass: "",
  });
  let [showPass, setShowPass] = useState(false);

  let { useremail, userpass, confirmPass } = formData;
  let navigate = useNavigate();

  let handleChange = e => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  let handleSubmit = async e => {
    e.preventDefault();

    if (userpass !== confirmPass) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      let { data } = await axios.get(
        `http://localhost:5000/register?useremail=${useremail}`
      );

      if (data.length === 0) {
        toast.error("No account found with this email");
        return;
      }

      let user = data[0];

      await axios.put(`http://localhost:5000/register/${user.id}`, {
        ...user,
        userpass,
      });

      toast.success("Password updated successfully");
      navigate("/login");
    } catch (e) {
      console.log(e);
      toast.error("Unable to reset password. Check that the register server is running.");
    }
  };

  return (
    <section className="pageSection authSection">
      <h1>RESET PASSWORD</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="forgotEmail">EMAIL : </label>
          <input
            type="email"
            id="forgotEmail"
            name="useremail"
            value={useremail}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="newPass">NEW PASSWORD : </label>
          <input
            type={showPass ? "text" : "password"}
            id="newPass"
            name="userpass"
            value={userpass}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="confirmPass">CONFIRM PASSWORD : </label>
          <input
            type={showPass ? "text" : "password"}
            id="confirmPass"
            name="confirmPass"
            value={confirmPass}
            onChange={handleChange}
            required
          />
          <span onClick={() => setShowPass(!showPass)} className="pass">
            {showPass ? "HIDE" : "SHOW"}
          </span>
        </div>
        <div className="buttonGroup">
          <button>UPDATE PASSWORD</button>
          <button
            type="button"
            className="secondaryBtn"
            onClick={() => navigate("/login")}
          >
            BACK TO LOGIN
          </button>
        </div>
      </form>
    </section>
  );
};

export default ForgotPassword;
