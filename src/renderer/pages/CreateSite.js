import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSpinner } from 'react-icons/fa';
import './CreateSite.css';

function CreateSite({ onSiteCreated }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    siteName: '',
    prestashopVersion: '8.0',
    phpVersion: '8.1',
    mysqlVersion: '8.0',
    domain: 'prestashop.local',
    port: '8080',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const result = await window.electronAPI.createSite(formData);
      if (result.success) {
        setFormData({
          siteName: '',
          prestashopVersion: '8.0',
          phpVersion: '8.1',
          mysqlVersion: '8.0',
          domain: 'prestashop.local',
          port: '8080',
        });
        onSiteCreated();
        navigate('/');
      } else {
        setError(result.error || 'Une erreur est survenue');
      }
    } catch (err) {
      setError(err.message || 'Erreur lors de la création du site');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-site-page">
      <div className="create-site-container">
        <h1>Créer un nouveau site PrestaShop</h1>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="site-form">
          <div className="form-group">
            <label htmlFor="siteName">Nom du site *</label>
            <input
              type="text"
              id="siteName"
              name="siteName"
              value={formData.siteName}
              onChange={handleChange}
              placeholder="Ex: Mon magasin"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="domain">Domaine local *</label>
            <input
              type="text"
              id="domain"
              name="domain"
              value={formData.domain}
              onChange={handleChange}
              placeholder="Ex: monsite.local"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="port">Port personnalisé</label>
              <input
                type="number"
                id="port"
                name="port"
                value={formData.port}
                onChange={handleChange}
                placeholder="8080"
              />
            </div>

            <div className="form-group">
              <label htmlFor="prestashopVersion">Version PrestaShop *</label>
              <select
                id="prestashopVersion"
                name="prestashopVersion"
                value={formData.prestashopVersion}
                onChange={handleChange}
                required
              >
                <option value="1.7">1.7</option>
                <option value="8.0">8.0</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phpVersion">Version PHP *</label>
              <select
                id="phpVersion"
                name="phpVersion"
                value={formData.phpVersion}
                onChange={handleChange}
                required
              >
                <option value="7.4">7.4</option>
                <option value="8.0">8.0</option>
                <option value="8.1">8.1</option>
                <option value="8.2">8.2</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="mysqlVersion">Version MySQL/MariaDB *</label>
              <select
                id="mysqlVersion"
                name="mysqlVersion"
                value={formData.mysqlVersion}
                onChange={handleChange}
                required
              >
                <option value="5.7">MySQL 5.7</option>
                <option value="8.0">MySQL 8.0</option>
                <option value="mariadb-10.5">MariaDB 10.5</option>
                <option value="mariadb-10.6">MariaDB 10.6</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? (
              <>
                <FaSpinner className="spinner" /> Création en cours...
              </>
            ) : (
              'Créer le site'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateSite;
