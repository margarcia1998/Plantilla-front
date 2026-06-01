import React from 'react';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center font-poppins px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl font-bold text-foreground mb-4">
          {/* TODO: Reemplazar con el título del proyecto */}
          Bienvenido al Proyecto
        </h1>
        <p className="text-lg text-default-500 mb-8">
          {/* TODO: Reemplazar con la descripción del proyecto */}
          Esta es la página de inicio. Configurá las rutas y componentes según
          las necesidades de tu proyecto.
        </p>
        {/* TODO: Agregar secciones del proyecto aquí */}
      </div>
    </div>
  );
};

export default Home;
