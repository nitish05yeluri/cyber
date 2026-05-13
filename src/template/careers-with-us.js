import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from '../component/button/button';
import aboutImage from '../../src/assets/images/about/Innovation.webp';

function CareersWithUs() {
  const careersList = [
    { id: 1, list: 'Flexible Time Off' },
    { id: 2, list: '24/7 parking.' },
    { id: 3, list: 'Full medical benefits' },
    { id: 4, list: 'Pto / vacation' },
    { id: 5, list: 'Flexible hours' },
    { id: 6, list: 'Collaborative environment' },
    { id: 7, list: 'Health, Dental, And Vision' },
    { id: 8, list: 'Collaborative environment' },
  ];

  return (
    <>
      <Row>
        <Col sm={5} className="mb-4 mb-sm-0">
          <img className="img-fluid" src={aboutImage} alt="" />
        </Col>
        <Col
          sm={7}
          className="align-self-start align-self-lg-center ps-md-0 ps-lg-5"
        >
          {/* <h4 className="mb-4">Are you the best?</h4> */}
          <p>
          Innovation is the driving force behind Prasanvi's success in the dynamic world of cybersecurity. We are constantly exploring new technologies, methodologies, and strategies to stay ahead of emerging threats and provide our clients with cutting-edge solutions. Our innovative approach enables us to anticipate challenges and develop tailored cybersecurity measures that protect against future risks. At Prasanvi, we believe that innovation is key to maintaining our leadership position in the industry and ensuring the safety and security of our clients' digital assets.
          </p>
          {/* <h5 className="mt-4">Why work with us?</h5>
          <ul className="list-item grid-wrapper grid-lg-2 grid-md-2 grid-sm-1 mt-4 mb-4">
            {careersList.map((item) => (
              <li key={item.id}>
                <i className="fas fa-check pe-2 pt-1 text-primary"></i>
                {item.list}
              </li>
            ))}
          </ul>
          <Button
            btnClass="btn-primary-round"
            btnText="View Available Positions"
            btnURL="/careers"
          /> */}
        </Col>
      </Row>
    </>
  );
}

export default CareersWithUs;
