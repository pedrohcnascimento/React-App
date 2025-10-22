import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPages from './pages/LoginPages';
import Login from './components/login'
import Cadastro from './components/Cadastro';
import Menu from './components/menu';
import Recuperacao from './components/Recuperacao';
import Dashboard from './pages/Dashboard';
import { AuthProvider } from './context/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LoginPages />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/recuperacao" element={<Recuperacao />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
