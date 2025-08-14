import React from "react";

export default function Product({ name, price, category }) {
    return (
        <div style={{border: "1px solid #000", width: "250px", padding: "8px"}}>
            <h2>{name}</h2>
            <ins>{price}</ins>
            <p>{category}</p>
        </div>
    );
}
