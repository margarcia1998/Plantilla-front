import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faPaperclip,
    faUser,
    faListCheck,
    faCircleInfo,
    faMobileScreenButton,
} from "@fortawesome/free-solid-svg-icons";
import {
    Card,
    CardBody,
    Modal,
    Button,
    useDisclosure,
    ModalContent,
    ModalFooter,
    ModalHeader,
    ModalBody,
} from "@nextui-org/react";
import { useState } from "react";

const ServicesSection = ({
    setMostrarrUrlSection,
    setMostrarrUserSection,
    setMostrarUrlBMBSection,
    setMostrarUserBMBSection,
    setMostrarHelpersSection,
    setMostrarMobileTabletSection,
}) => {
    const { isOpen, onOpen, onClose } = useDisclosure();

    const handleOpen = () => {
        onOpen();
    };

    const handleAccessWebClick = () => {
        setMostrarrUrlSection(true);
        setMostrarUrlBMBSection(true);
        setMostrarrUserSection(false);
        setMostrarUserBMBSection(false);
        setMostrarMobileTabletSection(false);
    };

    const handleUsersClick = () => {
        setMostrarrUrlSection(false);
        setMostrarUrlBMBSection(false);
        setMostrarrUserSection(true);
        setMostrarUserBMBSection(true);
        setMostrarMobileTabletSection(false);
    };

    const handleHelperssClick = () => {
        setMostrarrUrlSection(false);
        setMostrarUrlBMBSection(false);
        setMostrarrUserSection(false);
        setMostrarUserBMBSection(false);
        setMostrarHelpersSection(true);
        setMostrarMobileTabletSection(false);
    };

    const handleMobileTabletClick = () => {
        setMostrarrUrlSection(false);
        setMostrarUrlBMBSection(false);
        setMostrarrUserSection(false);
        setMostrarUserBMBSection(false);
        setMostrarHelpersSection(false);
        setMostrarrUrlSection(false);
        setMostrarMobileTabletSection(true);
    };

    return (
        <>
            <>
                <div
                    id="seccion-servicios"
                    className="flex items-center justify-center py-5"
                >
                    <h1 className="text-4xl font-bold">Servicios</h1>
                </div>
                <div className="flex items-center justify-center">
                    <div className="max-w-[900px] gap-2 grid grid-cols-12 grid-rows-2 px-8 pt-10 pb-10">
                        <Card
                            className="col-span-12 sm:col-span-4 h-auto"
                            isPressable
                            onClick={handleAccessWebClick}
                        >
                            <CardBody>
                                <div className=" flex items-center justify-center">
                                    <div className="flex flex-col max-w-md mx-auto p-4">
                                        <div className="flex items-center mb-4">
                                            <FontAwesomeIcon
                                                icon={faPaperclip}
                                                className="text-blue-500 mr-2"
                                            />
                                            <h2 className="text-lg font-bold">
                                                Accesos WEB
                                            </h2>
                                        </div>
                                        <div>
                                            <p>
                                                Encontrá aquí los accesos a las
                                                páginas principales de los
                                                ambientes de desarrollo y
                                                testing
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardBody>
                        </Card>

                        <Card
                            className="col-span-12 sm:col-span-4 h-auto"
                            isPressable
                            onClick={handleUsersClick}
                        >
                            <CardBody>
                                <div className=" flex items-center justify-center">
                                    <div className="flex flex-col max-w-md mx-auto p-4">
                                        <div className="flex items-center mb-4">
                                            <FontAwesomeIcon
                                                icon={faUser}
                                                className="text-blue-500 mr-2"
                                            />
                                            <h2 className="text-lg font-bold">
                                                Usuarios
                                            </h2>
                                        </div>
                                        <div>
                                            <p>
                                                Encontrá aquí un usuario y
                                                contraseña con la configuración
                                                perfecta para agilizar tus
                                                pruebas
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardBody>
                        </Card>

                        <Card
                            className="col-span-12 sm:col-span-4 h-auto"
                            isPressable
                            onClick={handleOpen}
                        >
                            <CardBody>
                                <div className=" flex items-center justify-center">
                                    <div className="flex flex-col max-w-md mx-auto p-4">
                                        <div className="flex items-center mb-4">
                                            <FontAwesomeIcon
                                                icon={faListCheck}
                                                className="text-blue-500 mr-2"
                                            />
                                            <h2 className="text-lg font-bold">
                                                Postman
                                            </h2>
                                        </div>
                                        <div>
                                            <p>
                                                Descargá la última versión de
                                                las colecciones de pruebas de
                                                nuestras API`s
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardBody>
                        </Card>
                        <Card
                            className="col-span-12 sm:col-span-5 h-auto"
                            isPressable
                            onClick={handleHelperssClick}
                        >
                            <CardBody>
                                <div className=" flex items-center justify-center">
                                    <div className="flex flex-col max-w-md mx-auto p-4">
                                        <div className="flex items-center mb-4">
                                            <FontAwesomeIcon
                                                icon={faCircleInfo}
                                                className="text-blue-500 mr-2"
                                            />
                                            <h2 className="text-lg font-bold">
                                                Help
                                            </h2>
                                        </div>
                                        <div>
                                            <p>
                                                Encontrá aquí la lista de Help,
                                                para visualizar las API`s
                                                publicadas en cada ambiente.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardBody>
                        </Card>

                        <Card
                            className="col-span-12 sm:col-span-7 h-auto"
                            isPressable
                            onClick={handleMobileTabletClick}
                        >
                            <CardBody>
                                <div className=" flex items-center justify-center">
                                    <div className="flex flex-col max-w-md mx-auto p-4">
                                        <div className="flex items-center mb-4">
                                            <FontAwesomeIcon
                                                icon={faMobileScreenButton}
                                                className="text-blue-500 mr-2"
                                            />
                                            <h2 className="text-lg font-bold">
                                                Mobile - Tablet
                                            </h2>
                                        </div>
                                        <div>
                                            <p>
                                                Descargá versiones Mobile/Tablet
                                                para Android como iOS
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardBody>
                        </Card>
                    </div>
                </div>

                <Modal
                    backdrop={"blur"}
                    isOpen={isOpen}
                    onClose={onClose}
                    size="1xl"
                >
                    <ModalContent>
                        <ModalHeader>Sección en desarrollo</ModalHeader>
                        <ModalBody>
                            <p>
                                Pronto encontrarás esta sección en nuestro sitio
                            </p>
                        </ModalBody>
                    </ModalContent>
                    <ModalFooter>
                        <Button auto flat color="error" onClick={onClose}>
                            Cerrar
                        </Button>
                    </ModalFooter>
                </Modal>
            </>
        </>
    );
};

export default ServicesSection;
