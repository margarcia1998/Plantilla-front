import {
  Navbar, NavbarBrand, NavbarContent, NavbarMenuItem, Link, NavbarMenuToggle, NavbarMenu, NavbarItem
} from "@nextui-org/react";
import { CensysLogo } from "./Logo";
import { dataHeader } from "./DataHeader";
import { useState, useContext } from "react";
import AuthContext from '../components/contexts/AuthContext'; 
import { useNavigate } from 'react-router-dom'; 

const NavbarHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { state, logout } = useContext(AuthContext); 
  const navigate = useNavigate();
  const menuItems = [
    ...dataHeader,
    ...(state.authorized ? [
      { id: 5, name: 'Administrar usuarios', idLink: '/investigacionydesarrollo/users-crud' },
      { id: 6, name: 'Salir', idLink: '/logout' }
    ] : []),
  ];
  const handleClick = (idLink) => {
    if (idLink === '/investigacionydesarrollo/users-crud' && state.authorized) {
      navigate(idLink); 
    } else if( idLink === '/logout') {
      logout()
      navigate('/investigacionydesarrollo')
    } else {
      navigate(idLink); 
    }
  }

  return (
    <Navbar className="fixed top-0" onMenuOpenChange={setIsMenuOpen}>
      <NavbarContent>
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="sm:hidden"
        />
        <NavbarBrand>
          <CensysLogo />
          <p className="font-bold text-lg text-inherit ps-2">I + D</p>
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent className="hidden sm:flex gap-4" justify="center">
        {menuItems.map(({ id, name, idLink }) => (
          <NavbarItem key={`${id}-${name}`} className="px-4">
            <Link
              underline="hover"
              key={id}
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
              key={id}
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
