import React from 'react'
import { Link, NavLink } from "react-router-dom"


const links = [
    { url: '/', name: 'todos' },
    { url: '/users', name: 'users' },
    { url: '/products', name: 'posts' },
]

const Navbar = () => {
    
    
    
  return (
    <>
        <nav className="nav">
            <Link to="/" className="logo">Logo</Link>
            <ul className="list">
                {links.map((link) => (
                   <li key={link.url}>
                        <NavLink to={link.url} className="link">{link.name}</NavLink>
                   </li> 
                ))}
            </ul>
        </nav>
    </>
  )
}

export default Navbar

