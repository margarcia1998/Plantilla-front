import {
  Accordion,
  AccordionItem,
  Spinner,
} from "@nextui-org/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faLock, faMobile, faDatabase } from "@fortawesome/free-solid-svg-icons";

const AcordeonUser = ({ usuarios }) => {
  console.log(usuarios);
  if (usuarios === undefined) {
    return <Spinner label="Cargando..." color="primary" />;
  }

  return (
    <Accordion selectionMode="multiple" defaultExpandedKeys={["1"]}>
      <AccordionItem
        aria-label="usuarios"
        key="1"
        title="Información de usuarios"
        className="mt-0 pt-0"
      >
        <div className="flex flex-col justify-between w-full mt-0 pt-0">
          <ul>
            <hr className="mb-3" />
            {usuarios.map((usuario) => (
              <li key={usuario.userName} className="mb-4">
                <div className="grid grid-cols-4 gap-4">
                  <div className="flex items-center">
                    <FontAwesomeIcon
                      icon={faUser}
                      className="text-blue-500 mr-2"
                    />
                    <b>Usuario:&nbsp;</b> {usuario.userName}
                  </div>
                  <div className="flex items-center">
                    <FontAwesomeIcon
                      icon={faLock}
                      className="text-blue-500 mr-2"
                    />
                    <b>Contraseña:&nbsp;</b> {usuario.hbClientePassword}
                  </div>

                  <div className="flex items-center">
                    <FontAwesomeIcon
                      icon={faMobile}
                      className="text-blue-500 mr-2"
                    />
                    <b>Código SMS:&nbsp;</b> 444444
                  </div>

                  <div className="flex items-center">
                    <FontAwesomeIcon
                      icon={faDatabase}
                      className="text-blue-500 mr-2"
                    />
                    <b>BD:&nbsp;</b> {usuario.baseDato}
                  </div>
                </div>
              </li>
            ))}
            <hr className="mt-3" />
          </ul>
        </div>
      </AccordionItem>
    </Accordion>
  );
};

export default AcordeonUser;
