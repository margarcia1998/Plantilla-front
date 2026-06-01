import { Card, CardBody, Tabs, Tab } from "@nextui-org/react";
import Acordeon from "./Acordeon";
import { useState } from "react";
import { listTiposBancos } from "./utilities";

const UrlSection = () => {
    // const listDesa = UrlsBanks.filter((banco) => banco.entorno === "desarrollo")

    const [selected, setSelected] = useState("bi");

    return (
        <>
            <div className="flex items-center justify-center py-5">
                <h1 className="text-4xl font-bold">Accesos WEB</h1>
            </div>
            <div
                id="seccion-accesos"
                className="flex flex-col items-center w-full max-w-none mx-auto px-8"
            >
                <Tabs
                    selectedKey={selected}
                    onSelectionChange={setSelected}
                    aria-label="Options"
                    fullWidth={false}
                    className="justify-center mt-2"
                >
                    {listTiposBancos.map(
                        ({
                            key,
                            nombre,
                            listaDesa,
                            listaTest,
                            listaAwsTest,
                            listaAwsCicd,
                        }) => (
                            <Tab
                                key={key}
                                title={nombre}
                                listaDesa={listaDesa}
                                listaTest={listaTest}
                                listaAwsTest={listaAwsTest}
                                listaAwsCicd={listaAwsCicd}
                            >
                                <Card fullWidth={true}>
                                    <CardBody>
                                        <div className="flex flex-row justify-between w-full">
                                            <div className="flex-1 justify-center p-4">
                                                <p className="text-center">
                                                    Desarrollo - Win19
                                                </p>
                                            </div>
                                            <div className=" flex-1 justify-center p-4 ">
                                                <p className="text-center">
                                                    Testing - Win19
                                                </p>
                                            </div>
                                            <div className=" flex-1 justify-center p-4 ">
                                                <p className="text-center">
                                                    Testing - AWS
                                                </p>
                                            </div>
                                            <div className=" flex-1 justify-center p-4 ">
                                                <p className="text-center">
                                                    Testing - AWS - CI/CD
                                                </p>
                                            </div>
                                        </div>
                                        <hr />
                                        <div className="flex flex-row justify-between w-full">
                                            <div className="flex-1 justify-center  ">
                                                <Acordeon
                                                    UrlsBankss={listaDesa}
                                                />
                                            </div>
                                            <div className="flex-1 justify-center">
                                                <Acordeon
                                                    UrlsBankss={listaTest}
                                                />
                                            </div>
                                            <div className="flex-1 justify-center">
                                                <Acordeon
                                                    UrlsBankss={listaAwsTest}
                                                />
                                            </div>
                                            <div className="flex-1 justify-center">
                                                <Acordeon
                                                    UrlsBankss={listaAwsCicd}
                                                />
                                            </div>
                                        </div>
                                    </CardBody>
                                </Card>
                            </Tab>
                        )
                    )}
                </Tabs>
            </div>
        </>
    );
};

export default UrlSection;
