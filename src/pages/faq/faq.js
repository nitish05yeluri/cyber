import React, { useState } from 'react';

// Libraries
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

// Components
import PageHeader from '../../layouts/page-header/PageHeader';
import AccordionPGS from '../../component/accordion';
import { ActionBoxMini } from '../../component/action-box';
import CareersSection from '../../template/careers-section';
import aboutImage1 from '../../assets/images/choose/Prasanvi Choose Us.webp';
import aboutImage2 from '../../assets/images/choose/Prasanvi Choose Us 2.webp';
import Counter from '../../component/counter/counter';
import List from '../../component/list';
// Site Data
import faqData from '../../data/accordion-list';

function Faq() {
  return (
    <>
      <div className="site-content">
        <PageHeader
          title="Frequently Asked Questions"
          description="Positive pleasure-oriented goals are much more powerful motivators than negative fear-based ones."
        />
        <div className="content-wrapper">


        <section className="section-pt  pb-4">
            <Container>
              <Row className="d-flex align-items-center">
              <div className="col-lg-6 mb-4 mb-lg-0">
        <div className="row g-0 d-flex align-items-end mb-4 mb-sm-2">
          <div className="col-sm-8 pe-sm-2 mb-4 mb-sm-0">
            <img
              className="img-fluid border-radius-5"
              src={aboutImage1}
              alt=""
            />
          </div>
          <div className="col-sm-4">
            <Counter
              className="counter-primary-bg"
              themeColor="counter-light"
              countStart="0"
              countEnd="650"
              countTitle="Happy Clients"
            />
          </div>
        </div>
        <div className="row d-flex justify-content-center">
          <div className="col-sm-6">
            <img
              className="img-fluid border-radius-5"
              src={aboutImage2}
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="col-lg-6 ps-xl-5">
        <h2 className="mb-4">
        Get the Answers You Need
        </h2>
        <p className="mb-4">
        At Prasanvi CSS Pvt Ltd, we understand that cybersecurity can be complex, and every organization has unique concerns and questions. Whether you're looking to understand more about our services, compliance requirements, or the steps we take to secure your business, we're here to help.
</p><p className="mb-4">
Below are some of the most frequently asked questions that provide deeper insights into our approach, expertise, and offerings. If you don’t find the answers you're looking for, feel free to reach out to our team—your security is our priority, and we’re always ready to assist.
        </p>
      </div>
              </Row>
            </Container>
          </section>
          <section className="section-ptb">
            <Container>
              <Row className="d-flex justify-content-center">
                <Col lg={9}>
                  <AccordionPGS accordionData={faqData} />
                </Col>
                {/* <Col lg={9} className="mt-5 d-md-flex justify-content-center">
                  <ActionBoxMini
                    btnClass="btn-primary"
                    content="Don’t see a role that fits? Send us your resume."
                    btnText="Contact Us"
                    btnURL="/contact"
                  />
                </Col> */}
              </Row>
            </Container>
          </section>
        </div>
      </div>
    </>
  );
}

export default Faq;
