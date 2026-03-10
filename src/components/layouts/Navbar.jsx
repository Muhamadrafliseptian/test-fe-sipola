import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Dropdown, Drawer, Menu, Button } from "antd";
import { MenuOutlined, DownOutlined } from "@ant-design/icons";
import "../../assets/css/navbar.css";
import logo from "../../assets/images/logo.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <div className="navbar-container">

          <div className="navbar-logo">
            <img src={logo} alt="ALUVEEN" />
          </div>

          <nav className="navbar-menu">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/portfolio">Portfolio</Link>
            <Link to="/download">Download</Link>
            <Link to="/contact">Contact</Link>
          </nav>

          <Button
            type="text"
            icon={<MenuOutlined />}
            className="hamburger-btn"
            onClick={() => setDrawerOpen(true)}
          />
        </div>
      </header>

      <Drawer
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        size="default"
      >
        <Menu
          mode="vertical"
          onClick={() => setDrawerOpen(false)}
          items={[
            {
              key: "home",
              label: <Link to="/">Home</Link>,
            },
            {
              key: "about",
              label: <Link to="/about">Home</Link>,
            },
            {
              key: "portfolio",
              label: <Link to="/portfolio">Portfolio</Link>,
            },
            {
              key: "download",
              label: <Link to="/download">Portfolio</Link>,
            },
            {
              key: "contact",
              label: <Link to="/contact">Contact</Link>,
            },
          ]}
        />
      </Drawer>
    </>
  );
}