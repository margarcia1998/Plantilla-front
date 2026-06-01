import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import PrivateRoute from './components/routes/PrivateRoute';
import { AuthProvider } from './components/contexts/AuthContext'; 
import { UsersProvider } from './components/contexts/UsersContext';
import UsersCrud from './components/UsersCrud/UsersCrud';

function App() {
  return (
    <AuthProvider> 
      <UsersProvider>
     
        <Router>
        <Header />  
          <div className='body-font font-poppins'>
           
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/investigacionydesarrollo" element={<Home />} />
              <Route path="/investigacionydesarrollo/users-crud" element={
                   <PrivateRoute>
                <UsersCrud />    
                </PrivateRoute>
              } />
            </Routes>
        
          </div>
          <Footer />     
        </Router>
    
      </UsersProvider>
    </AuthProvider>
  );
}

export default App;