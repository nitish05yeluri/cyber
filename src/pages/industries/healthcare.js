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

function Healthcare() {
  const listItems1 = [
    { id: 1, item: 'Patient data protection and encryption', url: '#' },
    { id: 2, item: 'Telehealth security measures', url: '#' },
    { id: 3, item: 'Compliance with HIPAA and GDPR', url: '#' },
    { id: 4, item: 'Incident response and recovery planning', url: '#' },
  ];
  const listItems2 = [
    { id: 1, item: 'How secure is my patient data?', url: '#' },
    { id: 2, item: 'What are the latest healthcare cybersecurity threats?', url: '#' },
    { id: 3, item: 'How can I ensure compliance?', url: '#' },
    { id: 4, item: 'What steps can I take to enhance security?', url: '#' },
  ];

  return (
    <>
      <div className="site-content">
        <PageHeader
          title="Healthcare Industry"
          description="Securing patient data and healthcare systems against cyber threats."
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
                    title="Cybersecurity in Healthcare: Protecting What Matters Most"
                  />
                  <p>
                    In the rapidly evolving healthcare landscape, cybersecurity has become a vital concern. Healthcare organizations are increasingly reliant on digital systems for patient care, making them prime targets for cybercriminals. With sensitive patient information and critical health data at stake, it is imperative to implement robust cybersecurity measures to protect against data breaches, ransomware attacks, and other cyber threats.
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
                    title="Comprehensive Cybersecurity Solutions for Healthcare"
                    content=""
                  />
                  <p className="mb-4">
                    Healthcare organizations face unique cybersecurity challenges, including the need to protect patient data, ensure compliance with regulations, and maintain operational continuity. Our tailored cybersecurity solutions are designed to provide a comprehensive defense strategy that addresses the specific vulnerabilities of the healthcare sector.
                    <br />
                    Our Managed Security Operations Center (SOC) service provides continuous monitoring, threat detection, and incident response capabilities. This holistic approach allows us to safeguard your healthcare institution against evolving threats while ensuring compliance with essential regulations such as HIPAA and GDPR.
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
                    <span className="display-4 text-primary fw-bold">80%</span>
                    <p>of healthcare organizations have experienced a data breach in the past year, emphasizing the urgent need for enhanced cybersecurity measures.</p>
                    <hr className="light-bg" />
                  </div>
                  <div className="mb-4">
                    <span className="display-4 text-primary fw-bold">70%</span>
                    <p>of healthcare executives consider cybersecurity a top priority, recognizing the need for a proactive approach to protect patient data.</p>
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
                    title="Prasanvi's Expertise in Healthcare Cybersecurity Solutions"
                    content="Delivery"
                  />
                </Col>
              </Row>
              <Row>
                <Col md={4} className="mb-4 mb-md-0">
                  <InfoBox2
                    icon="flaticon-idea-1"
                    title="Advanced Patient Data Protection"
                    description="Prasanvi offers tailored cybersecurity solutions to ensure the confidentiality and integrity of sensitive patient data."
                  />
                </Col>
                <Col md={4} className="mb-4 mb-md-0">
                  <InfoBox2
                    icon="flaticon-diamond"
                    title="Telehealth Security Enhancements"
                    description="Our team implements security measures specifically designed for telehealth services, safeguarding patient interactions and data."
                  />
                </Col>
                <Col md={4}>
                  <InfoBox2
                    line="none"
                    icon="flaticon-rocket"
                    title="Regulatory Compliance and Risk Mitigation"
                    description="Prasanvi helps healthcare organizations comply with regulatory requirements while effectively managing risks associated with cybersecurity threats."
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


export default Healthcare;
