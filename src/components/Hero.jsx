import React, { useEffect, useState } from "react";
import AboutImg from "../assets/about.png";
import ShopImg from "../assets/shop.png";

export default function Hero({ page, height = "450px", text }) {
    const [imgUrl, setImgUrl] = useState("");
    useEffect(() => {
        if (page == "about") {
            setImgUrl(AboutImg);
        }
        if (page == "shop") {
            setImgUrl(ShopImg);
        }
    }, [page]);

    return (
        <div
            style={{
                backgroundImage: `url(${imgUrl})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                width: "100%",
                height: height,
                position: "relative",
            }}
        >
            <p
                style={{
                    position: "absolute",
                    left: "0",
                    right: "0",
                    top: "40%",
                    margin: "0 auto",
                    textAlign: "center",

                    fontSize: "30px",
                }}
            >
                {text}
            </p>
        </div>
    );
}
