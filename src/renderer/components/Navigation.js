import React from 'react';
import { Link } from 'react-router-dom';
import { FaPlus, FaHome } from 'react-icons/fa';
import './Navigation.css';

function Navigation() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>PrestaLaunch</h1>
      </div>
      <ul className="navbar-menu">
        <li>
          <Link to="/">
            <FaHome /> Dashboard
          </Link>
        </li>
        <li>
          <Link to="/create">
            <FaPlus /> Créer un site
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
