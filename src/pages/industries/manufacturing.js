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

function Manufacturing() {
  const listItems1 = [
    { id: 1, item: 'Having clarity of purpose', url: '#' },
    { id: 2, item: 'We know that the Law', url: '#' },
    { id: 3, item: 'We will attract confusion', url: '#' },
    { id: 4, item: 'The sad thing is the majority', url: '$' },
  ];
  const listItems2 = [
    { id: 1, item: 'What do I really want? What does success', url: '#' },
    { id: 2, item: 'Why do I want a particular thing', url: '#' },
    { id: 3, item: 'How will this achievement change my life', url: '#' },
    { id: 4, item: 'How can I use this success to make', url: '$' },
  ];

  return (
    <>
      <div className="site-content">
        <PageHeader
          title="Manufacturing & Telecommunication"
          description="It really comes down to understanding the steps in the process and then executing on those steps."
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
                    title="From Manufacturer Floor to Telecommunication Networks: Strengthening Cyber Defence Through Ingenious Services"
                  />
                  {/* <h4 className="mb-5">
                    There are basically six key areas to higher achievement.
                    Some people will tell you there are four while others may
                    tell you there are eight. One thing for certain though, is
                    that irrespective of the number of steps the experts talk
                    about, they all originate from the same roots.
                  </h4> */}
                  <p>
                    In today’s rapidly evolving digital landscape, the manufacturing and telecom industries have become prime targets for cyber threats. The integration of advanced technologies, interconnected devices, and data-driven processes has created new avenues for malicious actors to exploit vulnerabilities. Both manufacturing and telecom companies handle vast amounts of data and rely heavily on digital infrastructures. As a result, they face unique cybersecurity challenges that demand tailored solutions.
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
                    title="Guarding the Manufacturing and Telecom Frontiers by Staying Ahead in the Field"
                    content=""
                  />
                  <p className="mb-4">
                    From,
                    Intellectual property theft
                    Supply chain disruption
                    Ransomware attacks in manufacturing
                    To,

                    Data breaches
                    Network vulnerabilities
                    DDoS attacks in telecom
                    
                    We take a comprehensive 360° approach to cybersecurity, understanding that a single layer of protection is no longer sufficient in the face of sophisticated threats. One of our key offerings is the Managed Security Operations Center (SOC) services, which provide a high-value solution for enterprises seeking full-spectrum cybersecurity coverage.

                    This all-in-one solution consolidates data visibility from machines, networks, and the cloud while overlaying security analytics, intrusion detection, vulnerability assessment, incident response, and regulatory compliance to ensure adherence to GDPR, NIST, SOC 2, HIPAA, and PCI standards.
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
                    <span className="display-4 text-primary fw-bold">9%</span>
                    <p>of all cyber-attacks in 2020 were targeted at manufacturing making it the second-most targeted industry.</p>
                    <hr className="light-bg" />
                  </div>
                  <div className="mb-4">
                    <span className="display-4 text-primary fw-bold">
                      51%
                    </span>
                    <p>increase in cyber-attacks makes telecommunication the third-most targeted industry.</p>
                    <hr className="light-bg" />
                  </div>
                  {/* <div>
                    <span className="display-4 text-primary fw-bold">
                      Increased
                    </span>
                    <p className="mb-0">
                      Award-winning website design & creative digital agency
                      services
                    </p>
                  </div> */}
                </Col>
              </Row>
              <Row></Row>
            </Container>
          </section>
{/* 
          <section className="section-ptb">
            <Container>
              <Row>
                <SectionTitle
                  extraClass=""
                  title="We excel in our industry so that you can get in yours."
                  content="See some of the industries we have vast experience working in as a full-service marketing agency."
                />
                <CategoryGridList
                  className="grid-wrapper grid-lg-4 grid-md-3 grid-sm-2 grid-xs-1"
                  link={false}
                />
              </Row>
            </Container>
          </section> */}
{/* 
          <section className="section-ptb bg-light">
            <Container>
              <Row className="justify-content-center">
                <Col lg={12}>
                  <SectionTitle
                    extraClass="text-center"
                    title="The industry sectors we served include"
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
                    loopedslides={1}
                    modules={[Autoplay, A11y]}
                    breakpoints={{
                      0: {
                        slidesPerView: 1, // This is 574 to 0 View
                      },
                      575: {
                        slidesPerView: 2, // This is 767 to 575 View
                      },
                      768: {
                        slidesPerView: 3, // This is 992 to 768 View
                      },
                      992: {
                        slidesPerView: 3, // This is 1099 to 992 View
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
                    title="Prasanvi Expert Grade of Solutions for Improving Cyber Defences"
                    content="Delivery"
                  />
                </Col>
              </Row>
              <Row>
                <Col md={4} className="mb-4 mb-md-0">
                  <InfoBox2
                    icon="flaticon-idea-1"
                    title="Analytical Strategy Followed for Eliminating the Foreseen Threat"
                    description="Prasanvi provides reliable cybersecurity solutions for network applications and data protection by utilising risk-based assessments. By bridging gaps and fusing cyber risk with fraud reporting, the firm equips the industrial and telecom sectors with secure practices and technologies."
                  />
                </Col>
                <Col md={4} className="mb-4 mb-md-0">
                  <InfoBox2
                    icon="flaticon-diamond"
                    title="Encouraging Proactive Cybersecurity Measures for Industries to Follow"
                    description="Healthcare networks are protected and assessed by the dedicated group of cybersecurity experts at Prasanvi, which also reacts rapidly to any assaults. Innovative technologies including server-based computing, digital workspaces, zero clients, and strict authentication ensure complete protection."
                  />
                </Col>
                <Col md={4}>
                  <InfoBox2
                    line="none"
                    icon="flaticon-rocket"
                    title="Distributing Legally Biddable Prasanvi Cybersecurity Services"
                    description="Prasanvi provides a wide range of cybersecurity compliance services while guaranteeing that federal regulations are fulfilled. Cyber resilience is significantly increased by safeguarding sensitive data, implementing strong frameworks, and ensuring incident reporting adheres to industry-specific requirements."
                  />
                </Col>
              </Row>
            </Container>
          </section>



          {/* <section className="section-ptb bg-secondary">
            <Container>
              <Row className="align-items-center">
                <Col>
                  <Swiper
                    className="swiper-slider-light"
                    modules={[Navigation, A11y]}
                    navigation
                    spaceBetween={30}
                    slidesPerView={1}
                  >
                    {TestimonialList.map((val, ind) => {
                      return (
                        <SwiperSlide key={ind}>
                          {' '}
                          <TestimonialStyle1
                            key={ind}
                            extraClass="testimonial-light"
                            authorImg={val.authorImg}
                            authorName={val.authorName}
                            authorPosition={val.authorPosition}
                            description={val.description}
                          />
                        </SwiperSlide>
                      );
                    })}
                  </Swiper>
                </Col>
              </Row>
            </Container>
          </section> */}

          {/* <section className="section-pt">
            <Container>
              <Row className="justify-content-center">
                <Col xl={9} lg={10}>
                  <SectionTitle
                    extraClass="text-center"
                    title={[
                      <span>What's next?</span>,
                      ' our latest client stories',
                    ]}
                    content="We love what we do. Our clients tell us the same thing."
                  />
                </Col>
              </Row>
              <Row>
                <Col>
                  <Swiper
                    modules={[Pagination, A11y]}
                    spaceBetween={30}
                    slidesPerView={3}
                    pagination={{ clickable: true }}
                    breakpoints={{
                      0: {
                        slidesPerView: 1, // This is 574 to 0 View
                      },
                      575: {
                        slidesPerView: 2, // This is 767 to 575 View
                      },
                      768: {
                        slidesPerView: 3, // This is 992 to 768 View
                      },
                    }}
                  >
                    {CaseStudyList.map((val, ind) => {
                      return (
                        <SwiperSlide key={ind}>
                          {' '}
                          <CaseStudyStyle2
                            key={ind}
                            id={val.id}
                            image={val.imgsrc}
                            title={val.title}
                            category={val.category}
                            description={val.description}
                          />
                        </SwiperSlide>
                      );
                    })}
                  </Swiper>
                </Col>
              </Row>
            </Container>
          </section>

          <section className="section-ptb">
            <Container>
              <Row>
                <Col>
                  <div className="service-wrapper grid-wrapper grid-lg-3 grid-md-2 grid-sm-2 grid-xs-1">
                    <ServiceBoxStyle2
                      title="Careers"
                      content="Walkout 10 years into your future and feel how it feels to carry on doing the same thing."
                      buttonText="View Positions"
                      buttonLink="/careers"
                    />
                    <ServiceBoxStyle2
                      title="Latest News"
                      content="This path is just like today, with one difference: you have 10 fewer years remaining in your life."
                      buttonText="Read Articles"
                      buttonLink="/blog"
                    />
                    <ServiceBoxStyle2
                      title="Contact"
                      content="I want you to think about how you will feel in 10 years if you continue doing the exact same things."
                      buttonText="Get in Touch"
                      buttonLink="/contact"
                    />
                  </div>
                </Col>
              </Row>
            </Container>
          </section> */}
        </div>
      </div>
    </>
  );
}

export default Manufacturing;
