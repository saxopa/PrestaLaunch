import React, { useState } from 'react';
import { useRecoilState } from 'recoil';
import SiteCard from '../components/SiteCard';
import { sitesAtom } from '../atoms/sites';
import './Dashboard.css';

function Dashboard() {
  const [sites, setSites] = useRecoilState(sitesAtom);
  const [expandedSite, setExpandedSite] = useState(null);

  const handleAction = async (action, siteId) => {
    try {
      switch (action) {
        case 'start':
          await window.electronAPI.startSite(siteId);
          break;
        case 'stop':
          await window.electronAPI.stopSite(siteId);
          break;
        case 'delete':
          if (window.confirm('Êtes-vous sûr de vouloir supprimer ce site ?')) {
            await window.electronAPI.deleteSite(siteId);
          }
          break;
        default:
          break;
      }
      // Recharger les sites après l'action
      if (window.electronAPI && window.electronAPI.getSites) {
        const result = await window.electronAPI.getSites();
        if (result.success && result.data) {
          setSites(result.data);
        }
      }
    } catch (error) {
      console.error(`Failed to ${action} site:`, error);
    }
  };

  if (!sites || sites.length === 0) {
    return (
      <div className="dashboard">
        <div className="empty-state">
          <h2>Aucun site créé</h2>
          <p>Commencez par créer votre premier site PrestaShop</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <div className="sites-grid">
        {sites.map(site => (
          <SiteCard
            key={site.id}
            site={site}
            isExpanded={expandedSite === site.id}
            onExpand={() => setExpandedSite(expandedSite === site.id ? null : site.id)}
            onStart={() => handleAction('start', site.id)}
            onStop={() => handleAction('stop', site.id)}
            onDelete={() => handleAction('delete', site.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
