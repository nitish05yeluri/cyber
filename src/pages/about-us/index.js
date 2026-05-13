import React from 'react';

// Libraries
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Navigation, A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Components
import PageHeader from '../../layouts/page-header/PageHeader';
import SectionTitle from '../../component/section-title/section-title';
import ImageGallery from '../../component/image-gallery';
import Counter from '../../component/counter/counter';
import TestimonialStyle1 from '../../component/testimonial/testimonial-item';
import ClientLogo from '../../component/client-logo';
import ActionBox from '../../component/action-box';
import Button from '../../component/button/button';

// Site Data
import ImageGalleryList, { ImageGalleryList2 } from '../../data/image-gallery';
import TestimonialList from '../../data/testimonial-list';
import { AwardLogoList } from '../../data/client-logo-list';

function AboutUs() {
  return (
    <>
      <div className="site-content">
        <PageHeader
          title="About"
          description="Our Expertise. Know more about what we do"
          breadCrumbItems={[
            { label: 'Home', path: '/' },
            { label: 'Pages', path: '#' },
            { label: 'About Us', path: '#', active: true },
          ]}
        />
        <div className="content-wrapper">
          <section className="section-pt">
            <Container>
              <Row className="justify-content-center">
                <Col lg={9}>
                  <SectionTitle
                    extraClass="text-center"
                    title="Established 2020 in Prasanvi has been offering world-class information technology."
                    content="At Prasanvi CSS, we specialize in safeguarding your business through advanced cybersecurity solutions, seamless compliance integration, and a proactive approach to identifying vulnerabilities. Our expert team is dedicated to ensuring your digital infrastructure is secure, resilient, and ready for the evolving threat landscape."
                  />
                </Col>
              </Row>
              <Row className="">
                <Col md={3}></Col>
                <Col md={2} className="position-relative">
                  <h1 className="year">2020</h1>
                </Col>
                <Col md={5} className="col-md-5">
                  <div className="timeline-text">
                    <p>
                      {' '}
                      At Prasanvi CSS, we understand the challenges businesses face in staying ahead of these threats. That’s why we offer a comprehensive suite of security services designed to provide end-to-end protection.
                    </p>
                    <p className="border-start ps-3 font-italic">
                    Our expertise spans across various domains of cybersecurity, including Application Security, Infrastructure Security, DevSecOps, and Compliance Management.
                    </p>
                    <p className="mb-0">
                      We pride ourselves on our ability to tailor our services to meet the unique needs of each client. Whether you are a startup looking to establish a security baseline or a large enterprise seeking to enhance your existing security posture, Prasanvi CSS has the expertise and resources to help you achieve your goals.
                    </p>
                  </div>
                </Col>
                <Col md={2}></Col>
              </Row>
            </Container>
          </section>

          <section className="section-ptb">
            <Container fluid>
              <Row>
                <div className="portfolio-gallery grid-wrapper grid-lg-4 grid-md-3 grid-sm-1 grid-align-center">
                  <ImageGallery
                    items="8"
                    theme="gallery-style-2"
                    data={ImageGalleryList2}
                  />
                </div>
              </Row>
            </Container>
          </section>

          {/* <section className="section-xs-ptb border">
            <Container>
              <Row>
                <Col lg={3} sm={6}>
                  <Counter
                    className="counter-grey"
                    countStart="0"
                    countEnd="1790"
                    countIcon="flaticon-emoji"
                    countTitle="Happy Clients"
                  />
                </Col>
                <Col lg={3} sm={6}>
                  <Counter
                    className="counter-grey"
                    countStart="0"
                    countEnd="245"
                    countIcon="flaticon-trophy"
                    countTitle="Skilled Experts"
                  />
                </Col>
                <Col lg={3} sm={6}>
                  <Counter
                    className="counter-grey"
                    countStart="0"
                    countEnd="491"
                    countIcon="flaticon-strong"
                    countTitle="Finished Projects"
                  />
                </Col>
                <Col lg={3} sm={6}>
                  <Counter
                    className="counter-grey"
                    countStart="0"
                    countEnd="1090"
                    countIcon="flaticon-icon-149196"
                    countTitle="Media Posts"
                  />
                </Col>
              </Row>
            </Container>
          </section> */}

          {/* <section className="section-pt">
            <Container>
              <Row className="align-items-center">
                <Col>
                  <Swiper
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

          {/* <section className="section-ptb">
            <Container>
              <Row className="align-items-center justify-content-center">
                <Col xl={3} lg={4} md={4} className="mb-4 mb-md-0">
                  <h5 className="text-primary mb-0">Awards and Nominees</h5>
                </Col>
                <Col xl={9} lg={8} md={8}>
                  <div className="our-clients-main">
                    <Swiper
                      modules={[A11y]}
                      spaceBetween={30}
                      slidesPerView={4}
                    >
                      {AwardLogoList.map((val, ind) => {
                        return (
                          <SwiperSlide key={ind}>
                            <ClientLogo
                              key={ind}
                              className="cl-size-md"
                              theme="logo-grayscale"
                              data={val.imgSrc}
                            />
                          </SwiperSlide>
                        );
                      })}
                    </Swiper>
                  </div>
                </Col>
              </Row>
            </Container>
          </section> */}

          <section className="section-pb">
            <Container>
              <Row>
                <Col sm={12}>
                  <ActionBox
                    btnClass="btn-primary-round text-light"
                    title="Are you ready for a better, safer, more productive, stressfree business?"
                    content="Stop worrying about Cyber Security problems. Focus on your business. Let us provide the best Cyber Security Services you deserve. Let’s Discuss about your Cyber Security Risks & Requirements."
                    btnText="Contact us Now"
                    btnURL="/contact"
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

export default AboutUs;
