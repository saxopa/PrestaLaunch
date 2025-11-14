import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useRecoilState } from 'recoil';
import Navigation from './renderer/components/Navigation';
import Dashboard from './renderer/pages/Dashboard';
import CreateSite from './renderer/pages/CreateSite';
import DockerCheck from './renderer/components/DockerCheck';
import { sitesAtom } from './renderer/atoms/sites';
import './App.css';

function App() {
  const [sites, setSites] = useRecoilState(sitesAtom);
  const [dockerReady, setDockerReady] = React.useState(false);
  const [checkingDocker, setCheckingDocker] = React.useState(true);

  const loadSites = React.useCallback(async () => {
    try {
      if (window.electronAPI && window.electronAPI.getSites) {
        const result = await window.electronAPI.getSites();
        if (result.success && result.data) {
          setSites(result.data);
        }
      }
    } catch (error) {
      console.error('Error loading sites:', error);
    }
  }, [setSites]);

  useEffect(() => {
    // Check Docker availability at startup
    const checkDocker = async () => {
      try {
        if (window.electronAPI && window.electronAPI.checkDocker) {
          const result = await window.electronAPI.checkDocker();
          setDockerReady(result.running);
        } else {
          // En développement, on simule une vérification
          setDockerReady(true);
        }
      } catch (error) {
        console.error('Error checking Docker:', error);
        setDockerReady(false);
      } finally {
        setCheckingDocker(false);
      }
    };

    checkDocker();
    loadSites();
  }, [loadSites]);

  if (checkingDocker) {
    return (
      <div className="app-loading">
        <p>Vérification de Docker...</p>
      </div>
    );
  }

  if (!dockerReady) {
    return <DockerCheck />;
  }

  return (
    <Router>
      <div className="app-container">
        <Navigation />
        <div className="app-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create" element={<CreateSite />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
