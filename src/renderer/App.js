import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { RecoilRoot, useRecoilState } from 'recoil';
import Dashboard from './pages/Dashboard';
import CreateSite from './pages/CreateSite';
import Navigation from './components/Navigation';
import DockerCheck from './components/DockerCheck';
import { sitesAtom } from './atoms/sites';
import './App.css';

function App() {
  const [sites, setSites] = useRecoilState(sitesAtom);
  const [dockerReady, setDockerReady] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkDocker();
    loadSites();
  }, []);

  const checkDocker = async () => {
    try {
      const result = await window.electronAPI.checkDocker();
      setDockerReady(result.running);
    } catch (error) {
      console.error('Docker check failed:', error);
      setDockerReady(false);
    }
  };

  const loadSites = async () => {
    try {
      const result = await window.electronAPI.getSites();
      if (result.success) {
        setSites(result.data);
      }
    } catch (error) {
      console.error('Failed to load sites:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Chargement...</div>;
  }

  if (!dockerReady) {
    return <DockerCheck />;
  }

  return (
    <Router>
      <div className="app-container">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard sites={sites} onSitesRefresh={loadSites} />} />
            <Route path="/create" element={<CreateSite onSiteCreated={loadSites} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
