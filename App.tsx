import React, { useState } from 'react';
import Header from './components/Header';
import QuoteEstimator from './components/QuoteEstimator';
import ProfilePage from './components/ProfilePage';
import HistoryPage from './components/HistoryPage';
import { ProfileProvider } from './contexts/ProfileContext';
import { ThemeProvider } from './contexts/ThemeContext';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'estimator' | 'profile' | 'history'>('estimator');

  return (
    <ThemeProvider>
      <ProfileProvider>
        <div className="min-h-screen bg-light-gray font-sans text-brand-gray dark:bg-gray-900 dark:text-gray-300">
          <Header currentView={currentView} setCurrentView={setCurrentView} />
          <main className="p-4 sm:p-6 lg:p-8">
            {currentView === 'estimator' && <QuoteEstimator />}
            {currentView === 'profile' && <ProfilePage />}
            {currentView === 'history' && <HistoryPage setCurrentView={setCurrentView} />}
          </main>
        </div>
      </ProfileProvider>
    </ThemeProvider>
  );
};

export default App;