import React, { useEffect, useState } from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { listAllBlog } from '../Api/FetchApi';
import { Link } from 'react-router-dom';


function ReaderHome() {

    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        "Content-type": "application/json"
    }



    const [allblogs, setAllBlogs] = useState([])

    useEffect(() => {
        listAllBlog(header).then((res) => {
            console.log(res.data);
            setAllBlogs(res.data)

        })
    }, [])


    return (
        <div>
            <div>
                <Navbar bg="primary" data-bs-theme="dark">
                    <Container>
                        <Navbar.Brand href="#home">
                            <i class="fa-solid fa-book-open fa-xl"></i>
                            Reader Home
                        </Navbar.Brand>
                        <Link to={"/profile/list"} className='btn btn-outline-info'>Writers</Link>

                    </Container>
                </Navbar>
            </div>

            <div className='mt-2 d-flex justify-content-start'>
                <Container className="mt-4">
                    <Row className="g-4">
                        {allblogs.length > 0 ? (
                            allblogs.map((blog) => (
                                <Col xs={12} sm={6} md={4} lg={3}>
                                    <Card className="h-100 shadow">
                                        <Card.Img variant="top" src={blog.image} style={{ height: "250px", objectFit: "cover" }}/>
                                        <Card.Body className="d-flex flex-column">
                                            <Card.Title>{blog.title}</Card.Title>

                                            <Link to={`/blog/${blog.id}`}className="btn btn-primary mt-auto">
                                                Read
                                            </Link>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))
                        ) : (
                            <h4>No Blogs</h4>
                        )}
                    </Row>
                </Container>

            </div>




          
        </div>


    )
}

export default ReaderHome