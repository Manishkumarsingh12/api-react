  import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Nextpage from './pages/Nextpage';
import Profile from './pages/Profile';
import Updateinfo from './pages/Updateinfo';
import Changepassword from './pages/Changepassword';
import Showmovie from './pages/Showmovie';
import Addmovie from './pages/Addmovie';
import Editmovie from './pages/Editmovie';


function App() {
  return (
    <div className="App">
      
       <BrowserRouter>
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
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/nextpage" element={<Nextpage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/updateinfo" element={<Updateinfo />} />
        <Route path="/changepassword" element={<Changepassword />} />
        <Route path="/Showmovie" element={<Showmovie />} />
        <Route path="/Addmovie" element={<Addmovie />} />
         <Route path="/Editmovie" element={<Editmovie />} />
      </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;
