import React from 'react'
import { useState, useEffect } from 'react';
import api from '../services/api';

const Products = () => {
        const [products, setProducts] = useState([])
        const [loading, setLoading] = useState(false);
        const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
        category: '',
        imageUrl: ''
    })

    const fetchProducts = async () => {
        setLoading(true) ;
        setError(null);

        try {
            const response = await api.get('/products');
            setProducts(response.data.data);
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
            await api.post('/products', formData);

            setFormData({
                name: '',
                description: '',
                price: '',
                stock: '',
                category: '',
                imageUrl: ''
            })

            fetchProducts();

        } catch (err) {
            console.eror(err)
        }
    }

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <i className="bi bi-box-seam-fill text-green-600"></i>
                    จัดการข้อมูลสินค้า
                </h1>

                <form onSubmit={handleSubmit}>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder='Product ของ You' required />
                    <input type="text" name="description" value={formData.description} onChange={handleChange} placeholder='Description ของ You' required />
                    <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder='Price ของ You' required />
                    <input type="number" name="stock" value={formData.stock} onChange={handleChange} placeholder='Stock ของ You' required />
                    <input type="text" name="category" value={formData.category} onChange={handleChange} placeholder='category ของ You' required />
                    <input type="img" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder='ImageUrl ของ You' required />
                    
                    <button type='submit'>Enter</button>
                </form>

                {loading && <p>Loading . . .</p>}

                {error && (
                    <p className='text-red-600'>{error}</p>
                )} 

                    <p className="text-gray-700 flex items-center gap-2">
                    </p>
                    <p className="text-gray-600 text-sm mt-2 ml-6"></p>
                    {!loading && !error &&(
                        <table className="min-w-full border">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="border px-4 py-2">Product name</th>
                                    <th className="border px-4 py-2">Description</th>
                                    <th className="border px-4 py-2">price</th>
                                    <th className="border px-4 py-2">Stork</th>
                                    <th className="border px-4 py-2">Category</th>
                                    <th className="border px-4 py-2">Image</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map(products => (
                                    <tr key={products.id}>
                                        <td className='border px-4 py-2'>{products.name}</td>
                                        <td className='border px-4 py-2'>{products.description}</td>
                                        <td className='border px-4 py-2'>{products.price}</td>
                                        <td className='border px-4 py-2'>{products.stock}</td>
                                        <td className='border px-4 py-2'>{products.category}</td>
                                        <td className='border px-4 py-2'>{products.imageUrl}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )
                    }
            </div>
        </div>
    )
}

export default Products