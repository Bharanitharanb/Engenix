import React from "react";
import { Navbar, Nav, Container, Carousel } from 'react-bootstrap';
import './Home.css'
import 'bootstrap/dist/css/bootstrap.min.css';


function Home () {
    return (
      <div>
       <Navbar expand='lg' bg='white' fixed='top' variant= 'dark'>
         <Container>
            <Navbar.Brand href='#' style={{color:'black'}}>Engenix</Navbar.Brand> 
            <Navbar.Toggle aria-controls = 'navbar-nav'/>
            <Navbar.Collapse id='navbar-nav'/>
            <Nav className='mx-auto'>
                <Nav.Link href='#home' className="nav-link-hover" style={{color:'#1691d8', fontSize:'1.5em'}}>Home</Nav.Link>
                <Nav.Link href='#about' className="nav-link-hover" style={{color:'#1691d8', fontSize:'1.5em'}}>About</Nav.Link>
                <Nav.Link href='#services' className="nav-link-hover" style={{color:'#1691d8', fontSize:'1.5em'}}>Services</Nav.Link>
                <Nav.Link href='#products' className="nav-link-hover" style={{color:'#1691d8', fontSize:'1.5em'}}>Products</Nav.Link>
                <Nav.Link href='#galary' className="nav-link-hover" style={{color:'#1691d8', fontSize:'1.5em'}}>Galary</Nav.Link> 
                <Nav.Link href='#contact' className="nav-link-hover" style={{color:'#1691d8', fontSize:'1.5em'}}>Contact</Nav.Link>
            </Nav>
         </Container>
       </Navbar>

       <div id= 'home' className="carousel-container">
      <Carousel>
        <Carousel.Item>
          <div className="carousel-slide">
            <img
              className="d-block w-100"
              src="DesignEngineering.jpg"
              alt="Slide 1"
            />
            <div className="carousel-caption">
              <h1>Design Engineering</h1>
              <h3>We have Experience Working in Abroad at Electrical Design</h3>
            </div>
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="carousel-slide">
            <img
              className="d-block w-100"
              src="Motor.png"
              alt="Slide 2"
            />
            <div className="carousel-caption">
              <h1>Motor Winding</h1>
              <h3>Services and Maintanence</h3>
            </div>
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="carousel-slide">
            <img
              className="d-block w-100"
              src="Spares.png"
              alt="Slide 3"
            />
            <div className="carousel-caption">
              <h1>Spares</h1>
              <h3>Valuable Supplies</h3>
            </div>
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="carousel-slide">
            <img
              className="d-block w-100"
              src="Panel.png"
              alt="Slide 4"
            />
            <div className="carousel-caption">
              <h1>Panle Manufacturing</h1>
              <h3>Our Panel has Superior Quality</h3>
            </div>
          </div>
        </Carousel.Item>
      </Carousel>
    </div>
       </div>
    )
}

export default Home;