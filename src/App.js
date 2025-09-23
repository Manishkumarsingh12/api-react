  import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import { HashRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Nextpage from './pages/Nextpage';
import Profile from './pages/Profile';
import Updateinfo from './pages/Updateinfo';
import Changepassword from './pages/Changepassword';
import Showmovie from './pages/Showmovie';
import Addmovie from './pages/Addmovie';
import Editmovie from './pages/Editmovie';


function App() {

    const ProtectedRoute = ({ children }) => {
    const isAuth = localStorage.getItem("token"); // check login status
    return isAuth ? children : <Navigate to="/" replace />; // redirect to login if not auth
  };

  return (
    <div className="App">
      
       <HashRouter>
      <nav>
        <Link to="/"></Link> 
        <Link to="/register"></Link> 
        <Link to="/register"></Link> 
         <Link to="/dashboard"></Link> 
        <Link to="/nextpage"></Link> 
        <Link to="/profile"></Link> 
        <Link to="/updateinfo"></Link> 
        <Link to="/Changepassword"></Link> 
        <Link to="/addmovie"></Link> 
        <Link to="/Showmovie"></Link>
        <Link to="/Editmovie"></Link>
      </nav>

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* <Route path="/dashboard" element={<Dashboard />} /> */}
         <Route  path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
        <Route path="/nextpage" element={<Nextpage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/updateinfo" element={<Updateinfo />} />
        <Route path="/changepassword" element={<Changepassword />} />
        <Route path="/Showmovie" element={<Showmovie />} />
        <Route path="/Addmovie" element={<Addmovie />} />
         <Route path="/Editmovie" element={<Editmovie />} />
      </Routes>
    </HashRouter>
    </div>
  );
}

export default App;

