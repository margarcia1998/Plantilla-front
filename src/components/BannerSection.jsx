import React, { useState, useContext } from 'react';
import { Button, Modal, ModalFooter, ModalContent, ModalHeader, ModalBody, useDisclosure, Input } from '@nextui-org/react';
import { EyeFilledIcon } from './Iconos/EyeFilledIcon';
import { EyeSlashFilledIcon } from './Iconos/EyeSlashFilledIcon';
import AuthContext from './contexts/AuthContext';
import { useNavigate } from 'react-router-dom'; // Importa useNavigate
import Swal from 'sweetalert2'
import imagenFondo from '/assets/background.jpg'

const BannerSection = () => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [isVisible, setIsVisible] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const { loginBO } = useContext(AuthContext)
  const { state } = useContext(AuthContext)
  const navigate = useNavigate()
  
  const toggleVisibility = () => setIsVisible(!isVisible);

  const handleOpen = () => {
    onOpen();
  };
  const onFinish = async (event) => {
    event.preventDefault()
    try {
      const response = await loginBO(username, password)
      if (response && response.status === 200) {
        navigate('/investigacionydesarrollo/users-crud')
        onClose() 
      } else {
        Swal.fire({
          icon: "warning",
          text: "Usuario y/o contraseña incorrectos",
          position: "top-end",
          timer: 1500,
          showCancelButton: true,
          width: 400,
          padding: "1em",
          heightAuto: false,
          height: 200
        });
      }
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
    }
  }

  return (
    <>
<div id='seccion-inicio' style={{ overflow: 'hidden' }}>
  <div className="relative w-full" style={{ height: '40vh' }}>
    <img
      src="assets/background.jpg"
      alt="Descripción de la imagen"
      className="absolute inset-0 object-cover w-full h-full"
    />
    <div className="absolute text-center text-white transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
      <h3 className="my-5 text-4xl font-bold text-white">Investigación y Desarrollo</h3>
      <h4 className="font-bold text-white text-large">Accesos WEB, Servicios, Pruebas, Helpers, Usuarios</h4>
      {!state.authorized && (
        <div className='mt-10'>
          <Button
            size="lg"
            color="primary" variant="shadow"
            onPress={handleOpen}
          >
            Iniciar Sesión
          </Button>
        </div>
      )}
    </div>
  </div>
</div>

      <Modal placement={'center'} backdrop={'blur'} isOpen={isOpen} onClose={onClose} size='1xl'>
        <ModalContent>
          <form onSubmit={onFinish}>
            <ModalHeader className="flex flex-col gap-1">Iniciar sesión</ModalHeader>
            <ModalBody>
              <div className="flex flex-col flex-wrap gap-4 md:flex-nowrap">
                <Input
                  type="text"
                  label="Nombre de usuario"
                  placeholder="Ingrese su usuario"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  variant= "underlined"
                />
                <Input
                  label="Contraseña"
                  placeholder="Ingrese su contraseña"
                  endContent={
                    <button className="focus:outline-none" type="button" onClick={toggleVisibility} aria-label="toggle password visibility">
                      {isVisible ? (
                        <EyeSlashFilledIcon className="text-2xl pointer-events-none text-default-400" />
                      ) : (
                        <EyeFilledIcon className="text-2xl pointer-events-none text-default-400" />
                      )}
                    </button>
                  }
                  type={isVisible ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                 variant= "underlined"
                />
              </div>
            </ModalBody>
            <ModalFooter >
            <Button color="danger" variant="flat" onPress={onClose}>
                  Cerrar
                </Button>
              <Button color="primary" type="submit">
                Ingresar
              </Button>
        
            </ModalFooter>
          </form>
        </ModalContent>
      </Modal>
    </>
  );
};

export default BannerSection;
