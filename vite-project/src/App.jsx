import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react'
import Footer from './components/Footer'
import {BrowserRouter as Router,Routes,Route, BrowserRouter} from "react-router-dom"
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects'; 
import UserProfile from './pages/UserProfile';
import NavScrollExample from './components/NavbarComponent';
import Dashboard from './pages/Dashboard';
import Profile from './components/Profile';
import Settings from './components/Settings';

const App = () => {
  return (
    <div>
    {/* <NavScrollExample/>
    <Footer/> */}
    <Router>
      <NavScrollExample/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/Projects' element={<Projects/>}/>
        <Route path='/user/:userId' element={<UserProfile/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/Dashboard' element={<Dashboard/>}>
          <Route path='profile' element={<Profile/>}/>
          <Route path='settings' element={<Settings/>}/>
        </Route>
        <Route path='/admin' element={
         <protectedRoute>
          <AdminDashboard/>
          </protectedRoute> 
        }/>
      </Routes>
      <Footer/>
    </Router>
    </div>
  )
}

export default App