
import React, { useState, useEffect } from 'react';
import SceneAnalyzer from './components/SceneAnalyzer';
import Dashboard from './components/Dashboard';
import { VisionIcon, ChartIcon, SunIcon, MoonIcon } from './components/icons';

type View = 'analyzer' | 'dashboard';

const App: React.FC = () => {
  const [view, setView] = useState<View>('analyzer');
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const NavButton = ({ activeView, targetView, children }: { activeView: View, targetView: View, children: React.ReactNode }) => (
    <button
      onClick={() => setView(targetView)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
        activeView === targetView
          ? 'bg-brand-primary text-white shadow-md'
          : 'bg-gray-200 dark:bg-dark-card text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
      }`}
      aria-current={activeView === targetView ? 'page' : undefined}
    >
      {children}
    </button>
  );
  
  const ThemeToggle = () => (
    <button
      onClick={() => setIsDarkMode(!isDarkMode)}
      className="p-2 rounded-full bg-gray-200 dark:bg-dark-card text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDarkMode ? <SunIcon className="w-6 h-6" /> : <MoonIcon className="w-6 h-6" />}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-dark-bg text-gray-900 dark:text-gray-100 font-sans">
      <header className="bg-white dark:bg-dark-card shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold text-brand-primary">
              Sense<span className="font-light text-gray-600 dark:text-gray-300">Able</span>
            </h1>
            <nav className="flex items-center gap-2 sm:gap-4">
              <NavButton activeView={view} targetView="analyzer">
                <VisionIcon className="w-5 h-5" />
                <span className="hidden sm:inline">Analyzer</span>
              </NavButton>
              <NavButton activeView={view} targetView="dashboard">
                <ChartIcon className="w-5 h-5" />
                <span className="hidden sm:inline">Dashboard</span>
              </NavButton>
              <ThemeToggle />
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {view === 'analyzer' && <SceneAnalyzer />}
        {view === 'dashboard' && <Dashboard />}
      </main>
      
      <footer className="text-center p-4 text-gray-500 dark:text-gray-400 text-sm">
        <p>&copy; 2024 SenseAble. A prototype demonstrating AI for accessibility.</p>
      </footer>
    </div>
  );
};

export default App;
