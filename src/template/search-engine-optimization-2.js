import Row from 'react-bootstrap/esm/Row';
import Col from 'react-bootstrap/esm/Col';

import SearchEngineImage from '../assets/images/services/Service2.webp';

const List = [
  {
    id: 1,
    item: 'DevSecOps Adaption & Infrastructure Setup',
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
  {
    id: 2,
    item: 'Security tools integration in DevOps pipeline & automation',
    icon: 'fas fa-check',
    subItems: [
      'Secure Code Analysis SAST integration',
      'Open Source Code vulnerability assessment & license compliance integration',
      'Container Security integration',
      'And other open source tools',
    ],
  },
  {
    id: 3,
    item: 'Secure Design/Architecture Reviews',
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

  // {
  //   id: 2,
  //   item: 'We make sure that the right keyword is in the meta description.',
  //   icon: 'fas fa-check',
  // },
  // {
  //   id: 3,
  //   item: 'We make sure that the right keyword is in the HTML heading tag.',
  //   icon: 'fas fa-check',
  // },
  // {
  //   id: 4,
  //   item: 'The keyword must be relevant to your industry.',
  //   icon: 'fas fa-check',
  // },
  // {
  //   id: 5,
  //   item: 'It cannot be “Copied” from another website.',
  //   icon: 'fas fa-check',
  // },
];

function SearchEngineOptimization2() {
  return (
    <>
      <Row className="align-items-center">
        <Col lg={6} className="mb-4 mb-lg-0">
          <img className="img-fluid" src={SearchEngineImage} alt="" />
        </Col>
        <Col lg={6}>
          <span className="text-uppercase text-mutedq">
          Integrate Security Early
          </span>
          <h3 className="mb-2">DevSecOps & Shift left</h3>
          <p className="mb-4">
          Shift security left with DevSecOps, embedding protection throughout the development lifecycle for faster, safer releases.
          </p>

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
export default SearchEngineOptimization2;
