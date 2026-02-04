import React from 'react'
import { useShop } from '../context/ShopContext'

export default function Sort() {
    const { sortProduct, sortPrice } = useShop();

    return (
        <select
            value={sortPrice}
            onChange={(e) => sortProduct(e.target.value)}
            className='px-4 py-2 rounded border'
        >
            <option value="">Sort By</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="a-z">Name: A-Z</option>
        </select>
    )
}


