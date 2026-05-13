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
import ClientLogo from '../../component/client-logo';
import SectionTitle from '../../component/section-title/section-title';
import Services from '../../component/services/services-item';
import { CategoryBoxStyle2 } from '../../component/category-box';
import ActionBox, { ActionBoxMini } from '../../component/action-box';
import CaseStudyStyle1 from '../../component/case-study';
import { TestimonialStyle2 } from '../../component/testimonial/testimonial-item';
import Counter from '../../component/counter/counter';
import BlogItem from '../../component/blog';
import Button from '../../component/button/button';

// Site Data
import { AwardLogoList, ClientLogoList2 } from '../../data/client-logo-list';
import CatData from '../../data/category-box-list2';
import ServicesList from '../../data/services-list';
import OfferList from '../../data/offer-list';
import CaseStudyList from '../../data/case-study-list';
import TestimonialList from '../../data/testimonial-list';
import BlogList from '../../data/blog-list';
import TestimonialImg from '../../assets/images/services/services-img1.webp';

// Page Section
import Slider from './slider';
import CategoryList from './category-list';
import TabSection from './tab';

//Templates
import DigitalStrategy2 from '../../template/digital-strategy-2';
import SearchEngineOptimization2 from '../../template/search-engine-optimization-2';
import ECommerceSolution2 from '../../template/e-commerce-solution-2';
import WebsiteDevelopment2 from '../../template/website-development-2';


import '../../component/services/services.scss';

