import CommonApi from "./CommonApi";


export const RegisterForm=(data)=>{
    return CommonApi("http://127.0.0.1:8000/user/","POST",data,"")
}

export const LoginForm=(data)=>{
    return CommonApi("http://127.0.0.1:8000/token/","POST",data,"")

}


export const listAllBlog=(header)=>{
    return CommonApi("http://127.0.0.1:8000/post/","GET","",header)

}

export const addBlog=(data,header)=>{
    return CommonApi("http://127.0.0.1:8000/post/","POST",data,header)

}

export const listUserBlog=(header)=>{
    return CommonApi("http://127.0.0.1:8000/user/post_list/","GET","",header)

}
export const createUserProfile=(data,header)=>{
    return CommonApi("http://127.0.0.1:8000/profile/","POST",data,header)

}

export const blogDetails=(id,header)=>{
    return CommonApi(`http://127.0.0.1:8000/post/${id}/`,"GET","",header)

}

export const addlike=(id,header)=>{
    return CommonApi(`http://127.0.0.1:8000/post/${id}/add_like/`,"POST","",header)

}

export const listComments=(id,header)=>{
    return CommonApi(`http://127.0.0.1:8000/post/${id}/comments_list/`,"GET","",header)

}

export const addComments=(id,data,header)=>{
    return CommonApi(`http://127.0.0.1:8000/post/${id}/add_comment/`,"POST",data,header)

}

export const listAllProfile=(header)=>{
    return CommonApi("http://127.0.0.1:8000/profile/","GET","",header)

}
export const addFollower=(id,header)=>{
    return CommonApi(`http://127.0.0.1:8000/profile/${id}/add_follower/`,"POST","",header)

}

export const listFollowers=(id,header)=>{
    return CommonApi(`http://127.0.0.1:8000/profile/${id}/list_followers/`,"GET","",header)

}

export const profileDetail=(id,header)=>{
    return CommonApi(`http://127.0.0.1:8000/profile/${id}/`,"GET","",header)

}

export const getUserData=(header)=>{
    return CommonApi("http://127.0.0.1:8000/get/user/","GET","",header)

}

export const profileUnfollow=(id,header)=>{
        return CommonApi(`http://127.0.0.1:8000/profile/${id}/unfollow/`,"DELETE","",header)

}
export const getUserProfile=(id)=>{
        return CommonApi(`http://127.0.0.1:8000/user/${id}/get_userprofile/`,"GET","","")

}

export const writerPostDetail=(id,header)=>{
        return CommonApi(`http://127.0.0.1:8000/post/${id}/`,"GET","",header)

}

export const deletePost=(id,header)=>{
        return CommonApi(`http://127.0.0.1:8000/post/${id}/`,"DELETE","",header)

}







