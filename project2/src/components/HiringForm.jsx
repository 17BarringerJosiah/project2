import { useState } from 'react';
import {Button, ButtonGroup, Col, Container, Form, FormGroup, FormText, Input, Label, Row} from "reactstrap";
import {FormSelect} from "react-bootstrap";

function HiringForm() {



    const [selectedStatus, setSelectedStaus] = useState('notMarried');

    return (
        <div className="form-wrapper">
            <Container id="form-container">
                <Form>
                    <h1>🫘 Join our Bean Team 🫛</h1>
                    <fieldset>
                        <legend>Personal Information</legend>
                        <Row>
                            <Col md={6}>
                                <FormGroup>
                                    <Label for="firstName">First Name</Label>
                                    <Input
                                        id="firstName"
                                        name="firstName"
                                        placeholder="First Name"
                                        type="text"
                                        required
                                        min="1"
                                        max="20"
                                    />
                                </FormGroup>
                            </Col>
                            <Col md={6}>
                                <FormGroup>
                                    <Label for="lastName">Last Name</Label>
                                    <Input
                                        id="lastName"
                                        name="lastName"
                                        placeholder="Last Name"
                                        type="text"
                                        min="1"
                                        max="20"
                                    />
                                </FormGroup>
                            </Col>
                        </Row>
                    </fieldset>
                    <fieldset>
                        <legend>Address Details</legend>
                        <FormGroup>
                            <Label for="exampleAddress">Address</Label>
                            <Input
                                id="exampleAddress"
                                name="address"
                                placeholder="1234 Main St"
                                required
                                max="25"
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label for="exampleAddress2">Address 2</Label>
                            <Input
                                id="exampleAddress2"
                                name="address2"
                                placeholder="Apartment, studio, or floor"
                                max="25"
                            />
                        </FormGroup>
                        <Row>
                            <Col md={6}>
                                <FormGroup>
                                    <Label for="exampleCity">City</Label>
                                    <Input id="exampleCity" name="city" required max="29" />
                                </FormGroup>
                            </Col>
                            <Col md={4}>
                                <FormGroup>
                                    <Label for="exampleState">State</Label>
                                    <Input id="exampleState" name="state" type="select" required>
                                        <option value="">--Select--</option>
                                        <option value="TX">TX</option>
                                        <option value="MN">MN</option>
                                        <option value="NY">NY</option>
                                        <option value="VA">VA</option>
                                    </Input>
                                </FormGroup>
                            </Col>
                            <Col md={2}>
                                <FormGroup>
                                    <Label for="age">Age</Label>
                                    <Input
                                        id="age"
                                        name="age"
                                        type="number"
                                        required
                                        defaultValue="21"
                                        min="21"
                                        max="99"
                                    />
                                </FormGroup>
                            </Col>
                        </Row>
                    </fieldset>
                    <fieldset>
                        <legend>Contact Information</legend>
                        <Row>
                            <Col md={6}>
                                <FormGroup>
                                    <Label for="phoneNumber">Phone Number</Label>
                                    <Input
                                        id="phoneNumber"
                                        name="phoneNumber"
                                        placeholder="Example: 111-111-1111"
                                        type="tel"
                                        required
                                    />
                                </FormGroup>
                            </Col>
                            <Col md={6}>
                                <FormGroup>
                                    <Label for="email">Email</Label>
                                    <Input id="email" name="email" type="email" required />
                                </FormGroup>
                            </Col>
                        </Row>
                    </fieldset>
                    <fieldset>
                        <legend>Account Security</legend>
                        <Row>
                            <Col md={12}>
                                <FormGroup>
                                    <Label for="password">Password</Label>
                                    <Input
                                        id="password"
                                        name="password"
                                        type="password"
                                        required
                                        minLength="8"
                                        maxLength="12"
                                        pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,12}"
                                    />
                                    <FormText id="password-requirements">
                                        Password must be 8–12 characters; must include at least one uppercase, one lowercase, one number, and one special symbol.
                                    </FormText>
                                </FormGroup>
                            </Col>
                        </Row>
                    </fieldset>
                    <fieldset>
                        <legend>Marital Status</legend>
                        <Row className="justify-content-center">
                            <Col md="3" className="d-flex flex-column align-items-center">
                                <FormGroup>
                                    <Label
                                        for="marriedButtons"
                                        className="d-flex flex-column align-items-center"
                                    >
                                        Are you married?
                                    </Label>
                                    <ButtonGroup>
                                        <Button
                                            color="btn btn-light"
                                            outline
                                            onClick={() => setSelectedStaus("married")}
                                            active={selectedStatus === "married"}
                                        >
                                            Married
                                        </Button>
                                        <Button
                                            color="btn btn-light"
                                            outline
                                            onClick={() => setSelectedStaus("notMarried")}
                                            active={selectedStatus === "notMarried"}
                                        >
                                            Single
                                        </Button>
                                    </ButtonGroup>
                                </FormGroup>
                            </Col>
                        </Row>
                    </fieldset>
                    <Row className="justify-content-center">
                        <Col md="2" className="d-flex flex-column align-items-center">
                            <Button type="submit">Submit</Button>
                        </Col>
                        <Col md="2" className="d-flex flex-column align-items-center">
                            <Button type="reset">Reset</Button>
                        </Col>
                    </Row>
                </Form>
            </Container>
        </div>
    );
}

export default HiringForm;