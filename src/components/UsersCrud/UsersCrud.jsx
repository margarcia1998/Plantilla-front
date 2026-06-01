import React from "react";
import AcordeonProyectos from "./AcordeonProyectos";

const UsersCrud = () => {
  return (
    <div className="min-h-screen flex flex-col" style={{ paddingTop: '4rem' }}>
  <div style={{ display: "flex", flexDirection: "column", flex: "1" }}>
    <div className="flex items-center justify-center py-5">
      <h1 className="text-2xl">Administrá los usuarios de diferentes proyectos</h1>
    </div>
    <div style={{ flex: 1, background: "#c7cfd3" }} className="py-5">
      <AcordeonProyectos />
    </div>
  </div>
</div>
  );
};

export default UsersCrud;
