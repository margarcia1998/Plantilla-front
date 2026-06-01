import React from 'react';
import {
  Card,
  CardBody,
  Tabs,
  Tab,
} from "@nextui-org/react";
import { useState } from "react";
import { listaProyectosBMB, listTiposBancos, usuariosBMB } from './utilities';
import AcordeonUsersBMB from './AcordeonUsersBMB';

const UserBMBSection = () => {
  const [selected, setSelected] = useState("bi");

    return (
        <>
        <div className="flex items-center justify-center py-10">
    <h1 className="text-4xl font-bold">Usuarios - Nuevo ambiente</h1>
  </div>
  <div
    id="seccion-accesos"
    className="flex flex-col items-center max-w-screen-lg mx-auto"
  >
    <Tabs
      selectedKey={selected}
      onSelectionChange={setSelected}
      aria-label="Options"
      fullWidth={false}
      className="justify-center mt-2"
    >
      {usuariosBMB.map(({ key, nombre, userDesa, userTest }) => (
        <Tab key={key} title={nombre}>
          <Card fullWidth={true}>
            <CardBody>
              <div className="flex flex-col justify-between w-full">
                <div className="flex-1 justify-center p-4">
                  <p className="text-center">Desarrollo</p>
                </div>
                <hr />
                <div className="flex-1 justify-center">
                  <AcordeonUsersBMB users={userDesa} />
                </div>
              </div>
            </CardBody>
          </Card>
        </Tab>
      ))}
    </Tabs>
  </div>

  <div className="flex items-center justify-center py-10">
    <h1 className="text-4xl font-bold">Usuarios - Nuevo ambiente</h1>
  </div>
  <div
    id="seccion-accesos"
    className="flex flex-col items-center max-w-screen-lg mx-auto"
  >
    <Tabs
      selectedKey={selected}
      onSelectionChange={setSelected}
      aria-label="Options"
      fullWidth={false}
      className="justify-center mt-2"
    >
      {usuariosBMB.map(({ key, nombre, userDesa, userTest }) => (
        <Tab key={key} title={nombre}>
          <Card fullWidth={true}>
            <CardBody>        
              <div className="flex flex-col justify-around w-full">               
                <div className="flex-1 justify-center p-4">
                  <p className="text-center">Testing</p>
                </div>
                <hr />
                <div className="flex-1 justify-center">
                  <AcordeonUsersBMB users={userTest} />
                </div>
              </div>
            </CardBody>
          </Card>
        </Tab>
      ))}
    </Tabs>
  </div>
  <div className="p-5" id="seccion-usuarios"></div>
        </>
    );
};

export default UserBMBSection;