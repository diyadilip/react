import { useNavigate } from "react-router-dom";
import {CardBody,CardHeader,CardFooter,Form,FormControl,Button,Container,Card,
} from "react-bootstrap";
import { useState } from "react";

 export default function Addusers() {
  const[users,setUsers] = useState(JSON.parse(localStorage.getItem("users"))||[]);
  const[user,setUser] = useState({
    userName: "",
    userAge: "",
    userPlace: ""
  });
  const navigate = useNavigate();

  function handleSubmit(event){
    event.preventDefault();
    setUsers([...users,user]);
    localStorage.setItem("users",JSON.stringify([...users, user]));
    setUser({
      userName: "",
      userAge: "",
      userPlace:""
    });
  }
  return (
    <>
      <Container>
        <Card>
          <CardHeader className="d-flex align-itmes-center justify=content-between">
            <h1>Enter user details</h1>
            <Button
              className="bi bi-table btn-info"
              onClick={() => navigate("/v")}><sup>{users.length}</sup></Button>
          </CardHeader>
        
          <Form onSubmit={(event)=> handleSubmit(event)}>
            <CardBody>
              <FormControl
                placeholder="Enter your name"
                name="userName"
                type="text"
                value={user.userName}
                className="mb-1"
                onChange={(event) =>setUser({...user,[event.target.name]: event.target.value})} />
              <FormControl
                placeholder="Enter your age"
                name="userAge"
                type="number"
                value={user.userAge}
                className="mb-1"
                onChange={(event) =>setUser({...user,[event.target.name]: Number(event.target.value)})} />
              <FormControl
                placeholder="Enter your place"
                name="userPlace"
                type="text"
                value={user.userPlace}
                className="mb-1"
                onChange={(event) =>setUser({...user,[event.target.name]: event.target.value})} />
            </CardBody>
            <CardFooter>
              <Button type="submit">Add user</Button>
            </CardFooter>
          </Form>
        </Card>
      </Container>
    </>
  );
}
