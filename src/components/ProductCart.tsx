import React, { Component } from 'react'

interface Product {
  id: number;
  name: string;
  price: string;
  img: string;
}

interface ProductCardProps {
  product: Product;
}

export default class ProductCart extends Component<ProductCardProps> {
  render() {
    const { product} = this.props;
    return (
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "15px",
          textAlign: "center",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          width:"calc(25% - 55px)"
        }}
      >
        <img
          src={product.img}
          alt={product.name}
          style={{
            height: "200px",
            margin: "0 auto",
            objectFit: "contain",
          }}
        />
        <h2 style={{ marginTop: "10px", fontSize: "16px" }}>{product.name}</h2>
        <p style={{ margin: "10px 0", color: "#333" }}>{product.price}</p>
        <button
          style={{
            backgroundColor: "#2563eb",
            color: "white",
            padding: "8px 12px",
            borderRadius: "4px",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            margin: "0 auto",
          }}
        >
          🛒 Thêm vào giỏ hàng
        </button>
      </div>
    );
  }
}
