import React from "react";

export default function Input({ label, type = "text", pls, style }) {
    return (
        <label>
            {label}
            <input
                type={type}
                pls={pls}
                style={{
                    ...style,
                    padding: "10px 20px",
                    border: "1px solid #000",
                }}
            />
        </label>
    );
}
