
import React, { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { MOCK_DATA } from './data/mockData';
import { AppData } from './types';
import { Screen } from './constants';
import Sidebar from './components/layout/Sidebar';
import DashboardScreen from './components/screens/DashboardScreen';
import ScheduleScreen from './components/screens/ScheduleScreen';
import ProgressScreen from './components/screens/ProgressScreen';
import EvaluationScreen from './components/screens/EvaluationScreen';
import DocumentsScreen from './components/screens/DocumentsScreen';
import GitHubScreen from './components/screens/GitHubScreen';

const App: React.FC = () => {
  const [data, setData] = useLocalStorage<AppData>('mindful-mentor-data', MOCK_DATA);
  const [activeScreen, setActiveScreen] = useState<Screen>('dashboard');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'dashboard':
        return <DashboardScreen data={data} />;
      case 'schedule':
        return <ScheduleScreen data={data} setData={setData} />;
      case 'progress':
        return <ProgressScreen data={data} setData={setData} />;
      case 'evaluation':
        return <EvaluationScreen data={data} />;
      case 'documents':
        return <DocumentsScreen data={data} />;
      case 'github':
        return <GitHubScreen data={data} setData={setData} />;
      default:
        return <DashboardScreen data={data} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      <Sidebar activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
      <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
        {renderScreen()}
      </main>
    </div>
  );
};

export default App;
