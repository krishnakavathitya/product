"use client"

import { useState } from "react"
import { products } from "../data/products"
import Link from "next/link";

export default function productpage () {

    const [search, setSearch] = useState("")


    const filteredProducts = products.filter((product) =>product.name.toLowerCase().includes(search.toLowerCase()));
    return(
        <div>
            <h1 className="text-3xl font-bold mb-6">Products</h1>
           <input type="text" className="w-full border rounded mb-6 p-2"placeholder="Search products..." value={search} onChange={(e) =>setSearch(e.target.value)}/>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
            {filteredProducts.map((product)=>(
                <div key={product.id} className="bg-white rounded-lg shadow p-4 transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl "> 

                           <div className="w-full h-48 flex items-center justify-center rounded">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-full max-w-full object-contain "
              />
            </div>
                <h2 className="text-xl font-semibold mt-4 text-black">{product.name}</h2>
                <p className="text-gray-600">₹{product.price}</p>
                <Link  href={`/products/${product.id}`} className="inline-block mt-4 text-blue-600 font-medium hover:text-blue-700">
                 View Details →
                </Link>
                </div>
            ))}
           </div>
        </div>
    )
}