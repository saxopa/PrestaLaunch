import React from 'react';
import { FaExclamationTriangle } from 'react-icons/fa';
import './DockerCheck.css';

function DockerCheck() {
  return (
    <div className="docker-check">
      <div className="docker-check-content">
        <FaExclamationTriangle className="icon-warning" />
        <h1>Docker non détecté</h1>
        <p>
          PrestaLaunch nécessite Docker pour fonctionner. Veuillez d'abord installer Docker Desktop
          sur votre machine et le lancer avant de continuer.
        </p>
        <div className="docker-links">
          <a href="https://www.docker.com/products/docker-desktop" target="_blank" rel="noopener noreferrer">
            Télécharger Docker Desktop
          </a>
        </div>
      </div>
    </div>
  );
}

export default DockerCheck;
