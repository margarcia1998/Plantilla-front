import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full py-6 mt-10 border-t border-default-200">
      <div className="max-w-7xl mx-auto px-4 text-center text-sm text-default-500 font-poppins">
        {/* TODO: Reemplazar con el contenido del footer del proyecto */}
        <p>&copy; {new Date().getFullYear()} Censys. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