import FeatureStepList, {
  FeatureTimelineList,
} from '../../data/feature-step-list';
import FeatureStep, {
  FeatureTimeline,
} from '../../component/feature-step/feature-step';
import InfrastructureSecurity from '../../template/infrastructure-security';
import SecurityTools from '../../template/security-tools';
const specificIds = [12, 1, 11, 27, 25, 46]; 
function HomeIndex() {
  return (
    <>
      <div className="site-content homepage">
        <div className="content-wrapper">
          {/* Main Banner Slider */}
          <Slider />

          {/* <section className="our-clients-section ">
            <Container>
              <Row>
                <Col>
                  <div className="brand-logos">
                    <div className="client-title">
                      <h5 className="title">Our Clients</h5>
                      <div className="svg-item"></div>
                    </div>
                    <div className="our-clients-main">
                      <Swiper
                        modules={[A11y]}
                        spaceBetween={30}
                        slidesPerView={5}
                        breakpoints={{
                          0: {
                            slidesPerView: 2, // This is 574 to 0 View
                          },
                          575: {
                            slidesPerView: 3, // This is 767 to 575 View
                          },
                          768: {
                            slidesPerView: 4, // This is 992 to 768 View
                          },
                          992: {
                            slidesPerView: 3, // This is 1099 to 992 View
                          },
                          1200: {
                            slidesPerView: 5, // This is Desktop to 1200 View
                          },
                        }}
                      >
                        {ClientLogoList2.map((val, ind) => {
                          return (
                            <SwiperSlide key={ind}>
                              <ClientLogo
                                key={ind}
                                className="cl-size-sm"
                                theme="logo-light"
                                data={val.imgSrc}
                              />
                            </SwiperSlide>
                          );
                        })}
                      </Swiper>
                    </div>
                    <div className="client-btn">
                      <Button
                        btnClass="btn-primary-round text-white"
                        btnText="Case Studies"
                        btnURL="/case-study"
                      />
                    </div>
                  </div>
                </Col>
              </Row>
            </Container>
          </section> */}


          {/* Our Core Services */}
          {/* <section className="section-ptb">
            <Container>
              <Row className="justify-content-center">
                <Col xl={9} lg={10}>
                  <div className="section-title text-center">
                    <h2 className="title">
                      <span>Our Core</span> Services
                    </h2>
                    <p>
                      We deliver a comprehensive range of services designed to meet your specific needs. From start to finish, our solutions ensure efficiency, reliability, and excellence in every project.
                    </p>
                  </div>
                </Col>
              </Row>
              <Row>
                <Col sm={12}>
                  <div className="service-wrapper grid-wrapper grid-lg-4 grid-md-2 grid-sm-1 grid-xs-1">
                    <div className="feature-info feature-info-style-01">
                      <div className="feature-info-icon">
                        <i className="flaticon-data"></i>
                      </div>
                      <div className="feature-info-content">
                        <h5 className="feature-info-title">Application Security & Penetration Testing</h5>
                        <ul>
                          <li>Web Application Security assessment</li>
                          <li>Mobile Security assessment</li>
                          <li>Android</li>
                          <li>iOS/MAC</li>
                          <li>STB ( SetTopBox )</li>
                          <li>JioPhone TV variant</li>
                          <li>Web Penetration Testing a ssessment</li>
                          <li>Source Code Analysis & Review (SAST)</li>
                          <li>API Security assessment</li>
                          <li>VA PT</li>
                        </ul>
                      </div>
                    </div>

                    <div className="feature-info feature-info-style-01">
                      <div className="feature-info-icon">
                        <i className="flaticon-data"></i>
                      </div>
                      <div className="feature-info-content">
                        <h5 className="feature-info-title">DevSecOps & Shift left</h5>
                        <ul>
                          <li>DevSecOps Adaption & Infrastructure Setup</li>
                          <li>Security tools integration in DevOps pipeline & automation
                            <ul>
                              <li>
                                Secure Code Analysis SAST integration
                                <ul><li>
                                  Fortify or other equivalent
                                </li></ul>
                              </li>

                              <li>Open Source Code vulnerability assessment & license compliance integration</li>
                              <li>Container Security integration</li>
                              <li>And other open source tools</li>
                            </ul>
                          </li>
                          <li>Secure Design/Architecture Reviews</li>
                        </ul>
                      </div>
                    </div>

                    <div className="feature-info feature-info-style-01">
                      <div className="feature-info-icon">
                        <i className="flaticon-data"></i>
                      </div>
                      <div className="feature-info-content">
                        <h5 className="feature-info-title">Infrastructure Security</h5>
                        <ul>
                          <li>Infrastructure Security vulnerability assessment</li>
                          <li>Cloud infrastructure security assessment</li>
                          <li>Network security assessment</li>
                          <li>Cyber security benchmarking or maturity assessment</li>
                          <li>Red team assessments</li>
                        </ul>
                      </div>
                    </div>

                    <div className="feature-info feature-info-style-01">
                      <div className="feature-info-icon">
                        <i className="flaticon-data"></i>
                      </div>
                      <div className="feature-info-content">
                        <h5 className="feature-info-title">Security Tools, Standards, Certification & Compliance</h5>
                        <ul>
                          <li>Security Tools
                            <ul>
                              <li>BurpSuite Pro</li>
                              <li>Nessus</li>
                              <li>Metasploit</li>
                              <li>Fortify</li>
                              <li>WebInspect</li>
                              <li>BlackDuck</li>
                              <li>Many open source tools</li>
                            </ul>
                          </li>
                          <li>Security
                            Standards/Compliance/References
                            <ul>
                              <li>OWASP</li>
                              <li>PCI DSS</li>
                              <li>NIST</li>
                              <li>HIPAA</li>
                              <li>GDPR</li>
                              <li>IT Act/Aadhaar/RBI compliance</li>
                              <li>And other industry standards etc.</li>
                            </ul>
                          </li>
                          <li>ISO 27001, PCI DSS Compliance Readiness programs & periodic exercises</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </Col>
              </Row>
            </Container>
          </section> */}


          <section className="section-pt">
            <Container>
              <Row className="justify-content-center">
                <Col lg={9}>
                  <SectionTitle
                    extraClass="text-center"
                    title="Our Core Services"
                    content="We deliver a comprehensive range of services designed to meet your specific needs. From start to finish, our solutions ensure efficiency, reliability, and excellence in every project."
                  />
                </Col>
              </Row>
              <DigitalStrategy2 />
            </Container>
          </section>

          <section className="section-pt">
            <Container>
              <SearchEngineOptimization2 />
            </Container>
          </section>

          <section className="section-pt">
            <Container>
              <InfrastructureSecurity />
            </Container>
          </section>

          <section className="section-ptb">
            <Container>
              <SecurityTools />
            </Container>
          </section>



          {/* Counter */}
          <section className="section-sm-ptb bg-secondary bg-clients">
            <Container>
              <Row>
                <Col lg={3} sm={6} className="mb-5 mb-lg-0">
                  <Counter
                    className="counter-light"
                    countStart="0"
                    countEnd="650"
                    countIcon="flaticon-emoji"
                    countTitle="Happy Clients"
                  />
                </Col>
                <Col lg={3} sm={6} className="mb-5 mb-lg-0">
                  <Counter
                    className="counter-light"
                    countStart="0"
                    countEnd="245"
                    countIcon="flaticon-trophy"
                    countTitle="Skilled Experts"
                  />
                </Col>
                <Col lg={3} sm={6} className="mb-5 mb-sm-0">
                  <Counter
                    className="counter-light"
                    countStart="0"
                    countEnd="81"
                    countIcon="flaticon-strong"
                    countTitle="Security Programs"
                  />
                </Col>
                <Col lg={3} sm={6}>
                  <Counter
                    className="counter-light"
                    countStart="0"
                    countEnd="1090"
                    countIcon="flaticon-icon-149196"
                    countTitle="Engagements"
                  />
                </Col>
              </Row>
            </Container>
          </section>

          {/* Services */}
          <section className="section-ptb">
            <Container>
              <Row>
                <Col lg={4} className="mb-5 mb-lg-0">
                  <div className="sticky-top custom-sticky">
                    <SectionTitle
                      extraClass="mb-4"
                      title="Strengthen your Cyber Defence & Protect Against Tomorrow’s Attacks."
                      content="Prasanvi is a trusted leader in cybersecurity consulting, specializing in securing IT infrastructure and assets for top enterprises worldwide."
                    />
                    {/* <Button
                      btnClass="btn-primary-round"
                      btnText="See All Services"
                      btnURL="/service"
                    /> */}
                  </div>
                </Col>
                <Col lg={8}>
                  <div className="service-wrapper grid-wrapper box-up-down grid-lg-2 grid-md-2 grid-sm-2 grid-xs-1">

                    {ServicesList.filter(({ id }) => specificIds.includes(id)).map((val, ind) => {
                      return (
                        <Services
                          key={ind}
                          theme="feature-info-style-01"
                          imgsrc={val.imgsrc}
                          icon={val.icon}
                          title={val.title}
                          description={val.description}
                          id={val.id}
                          servicesurl={val.servicesurl}
                        />
                      );
                    })}
                  </div>
                </Col>
              </Row>
            </Container>
          </section>

          {/* Established in 2020 */}
          <section className="section-ptb">
            <Container>
              <Row className="justify-content-center pb-4 pb-md-5">
                <Col lg={10}>
                  <div className="d-md-flex align-items-center">
                    <div className="me-4">
                      <p className="mb-0">Established in</p>
                      <h3 className="display-2 fw-bold text-primary mb-0">
                        2020
                      </h3>
                    </div>
                    <div className="me-3">
                      <h2 className="mb-0">
                        We enable constant organizational transformation at speed
                        and scale.
                      </h2>
                    </div>
                  </div>
                </Col>
              </Row>
              <Row className="align-items-center">
                <Col lg={12}>
                  <TabSection />
                </Col>
              </Row>
            </Container>
          </section>


          {/* Timeline */}
          <section className="section-ptb bg-third">
            <Container>
              <Row>
                <Col lg={6} className="mb-5 mr-3 mb-lg-0">
                  <div className="sticky-top custom-sticky">
                    <SectionTitle
                      extraClass="mb-4"
                      title="Choose Prasanvi as Your Trusted Penetration Testing Service Provider"
                      content="Prasanvi is a trusted leader in cybersecurity consulting, specializing in securing IT infrastructure and assets for top enterprises worldwide."
                    />
                    {/* <Button
                      btnClass="btn-primary-round"
                      btnText="See All Services"
                      btnURL="/service"
                    /> */}
                  </div>
                </Col>
                <Col lg={6}>
                  <div className="feature-step-wrapper">
                    {FeatureTimelineList.map((val, ind) => {
                      if (ind < 5) {
                        return (
                          <FeatureTimeline
                            key={ind}
                            extraClass=""
                            featureImg={val.featureImg}
                            stepNumber={val.stepNumber}
                            title={val.title}
                            description={val.description}
                          />
                        );
                      }
                      return null;
                    })}
                  </div>
                </Col>
              </Row>
            </Container>
          </section>

          {/* We excel Industries */}
          <section className="section-ptb bg-secondary bg-industry">
            <Container>
              <Row className="">
                <Col lg={6}>
                  <Row className="">
                    <SectionTitle
                      extraClass="section-title-light mb-0"
                      title="We excel in our industry so that you can get in yours."
                    />
                    <p className="lead text-white mb-0">
                      We offer expertise across various industries. See some of
                      the industries we have vast experience working as safeguarding your business through advanced cybersecurity solutions
                    </p>
                  </Row>
                </Col>
                <Col lg={6}>
                  <Row className="">
                    <CategoryList />
                  </Row>
                </Col>
              </Row>
              <Row className="mt-5">
                {/* <Col sm={12} className="d-md-flex justify-content-center">
                  <ActionBoxMini
                    btnClass="btn-primary-round text-white"
                    extraClass="action-box-light"
                    content="We provide solutions for all types of big industries"
                    btnText="Browse Industries"
                    btnURL="/industries"
                  />
                </Col> */}
              </Row>
            </Container>
          </section>

          {/* Compliance */}
          <section className="section-ptb bg-light">
            <Container>
              <Row className="justify-content-center">
                <Col xl={9} lg={10}>
                  {/* <SectionTitle
                    extraClass="text-center"
                    title="Choose Prasanvi as Your Trusted Penetration Testing Service Provider"
                    content="Fortune 100 companies and established brands trust our enterprise software development."
                  /> */}
                </Col>
              </Row>
              <Row>
                {CatData.map((val, item) => {
                  return (
                    <Col
                      xs={12}
                      sm={6}
                      md={6}
                      lg={6}
                      key={item}
                      className="mb-4 mb-lg-0"
                    >
                      <CategoryBoxStyle2
                        key={item}
                        icon={val.icon}
                        className={val.className}
                        title={val.title}
                        id={val.id}
                        // list={val.lists}
                        content={val.content}
                      />
                    </Col>
                  );
                })}
              </Row>
              <Row className="mt-5">
                <Col sm={12} className="d-md-flex justify-content-center">
                  <ActionBoxMini
                    btnClass="btn-primary-round"
                    content="Contact us to discuss the goals"
                    btnURL="/contact"
                  />
                </Col>
              </Row>
            </Container>
          </section>

          {/* Case Studies / Career */}
          {/* <section className="section-ptb bg-secondary-half">
            <Container>
              <Row className="justify-content-center">
                <Col xl={9} lg={10}>
                  <div className="section-title section-title-light text-center">
                    <h2 className="title">
                      <span>What's next?</span> our latest client stories
                    </h2>
                    <p>
                      We love what we do. Our clients tell us the same thing.
                    </p>
                  </div>
                </Col>
              </Row>

              <Row>
                <Col sm={12}>
                  <div className="grid-wrapper grid-lg-3 grid-md-2 grid-sm-1 grid-xs-1">
                    {CaseStudyList.map((val, ind) => {
                      if (ind < 4) {
                        return (
                          <CaseStudyStyle1
                            key={ind}
                            id={val.id}
                            extraClass="masonry"
                            image={val.imgsrc}
                            title={val.title}
                            category={val.category}
                            description={val.description}
                          />
                        );
                      }
                      return null;
                    })}
                  </div>
                </Col>
                <Col sm={12} className="d-flex justify-content-center mt-5">
                  <Button
                    btnClass="btn-primary-round"
                    btnText="View all Case Study"
                    btnURL="/case-study"
                  />
                </Col>
              </Row>
            </Container>
          </section> */}

          {/* <section className="section-ptb bg-light">
            <Container>
              <Row>
                <Col lg={4} className="mb-5 mb-lg-0">
                  <div className="sticky-top custom-sticky">
                    <SectionTitle
                      extraClass="mb-4"
                      title="This is what we do and we do it perfectly."
                      content="Please take a look at the range of IT solution services we offer to your brand as a full-service leading marketing agency."
                    />
                    <Button
                      btnClass="btn-primary-round"
                      btnText="See All Services"
                      btnURL="/service"
                    />
                  </div>
                </Col>
                <Col lg={8}>
                  <div className="service-wrapper grid-wrapper box-up-down grid-lg-2 grid-md-2 grid-sm-2 grid-xs-1">
                    {ServicesList.map((val, ind) => {
                      return (
                        <Services
                          key={ind}
                          theme="feature-info-style-01"
                          imgsrc={val.imgsrc}
                          icon={val.icon}
                          title={val.title}
                          description={val.description}
                          id={val.id}
                          servicesurl={val.servicesurl}
                        />
                      );
                    })}
                  </div>
                </Col>
              </Row>
            </Container>
          </section>

          <section className="section-ptb">
            <Container>
              <Row className="align-items-center">
                <Col lg={6} xl={7}>
                  <div className="testimonial-02">
                    <img
                      className="img-fluid"
                      src={TestimonialImg}
                      alt="Slide Img1"
                    />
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
                            <TestimonialStyle2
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
                  </div>
                </Col>
                <Col lg={6} xl={5} className="ps-0 ps-lg-5 mt-5 mt-lg-0">
                  <div className="ps-3 ps-lg-4">
                    <h2 className="mb-4 mb-lg-5">
                      Over 500 clients and 5,000 projects across the globe.
                    </h2>
                    <Button
                      btnClass="btn-primary-round"
                      btnText="Client Success Stories"
                      btnURL="/about-us"
                    />
                    <hr className="mt-5 mb-5" />
                    <h5 className="text-primary m-0">Awards and Nominees</h5>
                    <div className="client-logo-wrapper mt-5 grid-wrapper grid-lg-2 grid-md-4 grid-xs-2 grid-gap-50">
                      {AwardLogoList.map((val, ind) => {
                        if (ind < 4) {
                          return (
                            <ClientLogo
                              key={ind}
                              className="cl-size-md logo-grayscale"
                              data={val.imgSrc}
                            />
                          );
                        }
                        return null;
                      })}
                    </div>
                  </div>
                </Col>
              </Row>
            </Container>
          </section> */}

          {/* Blogs */}
          <section className="section-ptb">
            <Container>
              <Row className="justify-content-center">
                <Col xl={9} lg={10}>
                  <SectionTitle
                    extraClass="text-center"
                    title="Latest news and inspirational stories"
                    content="Check out our latest blog posts, articles, client success stories and essential announcement."
                  />
                </Col>
              </Row>
              <Row>
                <Col lg={8} md={7} className="mb-4">
                  {BlogList.map((val, ind) => {
                    if (ind < 1) {
                      return (
                        <BlogItem
                          key={ind}
                          id={val.id}
                          imgSrc={val.imgSrc}
                          postType={val.postType}
                          category={val.category}
                          date={val.date}
                          title={val.title}
                          description={val.description}
                        />
                      );
                    }
                    return null;
                  })}
                </Col>
                <Col lg={4} md={5}>
                  <div className="blog-wrapper blog-single-col">
                    {BlogList.slice(1).map((val, ind) => {
                      if (ind < 2) {
                        return (
                          <BlogItem
                            key={ind}
                            id={val.id}
                            imgSrc={val.imgSrc}
                            postType={val.postType}
                            category={val.category}
                            date={val.date}
                            title={val.title}
                          />
                        );
                      }
                      return null;
                    })}
                  </div>
                </Col>
              </Row>
              <hr className="mt-5" />
              <Row className="mt-5">
                <Col sm={12} className="d-md-flex justify-content-center">
                  <ActionBoxMini
                    btnClass="btn-primary-round"
                    content="We have articles on a range of topics"
                    btnText="View all Blogs"
                    btnURL="/blog-grid"
                  />
                </Col>
              </Row>
            </Container>
          </section>

          <section className="section-pb">
            <Container>
              <Row>
                <Col sm={12}>
                  <ActionBox
                    btnClass="btn-primary-round text-light"
                    title="Are you ready for a better, safer, more productive, stressfree business?"
                    content="Stop worrying about Cyber Security problems. Focus on your business. Let us provide the best Cyber Security Services you deserve. Let’s Discuss about your Cyber Security Risks & Requirements."
                    btnText="Contact Us Now"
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

export default HomeIndex;
