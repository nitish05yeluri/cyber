import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

// Component
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Logo from '../../component/logo';
import MainMenu from './MainMenu';

function OffCanvasMenu(props) {
  const [show, setShow] = useState(false);
  const location = useLocation();

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // Close menu when route changes
  useEffect(() => {
    setShow(false);
  }, [location.pathname]);

  // Listen for custom close event from MainMenu
  useEffect(() => {
    const handleCloseMenuEvent = () => {
      handleClose();
    };

    window.addEventListener('close-mobile-menu', handleCloseMenuEvent);

    return () => {
      window.removeEventListener('close-mobile-menu', handleCloseMenuEvent);
    };
  }, []);

  return (
    <>
      <Button onClick={handleShow} className="mobile-menu-trigger d-lg-none">
        <span></span>
        <span></span>
        <span></span>
      </Button>
      <Offcanvas
        className="offcanvas-menu"
        show={show}
        onHide={handleClose}
        responsive="lg"
        placement={props.position}
      >
        <div className="offcanvas-mobile-menu">
          <Offcanvas.Header closeButton onHide={handleClose}>
            <div className="site-logo">
              <NavLink className="logo-link" to="/">
                <Logo />
              </NavLink>
            </div>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <div className="mobile-menu">
              <MainMenu />
            </div>
          </Offcanvas.Body>
        </div>
      </Offcanvas>
    </>
  );
}

export default OffCanvasMenu;
