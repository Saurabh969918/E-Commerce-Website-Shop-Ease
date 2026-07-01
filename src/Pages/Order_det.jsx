import Footer from "../Component/Footer";
import Navbar from "../Component/Navbar";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

function Order_det() {

    const { order_id } = useParams();
    const [order_det, setOrder_det] = useState([]);

    useEffect((e) => {
        e.preventDefault();
        const obj = {
            token: localStorage.getItem("token"),
            order_id: order_id
        };

        axios.post("https://a2zithub.org/dairy/abi/order_det", obj)
            .then((res) => {
                console.log(res.data.order_products);
                setOrder_det(res.data.order_products);
            });

    }, [order_id]);

    return (
        <>
            <Navbar />

            <div className="bg-gray-100 min-h-screen pt-24 pb-10">

                <div className="max-w-7xl mx-auto px-4">

                    <div className="bg-white rounded-2xl shadow-lg p-6">

                        <h1 className="text-4xl font-bold text-center text-blue-600">
                            Order Details
                        </h1>

                        <p className="text-center text-gray-500 mt-2">
                            Order ID : <span className="font-semibold">{order_id}</span>
                        </p>

                        <div className="overflow-x-auto mt-8">

                            <table className="min-w-full border border-gray-200">

                                <thead className="bg-blue-600 text-white">

                                    <tr>
                                        <th className="px-4 py-3">Sr.No</th>
                                        <th className="px-4 py-3">Image</th>
                                        <th className="px-4 py-3">Product</th>
                                        <th className="px-4 py-3">Qty</th>
                                        <th className="px-4 py-3">Order ID</th>
                                        <th className="px-4 py-3">Price</th>
                                        <th className="px-4 py-3">Total</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {order_det.map((val, index) => (

                                        <tr
                                            key={index}
                                            className="border-b hover:bg-gray-100 transition"
                                        >

                                            <td className="text-center py-4">
                                                {index + 1}
                                            </td>

                                            <td className="text-center py-4">
                                                <img
                                                    src={val.product_img}
                                                    alt={val.product_name}
                                                    className="w-24 h-24 rounded-lg object-cover mx-auto border"
                                                />
                                            </td>

                                            <td className="text-center font-semibold">
                                                {val.product_name}
                                            </td>

                                            <td className="text-center">
                                                {val.qty}
                                            </td>

                                            <td className="text-center">
                                                #{val.order_id}
                                            </td>

                                            <td className="text-center text-blue-600 font-semibold">
                                                ₹{val.price}
                                            </td>

                                            <td className="text-center text-green-600 font-bold">
                                                ₹{val.qty * val.price}
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default Order_det;