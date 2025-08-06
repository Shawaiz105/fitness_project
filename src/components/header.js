import React from "react";
import { Link } from "react-router-dom";


function Header()
{
    return(
        <div>
    <div class="container-fluid p-0 nav-bar">
    <nav class="navbar navbar-expand-lg navbar-dark  py-3">
        <a href="/" class="navbar-brand">
            <h1 class="m-0 display-4 font-weight-bold text-uppercase text-white">Gymnast</h1>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse justify-content-between" id="navbarCollapse">
            <div class="navbar-nav ml-auto p-4 bg-secondary">
                <a href="/" class="nav-item nav-link text-white">Home</a>
                <a href="/about" class="nav-item nav-link text-white">About Us</a>
                <a href="/class" class="nav-item nav-link text-white">Classes</a>
                <a href="/blog" class="nav-item nav-link text-white">Blog</a>
                <a href="/membership" class="nav-item nav-link text-white">Membership</a>
                <a href="/contact" class="nav-item nav-link text-white">Contact</a>
                <a href="/signup" class="nav-item nav-link text-white">Signup</a>
                <a href="/login" class="nav-item nav-link text-white">Login</a>
            </div>
        </div>
    </nav>
</div>

    
        </div>
    )
}

export default Header;