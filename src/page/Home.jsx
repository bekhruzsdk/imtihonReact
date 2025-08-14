import React from "react";
import { Link } from "react-router-dom";
import Product from "../components/Product";
import { products } from "../data/data";
import Input from "../components/Input";

export default function Home() {
    return (
        <>
            <section>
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
            </section>

            <section>
              <Input pls={'Ismingizni kirit'} />
            </section>
        </>
    );
}
