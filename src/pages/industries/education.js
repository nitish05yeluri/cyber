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

function Education() {
  const listItems1 = [
    { id: 1, item: 'Secure student data management', url: '#' },
    { id: 2, item: 'Protection against ransomware attacks', url: '#' },
    { id: 3, item: 'Compliance with FERPA and GDPR', url: '#' },
    { id: 4, item: 'Incident response planning for educational institutions', url: '#' },
  ];
  const listItems2 = [
    { id: 1, item: 'How secure is my institution’s data?', url: '#' },
    { id: 2, item: 'What are the latest cybersecurity threats to colleges?', url: '#' },
    { id: 3, item: 'How can I improve our cybersecurity posture?', url: '#' },
    { id: 4, item: 'What compliance measures should we implement?', url: '#' },
  ];

  return (
    <>
      <div className="site-content">
        <PageHeader
          title="Higher Education Industry"
          description="Securing student information and institutional integrity against cyber threats."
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
                    title="Cybersecurity in Higher Education: Protecting Our Future"
                  />
                  <p>
                    In an age where digital transformation is reshaping education, cybersecurity has become a paramount concern for higher education institutions. With vast amounts of sensitive student data and academic records being processed, educational institutions are increasingly targeted by cybercriminals. Implementing robust cybersecurity measures is essential to safeguard not only student information but also institutional reputation and integrity.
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
                    title="Comprehensive Cybersecurity Solutions for Higher Education"
                    content=""
                  />
                  <p className="mb-4">
                    Higher education institutions face unique cybersecurity challenges, including the need to protect student data, ensure compliance with regulatory standards, and maintain uninterrupted access to educational resources. Our tailored cybersecurity solutions are designed to address these challenges effectively.
                    <br />
                    We offer a Managed Security Operations Center (SOC) service that provides continuous monitoring, threat detection, and incident response capabilities. This proactive approach enables us to protect your institution against evolving cyber threats while ensuring compliance with essential regulations such as FERPA and GDPR.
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
                    <span className="display-4 text-primary fw-bold">75%</span>
                    <p>of higher education institutions reported experiencing a cyber attack in the past year, highlighting the urgent need for effective cybersecurity measures.</p>
                    <hr className="light-bg" />
                  </div>
                  <div className="mb-4">
                    <span className="display-4 text-primary fw-bold">65%</span>
                    <p>of college and university IT leaders consider cybersecurity a top priority for the next five years.</p>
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
                    title="Prasanvi's Expertise in Higher Education Cybersecurity Solutions"
                    content="Delivery"
                  />
                </Col>
              </Row>
              <Row>
                <Col md={4} className="mb-4 mb-md-0">
                  <InfoBox2
                    icon="flaticon-idea-1"
                    title="Data Protection and Privacy for Students"
                    description="Prasanvi delivers tailored cybersecurity solutions to protect sensitive student information and ensure compliance with privacy regulations."
                  />
                </Col>
                <Col md={4} className="mb-4 mb-md-0">
                  <InfoBox2
                    icon="flaticon-diamond"
                    title="Proactive Threat Detection and Response"
                    description="Our team of cybersecurity experts implements proactive measures to detect and respond to potential threats quickly, ensuring the safety of your digital campus."
                  />
                </Col>
                <Col md={4}>
                  <InfoBox2
                    line="none"
                    icon="flaticon-rocket"
                    title="Regulatory Compliance and Risk Management"
                    description="Prasanvi helps higher education institutions meet regulatory requirements while effectively managing cybersecurity risks and protecting their data integrity."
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


export default Education;
