import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Nextpage from './pages/Nextpage';
import Profile from './pages/Profile';
import Updateinfo from './pages/Updateinfo';
import Changepassword from './pages/Changepassword';
import Showmovie from './pages/Showmovie';
import Addmovie from './pages/Addmovie';
import Editmovie from './pages/Editmovie';

function App() {

  const ProtectedRoute = ({ children }) => {
    const isAuth = localStorage.getItem("token");
    return isAuth ? children : <Navigate to="/" replace />;
  };

  const PublicRoute = ({ children }) => {
    const isAuth = localStorage.getItem("token");
    return !isAuth ? children : <Navigate to="/dashboard" replace />;
  };

  return (
    <div className="App">
      <HashRouter>
        <Routes>
          {/* Login page - redirect if already logged in */}
          <Route path="/" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />

          <Route path="/register" element={<Register />} />

          {/* Protected routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/nextpage" element={<Nextpage />} />
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
          <Route path="/updateinfo" element={
            <ProtectedRoute>
              <Updateinfo />
            </ProtectedRoute>
          } />
          <Route path="/changepassword" element={
            <ProtectedRoute>
              <Changepassword />
            </ProtectedRoute>
          } />
          <Route path="/Showmovie" element={
            <ProtectedRoute>
              <Showmovie />
            </ProtectedRoute>
          } />
          <Route path="/Addmovie" element={
            <ProtectedRoute>
              <Addmovie />
            </ProtectedRoute>
          } />
          <Route path="/Editmovie" element={
            <ProtectedRoute>
              <Editmovie />
            </ProtectedRoute>
          } />
        </Routes>
      </HashRouter>
    </div>
  );
}

export default App;
