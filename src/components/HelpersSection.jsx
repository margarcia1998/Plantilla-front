import React, { useRef, useState } from "react";
import {
    Card,
    CardBody,
    Tabs,
    Tab,
    Accordion,
    AccordionItem,
    Link,
} from "@nextui-org/react";
import { listaHelpers } from "./utilities/helpersUrl";
const HelpersSection = () => {
    const [selected, setSelected] = useState("bi");
    const linkRef = useRef(null);
    return (
        <>
            <div className="flex items-center justify-center py-10">
                <h1 className="text-4xl font-bold">Helpers</h1>
            </div>
            <div
                id="seccion-help"
                className="flex flex-col items-center max-w-screen-lg mx-auto"
            >
                <Tabs
                    selectedKey={selected}
                    onSelectionChange={setSelected}
                    aria-label="Options"
                    fullWidth={false}
                    className="justify-center mt-2"
                >
                    {listaHelpers.map(
                        ({
                            key,
                            nombre,
                            SwaggerDESA,
                            SwaggerTEST,
                            helpAwsTest,
                            helpSwagger,
                        }) => (
                            <Tab
                                key={key}
                                title={nombre}
                                SwaggerDESA={SwaggerDESA}
                                SwaggerTEST={SwaggerTEST}
                                helpAwsTest={helpAwsTest}
                                helpSwagger={helpSwagger}
                            >
                                <Card fullWidth={true}>
                                    <CardBody>
                                        <div className="flex flex-col justify-between w-full">
                                            <div className="flex-1 justify-center">
                                                <div className="flex flex-col justify-between w-full mt-0 pt-0">
                                                    <ul>
                                                        <li
                                                            key={SwaggerDESA}
                                                            className="mb-4"
                                                        >
                                                            <div className="grid grid-cols-24 ">
                                                                <div className="flex items-center">
                                                                    <b>
                                                                        Help
                                                                        DESA:&nbsp;
                                                                    </b>{" "}
                                                                    <Link
                                                                        ref={
                                                                            linkRef
                                                                        }
                                                                        size="md"
                                                                        href={
                                                                            SwaggerDESA
                                                                        }
                                                                        target="_blank"
                                                                        underline="focus"
                                                                    >
                                                                        {
                                                                            SwaggerDESA
                                                                        }
                                                                    </Link>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li
                                                            key={SwaggerTEST}
                                                            className="mb-4"
                                                        >
                                                            <div className="grid grid-cols-24 ">
                                                                <div className="flex items-center">
                                                                    <b>
                                                                        Help
                                                                        TEST:&nbsp;
                                                                    </b>{" "}
                                                                    <Link
                                                                        ref={
                                                                            linkRef
                                                                        }
                                                                        size="md"
                                                                        href={
                                                                            SwaggerTEST
                                                                        }
                                                                        target="_blank"
                                                                        underline="focus"
                                                                    >
                                                                        {
                                                                            SwaggerTEST
                                                                        }
                                                                    </Link>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li
                                                            key={SwaggerTEST}
                                                            className="mb-4"
                                                        >
                                                            <div className="grid grid-cols-24 ">
                                                                <div className="flex items-center">
                                                                    <b>
                                                                        Help AWS
                                                                        TEST:&nbsp;
                                                                    </b>{" "}
                                                                    <Link
                                                                        ref={
                                                                            linkRef
                                                                        }
                                                                        size="md"
                                                                        href={
                                                                            helpAwsTest
                                                                        }
                                                                        target="_blank"
                                                                        underline="focus"
                                                                    >
                                                                        {
                                                                            helpAwsTest
                                                                        }
                                                                    </Link>
                                                                </div>
                                                            </div>
                                                        </li>

                                                        <li
                                                            key={helpSwagger}
                                                            className="mb-4"
                                                        >
                                                            <div className="grid grid-cols-24 ">
                                                                <div className="flex items-center">
                                                                    <b>
                                                                        Help
                                                                        Swagger:&nbsp;
                                                                    </b>{" "}
                                                                    <Link
                                                                        ref={
                                                                            linkRef
                                                                        }
                                                                        size="md"
                                                                        href={
                                                                            helpSwagger
                                                                        }
                                                                        target="_blank"
                                                                        underline="focus"
                                                                    >
                                                                        {
                                                                            helpSwagger
                                                                        }
                                                                    </Link>
                                                                </div>
                                                            </div>
                                                        </li>
                                                    </ul>
                                                </div>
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

export default HelpersSection;
