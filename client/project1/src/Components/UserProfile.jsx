import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getUserProfile } from '../Api/FetchApi'

function UserProfile() {

    const {id}=useParams()

    const [profile,setProfile]=useState({
        id:"",bio:"",profile_pic:"",followers_count:"",followers_list:[],user:{}
    })

    useEffect(()=>{
        getUserProfile(id).then((res)=>{
            console.log(res.data);
            setProfile(res.data)
        })
    },[])
  return (
    <div className="d-flex justify-content-center align-items-center m-5">
        <div className="w-75 p-4 border shadow">
            <img src={`http://127.0.0.1:8000/${profile.profile_pic}`} alt="" width={"200px"} style={{borderRadius:"100px"}}/>
            <p>{profile.bio}</p>
            <button className='btn btn-primary'>Followers <span className='badge bg-info'>{profile.followers_count}</span></button>
            <button className='btn btn-info m-lg-1'>Edit Profile</button>

        </div>
    </div>
  )
}

export default UserProfile