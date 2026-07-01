import { useEffect, useState } from "react";
import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Checkout() {

    const navigate = useNavigate();

    const [info, setInfo] = useState([]);
    const [total, setTotal] = useState(0);

    const [area, setArea] = useState("");
    const [city, setCity] = useState("");
    const [district, setDistrict] = useState("");
    const [state, setState] = useState("");
    const [country, setCountry] = useState("");
    const [pincode, setPincode] = useState("");
    const [payment_type, setPayment] = useState("Online");

    function placeOrder(e) {
        e.preventDefault();

        const obj = {
            area,
            city,
            district,
            state,
            country,
            pincode,
            payment_type,
            token: localStorage.getItem("token")
        };

        axios
            .post("https://a2zithub.org/dairy/abi/place_order", obj)
            .then((res) => {
                console.log(res.data);

                if (res.data.status === true) {
                    alert("Order Placed Successfully");
                    navigate("/order_list");
                } else {
                    alert("Order Failed");
                }
            })
            .catch((err) => {
                console.log(err);
            });
    }

    useEffect(() => {

        const obj = {
            token: localStorage.getItem("token")
        };

        axios.post("https://a2zithub.org/dairy/abi/cart_list", obj).then((res) => {

                console.log(res.data);

                setInfo(res.data);

                let sum = 0;

                res.data.forEach((val) => {
                    sum += val.price * val.qty;
                });

                setTotal(sum);
            });

    }, []);

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-gray-100 pt-24 pb-10">

                <h1 className="text-4xl font-bold text-center mb-8">
                    Checkout
                </h1>

                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 px-5">

                    {/* Shipping Address */}

                    <div className="bg-white shadow-lg rounded-xl p-6">

                        <h2 className="text-2xl font-semibold mb-5">
                            Shipping Address
                        </h2>

                        <form onSubmit={placeOrder} className="space-y-4">

                            <input
                                type="text"
                                placeholder="Enter Area"
                                onChange={(e) => setArea(e.target.value)}
                                className="w-full border rounded-md p-3"
                                required
                            />

                            <input
                                type="text"
                                placeholder="Enter City"
                                onChange={(e) => setCity(e.target.value)}
                                className="w-full border rounded-md p-3"
                                required
                            />

                            <input
                                type="text"
                                placeholder="Enter District"
                                onChange={(e) => setDistrict(e.target.value)}
                                className="w-full border rounded-md p-3"
                                required
                            />

                            <input
                                type="text"
                                placeholder="Enter State"
                                onChange={(e) => setState(e.target.value)}
                                className="w-full border rounded-md p-3"
                                required
                            />

                            <input
                                type="text"
                                placeholder="Enter Country"
                                onChange={(e) => setCountry(e.target.value)}
                                className="w-full border rounded-md p-3"
                                required
                            />

                            <input
                                type="number"
                                placeholder="Enter Pincode"
                                onChange={(e) => setPincode(e.target.value)}
                                className="w-full border rounded-md p-3"
                                required
                            />

                            <select
                                onChange={(e) => setPayment(e.target.value)}
                                className="w-full border rounded-md p-3"
                            >
                                <option value="Online">
                                    Online Payment
                                </option>

                                <option value="Offline">
                                    Cash On Delivery
                                </option>
                            </select>

                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition"
                            >
                                Place Order
                            </button>

                        </form>

                    </div>

                    {/* Order Summary */}

                    <div className="bg-white shadow-lg rounded-xl p-6">

                        <h2 className="text-2xl font-semibold mb-5">
                            Order Summary
                        </h2>

                        {info.map((val, index) => (

                            <div
                                key={index}
                                className="flex items-center gap-4 border-b py-4"
                            >

                                <img
                                    src={val.product_img}
                                    alt={val.product_name}
                                    className="w-20 h-20 rounded-lg object-cover"
                                />

                                <div className="flex-1">

                                    <h3 className="font-semibold">
                                        {val.product_name}
                                    </h3>

                                    <p>Qty : {val.qty}</p>

                                    <p className="text-blue-600 font-bold">
                                        ₹{val.price}
                                    </p>

                                </div>

                                <div className="font-bold text-green-600">
                                    ₹{val.price * val.qty}
                                </div>

                            </div>

                        ))}

                        <div className="flex justify-between text-xl font-bold mt-6 border-t pt-4">

                            <span>Total Amount</span>

                            <span className="text-blue-600">
                                ₹{total}
                            </span>

                        </div>

                    </div>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default Checkout;