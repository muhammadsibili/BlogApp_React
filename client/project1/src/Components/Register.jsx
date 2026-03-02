import React, { useState } from 'react'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import {toast} from 'react-toastify'
import { RegisterForm } from '../Api/FetchApi';
import { useNavigate } from 'react-router-dom';



function Register() {

    const [register,setRegister]=useState({
        username:"",email:"",password:""
    })
    const navigate=useNavigate()

    const formsubmit=()=>{
        const {username,email,password}=register  //destructuring
        if (!username|| !email|| !password ){
            toast("Please Fill all the fields!")
        }
        else{
            RegisterForm(register).then((res)=>{
                console.log(res.data);
                toast("Registration Successfull")
                navigate('/')
            }).then((res)=>{
                console.log(res.data);
                toast("Invalid data")
            })

        }
    }
    return (
        <div className='mt-5 d-flex justify-content-center align-content-center'>
            <div className='w-50 p-4  shadow border-3 mt-5' style={{ backgroundColor: 'lightgray' }}>
                <h3 className='d-flex justify-content-center'>Register Form</h3>

                <FloatingLabel controlId="username" label="Username" className='mt-2'>
                    <Form.Control type="text" placeholder="Username" onChange={(e)=>{setRegister({...register,username:e.target.value})}} />
                </FloatingLabel>
                <FloatingLabel controlId="email" label="Email" className='mt-2'>
                    <Form.Control type="email" placeholder="Email" onChange={(e)=>{setRegister({...register,email:e.target.value})}}/>
                </FloatingLabel>
                <FloatingLabel controlId="floatingPassword" label="Password" className='mt-2'>
                    <Form.Control type="password" placeholder="Password" onChange={(e)=>{setRegister({...register,password:e.target.value})}}/>
                </FloatingLabel>
                <div className='d-flex justify-content-center mt-2'>
                    <button className='btn btn-success' onClick={formsubmit}>Register</button>
                </div>


            </div>
        </div>
    )
}

export default Register