import Row from 'react-bootstrap/esm/Row';
import Col from 'react-bootstrap/esm/Col';

import SearchEngineImage from '../assets/images/services/Service4.webp';

const List = [
  {
    id: 1,
    item: 'Security Tools',
    icon: 'fas fa-check',
    subItems: [
      'CrowdStrike',
      'Endpoint Protector',
      'BurpSuite Pro',
      'Nessus',
      'Metasploit',
      'Fortify',
      'WebInspect',
      'BlackDuck',
      'Many open source tools'
    ],
  },
  {
    id: 2,
    item: 'Security Standards/Compliance/References',
    icon: 'fas fa-check',
    subItems: [
      'OWASP',
      'PCI DSS',
      'NIST',
      'HIPAA',
      'GDPR',
      'IT Act/Aadhaar/RBI compliance',
      'And other industry standards etc.'
    ],
  },
  {
    id: 3,
    item: 'ISO 27001, PCI DSS Compliance Readiness programs & periodic exercises',
    icon: 'fas fa-check',
    subItems: [
      // 'Security tools integration in DevOps pipeline & automation',
      // 'Secure Code Analysis SAST integration',
      // 'Fortify or other equivalent',
      // 'Open Source Code vulnerability assessment & license compliance integration',
      // 'Container Security integration',
      // 'And other open source tools',
      // 'Secure Design/Architecture Reviews',
    ],
  },
];

function SecurityTools() {
  return (
    <>
      <Row className="align-items-center">
        <Col lg={6} className="mb-4 mb-lg-0">
          <img className="img-fluid" src={SearchEngineImage} alt="" />
        </Col>
        <Col lg={6}>
          <span className="text-uppercase text-mutedq">
            Achieve Compliance with Top Security Standards
          </span>
          <h3 className="mb-2">Security Tools, Standards, Certification & Compliance</h3>
          <p className="mb-4">
            Implement industry-leading security tools, adhere to global standards, and obtain certifications to ensure compliance and safeguard your business from cyber risks.</p>

          <ul className="list list-unstyled">
            {List.map((list, index) => (
              <li key={index} className="mb-2">
                <i
                  className={list.icon}
                  style={{
                    marginTop: '5px',
                    color: '#00baf2',
                  }}
                ></i>
                <span className="ms-2">{list.item}</span>
                <ul className="ms-4">
                  {list.subItems.map((subItem, subIndex) => (
                    <li key={subIndex} className="d-flex mb-1">
                      <i
                        className="fas fa-arrow-right"
                        style={{
                          marginTop: '5px',
                          color: '#00baf2',
                        }}
                      ></i>
                      <span className="ms-2">{subItem}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          {/* <ul className="list list-unstyled">
            {List.map((list, index) => (
              <li key={index} className="d-flex mb-2">
                <i
                  className={list.icon}
                  style={{
                    marginTop: '5px',
                    color: '#00baf2',
                  }}
                ></i>
                <span className="ms-2 ">{list.item}</span>
              </li>
            ))}
          </ul> */}
        </Col>
      </Row>
    </>
  );
}
export default SecurityTools;
