import { useRef, useEffect, useState } from "react";
import {
    Accordion,
    AccordionItem,
    Avatar,
    Link,
    Snippet,
} from "@nextui-org/react";

const Acordeon = ({ UrlsBankss }) => {
    console.log("url banks: ", UrlsBankss);
    // useEffect(() => {
    // console.log('UrlsBankss props',UrlsBankss);
    // setListUrl(UrlsBankss)
    // },[])
    // const [ListUrl, setListUrl] = useState([])

    const linkRef = useRef(null);
    // const listBank = urls
    return (
        <Accordion isCompact selectionMode="multiple">
            {UrlsBankss?.map(({ id, nombre, url, image, entorno }) => (
                <AccordionItem
                    key={id}
                    aria-label={nombre}
                    startContent={
                        <Avatar
                            size="sm"
                            isBordered
                            color="gray"
                            radius="lg"
                            src={`assets/${image}`}
                        />
                    }
                    // subtitle="4 unread messages"
                    title={nombre}
                >
                    <div className="flex flex-row justify-between w-full">
                        <Snippet
                            codeString={`${url}`}
                            size="sm"
                            tooltipProps={{
                                content: "Copiar enlace",
                            }}
                            symbol=""
                            color="default"
                        >
                            <Link
                                ref={linkRef}
                                size="sm"
                                href={`${url}`}
                                target="_blank"
                                underline="focus"
                            >
                                {`${entorno}`}
                            </Link>
                        </Snippet>
                    </div>
                </AccordionItem>
            ))}
        </Accordion>
    );
};
export default Acordeon;
