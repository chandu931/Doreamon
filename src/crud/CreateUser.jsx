import React, { useState } from 'react'
import axios from '../axios'//? imported baseURl from axios.jsx file
import { useNavigate } from 'react-router-dom'

const CreateUser = () => {
  let [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    city: "",
  });

  let { firstName, lastName, age, city } = formData;

  let handleChange = event => {
    let { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  //?useNavigate() returns fun
  let navigate=useNavigate();

  let handleSubmit = event => {
    event.preventDefault();
    console.log(formData);
    try {
      let payload = formData;
      axios.post("/user", payload);
      navigate("/viewall");
    } catch (e) {
      console.log(e);
    } finally {
      setFormData({
        firstName: "",
        lastName: "",
        age: "",
        city: "",
      });
    }
  };

  return (
    <>
      <section className="pageSection">
        <h1>FORM TO ENTER USER DETAILS</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="fname">FIRST NAME : </label>
            <input
              type="text"
              id="fname"
              name="firstName"
              value={firstName}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="lname">LAST NAME : </label>
            <input
              type="text"
              id="lname"
              name="lastName"
              value={lastName}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="age">AGE : </label>
            <input
              type="text"
              id="age"
              name="age"
              value={age}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="city">CITY :</label>
            <input
              type="text"
              id="city"
              name="city"
              value={city}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <button>SUBMIT</button>
          </div>
        </form>
      </section>
    </>
  );
}

export default CreateUser
