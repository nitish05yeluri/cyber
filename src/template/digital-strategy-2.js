import Col from 'react-bootstrap/esm/Col';
import Row from 'react-bootstrap/esm/Row';

import DigitalImage from '../assets/images/services/Service1.webp';
import { Link } from 'react-router-dom';



// Web Application Security assessment
// Mobile Security assessment
// Android
// iOS/MAC
// STB ( SetTopBox )
// JioPhone TV variant
// Web Penetration Testing a ssessment
// Source Code Analysis & Review (SAST)
// API Security assessment
// VA PT
const List = [
  {
    id: 1,
    item: 'Web Application Security assessment',
    icon: 'fas fa-check',
  },
  {
    id: 2,
    item: 'Mobile Security assessment',
    icon: 'fas fa-check',
  },
  {
    id: 3,
    item: 'Android',
    icon: 'fas fa-check',
  },
  {
    id: 4,
    item: 'iOS/MAC',
    icon: 'fas fa-check',
  },
  {
    id: 5,
    item: 'STB ( SetTopBox )',
    icon: 'fas fa-check',
  },
  
  {
    id: 6,
    item: 'JioPhone TV variant',
    icon: 'fas fa-check',
  },
  
  {
    id: 7,
    item: 'Web Penetration Testing a ssessment',
    icon: 'fas fa-check',
  },
  
  {
    id: 8,
    item: 'Source Code Analysis & Review (SAST)',
    icon: 'fas fa-check',
  },
  
  {
    id: 9,
    item: 'API Security assessment',
    icon: 'fas fa-check',
  },
  
  {
    id: 10,
    item: 'VA PT',
    icon: 'fas fa-check',
  },
];


function DigitalStrategy2() {
  return (
    <>
      <Row className="align-items-center digitalstrategy-content">
        <Col lg={6} className="mb-4 mb-lg-0">
          <span className="text-uppercase text-mutedq">
          Strengthen Your App Security
          </span>
          <h3 className="mb-4">Application Security & Penetration Testing</h3>
          <p className="mb-4">
          Uncover vulnerabilities with expert penetration testing and secure your apps against threats.
          </p>
          <ul className="list list-unstyled">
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
          </ul>
          {/* <blockquote className="blockquote">
            For those of you who are serious about having more, doing more,
            giving more and being more, success is achievable with some
            understanding of what to do.
            <cite className="d-block mt-3"> - InVisionApp Inc</cite>
          </blockquote>
          <Link className="btn btn-light btn-sm mt-3" to="#">
            View Invition Case Stduy
          </Link> */}
        </Col>
        <Col lg={6}>
          <img className="img-fluid" src={DigitalImage} alt="" />
        </Col>
      </Row>
    </>
  );
}

export default DigitalStrategy2;
