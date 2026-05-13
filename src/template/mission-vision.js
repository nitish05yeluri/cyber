import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import aboutImage from '../../src/assets/images/about/Vision Mission.webp';
import { InfoBox3 } from '../component/infobox';

function Missionvision() {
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
          <InfoBox3
            extraClass="icon-sm mb-4"
            icon="flaticon-target"
            title="Our Mission"
            description="To safeguard our clients' digital assets and ensure compliance with industry standards by delivering cutting-edge cybersecurity services, fostering a culture of security-first thinking, and continuously adapting to the evolving threat landscape."
          />
          <InfoBox3
            extraClass="icon-sm mb-4"
            icon="flaticon-eye"
            title="Our Vision"
            description="To be the trusted leader in cybersecurity, empowering businesses to thrive in a secure digital world by providing innovative, comprehensive, and proactive security solutions"
          />
          <p>
            Our Vision and Mission are both encouraging our team to accomplish
            the goal. We recognize the clients' requirements, analyze them, and
            provide the best solutions. We satisfy our clients by our services
            and implements it with more capable software solution approaches.
          </p>
        </Col>
      </Row>
    </>
  );
}

export default Missionvision;
