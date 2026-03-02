import React, { useEffect, useState } from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { profileDetail } from '../Api/FetchApi';
import { useParams } from 'react-router-dom';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/esm/Button';
import { getUserData } from '../Api/FetchApi';
import { addFollower } from '../Api/FetchApi';
import { profileUnfollow } from '../Api/FetchApi';
import { toast } from 'react-toastify';
import { useContext } from 'react';
import { follow } from '../ContextApi';
import { unfollow } from '../ContextApi';

function ProfileDetail() {
    const header = {
        "Authorization": `token ${sessionStorage.getItem("token")}`,
        "Content-Type": "application/json"

    }

    const [profile, setProfile] = useState({
        user: { id: "", username: "", email: "", password: "" }, bio: "", profile_pic: ""

    })


    const [followers, setFollowers] = useState([])

    const { id } = useParams()

    const [user, setUser] = useState({
        id: "", username: ""
    })

    const {followContextData,setFollowContext}=useContext(follow)
    const {unFollowContextData,setUnFollowContext}=useContext(unfollow)

    useEffect(() => {

        getUserData(header).then((res) => {
            console.log(res.data);
            setUser(res.data)

        }).catch((res) => {
            console.log(res.data);


        })
        profileDetail(id, header).then((res) => {
            console.log(res.data);
            setProfile(res.data)
            setFollowers(res.data.followers_list)


        }).catch((res) => {
            console.log(res.data);

        })


    }, [followContextData,unFollowContextData])
    console.log(user);
    console.log(followers);



    const isFollowing = followers.filter((res) => (res.id == user.id)).length > 0;

    const unfollow=()=>{
        profileUnfollow(id,header).then((res)=>{
            console.log(res.data);
            toast("UnFollowed")
            setUnFollowContext(res)
            

        })

    }

    const follow=()=>{
        addFollower(id,header).then((res)=>{
            console.log(res.data);
            toast("Followed")
            setFollowContext(res)
            
            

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


            <div className='mt-2 d-flex justify-content-start'>
                <Container className="mt-4">
                    <Row className="g-4">

                        <Col xs={12} sm={6} md={4} lg={3}>
                            <Card className="h-100 shadow">
                                <Card.Img variant="top" src={profile.profile_pic} style={{ height: "250px", objectFit: "cover" }} />
                                <Card.Body className="d-flex flex-column">
                                    <Card.Title>{profile.user.username}</Card.Title>
                                    <Card.Text>
                                        {profile.bio}
                                    </Card.Text>

                                    {

                                        isFollowing
                                        ?<Button  onClick={unfollow} variant='secondary'>UnFollow</Button>
                                        :<Button onClick={follow} variant='primary'>Follow</Button>

                                    }
                                </Card.Body>
                            </Card>
                        </Col>

                    </Row>
                </Container>

            </div>

        </div>
    )
}

export default ProfileDetail