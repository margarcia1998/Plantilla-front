import React, { useState } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Button,
  Input,
} from "@nextui-org/react";
import { EditIcon } from "../../components/Iconos/EditIcon";
import { DeleteIcon } from "../../components/Iconos/DeleteIcon";

const rows = [
  {
    key: "1",
    usuario: "Juan Perez",
    contraseña: "12345",
  },
  {
    key: "2",
    usuario: "Ana Gomez",
    contraseña: "abcde",
  },
  {
    key: "3",
    usuario: "Carlos Ruiz",
    contraseña: "qwerty",
  },
];

const columns = [
  {
    key: "usuario",
    label: "USUARIO",
  },
  {
    key: "contraseña",
    label: "CONTRASEÑA",
  },
  {
    key: "acciones",
    label: "ACCIONES",
  },
];


const TablasUsuariosTesting = () => {
  const [editando, setEditando] = useState(false)
  const [userSeleccionado, setUserSeleccionado] = useState(null)
  const [usuario, setUsuario] = useState("")
  const [contraseña, setContraseña] = useState("")

  const editarUsuario = (user) => {
    setUserSeleccionado(user)
    setUsuario(user.usuario)
    setContraseña(user.contraseña)
    setEditando(true)
  };

  const agregarUsuario = () => {
    setUserSeleccionado(null)
    setUsuario("")
    setContraseña("")
    setEditando(false)
  }

    return (
      <>
            <hr className="mb-3" style={{ color: "white" }} />
      <h5>Testing</h5>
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
            <TableBody items={rows}>
              {(item) => (
                <TableRow key={item.key}>
                  {(columnKey) => (
                    <TableCell>
                      {columnKey === "acciones" ? (
                        <div className="flex justify-center">
                          <Button
                            className="me-2"
                            color="warning"
                            auto
                            onPress={() => editarUsuario(item)}
                          >
                            <EditIcon />
                          </Button>
                          <Button color="danger" auto>
                            <DeleteIcon />
                          </Button>
                        </div>
                      ) : (
                        item[columnKey]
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
            type="password"
            label="Contraseña"
            value={contraseña}
            onChange={(e) => setContraseña(e.target.value)}
          />
          <div className="flex flex-row items-center justify-center mt-3">
            <Button size="xs" color="primary" auto>
              {editando ? "Guardar" : "Agregar"}
            </Button>
            {editando  && (
              <Button
                size="xs"
                color="secondary"
                auto
                onPress={agregarUsuario}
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
}

export default TablasUsuariosTesting
