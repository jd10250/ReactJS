'use client';
import { useState, useEffect } from 'react';

export default function Store() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then((res) => res.json())
            .then((data) => setProducts(data));
    }, []);

    return (
        <table className="border-collapse">
            <thead>
            <tr>
                <th className="border p-2">Title</th>
                <th className="border p-2">Image</th>
                <th className="border p-2">Price</th>
            </tr>
            </thead>
            <tbody>
            {products.map((product) => (
                <tr key={product.id}>
                    <td className="border p-2">{product.title}</td>
                    <td className="border p-2">
                        <img src={product.image} alt={product.title} className="h-24" />
                    </td>
                    <td className="border p-2">${product.price}</td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}