import React, { useEffect, useState } from "react";
import styles from "./EditProfile.module.css";
import {Navigate, useNavigate, useParams} from "react-router-dom"
import axios from "axios";
import api from "../../api/api";



const EditProfile = () => {

  let [editUser , setEditUser] = useState({
    userName : "",
    email : "",
    password : ""
  });
   let userid = localStorage.getItem("userid");

  useEffect(() => {
    async function getEditUser() {
      let {data} = await api.get(`/users/${userid}`);
      // console.log(data);
      setEditUser(data);
    }
    getEditUser();
  },[]);



  let naviagate = useNavigate("/")
  let handleEditUser = (e) => {
    let {name, value} = e.target;
    setEditUser({...editUser , [name]: value});
  }
  
  let formSubmit = async (e) => {
    // console.log("Submitting")
    e.preventDefault();
    let res = confirm("Submit ?")
   if(res){
     try{
      await api.patch(`/users/${userid}`, editUser)
      localStorage.removeItem("userid")
      naviagate("/")
    }catch (error){
      console.log("Error while edit user" , error);
    }
   }
  }

  return (
    <div id={styles.editProfile}>
      <div>
        <h2>Edit Profile</h2>
        <br/>
        <form onSubmit={formSubmit}>
          <input type="text" placeholder="Username" name="userName" value={editUser.userName} onChange={handleEditUser}></input>
          <input type="text" placeholder="Email" name="email" value={editUser.email} onChange={handleEditUser}></input>
          <input type="password" placeholder="Password" name="password" value={editUser.password} onChange={handleEditUser}></input>
          <br />
          <input id={styles.btn} type="submit"></input>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
