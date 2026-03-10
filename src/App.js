import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import FavoritesPage from './pages/FavoritesPage';
import UsersPage from './pages/UsersPage';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="app_main">
        <Routes>
          <Route path="/" element={<UsersPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
