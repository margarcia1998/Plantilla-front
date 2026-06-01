import React, { useContext, useEffect } from 'react';
import {
  Card,
  CardBody,
  Tabs,
  Tab,
} from "@nextui-org/react";
import { useState } from "react";
import { listTiposBancos } from './utilities';
import AcordeonUser from './AcordeonUsers';

const UserSection = ({proyectos}) => {
   const [selected, setSelected] = useState("bi");

    return (
      <>
      <div className="flex items-center justify-center py-5">
        <h1 className="text-4xl font-bold">Usuarios</h1>
      </div>
      <div id="seccion-accesos" className="flex flex-col items-center max-w-screen-lg mx-auto">
        <Tabs
          selectedKey={selected}
          onSelectionChange={setSelected}
          aria-label="Options"
          fullWidth={false}
          className="justify-center mt-2"
        >
          {proyectos.map((proyecto) => (
            <Tab key={proyecto.nombre} title={proyecto.nombre}>
              <Card fullWidth={true}>
                <CardBody>
                  <div className="flex flex-col justify-between w-full">
                    <div className="flex-1 justify-center">
                      <AcordeonUser usuarios={proyecto.usuarios} />
                    </div>
                  </div>            
                </CardBody>
              </Card>
            </Tab>
          ))}
        </Tabs>
      </div>
    </>
    );
};

export default UserSection;