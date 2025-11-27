import { useState } from "react";
import { Card, CardBody, CardHeader, Table} from "react-bootstrap"

export default function Test4(){

    const [products, setProducts] = useState([]);

    function handleAPICall(){
        fetch("https://fakestoreapi.com/products")
        .then((response) => response.json())
        .then((data)=> setProducts(data));
    }
    return (
        <div>
            <p>API - Application programming Interface</p>
            <button onClick={handleAPICall}>Call API</button>
            <Card>
                <CardHeader>
                    <h1>view products here</h1>
                </CardHeader>
                <CardBody>
                    <Table striped bordered hover responsive>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Image</th>
                                <th>Title</th>
                                <th>Price</th>
                                <th>Description</th>
                                <th>Category</th>
                                <th>Rate</th>
                                <th>Count</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((pdt, id) =>{
                                return (
                                    <tr key={id}>
                                        <td>{id + 1}</td>
                                        <td><img src={pdt.image} alt=""style={{ width: "100px"}} /></td>
                                        <td>{pdt.title}</td>
                                        <td>{pdt.price}</td>
                                        <td>{pdt.description}</td>
                                        <td>{pdt.category}</td>
                                        <td>{pdt.rating.rate}</td>
                                        <td>{pdt.rating.count}</td>
                                        </tr>


                                
                                );
                            })}
                        </tbody>
                    </Table>
                </CardBody>
            </Card>
        </div>
    )
}