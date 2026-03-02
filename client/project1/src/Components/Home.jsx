import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <div>
        <Navbar bg="primary" data-bs-theme="dark">
          <Container>
            <Navbar.Brand href="#home">Blog App (React)</Navbar.Brand>
          </Container>
        </Navbar>
      </div>
      <div className='d-flex justify-content-center align-items-center gap-5' style={{height:'500px'}}>
        <div className='p-4 border shadow' style={{width:'300px'}}>
          <Link to={"/reader_home"}  style={{ textDecoration: "none", color: "inherit" }}>
          <h2><i class="fa-solid fa-book-open-reader fa-beat fa-2xl"></i>Reader</h2>
          </Link>
       
        </div>
        <div className='p-4 border shadow'style={{width:'300px'}}>
          <Link to={"/writer_home"}  style={{ textDecoration: "none", color: "inherit" }}>
          <h2>  <i class="fa-solid fa-marker fa-beat fa-2xl"></i>Writer</h2>
          </Link>
        </div>

      </div>






      <div>
        <div className='p-3 w-100 text-center bg-secondary fixed-bottom'>


          <h6>&copy;All Rights Reserved</h6>
        </div>
      </div>
    </div>
  )
}

export default Home