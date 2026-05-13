import React from 'react';
import '../widget.scss';
import { Link } from 'react-router-dom';

function ContactInfo(props) {
  return (
    <>
      <div
        className={`widget widget-contact-info ${props.theme || ''} ${
          props.className || ''
        }`}
      >
        {props?.title && <h3 className="widget-title">{props.title}</h3>}

        <ul className="info-list">
          <li key="item1">
            {props.theme === 'contact-info-style-01' && (
              <i className="fa fa-location-dot"></i>
            )}
            {/* {props.theme === "contact-info-style-02" && <label>Address :</label>} */}
            {props.theme === 'contact-info-style-02' && props.label
              ? null
              : props.theme === 'contact-info-style-02' && (
                  <label>Address :</label>
                )}
            <span>101, Sai Proviso Krutika, Plot No. 87, Sector-17, Koperkhairane, Thane, Navi Mumbai, Maharashtra 400709</span>
          </li>
          <li key="item2">
            {props.theme === 'contact-info-style-01' && (
              <i className="fab fa-whatsapp"></i>
            )}
            {props.theme === 'contact-info-style-02' && props.label
              ? null
              : props.theme === 'contact-info-style-02' && (
                  <label>Phone :</label>
                )}
            <Link to="/contact" className="phone-number">
            +91 98488 84701
            </Link>
          </li>
          <li key="item3">
            {props.theme === 'contact-info-style-01' && (
              <i className="far fa-envelope"></i>
            )}
            {props.theme === 'contact-info-style-02' && props.label
              ? null
              : props.theme === 'contact-info-style-02' && (
                  <label>Email :</label>
                )}
            <Link to="mailto:info@prasanvi.com">info@prasanvi.com</Link>
          </li>
          {/* <li key="item4">
            {props.theme === 'contact-info-style-01' && (
              <i className="fa fa-fax"></i>
            )}
            {props.theme === 'contact-info-style-02' && props.label
              ? null
              : props.theme === 'contact-info-style-02' && <label>Fax :</label>}
            <Link to="/contact">+00 12345678</Link>
          </li> */}
        </ul>
      </div>
    </>
  );
}

export default ContactInfo;
