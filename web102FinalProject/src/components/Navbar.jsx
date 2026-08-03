import './Navbar.css';
import React from 'react';

export default function Navbar({ onNavigate }) {
    return (
        <nav className="navbar">
            <div className="logo" onClick={() => onNavigate('home')}>
                <img src="./img/stack-of-books.jpg" alt="stack of books image" className="nav-icon"/>
            </div>

            <ul className="nav-links">
                <li>
                    <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>
                        Home
                    </a>
                </li>
                <li>
                    <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('bookLog'); }}>
                        Book Log
                    </a>
                </li>
                <li>
                    <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('bookList'); }}>
                        Book List
                    </a>
                </li>
                <li>
                    <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('favorites'); }}>
                         Favorites
                    </a>
                </li>
            </ul>
        </nav>
    );
}