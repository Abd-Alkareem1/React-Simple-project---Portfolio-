import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function Forms() {
  return (
     <Form className='bg-light text-dark border border-primary rounded m-3 p-4 shadow-lg'>
      <Form.Group className="mb-3" controlId="formName">
        <Form.Label className='fw-bold'>Name</Form.Label>
        <Form.Control type="text" placeholder="Enter your name"  className="bg-light text-dark border border-primary rounded shadow-lg" required />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formEmail">
        <Form.Label className='fw-bold'>Email</Form.Label>
        <Form.Control type="email" placeholder="Enter your email" className="bg-light text-dark border border-primary rounded shadow-lg" required />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formSubject">
        <Form.Label className='fw-bold'>Subject</Form.Label>
        <Form.Control type="text" placeholder="Enter subject" className="bg-light text-dark border border-primary rounded shadow-lg" required/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formMessage">
        <Form.Label className='fw-bold'>Message</Form.Label>
        <Form.Control as="textarea" rows={4} placeholder="Type your message here..." className="bg-light text-dark border border-primary rounded shadow-lg" required />
      </Form.Group>
      <Button variant="primary" type="submit" className='fw-bold'>Send Message</Button>
    </Form>
  );
}

export default Forms;