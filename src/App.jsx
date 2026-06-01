import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import PrivateRoute from './components/routes/PrivateRoute';
import { AuthProvider } from './components/contexts/AuthContext';
import { UsersProvider } from './components/contexts/UsersContext';

// TODO: Importar y registrar aquí las rutas del proyecto

function App() {
  return (
    <AuthProvider>
      <UsersProvider>
        <Router>
          <Header />
          <div className='body-font font-poppins'>
            <Routes>
              <Route path="/" element={<Home />} />
              {/* TODO: Agregar rutas del proyecto aquí */}
              {/* Ejemplo de ruta protegida:
              <Route path="/admin" element={
                <PrivateRoute>
                  <div>Panel Admin</div>
                </PrivateRoute>
              } /> */}
            </Routes>
          </div>
          <Footer />
        </Router>
      </UsersProvider>
    </AuthProvider>
  );
}

export default App;
