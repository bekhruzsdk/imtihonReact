import React from "react";
import Product from "../components/Product";
import { products } from "../data/data";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";

export default function Shop() {
    return (
        <div>
        
            <Hero page={'shop'} text={"Shop"} />
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {products.map((item) => {
                    return (
                        <Link key={item.key} to={`/shop/${item.id}`}>
                            <Product
                                name={item.name}
                                category={item.category}
                                price={item.price}
                            />
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
