
import React from 'react';
import { DashboardProvider } from './context/DashboardContext';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  return (
    <DashboardProvider>
      <div className="min-h-screen bg-gray-100 font-sans">
        <Dashboard />
      </div>
    </DashboardProvider>
  );
};

export default App;
