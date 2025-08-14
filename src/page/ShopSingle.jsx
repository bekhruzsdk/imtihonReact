import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/data";
import Product from "../components/Product";

export default function ShopSingle() {
    const { id } = useParams();
    const [singleData, setSingData] = useState({});
    useEffect(() => {
        const data = products.find((i) => i.id == id);
        setSingData(data);
    }, [id]);

    return (
        <div>
            <Product
                name={singleData?.name}
                category={singleData.category}
                price={singleData.price}
            />

            <div style={{ display: "flex", marginTop: "100px", gap: "10px", flexWrap: "wrap" }}>
                {products.slice(0, 4).map((item) => {
                    return (
                        <Product
                            name={item.name}
                            category={item.category}
                            price={item.price}
                        />
                    );
                })}
            </div>
        </div>
    );
}
