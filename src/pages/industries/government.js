import React from 'react';

// Libraries
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Autoplay, Navigation, Pagination, A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Components
import PageHeader from '../../layouts/page-header/PageHeader';
import SectionTitle from '../../component/section-title/section-title';
import CategoryBoxStyle1 from '../../component/category-box';
import { ServiceBoxStyle2 } from '../../component/service-box/service-box';
import { InfoBox2 } from '../../component/infobox';
import TestimonialStyle1 from '../../component/testimonial/testimonial-item';
import { CaseStudyStyle2 } from '../../component/case-study';
import List from '../../component/list';

// Templates
import CategoryGridList from '../../template/category-grid';

// Site Data
import { CatData2 } from '../../data/category-box-list2';
import TestimonialList from '../../data/testimonial-list';
import CaseStudyList from '../../data/case-study-list';
import PagaHeaderImg from '../../assets/images/page-header/Header-Bg.webp';

function Government() {
  const listItems1 = [
    { id: 1, item: 'Threat intelligence sharing', url: '#' },
    { id: 2, item: 'Incident response and recovery', url: '#' },
    { id: 3, item: 'Compliance with government regulations', url: '#' },
    { id: 4, item: 'Continuous security monitoring', url: '#' },
  ];
  const listItems2 = [
    { id: 1, item: 'How can we secure public data?', url: '#' },
    { id: 2, item: 'What cybersecurity measures are mandatory?', url: '#' },
    { id: 3, item: 'How to respond to cyber incidents?', url: '#' },
    { id: 4, item: 'What training is needed for staff?', url: '#' },
  ];

  return (
    <>
      <div className="site-content">
        <PageHeader
          title="Government Industry"
          description="Enhancing cybersecurity measures to protect public sector data and infrastructure."
          overlay="rgba(2, 45, 98, 0.3)"
          PagaHeaderBg={PagaHeaderImg}
          breadCrumbItems={[
            { label: 'Home', path: '/' },
            { label: 'Pages', path: '#' },
            { label: 'Industries', path: '#', active: true },
          ]}
        />
        <div className="content-wrapper">
          <section className="section-ptb bg-light">
            <Container>
              <Row className="row justify-content-center">
                <Col lg={10} className="text-center">
                  <SectionTitle
                    extraClass="text-center mb-2"
                    title="Safeguarding the Public Sector: The Critical Role of Cybersecurity"
                  />
                  <p>
                    In an era where digital transformation is paramount, government entities face significant cybersecurity challenges. From protecting sensitive citizen information to securing critical infrastructure, the need for robust cybersecurity measures has never been more crucial. Cyber threats are continuously evolving, targeting public sector organizations and demanding a proactive and comprehensive response.
                  </p>
                </Col>
              </Row>
            </Container>
          </section>

          <section className="section-ptb">
            <Container>
              <Row className="justify-content-center">
                <Col md={8} lg={7} className="mb-4 mb-md-0">
                  <SectionTitle
                    extraClass="mb-4"
                    title="Implementing Comprehensive Cybersecurity Solutions for Government"
                    content=""
                  />
                  <p className="mb-4">
                    The public sector faces a unique set of cybersecurity challenges, including data breaches, ransomware attacks, and compliance with various regulations. Our tailored cybersecurity solutions are designed to provide a robust defense strategy that addresses the specific vulnerabilities faced by government entities.
                    <br />
                    With our Managed Security Operations Center (SOC) service, we offer continuous monitoring, real-time threat intelligence, and incident response capabilities. This proactive approach ensures that your organization can respond swiftly to any threats while maintaining compliance with essential government regulations, such as FISMA and NIST guidelines.
                  </p>
                  <Row>
                    <Col sm={5} className="mb-4 mb-sm-0">
                      <List icon="fas fa-check" data={listItems1} />
                    </Col>
                    <Col sm={7}>
                      <List icon="fas fa-check" data={listItems2} />
                    </Col>
                  </Row>
                </Col>
                <Col md={4} lg={4} className="offset-lg-1 align-items-center">
                  <div className="mb-4">
                    <span className="display-4 text-primary fw-bold">70%</span>
                    <p>of government agencies experienced a cyber attack last year, emphasizing the urgent need for enhanced cybersecurity measures.</p>
                    <hr className="light-bg" />
                  </div>
                  <div className="mb-4">
                    <span className="display-4 text-primary fw-bold">80%</span>
                    <p>of public sector organizations prioritize cybersecurity as a key focus for their strategic initiatives.</p>
                    <hr className="light-bg" />
                  </div>
                </Col>
              </Row>
            </Container>
          </section>

          <section className="section-pb">
            <Container>
              <Row className="justify-content-center">
                <Col xl={9} lg={10}>
                  <SectionTitle
                    extraClass="text-center"
                    title="Prasanvi's Expertise in Government Cybersecurity Solutions"
                    content="Delivery"
                  />
                </Col>
              </Row>
              <Row>
                <Col md={4} className="mb-4 mb-md-0">
                  <InfoBox2
                    icon="flaticon-idea-1"
                    title="Tailored Cybersecurity Strategies"
                    description="Prasanvi develops customized cybersecurity solutions that meet the specific needs of government organizations, ensuring the safety and integrity of public data."
                  />
                </Col>
                <Col md={4} className="mb-4 mb-md-0">
                  <InfoBox2
                    icon="flaticon-diamond"
                    title="Incident Response Planning"
                    description="Our team offers comprehensive incident response planning to help government agencies quickly and effectively address cybersecurity incidents and minimize damage."
                  />
                </Col>
                <Col md={4}>
                  <InfoBox2
                    line="none"
                    icon="flaticon-rocket"
                    title="Compliance and Risk Management"
                    description="Prasanvi ensures that your agency adheres to all regulatory requirements while managing risks, protecting sensitive information, and maintaining public trust."
                  />
                </Col>
              </Row>
            </Container>
          </section>
        </div>
      </div>
    </>
  );
}


export default Government;
