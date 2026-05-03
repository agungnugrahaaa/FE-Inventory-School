import Cookies from "js-cookie";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Navbar,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  UncontrolledDropdown,
  DropdownItem,
  DropdownToggle,
  DropdownMenu,
  NavbarText,
} from "reactstrap";

function TopNav() {
  const [username, setUsername] = useState();
  const [role, setRole] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    setUsername(Cookies.get("username"));
    setRole(Cookies.get("role_id"));
  }, [username, role]);

  const handleLogout = async () => {
    try {
      Cookies.remove("role_id");
      Cookies.remove("username");
      Cookies.remove("token");
      navigate("/");
      window.location.reload();
    } catch (error) {
      console.log(error + "<== error");
    }
  };

  return (
    <div>
      <Navbar className="" color="dark" dark container>
        <Link style={{ textDecoration: "none" }} to="/">
          <NavbarBrand>Inventory System</NavbarBrand>
        </Link>
        <Nav className="mx-auto">
          {parseInt(role) === 1 ? (
            <NavItem>
              <Link style={{ textDecoration: "none" }} to="/dashboard">
                <NavLink
                  style={{ color: "#fff", fontSize: "18px", cursor: "pointer" }}
                >
                  Dashboard
                </NavLink>
              </Link>
            </NavItem>
          ) : parseInt(role) === 2 ? (
            <NavItem>
              <Link style={{ textDecoration: "none" }} to="/dash/staff">
                <NavLink
                  style={{ color: "#fff", fontSize: "18px", cursor: "pointer" }}
                >
                  Dashboard
                </NavLink>
              </Link>
            </NavItem>
          ) : null}
          <UncontrolledDropdown nav inNavbar>
            <DropdownToggle
              nav
              caret
              style={{ color: "#fff", fontSize: "18px", cursor: "pointer" }}
            >
              Aset
            </DropdownToggle>
            <DropdownMenu end>
              <Link style={{ textDecoration: "none" }} to="/stok">
                <DropdownItem>Stok</DropdownItem>
              </Link>
              <Link style={{ textDecoration: "none" }} to="/pemakaian">
                <DropdownItem>Pemakaian</DropdownItem>
              </Link>
            </DropdownMenu>
          </UncontrolledDropdown>
          <NavItem>
            <Link style={{ textDecoration: "none" }} to="/pembelian">
              <NavLink
                style={{ color: "#fff", fontSize: "18px", cursor: "pointer" }}
              >
                Pembelian
              </NavLink>
            </Link>
          </NavItem>
          <NavItem>
            <Link style={{ textDecoration: "none" }} to="/laporan">
              <NavLink
                style={{ color: "#fff", fontSize: "18px", cursor: "pointer" }}
              >
                Laporan
              </NavLink>
            </Link>
          </NavItem>
        </Nav>
        {!username ? (
          ""
        ) : (
          <>
            <NavbarText
              className="mx-2"
              style={{ color: "#fff", fontSize: "20px" }}
            >
              {username}
            </NavbarText>
            <button className="btn btn-danger mx-2" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </Navbar>
    </div>
  );
}

export default TopNav;
