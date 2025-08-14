import React from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
    return (
        <header>
            <h2>Header</h2>

            <nav>
                <NavLink to={"/"}>Home</NavLink>
                <NavLink to={"/about"}>About</NavLink>
                <NavLink to={"/shop"}>Shop</NavLink>
            </nav>
        </header>
    );
}
