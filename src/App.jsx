import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import { UsersProvider } from './components/contexts/UsersContext';

// TODO: Importar y registrar aquí las rutas del proyecto

function App() {
  return (
    <UsersProvider>
      <Router>
        <Header />
        <div className='body-font font-poppins'>
          <Routes>
            <Route path="/" element={<Home />} />
            {/* TODO: Agregar rutas del proyecto aquí */}
          </Routes>
        </div>
        <Footer />
      </Router>
    </UsersProvider>
  );
}

export default App;
