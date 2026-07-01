import { useEffect, useState } from "react";
import Footer from "../Component/Footer";
import Navbar from "../Component/Navbar";
import { useParams,useNavigate } from "react-router-dom";
import axios from "axios";



function Product_det() {
    const navigate=useNavigate()

    const { product_id } = useParams();
    const [product_info, setProduct_info] = useState({})

    useEffect(() => {

        const obj = {
            "product_id": product_id,
            "token": localStorage.getItem("token")
        }

        axios.post("https://a2zithub.org/dairy/abi/product_by_id", obj).then((res) => {

            setProduct_info(res.data)
            console.log("server response", res.data)
        })
    }, [])

    function addTocart() {
        const obj = {
            "product_id": product_id,
            "token": localStorage.getItem("token")
        }

        axios.post("https://a2zithub.org/dairy/abi/addtocart", obj).then((res) => {

            console.log("server response", res.data)

            window.location.reload();
        })

    }

    function click(){
        navigate("/cart")
    }


    return (
        <>
            <Navbar />
            <br /><br /><br /><br />
            <h1 className="text-center font-bold text-5xl">Product Details</h1>

            <div className="container mx-auto px-6 py-6 flex justify-center">
                <div className="grid grid-cols-1 md:grid-cols-2  items-center">

                    <img src={product_info.product_img}
                        alt="Product"
                        className="w-100 h-100 object-cover rounded-2xl shadow-lg" />

                    <div>
                        <h1 className="text-4xl font-bold mb-4">
                            {product_info.product_name}
                        </h1>

                        <p className="text-gray-600 mb-4">
                            Product details (or product information) are the specific data points...
                        </p>

                        <h2 className="text-3xl font-bold text-green-600 mb-5">
                            ₹{product_info.price}
                        </h2>

                        {product_info.cart == "No" ? (<button onClick={addTocart} className="bg-blue   e-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">Add To Cart</button>) : ("")}
                        {product_info.cart == "Yes" ? (<button className="bg-green-600 hover:bg-green-700  text-white px-6 py-3 rounded-lg" onDoubleClick={click} > Already Added To Cart</button>) : ("")}

                    </div>

                </div>
            </div>
            <Footer />
        </>
    )
}

export default Product_det;