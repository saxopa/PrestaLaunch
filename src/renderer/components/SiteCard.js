import React from 'react';
import { FaPlay, FaStop, FaTrash, FaExternalLinkAlt, FaDatabase, FaChevronDown } from 'react-icons/fa';
import './SiteCard.css';

function SiteCard({ site, isExpanded, onExpand, onStart, onStop, onDelete }) {
  const isRunning = site.status === 'running';
  const accessUrl = `http://${site.domain}:${site.port}`;
  const phpMyAdminUrl = `http://localhost:${parseInt(site.port) + 1000}`;

  return (
    <div className={`site-card ${isRunning ? 'running' : 'stopped'}`}>
      <div className="site-header" onClick={onExpand}>
        <div className="site-info">
          <h3>{site.name}</h3>
          <p className="site-domain">{site.domain}</p>
        </div>
        <div className={`status-badge ${isRunning ? 'active' : 'inactive'}`}>
          {isRunning ? 'Actif' : 'Arrêté'}
        </div>
        <FaChevronDown className={`expand-icon ${isExpanded ? 'expanded' : ''}`} />
      </div>

      {isExpanded && (
        <div className="site-details">
          <div className="details-grid">
            <div className="detail-item">
              <label>Version PrestaShop</label>
              <span>{site.prestashopVersion}</span>
            </div>
            <div className="detail-item">
              <label>Version PHP</label>
              <span>{site.phpVersion}</span>
            </div>
            <div className="detail-item">
              <label>MySQL/MariaDB</label>
              <span>{site.mysqlVersion}</span>
            </div>
            <div className="detail-item">
              <label>Port</label>
              <span>{site.port}</span>
            </div>
          </div>

          <div className="site-actions">
            {isRunning ? (
              <>
                <a href={accessUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <FaExternalLinkAlt /> Accéder au site
                </a>
                <a href={phpMyAdminUrl} target="_blank" rel="noopener noreferrer" className="btn btn-info">
                  <FaDatabase /> phpMyAdmin
                </a>
              </>
            ) : null}

            <div className="action-buttons">
              {isRunning ? (
                <button onClick={onStop} className="btn btn-danger">
                  <FaStop /> Arrêter
                </button>
              ) : (
                <button onClick={onStart} className="btn btn-success">
                  <FaPlay /> Démarrer
                </button>
              )}
              <button onClick={onDelete} className="btn btn-delete">
                <FaTrash /> Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SiteCard;
