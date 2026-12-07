import { useEffect, useState } from "react";
import Styles from "./Login.module.css"
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import api from "../../api/api";


const Login = () => {
    let [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const [allusers, setAllusers] = useState([]);


    let navigate = useNavigate(); //return function
    function handleChange(e) {
        let { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    }
    async function formSubmit(e) {
        e.preventDefault();
        // console.log(formData);
        let authUser = allusers.find((user) => {
            return (
                user.email === formData.email && user.password === formData.password
            );
        });
        if (authUser) {
            alert("Login Successfully");
            //setting data to local storage 
            localStorage.setItem("userid", authUser.id)
            navigate("/Allproducts");
        } else {
            alert("Please Sign UP")
        }

        setFormData({
            email: "",
            password: ""
        })
    }

    // const [allusers, setAllusers] = useState([]);

    useEffect(() => {
  async function userData() {
    try {
      console.log("API base URL:", api.defaults.baseURL);
      const res = await api.get("/users");
      console.log("status:", res.status, "data:", res.data);
      setAllusers(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Failed to fetch users:", error);
      setAllusers([]);
    }
  }
  userData();
}, []);

    return (
        <div id={Styles.Login}>

            <div>
                <h2>Login</h2>
                {/* <br/> */}
                <form onSubmit={formSubmit}>

                    <input type="text" name="email" placeholder="Email" value={formData.email} onChange={handleChange} name="email"></input>

                    <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} name="password"></input>
                    <br />
                    <input id={Styles.btn} type="submit"></input>
                </form>
            </div>
        </div>
    )
}
export default Login;
