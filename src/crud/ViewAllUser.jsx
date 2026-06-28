import { NavLink } from 'react-router-dom';
import axios from '../axios';//? imported baseURl from axios.jsx file
import React, { Fragment, useEffect, useState } from 'react'
import Spinner from '../Spinner';
import toast from 'react-hot-toast';

const ViewAllUser = () => {

  let [user,setUser]=useState([])

  //reolve promise
  let getApi = async () => {
     let {data} = await axios.get("/user");
    //  console.log(data);
    setUser(data)
  }

  // console.log("state",user);//array of obj
  
  //fetching data from server -->side-effect-->useEffect
  //? []-->empty-dependency-list-->componentDidMount-->executes once
  useEffect(() => {
    try {
     getApi()
    } catch (e) {
      console.log(e);
    }
  }, [])
  
  //! ***** to delete user *******
  let deleteUser = (id) => {
    // console.log("id of user to be delted",id);
    let confirmation = window.prompt(
      "Are you sure you want to delete this user? Type yes to confirm."
    );

    if (confirmation?.trim().toLowerCase() !== "yes") {
      toast.error("Delete cancelled");
      return;
    }

    axios.delete("/user/" + id).then(() => {
      getApi()//!display remaining data onUI without reloading
      toast.success("User deleted successfully");
    })
  }
  //! ***** to delete user *******


  return (
    <>
      <section className="pageSection tableSection">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>FIRST NAME</th>
              <th>LAST NAME</th>
              <th>AGE</th>
              <th>CITY</th>
              <th>MORE OPTIONS</th>
            </tr>
          </thead>
          <tbody>
            {user.length === 0
              ? <Spinner/>
              : user.map(val => {
                  // console.log("current val",val);//obj
                  return (
                    <Fragment key={val.id}>
                      <tr>
                        <td>{val.id}</td>
                        <td>{val.firstName}</td>
                        <td>{val.lastName}</td>
                        <td>{val.age}</td>
                        <td>{val.city}</td>
                        <td>
                          <NavLink to={`/viewsingle/${val.id}`}>
                            <button>VIEW MORE</button>
                          </NavLink>
                          <NavLink to={`/edit/${val.id}`}>
                            <button>UPDATE</button>
                          </NavLink>
                          <button onClick={() => deleteUser(val.id)}>
                            DELETE
                          </button>
                        </td>
                      </tr>
                    </Fragment>
                  );
                })}
          </tbody>
        </table>
      </section>
    </>
  );
}
export default ViewAllUser

//! react-csv
//? npm i react-csv
