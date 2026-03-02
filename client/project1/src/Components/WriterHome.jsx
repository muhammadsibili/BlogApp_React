import React, { useEffect, useState } from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import AddBlog from './AddBlog';
import CreateProfile from './CreateProfile';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/esm/Button';
import { listUserBlog } from '../Api/FetchApi';
import { toast } from 'react-toastify';
import { listAllProfile } from '../Api/FetchApi';
import { getUserData } from '../Api/FetchApi';
import { Link } from 'react-router-dom';


function WriterHome() {

    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        "Content-Type": "application/json"

    }




    const [listBlog, setListBlog] = useState([])
    const [profiles, setProfiles] = useState([])
    const [user, setUser] = useState({
        id: "", username: ""
    })

    useEffect(() => {
        listUserBlog(header).then((res) => {
            console.log(res.data);
            setListBlog(res.data)


        }).catch((res) => {
            console.log(res.data);
        })

        listAllProfile(header).then((res) => {
            console.log(res);
            setProfiles(res.data)


        })

        getUserData(header).then((res) => {
            console.log(res.data);
            setUser(res.data)

        })
    }, [])

    const isProfile = profiles.filter((res) => (res.user.id == user.id)).length > 0;
    return (
        <div>
            <div>
                <Navbar bg="primary" className=' p-4' data-bs-theme="dark">
                    <Container>
                        <Navbar.Brand href="#home" className=' text-light'>
                            <i class="fa-solid fa-file-pen fa-xl text-light" style={{ marginRight: '10px' }}></i>
                            Writer Home
                        </Navbar.Brand>
                        {
                            isProfile ? <Link to={`/user/profile/${user.id}`} className='btn btn-primary'>View Profile</Link>
                                : <CreateProfile />

                        }
                        <AddBlog />

                    </Container>
                </Navbar>
            </div>

            <div>


            </div>

            <div className='mt-2 d-flex justify-content-start'>
                <Container className="mt-4 pb-5">
                    <Row className="g-4">
                        {listBlog.length > 0 ? (
                            listBlog.map((blog) => (
                                <Col xs={12} sm={6} md={4} lg={3}>
                                    <Card className="h-100 shadow">
                                        <Card.Img variant="top" src={`http://127.0.0.1:8000${blog.image}`} style={{ height: "250px", objectFit: "cover" }} />

                                        <Card.Body className="d-flex flex-column">
                                            <Card.Title>{blog.title}</Card.Title>
                                            <Card.Text>{blog.caption}</Card.Text>

                                            <Link to={`/post/detail/${blog.id}`} variant="primary" className="btn btn-primary">
                                                View
                                            </Link>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))
                        ) : (
                            <h4 className="text-center">No Blogs for current user</h4>
                        )}
                    </Row>
                </Container>
            </div>




        </div>
    )
}

export default WriterHome