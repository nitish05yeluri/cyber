import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

function MainMenu() {
  const location = useLocation();
  // Mobile Submenu Trigger Show after 992
  const [showLink, setShowLink] = useState(false);
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 992) {
        setShowLink(true);
      } else {
        setShowLink(false);
      }
    }
    window.addEventListener('resize', handleResize);
    handleResize(); // Check on initial render
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Menu Trigger Add Remove Class
  const [activeItems, setActiveItems] = useState([]);
  const toggleItem = (index) => {
    if (activeItems.includes(index)) {
      setActiveItems(activeItems.filter((item) => item !== index));
    } else {
      setActiveItems([...activeItems, index]);
    }
  };

  // Close all menus when route changes
  useEffect(() => {
    setActiveItems([]);
  }, [location.pathname]);
  const closeMenu = () => {
    setActiveItems([]);
    // Dispatch custom event to close parent Offcanvas
    window.dispatchEvent(new Event('close-mobile-menu'));

    // Forcefully remove focus from the clicked link to prevent CSS hover/focus bugs
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    // Briefly disable pointer events to force CSS :hover states to clear on desktop
    const menuEl = document.querySelector('.main-navbar');
    if (menuEl) {
      menuEl.style.pointerEvents = 'none';

      const restorePointerEvents = () => {
        menuEl.style.pointerEvents = 'auto';
        document.removeEventListener('mousemove', restorePointerEvents);
      };

      // Only restore the menu's ability to hover once the user physically moves their mouse
      setTimeout(() => {
        document.addEventListener('mousemove', restorePointerEvents);
      }, 50);
    }
  };


  return (
    <>
      <ul className="main-navbar">
        {/* Home */}
        <li
          key="0"
          className={`has-dropdown ${activeItems.includes(0) ? 'menu-active' : ''
            }`}
        >
          <Link to="/" onClick={closeMenu}>
            Home{' '}
            {/* {showLink && (
              <span onClick={() => toggleItem(0)} className="submenu-trigger">
                <i className="fa-solid fa-angle-down"></i>
              </span>
            )} */}
          </Link>
          {/* <ul className="submenu">
            <li key="hom-1">
              <NavLink to="/">Home Default</NavLink>
            </li>
            <li key="hom-2">
              <NavLink to="/home-2">Home London</NavLink>
            </li>
            <li key="hom-3">
              <NavLink to="/home-3">Home New York</NavLink>
            </li>
            <li key="hom-4">
              <NavLink to="/home-4">Home Los Angeles</NavLink>
            </li>
            <li key="hom-5">
              <NavLink to="/home-5">Home Mumbai</NavLink>
            </li>
            <li key="hom-6">
              <NavLink to="/home-6">Home Shanghai</NavLink>
            </li>
            <li key="hom-7">
              <NavLink to="/home-7">Home Chicago</NavLink>
            </li>
            <li key="hom-8">
              <NavLink to="/home-8">Home New Delhi</NavLink>
            </li>
            <li key="hom-9">
              <NavLink to="/home-9">Home Berlin</NavLink>
            </li>
            <li key="hom-10">
              <NavLink to="/home-10">Home Paris</NavLink>
            </li>
          </ul> */}
        </li>

        {/* Pages */}
        {/* <li
          key="1"
          className={`has-dropdown ${
            activeItems.includes(1) ? 'menu-active' : ''
          }`}
        >
          <Link to="#">
            Pages{' '}
            {showLink && (
              <span onClick={() => toggleItem(1)} className="submenu-trigger">
                <i className="fa-solid fa-angle-down"></i>
              </span>
            )}
          </Link>
          <ul className="submenu">
            <li key="pag-1">
              <NavLink to="/contact" onClick={closeMenu}>Contact Us</NavLink>
            </li>
            <li key="pag-2">
              <NavLink to="/pricing" onClick={closeMenu}>Pricing</NavLink>
            </li>
            <li key="pag-3">
              <NavLink to="/blog" onClick={closeMenu}>Blog Classic</NavLink>
            </li>
            <li key="pag-4">
              <NavLink to="/blog-grid" onClick={closeMenu}>Blog Grid</NavLink>
            </li>
            <li key="pag-5">
              <NavLink to="/blog-details/1" onClick={closeMenu}>Blog Single</NavLink>
            </li>
            <li key="pag-6">
              <NavLink to="/faq" onClick={closeMenu}>Faq</NavLink>
            </li>
            <li key="pag-7">
              <NavLink to="/coming-soon" onClick={closeMenu}>Coming Soon</NavLink>
            </li>
            <li key="pag-8">
              <NavLink to="/404" onClick={closeMenu}>404 Error</NavLink>
            </li>
            <li key="pag-9">
              <NavLink to="/privacy-policy" onClick={closeMenu}>Privacy Policy</NavLink>
            </li>
            <li key="pag-10">
              <NavLink to="/terms-and-conditions" onClick={closeMenu}>Terms and Conditions</NavLink>
            </li>
          </ul>
        </li> */}

        {/* Company */}
        <li
          key="2"
          className={`has-dropdown ${activeItems.includes(2) ? 'menu-active' : ''
            }`}
        >
          <a href="#" onClick={(e) => { e.preventDefault(); toggleItem(2); }}>
            Company{' '}
            {showLink && (
              <span className="submenu-trigger">
                <i className="fa-solid fa-angle-down"></i>
              </span>
            )}
          </a>
          <ul className="submenu" >
            <li key="com-1">
              <NavLink to="/about-us" onClick={closeMenu}>About Us</NavLink>
            </li>
            <li key="com-2">
              <NavLink to="/choose-us" onClick={closeMenu}>Why choose us</NavLink>
            </li>
            <li key="com-3">
              <NavLink to="/faq" onClick={closeMenu}>Faq</NavLink>
            </li>
            {/* <li key="com-3">
              <NavLink to="/how-we-work">How We Work</NavLink>
            </li>
            <li key="com-4">
              <NavLink to="/team" onClick={closeMenu}>Team</NavLink>
            </li>
            <li key="com-5">
              <NavLink to="/team-details/1" onClick={closeMenu}>
                Team Single <label className="label-badge">New</label>
              </NavLink>
            </li>
            <li key="com-6">
              <NavLink to="/mission-vision" onClick={closeMenu}>Mission Vision</NavLink>
            </li>
            <li key="com-7">
              <NavLink to="/our-value" onClick={closeMenu}>Our Value</NavLink>
            </li>
            <li key="com-8">
              <NavLink to="/service" onClick={closeMenu}>Service</NavLink>
            </li>
            <li key="com-9">
              <a href="#" onClick={(e) => { e.preventDefault(); handleServiceClick('/service-details/cyber-security-testing'); }}>
            </li> */}
          </ul>
        </li>

        {/* Services */}
        <li
          key="5"
          className={`megamenu ${activeItems.includes(5) ? 'menu-active' : ''}`}
        >
          <a href="#" onClick={(e) => { e.preventDefault(); toggleItem(5); }}>
            Services{' '}
            {showLink && (
              <span className="submenu-trigger">
                <i className="fa-solid fa-angle-down"></i>
              </span>
            )}
          </a>
          <div className="megamenu-main" >
            <ul className="submenu megamenu-item" >
              <li key="ele-1" className="menu-heading">
                Security Testing
              </li>
              <li key="ele-2">
                <NavLink to="/service-details/cyber-security-testing" onClick={closeMenu}>Cyber Security Testing</NavLink>
              </li>
              <li key="ele-3">
                <NavLink to="/service-details/web-application-security-testing" onClick={closeMenu}>Web Application Security Testing</NavLink>
              </li>
              <li key="ele-4">
                <NavLink to="/service-details/network-penetration-testing" onClick={closeMenu}>Network Penetration Testing</NavLink>
              </li>
              <li key="ele-5">
                <NavLink to="/service-details/mobile-apps-security-testing" onClick={closeMenu}>Mobile Apps Security Testing</NavLink>
              </li>
              <li key="ele-6">
                <NavLink to="/service-details/think-client-security-testing" onClick={closeMenu}>Thick Client Security Testing</NavLink>
              </li>
              <li key="ele-7">
                <NavLink to="/service-details/iot-security-testing" onClick={closeMenu}>IOT Security Testing</NavLink>
              </li>
              <li key="ele-8">
                <NavLink to="/service-details/scada-security-testing" onClick={closeMenu}>SCADA Security Testing</NavLink>
              </li>
              <li key="ele-9">
                <NavLink to="/service-details/enterprise-security-testing" onClick={closeMenu}>Enterprise Security Testing</NavLink>
              </li>
              <li key="ele-10">
                <NavLink to="/service-details/infrastructute-security-testing" onClick={closeMenu}>Infrastructure Security Testing</NavLink>
              </li>
              <li key="ele-11">
                <NavLink to="/service-details/secure-source-code-review" onClick={closeMenu}>Secure Source Code Review</NavLink>
              </li>
            </ul>
            <ul className="submenu megamenu-item" >
              <li key="ele-12" className="menu-heading">
                Compliance
              </li>
              <li key="ele-13">
                <NavLink to="/service-details/security-consulting-&-compliance" onClick={closeMenu}>Security Consulting & Compliance</NavLink>
              </li>
              <li key="ele-14">
                <NavLink to="/service-details/cyber-security-consulting" onClick={closeMenu}>Cyber Security Consulting</NavLink>
              </li>
              <li key="ele-15">
                <NavLink to="/service-details/cert-in-cyber-security-audit" onClick={closeMenu}>CERT-IN Cyber Security Audit</NavLink>
              </li>
              <li key="ele-16">
                <NavLink to="/service-details/sebi-compliance-audit" onClick={closeMenu}>SEBI Compliance Audit</NavLink>
              </li>
              <li key="ele-17">
                <NavLink to="/service-details/iso-compliance" onClick={closeMenu}>ISO Compliance</NavLink>
              </li>
              <li key="ele-18">
                <NavLink to="/service-details/pci-dss-compliance" onClick={closeMenu}>PCI DSS Compliance</NavLink>
              </li>
              <li key="ele-19">
                <NavLink to="/service-details/soc2-compliance" onClick={closeMenu}>SOC2 Compliance</NavLink>
              </li>
              <li key="ele-20">
                <NavLink to="/service-details/hipaa-compliance" onClick={closeMenu}>HIPAA Compliance</NavLink>
              </li>
              <li key="ele-21">
                <NavLink to="/service-details/gdpr-compliance" onClick={closeMenu}>GDPR Compliance</NavLink>
              </li>
              <li key="ele-22">
                <NavLink to="/service-details/fisma-compliance" onClick={closeMenu}>FISMA Compliance</NavLink>
              </li>
              <li key="ele-23">
                <NavLink to="/service-details/grc-compliance" onClick={closeMenu}>GRC Compliance</NavLink>
              </li>
            </ul>
            <ul className="submenu megamenu-item" >
              <li key="ele-24" className="menu-heading">
                Security Services
              </li>
              <li key="ele-52">
                <NavLink to="/service-details/endpoint-security" onClick={closeMenu}>Endpoint Security</NavLink>
              </li>
              <li key="ele-51">
                <NavLink to="/service-details/360°-cyber-security-as-a-service" onClick={closeMenu}>360° Cyber Security as a Services</NavLink>
              </li>
              <li key="ele-25">
                <NavLink to="/service-details/innovative-cyber-security-service" onClick={closeMenu}>Innovative Cyber Security Services</NavLink>
              </li>
              <li key="ele-51">
                <NavLink to="/service-details/ai-security-service" onClick={closeMenu}>AI Security Service</NavLink>
              </li>
              <li key="ele-26">
                <NavLink to="/service-details/soc-as-a-service" onClick={closeMenu}>SOC as a Service</NavLink>
              </li>
              <li key="ele-27">
                <NavLink to="/service-details/red-teaming-attack-simulation" onClick={closeMenu}>Red Teaming Attack Simulation</NavLink>
              </li>
              <li key="ele-28">
                <NavLink to="/service-details/managed-security-services" onClick={closeMenu}>Managed Security Services</NavLink>
              </li>
              <li key="ele-29">
                <NavLink to="/service-details/corporate-infrastructure-security" onClick={closeMenu}>Corporate Infrastructure Security</NavLink>
              </li>
              <li key="ele-30">
                <NavLink to="/service-details/cyber-forensics-and-incident-response" onClick={closeMenu}>Cyber Forensics and Incident Response</NavLink>
              </li>
              <li key="ele-31">
                <NavLink to="/service-details/cyber-crime-investigation" onClick={closeMenu}>Cyber Crime Investigation</NavLink>
              </li>
              <li key="ele-32">
                <NavLink to="/service-details/system-hardening-standards" onClick={closeMenu}>System Hardening Standards</NavLink>
              </li>
              <li key="ele-33">
                <NavLink to="/service-details/online-reputation-management" onClick={closeMenu}>Online Reputation Management</NavLink>
              </li>
              <li key="ele-34">
                <NavLink to="/service-details/corporate-cybersecurity-training" onClick={closeMenu}>Corporate Cyber Security Training</NavLink>
              </li>
            </ul>
            <ul className="submenu megamenu-item" >
              <li key="ele-35" className="menu-heading">
                Audit & Review
              </li>
              <li key="ele-36">
                <NavLink to="/service-details/cyber-security-audit-and-review-services" onClick={closeMenu}>Cyber Security Audit and Review Services</NavLink>
              </li>
              <li key="ele-37">
                <NavLink to="/service-details/stqc-cyber-security-audit-services" onClick={closeMenu}>STQC Cyber Security Audit Services</NavLink>
              </li>
              <li key="ele-38">
                <NavLink to="/service-details/cybersecurity-posture-and-maturity" onClick={closeMenu}>Cybersecurity Posture and Maturity</NavLink>
              </li>
              <li key="ele-39">
                <NavLink to="/service-details/assessment-audit" onClick={closeMenu}>Assessment Audit</NavLink>
              </li>
              <li key="ele-40">
                <NavLink to="/service-details/vciso-consulting-services" onClick={closeMenu}>VCISO Consulting Services</NavLink>
              </li>
            </ul>
            <ul className="submenu megamenu-item" >
              <li key="ele-41" className="menu-heading">
                Development
              </li>
              <li key="ele-42">
                <NavLink to="/service-details/mobile-app-development" onClick={closeMenu}>Mobile App Development</NavLink>
              </li>
              <li key="ele-43">
                <NavLink to="/service-details/web-application-development" onClick={closeMenu}>Web Application Development</NavLink>
              </li>
              <li key="ele-44">
                <NavLink to="/service-details/custom-software-development" onClick={closeMenu}>Custom Software Development</NavLink>
              </li>
              <li key="ele-45">
                <NavLink to="/service-details/ui-ux-design-services" onClick={closeMenu}>UI/UX Design Services</NavLink>
              </li>
              <li key="ele-46">
                <NavLink to="/service-details/cloud-based-application-development" onClick={closeMenu}>Cloud-Based Application Development</NavLink>
              </li>
              <li key="ele-47">
                <NavLink to="/service-details/iot-development" onClick={closeMenu}>IOT Development</NavLink>
              </li>
              <li key="ele-48">
                <NavLink to="/service-details/ar-vr-application-development" onClick={closeMenu}>AR/VR Application Development</NavLink>
              </li>
              <li key="ele-49">
                <NavLink to="/service-details/blockchain-application-development" onClick={closeMenu}>Blockchain Application Development</NavLink>
              </li>
              <li key="ele-50">
                <NavLink to="/service-details/machine-learning-and-ai-application-development" onClick={closeMenu}>Machine Learning and AI Application Development</NavLink>
              </li>
            </ul>
          </div>
        </li>

        {/* Industries */}
        <li
          key="3"
          className={`has-dropdown ${activeItems.includes(3) ? 'menu-active' : ''
            }`}
        >
          <a href="#" onClick={(e) => { e.preventDefault(); toggleItem(3); }}>
            Industries{' '}
            {showLink && (
              <span className="submenu-trigger">
                <i className="fa-solid fa-angle-down"></i>
              </span>
            )}
          </a>
          <ul className="submenu" >
            <li key="ind-1">
              <NavLink onClick={closeMenu} to="/industries/manufacturing">Manufacturing & Telecommunication</NavLink>
            </li>
            <li key="ind-2">
              <NavLink onClick={closeMenu} to="/industries/banking">Banking & Finance</NavLink>
            </li>
            <li key="ind-3">
              <NavLink onClick={closeMenu} to="/industries/government">Government Industry</NavLink>
            </li>
            <li key="ind-4">
              <NavLink onClick={closeMenu} to="/industries/it">IT, ITes & Retail Industry</NavLink>
            </li>
            <li key="ind-5">
              <NavLink onClick={closeMenu} to="/industries/healthcare">Healthcare</NavLink>
            </li>
            <li key="ind-6">
              <NavLink onClick={closeMenu} to="/industries/education">Higher Education</NavLink>
            </li>
          </ul>
        </li>

        {/* Case Studies */}
        {/* <li
          key="4"
          className={`has-dropdown ${activeItems.includes(4) ? 'menu-active' : ''
            }`}
        >
          <Link to="/case-study">
            Case Studies{' '}
          </Link>
        </li> */}


        {/* Blog */}
        <li
          key="4"
          className={`has-dropdown ${activeItems.includes(4) ? 'menu-active' : ''
            }`}
        >
          <Link to="/blog-grid" onClick={closeMenu}>
            Blog{' '}
            {/* {showLink && (
              <span onClick={() => toggleItem(4)} className="submenu-trigger">
                <i className="fa-solid fa-angle-down"></i>
              </span>
            )} */}
          </Link>
          {/* <ul className="submenu">
            <li key="cas-1">
              <NavLink to="/case-study">Case Studies</NavLink>
            </li>
            <li key="cas-2">
              <NavLink to="/case-study-details/1">Case Studies Single</NavLink>
            </li>
          </ul> */}
        </li>

        {/* Contact Us */}
        <li
          key="4"
          className={`has-dropdown ${activeItems.includes(4) ? 'menu-active' : ''
            }`}
        >
          <Link to="/contact" onClick={closeMenu}>
            Contact Us{' '}
            {/* {showLink && (
              <span onClick={() => toggleItem(4)} className="submenu-trigger">
                <i className="fa-solid fa-angle-down"></i>
              </span>
            )} */}
          </Link>
          {/* <ul className="submenu">
            <li key="cas-1">
              <NavLink to="/case-study">Case Studies</NavLink>
            </li>
            <li key="cas-2">
              <NavLink to="/case-study-details/1">Case Studies Single</NavLink>
            </li>
          </ul> */}
        </li>

        {/* Elements */}
        {/* <li
          key="5"
          className={`megamenu ${activeItems.includes(5) ? 'menu-active' : ''}`}
        >
          <Link to="#">
            Elements{' '}
            {showLink && (
              <span onClick={() => toggleItem(5)} className="submenu-trigger">
                <i className="fa-solid fa-angle-down"></i>
              </span>
            )}
          </Link>
          <div className="megamenu-main">
            <ul className="submenu megamenu-item">
              <li key="ele-1" className="menu-heading">
                Menu Item
              </li>
              <li key="ele-2">
                <NavLink to="/elements-action-box">Action Box</NavLink>
              </li>
              <li key="ele-3">
                <NavLink to="/elements-accordion">Accordion</NavLink>
              </li>
              <li key="ele-4">
                <NavLink to="/elements-button">Button</NavLink>
              </li>
              <li key="ele-5">
                <NavLink to="/elements-blog">Blog</NavLink>
              </li>
              <li key="ele-6">
                <NavLink to="/elements-client-logo">Client Logo</NavLink>
              </li>
              <li key="ele-7">
                <NavLink to="/elements-category-box">Category Box</NavLink>
              </li>
              <li key="ele-8">
                <NavLink to="/elements-case-study">Case Study</NavLink>
              </li>
            </ul>
            <ul className="submenu megamenu-item">
              <li key="ele-9" className="menu-heading">
                Menu Item
              </li>
              <li key="ele-10">
                <NavLink to="/elements-counter">Counter</NavLink>
              </li>
              <li key="ele-11">
                <NavLink to="/elements-countdown">Countdown</NavLink>
              </li>
              <li key="ele-12">
                <NavLink to="/elements-services">Services</NavLink>
              </li>
              <li key="ele-13">
                <NavLink to="/elements-service-box">Service Box</NavLink>
              </li>
              <li key="ele-14">
                <NavLink to="/elements-infobox">Infobox</NavLink>
              </li>
              <li key="ele-15">
                <NavLink to="/elements-feature-step">Feature Step</NavLink>
              </li>
              <li key="ele-16">
                <NavLink to="/elements-feature-info">Feature Info</NavLink>
              </li>
            </ul>
            <ul className="submenu megamenu-item">
              <li key="ele-17" className="menu-heading">
                Menu Item
              </li>
              <li key="ele-18">
                <NavLink to="/elements-testimonial">Testimonial</NavLink>
              </li>
              <li key="ele-19">
                <NavLink to="/elements-team">Team</NavLink>
              </li>
              <li key="ele-20">
                <NavLink to="/elements-tab">Tabs</NavLink>
              </li>
              <li key="ele-21">
                <NavLink to="/elements-pricing-table">Pricing Table</NavLink>
              </li>
              <li key="ele-22">
                <NavLink to="/elements-image-gallery">Image Gallery</NavLink>
              </li>
              <li key="ele-23">
                <NavLink to="/elements-list">List</NavLink>
              </li>
              <li key="ele-24">
                <NavLink to="/elements-video">Video</NavLink>
              </li>
            </ul>
          </div>
        </li> */}
      </ul>
    </>
  );
}

export default MainMenu;