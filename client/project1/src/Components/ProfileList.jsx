import React, { useEffect, useState } from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { listAllProfile } from '../Api/FetchApi';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { addFollower } from '../Api/FetchApi';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

function ProfileList() {

    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        "Content-Type": "application/json"

    }

    const [profiles, setProfiles] = useState([])

    useEffect(() => {
        listAllProfile(header).then((res) => {
            console.log(res.data);
            setProfiles(res.data)


        }).catch((res) => {
            console.log(res.data);

        })
    }, [])

    // const follow=(id)=>{
    //     addFollower(id,header).then((res)=>{
    //         console.log(res.data);
    //         toast("Followed the profile")

    //     }).catch((res)=>{
    //         console.log(res.data);

    //         toast("Invalid")
    //     })

    // }




    return (
        <div>
            <div>
                <Navbar bg="primary" data-bs-theme="dark">
                    <Container>
                        <Navbar.Brand href="#home">Blog App (React)</Navbar.Brand>
                    </Container>
                </Navbar>
            </div>

            <div className='mt-2 d-flex justify-content-start'>
                <Container className="mt-4">
                    <Row className="g-4">
                        {profiles.length > 0 ? (
                            profiles.map((res) => (
                                <Col xs={12} sm={6} md={4} lg={3}>
                                    <Card className="h-100 shadow">
                                        <Card.Img variant="top" src={res.profile_pic} style={{ height: "250px", objectFit: "cover" }} />
                                        <Card.Body className="d-flex flex-column">
                                            <Card.Title>{res.user.username}</Card.Title>
                                            <Card.Text>
                                                {res.bio}
                                            </Card.Text>

                                            <Link to={`/profile/detail/${res.id}`}>
                                                <button className="btn btn-success">View</button>
                                            </Link>

                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))
                        ) : (
                            <h4>No More Profiles</h4>
                        )}
                    </Row>
                </Container>

            </div>




        </div>
    )
}

export default ProfileList