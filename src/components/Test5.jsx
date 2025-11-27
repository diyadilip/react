import { Button } from "react-bootstrap";
import axios from "axios";
import { Await } from "react-router-dom";


export default function Test5(){
    async function getData() {
        const response = await axios.get("https://fakestoreapi.com/products");
        console.log(response);
        
    }
    async function postData() {
        const newPdt = {
            title: "Apple iphone 13 Blue",
            price: 130000,
            decription: "Apple iphine 13 Bblue color",
            category: "Electronics",
            image: "https://tse2.mm.bing.net/th/id/OIP.E0AeMUKr9Pp4k1voKJw9QwHaHa?pid=Api&P=0&h=180"
        }
        const response = await axios.post("https://fakestoreapi.com/products", newPdt)
        console.log(response);
        
    }
    async function putData() {
        const editPdt = {
            title: "Apple iphone 13 Blue",
            price: 130000,
            decription: "Apple iphine 13 Bblue color",
            category: "Electronics",
            image: "https://tse2.mm.bing.net/th/id/OIP.E0AeMUKr9Pp4k1voKJw9QwHaHa?pid=Api&P=0&h=180"
        }
       const response = await axios.put("https://fakestoreapi.com/products/1", editPdt)
        console.log(response); 
    }
    async function  delData() {
        
        const response = await axios.delete("https://fakestoreapi.com/products/2")
        console.log(response); 
        
    }
    async function getOneData() {
        
        const response= await axios.get('https://fakestoreapi.com/products/5')
        console.log(response);


        
    }
    return(
        <div>
            <h1>Http/Axios Methods</h1>
            <Button className="bi bi-cloud-arrow-down" onClick={getData}>get data</Button>
            <Button className="bi bi-cloud-plus-down btn-success" onClick={postData}>post</Button>
            <Button className="bi bi-pencil btn-info" onClick={putData}>put</Button>
            <Button className="bi bi-trash btn-danger" onClick={delData}>Delete</Button>
            <Button className="bi bi-cloud-arrow-down" onClick={getOneData}>patch</Button>

        </div>
    );
} 