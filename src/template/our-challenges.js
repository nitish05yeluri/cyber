import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from '../component/button/button';
import aboutImage from '../../src/assets/images/about/Excellence.webp';

function OurChallenges() {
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
          {/* <h4 className="mb-4">
            “We take pride in helping our clients deliver marvelous results when
            it comes to their projects. From data to performance, we’ve got you
            covered.”
          </h4>
          <span className="d-flex align-items-center mb-4">
            <b className="text-secondary">Alice Williams</b> - Sales and
            Marketing
          </span> */}
          <p className="mb-4">
          At Prasanvi, excellence is the cornerstone of everything we do. We strive to deliver superior quality in all our services, ensuring that our clients receive unparalleled protection for their IT infrastructure and assets. Our team of experts continuously hones their skills and knowledge, staying ahead of industry trends to provide innovative and effective cybersecurity solutions. Excellence is not just a goal but a standard we uphold in every aspect of our work, driving us to exceed expectations and set new benchmarks in cybersecurity.
          </p>
          {/* <Button btnClass="btn-primary-round" btnText="Learn More" btnURL="/about-us" /> */}
        </Col>
      </Row>
    </>
  );
}

export default OurChallenges;
