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

function It() {
  const listItems1 = [
    { id: 1, item: 'Data protection and encryption', url: '#' },
    { id: 2, item: 'Cloud security solutions', url: '#' },
    { id: 3, item: 'Multi-factor authentication', url: '#' },
    { id: 4, item: 'Incident management and response', url: '#' },
  ];
  const listItems2 = [
    { id: 1, item: 'What are the common cyber threats in IT and retail?', url: '#' },
    { id: 2, item: 'How can I protect my customer data?', url: '#' },
    { id: 3, item: 'What compliance regulations do I need to follow?', url: '#' },
    { id: 4, item: 'How can I improve my cybersecurity posture?', url: '#' },
  ];

  return (
    <>
      <div className="site-content">
        <PageHeader
          title="IT, ITes & Retail Industry"
          description="Securing digital landscapes and customer experiences through robust cybersecurity solutions."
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
                    title="Cybersecurity in the Digital Age: Protecting IT, ITes, and Retail"
                  />
                  <p>
                    As the IT, ITES, and retail industries continue to evolve with technology, the importance of cybersecurity has become paramount. With increased reliance on digital platforms for business operations and customer interactions, organizations must ensure the security of sensitive data and protect against various cyber threats. From data breaches to advanced persistent threats, safeguarding digital assets is crucial for maintaining customer trust and business integrity.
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
                    title="Comprehensive Cybersecurity Solutions for IT and Retail"
                    content=""
                  />
                  <p className="mb-4">
                    Organizations in the IT, ITES, and retail sectors face a myriad of cybersecurity challenges, including data leaks, ransomware attacks, and compliance issues. Our tailored cybersecurity solutions are designed to provide a robust defense strategy that addresses the unique vulnerabilities faced by these industries.
                    <br />
                    Our Managed Security Operations Center (SOC) service offers continuous monitoring, threat intelligence, and rapid incident response. By leveraging advanced security technologies, we ensure that your organization can swiftly respond to threats while complying with regulations such as PCI DSS and GDPR.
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
                    <p>of retail businesses have reported experiencing a cyber attack in the past year, highlighting the urgent need for improved cybersecurity measures.</p>
                    <hr className="light-bg" />
                  </div>
                  <div className="mb-4">
                    <span className="display-4 text-primary fw-bold">90%</span>
                    <p>of IT leaders view cybersecurity as a top priority for their organization’s growth and sustainability.</p>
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
                    title="Prasanvi's Expertise in Cybersecurity for IT, ITes & Retail"
                    content="Delivery"
                  />
                </Col>
              </Row>
              <Row>
                <Col md={4} className="mb-4 mb-md-0">
                  <InfoBox2
                    icon="flaticon-idea-1"
                    title="Robust Data Protection Strategies"
                    description="Prasanvi delivers comprehensive data protection solutions tailored for IT and retail sectors, ensuring the confidentiality and integrity of customer data."
                  />
                </Col>
                <Col md={4} className="mb-4 mb-md-0">
                  <InfoBox2
                    icon="flaticon-diamond"
                    title="Enhanced Threat Detection"
                    description="Our advanced threat detection technologies provide real-time monitoring and analysis to identify and mitigate potential threats before they escalate."
                  />
                </Col>
                <Col md={4}>
                  <InfoBox2
                    line="none"
                    icon="flaticon-rocket"
                    title="Compliance and Risk Management"
                    description="Prasanvi ensures that your organization meets all relevant compliance requirements while effectively managing risks associated with cybersecurity threats."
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


export default It;
