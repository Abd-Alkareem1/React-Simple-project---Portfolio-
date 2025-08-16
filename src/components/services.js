import React from "react";
import Card from "react-bootstrap/Card";

function Services() {
  return (
    <section id="services" className="container-fluid text-center text-light bg-white">
      <div className="container">
        <h1 className="m-5 fw-bold display-1 text-primary">My Services</h1>
        <div className="row">
          
          <div className="col-md-6 mb-4">
            <Card className="h-100 shadow-lg border border-primary">
              <Card.Body>
                <Card.Title className="text-primary fw-bold">Front-end Developer</Card.Title>
                <Card.Text>
                   Developer crafting modern, responsive, and engaging websites.
                </Card.Text>
              </Card.Body>
            </Card>
          </div>

          <div className="col-md-6 mb-4">
            <Card className="h-100 shadow-lg border border-primary">
              <Card.Body>
                <Card.Title className="text-primary fw-bold">Data Analytic</Card.Title>
                <Card.Text>
                  Deliver intelligent reporting and advanced analytics on your data.
                </Card.Text>
              </Card.Body>
            </Card>
          </div>

          <div className="col-md-6 mb-4">
            <Card className="h-100 shadow-lg border border-primary">
              <Card.Body>
                <Card.Title className="text-primary fw-bold">C.V</Card.Title>
                <Card.Text>
                  I build an attractive, amazing, and ATS-compliant CV.
                </Card.Text>
              </Card.Body>
            </Card>
          </div>

          <div className="col-md-6 mb-4">
            <Card className="h-100 shadow-lg border border-primary">
              <Card.Body>
                <Card.Title className="text-primary fw-bold">Microsoft 365</Card.Title>
                <Card.Text>
                  I am proficient in all Microsoft applications (Word, Excel, PowerPoint)
                </Card.Text>
              </Card.Body>
            </Card>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Services;
