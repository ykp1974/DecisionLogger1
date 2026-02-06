import React from 'react';
import AppRoutes from './routes';
import './App.css'; // Keep App.css for general styling if needed

const App: React.FC = () => {
  return (
    <div className="App">
      <header className="App-header">
        <h1>投資意思決定ログ</h1>
      </header>
      <main>
        <AppRoutes />
      </main>
    </div>
  );
};

export default App;
