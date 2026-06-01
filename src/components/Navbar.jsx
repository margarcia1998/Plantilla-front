import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarMenuItem,
  Link,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarItem,
} from "@nextui-org/react";
import { useState } from "react";
import { useNavigate } from 'react-router-dom';

// TODO: Reemplazar este array con los ítems de navegación del proyecto
const menuItems = [
  { id: 1, name: 'Inicio', idLink: '/' },
];

const NavbarHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleClick = (idLink) => {
    navigate(idLink);
  };

  return (
    <Navbar className="fixed top-0" onMenuOpenChange={setIsMenuOpen}>
      <NavbarContent>
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="sm:hidden"
        />
        <NavbarBrand>
          {/* TODO: Reemplazar con el logo del proyecto */}
          <img
            src="/assets/placeholder-logo.svg"
            alt="Logo"
            className="h-8 w-auto"
          />
          <p className="font-bold text-lg text-inherit ps-2">
            {/* TODO: Reemplazar con el nombre del proyecto */}
            Mi Proyecto
          </p>
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent className="hidden sm:flex gap-4" justify="center">
        {menuItems.map(({ id, name, idLink }) => (
          <NavbarItem key={`${id}-${name}`} className="px-4">
            <Link
              underline="hover"
              color="foreground"
              onClick={() => handleClick(idLink)}
            >
              {name}
            </Link>
          </NavbarItem>
        ))}
      </NavbarContent>

      <NavbarMenu>
        {menuItems.map(({ id, name, idLink }) => (
          <NavbarMenuItem key={`${id}-${name}`} className="px-4">
            <Link
              underline="hover"
              color="foreground"
              onClick={() => handleClick(idLink)}
            >
              {name}
            </Link>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </Navbar>
  );
};

export default NavbarHeader;
