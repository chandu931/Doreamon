import React from 'react'
import Login from './Login';

const PrivateRouting = (props) => {

    console.log("PrivateRouting", props);//{children:value}

    let token=localStorage.getItem("TOKEN");
    
    if (token) {
       return props.children
    } else {
        return <Login/>
   }
}

export default PrivateRouting