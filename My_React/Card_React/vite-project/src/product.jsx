import React, { useEffect, useState } from 'react'
import "./App.css";

const Product = () => {
  const [products, setProducts] = useState([]);

  async function fetchProduct(){

    try {
        const request = await fetch("https://fakestoreapi.com/products");
        const response = await request.json();
        console.log(response)
        if(request.ok){
            setProducts(response);
        }
    } catch (error) {
        console.log(error)
    }
  }

  useEffect(() => {
    fetchProduct();
  }, [])

  return (
    <div id='card'>
        {products.map((product, index) => (
            <div id='car' key={index}>
              {product.title}
              {/* {product.category} */}
              {product.price}
              {/* {product.rating} */}

              {/* {product.description} */}
            </div>
        ))}
    </div>
  )
}

export default Product