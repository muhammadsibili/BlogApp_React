import React, { useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useParams } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { blogDetails, addlike } from '../Api/FetchApi';
import { toast } from 'react-toastify';
import Comment from './Comment';
import { addLikeContext } from '../ContextApi';
import { useContext } from 'react';



function BlogDetail() {

    const { id } = useParams()

    const {setAddLikeContext,addLikeContextData}=useContext(addLikeContext)


    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        "Content-Type": "application/json"

    }

    const [blogdetail, setBlogDetail] = useState({})

    useEffect(() => {
        blogDetails(id, header).then((res) => {
            console.log(res.data);
            setBlogDetail(res.data)
            sessionStorage.setItem("blogId", res.data.id)

        }).catch((res) => {
            console.log(res.data);

        })

    }, [addLikeContextData])

    const bloglike = () => {
        addlike(id, header).then((res) => {
            console.log(res.data);
            toast("Like added")
            setAddLikeContext(res)

        })
    }




    return (
        <div >

            <div>
                <Navbar bg="primary" data-bs-theme="dark">
                    <Container>
                        <Navbar.Brand href="#home">Blog App (React)</Navbar.Brand>
                    </Container>
                </Navbar>
            </div>



            <div className="d-flex justify-content-center mt-4">
                <Card className="shadow" style={{ width: "100%", maxWidth: "800px" }}>
                    <Card.Img variant="top" src={blogdetail.image} style={{height: "400px",objectFit: "cover"}} />
                    <Card.Body>
                        <Card.Title>{blogdetail.title}</Card.Title>
                        <Card.Text>{blogdetail.caption}</Card.Text>

                        <div className="d-flex align-items-center gap-3">
                            <Comment />

                            <i
                                onClick={bloglike}
                                className="fa-solid fa-heart fa-2xl"
                                style={{ color: "#00060f", cursor: "pointer" }}
                            ></i>

                            <span>{blogdetail.likes_count}</span>
                        </div>
                    </Card.Body>
                </Card>
            </div>


            


        </div>
    )
}

export default BlogDetail