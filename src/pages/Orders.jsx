import React from 'react'
import { useState, useEffect } from 'react';
import api from '../services/api';

const Orders = () => {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [formOrderData, setFormData] = useState({
        customerName: '',
        email: '',
        phone: '',
        totalAmount: ''
    })

    const fetchOrders = async () => {
        setLoading(true) ;
        setError(null);

        try {
            const response = await api.get('/orders');
            setOrders(response.data.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        };
    };

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try{
            await api.post('/orders', formOrderData);

            setFormData({
                firstName: '',
                lastName: '',
                email: '',
            })

            fetchOrders();

        } catch (err) {
            console.eror(err)
        }
    }

    useEffect(() => {
        fetchOrders();
    }, []);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <i className="bi bi-cart-fill text-orange-600"></i>
                    จัดการคำสั่งซื้อ
                </h1>

                <form onSubmit={handleSubmit}>
                    <input type="text" name="customerName" value={formOrderData.customerName} onChange={handleChange} placeholder='Order name ของ You' required />
                    <input type="email" name="email" value={formOrderData.email} onChange={handleChange} placeholder='Email ของ You' required />
                    <input type="text" name="phone" value={formOrderData.phone} onChange={handleChange} placeholder='Phone ของ You' required />
                    <input type="number" name="totalAmount" value={formOrderData.totalAmount} onChange={handleChange} placeholder='TotalAmount ของ You' required />
                    <button type='submit'>Enter</button>
                </form>
                
                {loading && <p>Loading . . .</p>}

                {error && (
                    <p className='text-red-600'>{error}</p>
                )}                

                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <p className="text-gray-700 flex items-center gap-2">
                        <i className="bi bi-info-circle-fill text-orange-600"></i>
                    </p>
                    <p className="text-gray-600 text-sm mt-2 ml-6">
                    {!loading && !error &&(
                        <table className="min-w-full border">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="border px-4 py-2">Customer Name</th>
                                    <th className="border px-4 py-2">Email</th>
                                    <th className="border px-4 py-2">Phone</th>
                                    <th className="border px-4 py-2">Total Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map(orders => (
                                    <tr key={orders.id}>
                                        <td className='border px-4 py-2'>{orders.customerName}</td>
                                        <td className='border px-4 py-2'>{orders.email}</td>
                                        <td className='border px-4 py-2'>{orders.phone}</td>
                                        <td className='border px-4 py-2'>{orders.totalAmount}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )
                    }
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Orders