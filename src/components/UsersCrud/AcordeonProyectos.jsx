import React, { useEffect, useContext, useState } from 'react';
import { Accordion, AccordionItem, Spinner } from "@nextui-org/react";
import TablasUsuariosDesarrollo from "./TablaUsuariosDesarrollo";
import TablasUsuariosTesting from "./TablaUsuariosTesting";
import UsersContext from '../../components/contexts/UsersContext';


const AcordeonProyectos = () => {
    const { state, RecuperarUsuarios } = useContext(UsersContext)
    const [cargarUsuarios, setCargarUsuarios] = useState(false)
    useEffect(() => {
         RecuperarUsuarios(state.CodigoSucursal, state.IdMensaje)
    }, [])

    useEffect(() => {
        if (cargarUsuarios) {
          RecuperarUsuarios(state.CodigoSucursal, state.IdMensaje)
          setCargarUsuarios(false)
        }
      }, [cargarUsuarios]);

      const usuariosPorProyecto = state.usuarios.reduce((acc, usuario) => {
        const { idProyecto, proyectoDesc, baseDato } = usuario;
        if (!acc[idProyecto]) {
            acc[idProyecto] = { nombre: proyectoDesc, baseDato, usuarios: [] };
        }
        acc[idProyecto].usuarios.push(usuario);
        return acc;
    }, {})

  const proyectos = Object.values(usuariosPorProyecto)

    return (
     
         <div className="px-5">
            <Accordion variant="splitted">
                {proyectos.map((proyecto) => (
                    <AccordionItem
                        key={proyecto.nombre}
                        aria-label={`Accordion ${proyecto.nombre}`}
                        title={proyecto.nombre}
                    > 
                    {cargarUsuarios ? (
                            <div className="flex justify-center py-4">
                               <Spinner color="primary" />
                            </div>
                        ) : (
                            <TablasUsuariosDesarrollo usuarios={proyecto.usuarios} setCargarUsuarios={setCargarUsuarios} />
                        )}
                    </AccordionItem>
                ))}
            </Accordion>
        </div>

    )
}

export default AcordeonProyectos
