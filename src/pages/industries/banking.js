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

function Banking() {
  const listItems1 = [
    { id: 1, item: 'Comprehensive risk assessment', url: '#' },
    { id: 2, item: 'Real-time threat detection', url: '#' },
    { id: 3, item: 'Regulatory compliance assurance', url: '#' },
    { id: 4, item: 'Incident response planning', url: '#' },
  ];
  const listItems2 = [
    { id: 1, item: 'How secure is my data?', url: '#' },
    { id: 2, item: 'What are the latest cybersecurity threats?', url: '#' },
    { id: 3, item: 'How can I improve my defenses?', url: '#' },
    { id: 4, item: 'What compliance standards do I need to follow?', url: '#' },
  ];

  return (
    <>
      <div className="site-content">
        <PageHeader
          title="Banking & Finance"
          description="Navigating the complexities of financial security to safeguard your future."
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
                    title="Protecting Your Financial Assets: The Importance of Cybersecurity in Banking"
                  />
                  <p>
                    In the ever-evolving landscape of the banking and finance sector, cybersecurity has emerged as a critical focus. With increasing digital transactions, the risk of cyber threats has grown exponentially. Banks and financial institutions not only manage sensitive client data but also deal with vast amounts of monetary transactions, making them prime targets for cybercriminals.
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
                    title="Safeguarding Your Financial Future with Robust Cybersecurity Solutions"
                    content=""
                  />
                  <p className="mb-4">
                    From data breaches and phishing attacks to ransomware and insider threats, the banking and finance industries face a plethora of cybersecurity challenges. Our tailored solutions are designed to provide a 360° protection strategy that addresses the unique vulnerabilities of financial institutions.
                    <br />
                    We offer a Managed Security Operations Center (SOC) service that ensures constant monitoring, real-time threat intelligence, and incident response capabilities. This all-encompassing approach allows us to protect your institution against evolving threats and ensure compliance with critical regulatory standards, such as PCI DSS, GDPR, and SOX.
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
                    <span className="display-4 text-primary fw-bold">95%</span>
                    <p>of financial institutions experienced a cyber attack in the past year, underscoring the need for robust cybersecurity measures.</p>
                    <hr className="light-bg" />
                  </div>
                  <div className="mb-4">
                    <span className="display-4 text-primary fw-bold">60%</span>
                    <p>of businesses in the banking sector cite cybersecurity as their top priority for the next five years.</p>
                    <hr className="light-bg" />
                  </div>
                </Col>
              </Row>
            </Container>
          </section>

          {/* <section className="section-ptb bg-light">
            <Container>
              <Row className="justify-content-center">
                <Col lg={12}>
                  <SectionTitle
                    extraClass="text-center"
                    title="Key Sectors We Serve in Banking & Finance"
                    content=""
                  />
                </Col>
              </Row>
              <Row>
                <Col sm={12}>
                  <Swiper
                    className="swiper-slider-light"
                    spaceBetween={30}
                    slidesPerView={4}
                    autoplay={{ delay: 2000 }}
                    speed={1200}
                    loop={true}
                    modules={[Autoplay, A11y]}
                    breakpoints={{
                      0: {
                        slidesPerView: 1,
                      },
                      575: {
                        slidesPerView: 2,
                      },
                      768: {
                        slidesPerView: 3,
                      },
                      992: {
                        slidesPerView: 4,
                      },
                    }}
                  >
                    {CatData2.map((val, ind) => {
                      return (
                        <SwiperSlide key={ind}>
                          <CategoryBoxStyle1
                            key={val.id}
                            icon={val.icon}
                            title={val.title}
                            content={val.content}
                          />
                        </SwiperSlide>
                      );
                    })}
                  </Swiper>
                </Col>
              </Row>
            </Container>
          </section> */}

          <section className="section-pb">
            <Container>
              <Row className="justify-content-center">
                <Col xl={9} lg={10}>
                  <SectionTitle
                    extraClass="text-center"
                    title="Prasanvi's Expertise in Banking & Finance Cybersecurity Solutions"
                    content="Delivery"
                  />
                </Col>
              </Row>
              <Row>
                <Col md={4} className="mb-4 mb-md-0">
                  <InfoBox2
                    icon="flaticon-idea-1"
                    title="Strategic Risk Management for Financial Institutions"
                    description="Prasanvi provides tailored cybersecurity solutions that align with the specific needs of banking and finance sectors, ensuring your assets and data are protected against evolving threats."
                  />
                </Col>
                <Col md={4} className="mb-4 mb-md-0">
                  <InfoBox2
                    icon="flaticon-diamond"
                    title="Proactive Defense Mechanisms"
                    description="Our team of cybersecurity experts works to implement proactive measures that protect your financial networks, quickly addressing any vulnerabilities or attacks that arise."
                  />
                </Col>
                <Col md={4}>
                  <InfoBox2
                    line="none"
                    icon="flaticon-rocket"
                    title="Regulatory Compliance and Cyber Resilience"
                    description="Prasanvi ensures that your financial institution meets all regulatory requirements while enhancing overall cyber resilience, protecting sensitive customer data, and ensuring swift incident reporting."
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


export default Banking;
