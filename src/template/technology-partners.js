import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from '../component/button/button';
import aboutImage from '../../src/assets/images/about/Commitment.webp';
import ClientLogoList from '../data/client-logo-list';
import ClientLogo from '../component/client-logo';

function TechnologyPartners() {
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
          {/* <h4 className="mb-4">Our Technology Partners</h4> */}
          <p>
          Commitment is at the heart of Prasanvi's ethos. We are deeply dedicated to our clients, working tirelessly to safeguard their digital environments against evolving threats. Our unwavering commitment ensures that we are always there for our clients, providing proactive and responsive support whenever needed. We believe in building long-term relationships based on trust, reliability, and a shared vision for a secure future. At Prasanvi, our commitment to cybersecurity is matched only by our commitment to our clients' success.
          </p>
          {/* <div className="client-logo-wrapper grid-wrapper grid-lg-3 grid-md-2 grid-sm-2 grid-xs-1 mt-4 mb-5">
            {ClientLogoList.map((val, ind) => {
              return (
                <ClientLogo
                  key={ind}
                  className="cl-size-sm"
                  theme="logo-grayscale"
                  data={val.imgSrc}
                />
              );
            })}
          </div>
          <Button btnClass="btn-primary-round" btnText="Become a Partner" btnURL="/about-us" /> */}
        </Col>
      </Row>
    </>
  );
}

export default TechnologyPartners;
