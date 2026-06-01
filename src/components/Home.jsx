import { useContext, useState, useEffect, useRef } from "react";
import ServicesSection from "./ServicesSection";
import UrlBMBSection from "./UrlBMBSection";
import UrlSection from "./UrlSection";
import UserBMBSection from "./UserBMBSection";
import UserSection from "./UserSection";
import HelpersSection from "./HelpersSection";
import BannerSection from "./BannerSection";
import UsersContext from "./contexts/UsersContext";
import AuthContext from "./contexts/AuthContext";
import UrlMobileSection from "./UrlMobileSection";

const Home = () => {
    const [mostrarUrlSection, setMostrarrUrlSection] = useState(false);
    const [mostrarUserSection, setMostrarrUserSection] = useState(false);
    const [mostrarUrlBMBSection, setMostrarUrlBMBSection] = useState(false);
    const [mostrarUserBMBSection, setMostrarUserBMBSection] = useState(false);
    const [mostrarHelpersSection, setMostrarHelpersSection] = useState(false);
    const [mostrarMobileTabletSection, setMostrarMobileTabletSection] =
        useState(false);
    const { state, obtenerToken } = useContext(AuthContext);
    const { state: usuarios, RecuperarUsuarios } = useContext(UsersContext);

    useEffect(() => {
   console.log('prueba')
        const listarUsuarios = async () => {
            if (!state.authorized) {
                const tokenResponse = await obtenerToken();
                console.log("token responsee ", tokenResponse);
                if (tokenResponse) {
                    RecuperarUsuarios(
                        usuarios.CodigoSucursal,
                        usuarios.IdMensaje
                    );
                }
            }
        };
        listarUsuarios();
    }, []);

    useEffect(() => {
        if (state.authorized) {
            RecuperarUsuarios(usuarios.CodigoSucursal, usuarios.IdMensaje);
        }
    }, []);

    const usuariosPorProyecto = usuarios.usuarios.reduce((acc, usuario) => {
        const { idProyecto, proyectoDesc } = usuario;
        if (!acc[idProyecto]) {
            acc[idProyecto] = { nombre: proyectoDesc, usuarios: [] };
        }
        acc[idProyecto].usuarios.push(usuario);
        return acc;
    }, {});

    const proyectos = Object.values(usuariosPorProyecto);

    return (
        <>
            <BannerSection />
            <ServicesSection
                setMostrarrUrlSection={setMostrarrUrlSection}
                setMostrarrUserSection={setMostrarrUserSection}
                setMostrarUrlBMBSection={setMostrarUrlBMBSection}
                setMostrarUserBMBSection={setMostrarUserBMBSection}
                setMostrarHelpersSection={setMostrarHelpersSection}
                setMostrarMobileTabletSection={setMostrarMobileTabletSection}
            />
            {mostrarUrlSection && <UrlSection />}
            {mostrarUserSection && <UserSection proyectos={proyectos} />}
            {/* {mostrarUrlBMBSection && <UrlBMBSection />} */}
            {/* {mostrarUserBMBSection && <UserBMBSection />} */}
            {mostrarHelpersSection && <HelpersSection />}
            {mostrarMobileTabletSection && <UrlMobileSection />}
        </>
    );
};

export default Home;
