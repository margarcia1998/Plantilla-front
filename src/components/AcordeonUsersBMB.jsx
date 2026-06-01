import {Accordion, AccordionItem, Avatar,Link,Snippet} from "@nextui-org/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faLock, faMobile } from "@fortawesome/free-solid-svg-icons";

const AcordeonUsersBMB = ({users}) => {
 
    return (
      <Accordion selectionMode="multiple" defaultExpandedKeys={["1", "2", "3"]}>
      {users.map(({ id, user, password, smscode }) => (
        <AccordionItem
          key={id}
          aria-label={user}
          title="Usuario, contraseña y códigos"
          className="mt-0 pt-0"
        >
          <div className="flex flex-col justify-between w-full mt-0 pt-0">
            <ul>
              <li className="mb-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex items-center">
                    <FontAwesomeIcon
                      icon={faUser}
                      className="text-blue-500 mr-2"
                    />
                    <b>Usuario:&nbsp;</b> {user}
                  </div>
                  <div className="flex items-center">
                    <FontAwesomeIcon
                      icon={faLock}
                      className="text-blue-500 mr-2"
                    />
                    <b>Contraseña:&nbsp;</b> {password}
                  </div>
                  <div className="flex items-center">
                    <FontAwesomeIcon
                      icon={faMobile}
                      className="text-blue-500 mr-2"
                    />
                    <b>Código SMS:&nbsp;</b> {smscode}
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </AccordionItem>
      ))}
    </Accordion>
    
    );
};
export default AcordeonUsersBMB;