import React, { useState } from 'react'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { LoginForm } from '../Api/FetchApi';
import { useNavigate } from 'react-router-dom';


function Login() {

    const [login,setLogin]=useState({
        username:"",password:""
    })

    const navigate=useNavigate()

    const formsubmit=()=>{
        const {username,password}=login
        if (!username|| !password){
            toast("Invalid data!")
        }
        else{
            LoginForm(login).then((res)=>{
                console.log(res.data);
                toast("Login Successfull")
                sessionStorage.setItem("token", res.data.token)
                navigate('/home')
                
                
            }).catch((res)=>{
                console.log(res.data);
                
                toast("invalid username or password")
            })
            
        }
    }

    return (
        <div className='mt-5 d-flex justify-content-center align-content-center'>
            <div className='w-50 p-4  shadow border-3 mt-5' style={{ backgroundColor: 'lightgray' }}>
                <h3 className='d-flex justify-content-center'>Login Form</h3>

                <FloatingLabel controlId="username" label="Username" className='mt-2'>
                    <Form.Control type="text" placeholder="Username" onChange={(e)=>{setLogin({...login,username:e.target.value})}}/>
                </FloatingLabel>
                <FloatingLabel controlId="floatingPassword" label="Password" className='mt-2'>
                    <Form.Control type="password" placeholder="Password" onChange={(e)=>{setLogin({...login,password:e.target.value})}} />
                </FloatingLabel>
                <div className='d-flex justify-content-center mt-2'>
                    <button className='btn btn-success' onClick={formsubmit}>Login</button>
                </div>
                <div className='d-flex justify-content-center mt-4'>
                    <Link to="/register" className="text-decoration-none">SignUp!</Link>
                </div>


            </div>
        </div>

    )
}

export default Login