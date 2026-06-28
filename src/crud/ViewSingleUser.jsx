//? at a time display "only one user details will be printed"
import React, { useEffect, useState } from 'react'
import axios from "../axios"// importing baseURL
import { useNavigate, useParams } from 'react-router-dom'

const ViewSingleUser = () => {

  let [singleuser,setSingleUser]=useState("")

  let { id } = useParams()
  console.log("slug val",id);
  
  console.log("single user", singleuser);//obj
  
  let navigate=useNavigate()

  //fetching data from server -->side-effect-->useEffect
  useEffect(() => {
    let getData = async () => {
      let { data } = await axios.get("/user/" + id);
      // console.log(data);
      setSingleUser(data);
    };

    try {
      getData()
    } catch (e) {
      console.log(e);
    }
  },[id])

  return (
    <>
      <section className="pageSection detailSection">
        <h1>{singleuser.firstName}  {singleuser.lastName}</h1>
        <h2>Age :{singleuser.age}</h2>
        <h2>City: {singleuser.city}</h2>
        <div>
          <button onClick={()=>{navigate("/create");}}>GO-TO-CreatePage</button>
          <button onClick={()=>{navigate(-1)}}>GO-BACK</button>
        </div>
      </section>
    </>
  );
}

export default ViewSingleUser

//!useParams()-->access extra parameter(slug val) by destrcturing
//? let {slug}=useParams()
