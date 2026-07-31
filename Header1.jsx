import React from 'react';
import { NavLink } from 'react-router-dom';
function Header1  ()  {
    return (
        <div>
           <nav>
            <NavLink to="/header">Header</NavLink>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            
            </nav> 
        </div>
    );
}

export default Header1
