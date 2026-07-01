import { useEffect, useState } from "react";
import Footer from "../Component/Footer";
import Navbar from "../Component/Navbar";
import axios from "axios";
import { Link } from "react-router-dom";


function Cart() {

    const [cartinfo, setCartinfo] = useState([]);
    const[subtotal,setSubTotal]=useState(0);

  

    function getData(){
           const obj = {
            "token": localStorage.getItem("token")
        }

        axios.post("https://a2zithub.org/dairy/abi/cart_list", obj).then((res) => {
            console.log("server response", res.data)
            setCartinfo(res.data);

            var sum = 0;
            res.data.map((val,index)=>{
                sum = sum + val.price * val.qty;

           

            })
             setSubTotal(sum);
        })

        const subtotal = cartinfo.reduce((sum, item) => {
    return sum + (parseInt(item.price) * parseInt(item.qty));
}, 0);




    }

    useEffect(()=>{
        getData();
    },[])



    function removeCart(product_econ_cart_id) {

        const obj = {
            "product_econ_cart_id": product_econ_cart_id,
            "token": localStorage.getItem("token")
        }

        axios.post("https://a2zithub.org/dairy/abi/remove_cart_qty", obj).then((res) => {
            console.log("server response", res.data)
            getData()
        })
    }

    function incCart(product_econ_cart_id) {
        const obj = {
            "product_econ_cart_id": product_econ_cart_id,
            "token": localStorage.getItem("token")
        }
        axios.post("https://a2zithub.org/dairy/abi/inc_cart_qty", obj).then((res) => {
            console.log("server response", res.data)
            getData()
        })
    }

    function decCart(product_econ_cart_id) {
        const obj = {
            "product_econ_cart_id": product_econ_cart_id,
            "token": localStorage.getItem("token")
        }
        axios.post("https://a2zithub.org/dairy/abi/dec_cart_qty", obj).then((res) => {
            console.log("server response", res.data)
            getData()
        })
    }

    return (
        <>
            <Navbar />
            <br /><br /><br />
            <h1 className="text-center text-5xl font-bold">Cart List</h1>
            <br /><br />

            <table border="2" className="w-[80%] text-center">
                <thead>
                    <tr >
                        <th>Product</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>QTY</th>
                        <th>Total</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {cartinfo.map((val, index) => (
                        <tr key={index}>
                            <td>
                                <img src={val.product_img}
                                    className="w-26 h-26 mx-auto m-2" />
                            </td>

                            <td>{val.product_name}</td>

                            <td>₹{val.price}</td>

                            <td>
                                <button onClick={() => decCart(val.product_econ_cart_id)} className="border bg-blue-500 text-white px-3 py-1 m-2 rounded">&#45;</button>
                                {val.qty}
                                <button onClick={() => incCart(val.product_econ_cart_id)} className="border bg-blue-500 text-white px-3 py-1 m-2 rounded">&#43;</button>
                            </td>

                            <td>₹{val.price * val.qty}</td>

                            <td>
                                <button onClick={() => removeCart(val.product_econ_cart_id)} className="bg-red-500 text-white px-3 py-1 rounded">
                                    &#10005;
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
          
            {(cartinfo.length == 0 )?<Link to="/products"><div className="text-center flex justify-center"><button className="border mt-5 px-2 py-2 bg-blue-500">Shop Now</button></div></Link>:
    (
        <div className="flex justify-center">

            
            <h1 className="text-center font-bold text-2xl">Total:{subtotal}&#8377;</h1>
          <Link to="/checkout">  <button className="px-1 py-2 border bg-green-500 rounded ml-5 text-1xl text-white">Checkout</button></Link>
            </div>
)}


           

            <Footer />
        </>
    )
}
export default Cart;