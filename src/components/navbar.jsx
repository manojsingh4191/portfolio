import React from "react";

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-container glass">
                <div className="navbar-logo">
                    <img
                        className="navbar-logo_img"
                        src="\src\assets\logo.png"
                        alt="Young programmer with glasses wearing a dark hoodie, sitting at a desk with a computer monitor displaying code. A beverage cup sits nearby. Bright blue background with code elements."
                    />
                </div>
                <ul className="nav-menu">
                    <li className="nav-item">
                        <a href="#home" className="nav-link">
                            Home
                        </a>
                    </li>
                    <li className="nav-item">
                        <a href="#about" className="nav-link">
                            About
                        </a>
                    </li>
                    <li className="nav-item">
                        <a href="#projects" className="nav-link">
                            Projects
                        </a>
                    </li>
                    <li className="nav-item">
                        <a href="#contact" className="nav-link">
                            Contact
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
