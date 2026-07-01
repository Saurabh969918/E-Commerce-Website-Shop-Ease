import { useEffect, useState } from "react";
import Footer from "../Component/Footer";
import Navbar from "../Component/Navbar";
import axios from "axios";
import { RiEyeLine } from "react-icons/ri";
import { Link } from "react-router-dom";

function Order_list() {

    const [orderinfo, setOrderinfo] = useState([]);

    useEffect(() => {

        const obj = {
            "token": localStorage.getItem("token")
        };

        axios.post("https://a2zithub.org/dairy/abi/order_list", obj) .then((res) => {
            console.log(res.data.order_det)
              setOrderinfo(res.data.order_det)

            })
           
    }, []);

    return (
        <>
            <Navbar />

            <div className="mt-24 mb-10 px-5">

                <h1 className="text-3xl font-bold text-center mb-6">
                    My Orders
                </h1>

                <div className="overflow-x-auto">

                    <table className="w-full border border-gray-300 text-center">

                        <thead className="bg-blue-500 text-white">
                            <tr>
                                <th className="border p-3">Sr.No</th>
                                <th className="border p-3">Date</th>
                                <th className="border p-3">Payment</th>
                                <th className="border p-3">Amount</th>
                                <th className="border p-3">Address</th>
                                <th className="border p-3">Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {orderinfo.length > 0 ? (

                                orderinfo.map((val, index) => (

                                    <tr className="hover:bg-gray-100">

                                        <td className="border p-3"> {index } </td>

                                        <td className="border p-3">{val.entry_date} </td>

                                        <td className="border p-3"> {val.payment_type}</td>

                                        <td className="border p-3">  {val.ttl_amount} </td>

                                        <td className="border p-3"> {val.area}, {val.city}, {val.state} </td>

                                        <td className="border p-3">

                                            <Link to={`/order_det/${val.product_order_id}`}>

                                                <button className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600">
                                                    <RiEyeLine />
                                                </button>

                                            </Link>

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="6" className="p-5 text-red-500">
                                        No Orders Found
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default Order_list;