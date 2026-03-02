import React, { useEffect, useState } from 'react'
import { writerPostDetail } from '../Api/FetchApi'
import Card from 'react-bootstrap/Card';
import { useParams } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { deletePost } from '../Api/FetchApi';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import WriterComments from './WriterComments';


function WriterBlogDetail() {

    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        "Content-Type": "application/json"

    }
    const navigate=useNavigate()

    const { id } = useParams()

    const [blog, setBlog] = useState({
       id:"", title: "", caption: "", image: "", likes_count: "", comment_count: "", user: {}

    })

    useEffect(() => {
        writerPostDetail(id, header).then((res) => {
            console.log(res.data);
            setBlog(res.data)


        })
    }, [])

    const deleteData=()=>{
        deletePost(id,header).then((res)=>{
            console.log(res.data);
            toast("Blog Deleted Successfully")
            navigate('/writer_home')
            

        })
    }
    return (
        <div>


            <div>
                <Navbar bg="primary" data-bs-theme="dark">
                    <Container>
                        <Navbar.Brand href="#home">Blog App (React)</Navbar.Brand>
                    </Container>
                </Navbar>
            </div>



            <div className="d-flex justify-content-center mt-4">
                <Card className="shadow" style={{ width: "100%", maxWidth: "800px" }}>
                    <Card.Img variant="top" src={blog.image} style={{ height: "400px", objectFit: "cover" }} />
                    <Card.Body>
                        <Card.Title>{blog.title}</Card.Title>
                        <Card.Text>{blog.caption}</Card.Text>
                        <i className="fa-solid fa-heart fa-2xl" style={{ color: "#00060f", cursor: "pointer" }}></i>
                        <span>{blog.likes_count}</span> 
                       <WriterComments id={id}/>

                        <div className='d-flex justify-content-end'>
                            <i class="fa-solid fa-pen-to-square fa-xl" style={{ color: "#000000;" }}></i>
                            <i onClick={deleteData} class="fa-solid fa-trash fa-xl" style={{ color: "#ef0f0f;" }}></i>

                        </div>


                    </Card.Body>
                </Card>
            </div>


        </div>
    )
}

export default WriterBlogDetail