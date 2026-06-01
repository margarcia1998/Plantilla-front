import React, { useContext, useState } from "react";
import {  Table,  TableHeader,  TableColumn,  TableBody,  TableRow,  TableCell,  Button, Input,  Modal } from "@nextui-org/react";
import { EditIcon } from "../../components/Iconos/EditIcon";
import { DeleteIcon } from "../../components/Iconos/DeleteIcon";
import UsersContext from "../../components/contexts/UsersContext";
import moment from 'moment'
import Swal from 'sweetalert2'

const columns = [
  { key: "usuario", label: "USUARIO" },
  { key: "contraseña", label: "CONTRASEÑA" },
  { key: "baseDato", label: "BD" },
  { key: "acciones", label: "ACCIONES" },
];

const TablasUsuariosDesarrollo = ({ usuarios, setCargarUsuarios }) => {
  const { state, EliminarUsuario, RegistrarUsuariosConect, ModificarUsuariosConect } = useContext(UsersContext)
  const [editando, setEditando] = useState(false)
  const [userSeleccionado, setUserSeleccionado] = useState(null)
  const [usuario, setUsuario] = useState("")
  const [contraseña, setContraseña] = useState("")
  const [numeroDocumento, setNumeroDocumento] = useState('')
  const proyectoIdUno = usuarios.length > 0 ? usuarios[0].idProyecto : null
  const fechaActual = moment()

  const confirmarEliminacion = (item) => {
    Swal.fire({
      title: "Confirmar eliminación",
      text: "¿Está seguro de que desea eliminar al usuario?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Si",
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        eliminarUsuario(item)
        Swal.fire({
          title: "Usuario eliminado",
          icon: "success",
          position: "top-end",
          showConfirmButton: false,
          timer: 1500
        });
      }
    });
  }

  const editarUsuario = (user) => {
    setUserSeleccionado(user)
    setUsuario(user.userName)
    setContraseña(user.hbClientePassword)
    setNumeroDocumento(user.numeroDocumento || "")
    setEditando(true)
  }

  const limpiarForm = () => {
    setUserSeleccionado(null)
    setUsuario("")
    setContraseña("")
    setNumeroDocumento("")
    setEditando(false)
  }

  const handleRegistrarUsuario = async () => {
    const idProyecto = usuarios.length > 0 ? usuarios[0].idProyecto : null
    const baseDato = usuarios.length > 0 ? usuarios[0].baseDato : null
    if (!usuario || !contraseña || !idProyecto) {
      alert("Por favor complete todos los campos.")
      return;
    }
    const codigoSucursal = 20 
    const tipoDocumento = 1 
    const numeroDocumentoRegistro = idProyecto === 1 ? numeroDocumento : 274444444 
    const hbClientePassword = contraseña
    const userName = usuario
    const fechaUsuarioAlta = fechaActual.format('MM-DD-YYYY')
    const usuarioFechaModificacion =  fechaActual.format('MM-DD-YYYY')
    const descripcion = "Descripción de ejemplo" 
    const estado = "Ac" 
    const idMensaje = "prueba" 

   await RegistrarUsuariosConect(
      codigoSucursal,
      tipoDocumento,
      numeroDocumentoRegistro,
      hbClientePassword,
      userName,
      fechaUsuarioAlta,
      usuarioFechaModificacion,
      descripcion,
      idProyecto,
      baseDato,
      estado,
      idMensaje
    )
    setCargarUsuarios(true)
    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "Usuario agregado",
      showConfirmButton: false,
      timer: 1500
    });
    limpiarForm()
  }

  const hanleEditarUsuario = async () => {
    if (!usuario || !contraseña || !userSeleccionado) {
      alert("Por favor complete todos los campos.");
      return;
    }
    
    const idProyecto = userSeleccionado.idProyecto; 
    const codigoSucursal = 20 
    const tipoDocumento = 1 
    const numeroDocumento = 274444444 
    const hbClientePassword = contraseña
    const userName = usuario
    const fechaUsuarioAlta = userSeleccionado.fechaUsuarioAlta 
    const usuarioFechaModificacion = fechaActual.format('MM-DD-YYYY') 
    const descripcion = userSeleccionado.descripcion 
    const baseDato = userSeleccionado.baseDato 
    const estado = userSeleccionado.estado 
    const idMensaje = "prueba" 
    const idUsuario = userSeleccionado.idUsuConec 

    if (userSeleccionado.userName !== userName || userSeleccionado.hbClientePassword !== hbClientePassword) {
      await ModificarUsuariosConect(
        idUsuario,
        codigoSucursal,
        tipoDocumento,
        numeroDocumento,
        hbClientePassword,
        userName,
        fechaUsuarioAlta,
        usuarioFechaModificacion,
        descripcion,
        idProyecto,
        baseDato,
        estado,
        idMensaje
      )
    }
    setCargarUsuarios(true) 
    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "Usuario editado",
      showConfirmButton: false,
      timer: 1500
    });
    limpiarForm()
  }

  const eliminarUsuario = async (item) => {
    const IdUsuConec = item.idUsuConec
     await EliminarUsuario(state.CodigoSucursal, state.IdMensaje, IdUsuConec)
    setCargarUsuarios(true)
  }

  return (
    <>
      <hr className="mb-3" style={{ color: "white" }} />
      <div className="flex items-center justify-between">
        <div className="w-3/5 pr-2">
          <Table aria-label={`Tabla de usuarios para Desarrollo`} width={50}>
            <TableHeader columns={columns}>
              {(column) => (
                <TableColumn key={column.key}>
                  <div
                    className={`flex ${
                      column.key === "acciones"
                        ? "justify-center"
                        : "justify-start"
                    }`}
                  >
                    {column.label}
                  </div>
                </TableColumn>
              )}
            </TableHeader>
            <TableBody items={usuarios}>
              {(item) => (
                <TableRow key={item.idUsuConec} >
                  {(columnKey) => (
                    <TableCell>
                        {columnKey === "acciones" ? (
                        <div className="flex justify-center">
                          <Button
                            className="me-2"
                            style={{ background: "transparent", color: "#f0d757" }}
                            auto
                            onPress={() => editarUsuario(item)}
                          >
                            <EditIcon />
                          </Button>
                          <Button
                            style={{ background: "transparent", color: "#f96958" }}
                            auto
                            onPress={() => confirmarEliminacion(item)}
                          >
                            <DeleteIcon />
                          </Button>
                        </div>
                      ) : columnKey === "usuario" ? (
                        item.userName
                      ) : columnKey === "contraseña" ? (
                        item.hbClientePassword
                      ) : columnKey === "baseDato" ? (
                        item.baseDato
                      ) : (
                        ""
                      )}
                    </TableCell>
                  )}
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="w-2/5 flex flex-col items-center justify-center">
          <h2>{editando ? "Editar usuario" : "Agregar usuario"}</h2>
          <Input
            className="my-3"
            type="text"
            label="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />
          <Input
            type="text"
            label="Contraseña"
            value={contraseña}
            onChange={(e) => setContraseña(e.target.value)}
          />
            {proyectoIdUno === 1 && (
            <Input
              className="mt-3"
              type="text"
              label="Número de Documento"
              value={numeroDocumento}
              onChange={(e) => setNumeroDocumento(e.target.value)}
            />
          )}
          <div className="flex flex-row items-center justify-center mt-3">
            <Button
              size="xs"
              color="primary"
              auto
              onClick={editando ? hanleEditarUsuario : handleRegistrarUsuario}
            >
              {editando ? "Guardar" : "Agregar"}
            </Button>
            {editando && (
              <Button
                size="xs"
                color="secondary"
                auto
                onPress={limpiarForm}
                className="ms-2"
              >
                Cancelar
              </Button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default TablasUsuariosDesarrollo
