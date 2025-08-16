import React from "react";
import Card from "react-bootstrap/Card";

function Testimonials() {
    return(
        <section id="testimonials" className="container-fluid text-center text-light bg-white">
          <div className="container">
            <h1 className="m-5 fw-bold display-1 text-primary text-center">Testimonials</h1>
            <div className="row">
              <div className="col-md-4 mb-4">
                <Card className="h-100 shadow-lg border border-primary">
                  <Card.Body>
                    <Card.Title>Anas Mohammad</Card.Title>
                    <Card.Subtitle className="mb-3 text-muted">Marketing Manager</Card.Subtitle>
                    <Card.Text>Great service and fast turnaround, highly recommend!</Card.Text>
                    <div className="text-warning">⭐⭐⭐⭐⭐</div>
                  </Card.Body>
                </Card>
              </div>
              <div className="col-md-4 mb-4">
                <Card className="h-100 shadow-lg border border-primary">
                  <Card.Body>
                    <Card.Title>Omar Ali</Card.Title>
                    <Card.Subtitle className="mb-3 text-muted">Web Developer</Card.Subtitle>
                    <Card.Text>The website design was very professional, and the support team was helpful.</Card.Text>
                    <div className="text-warning">⭐⭐⭐⭐⭐</div>
                  </Card.Body>
                </Card>
              </div>
              <div className="col-md-4 mb-4">
                <Card className="h-100 shadow-lg border border-primary">
                  <Card.Body>
                    <Card.Title>Abd Alkareem</Card.Title>
                    <Card.Subtitle className="mb-3 text-muted">Company owner</Card.Subtitle>
                    <Card.Text>Excellent experience, the quality of work was above my expectations.</Card.Text>
                    <div className="text-warning">⭐⭐⭐⭐⭐</div>
                  </Card.Body>
                </Card>
              </div>

            </div>
        </div>
        </section>
    );
}
export default Testimonials;