import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

function Project() {
  return (
    <section id="project" className="container-fluid text-center bg-dark text-light">
      <div className="container">
        <h1 className="m-5 fw-bold display-1">My Projects</h1>
        <div className="row">
          <div className="col-md-4 mb-4">
            <Card className="h-100 shadow-lg">
              <Card.Body>
                <Card.Title>JOB OFFERS</Card.Title>
                <Card.Text>
                 An integrated website that helps job seekers find the right job for their experience on the website for business owners looking for employees.
                </Card.Text>
                <Button variant="primary" href="https://github.com/Abd-Alkareem1?tab=repositories">View</Button>
              </Card.Body>
            </Card>
          </div>

          <div className="col-md-4 mb-4">
            <Card className="h-100 shadow-lg">
              <Card.Body>
                <Card.Title>Portfolio</Card.Title>
                <Card.Text>
                  A page containing my information using html and css
                </Card.Text>
                <Button variant="primary" href="https://github.com/Abd-Alkareem1/Capstone-Project-Create-portfolio">View</Button>
              </Card.Body>
            </Card>
          </div>

          <div className="col-md-4 mb-4">
            <Card className="h-100 shadow-lg">
              <Card.Body>
                <Card.Title>Form HTML</Card.Title>
                <Card.Text>
                  Design a communication form using HTML
                </Card.Text>
                <Button variant="primary" href="https://github.com/Abd-Alkareem1/Creat-Form_HTML">View</Button>
              </Card.Body>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Project;
