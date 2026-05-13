import React from 'react';
import { useParams } from 'react-router-dom';

// Libraries
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

// Components
import PageHeader from '../../layouts/page-header/PageHeader';
import List from '../../component/list';
import ServiceForm from '../../form/service-form';

// Site Data
import PagaHeaderImg from '../../assets/images/page-header/Header-Bg.webp';
import ServicesList from '../../data/services-list';
import BenefitImg from '../../assets/images/about/Innovation.webp';

function ServicesSingle() {
  let { slug } = useParams();
  const servicedata = ServicesList.find((e) => e.slug === slug);

  // List Items
  const listItems = [
    {
      id: 1,
      item: 'Use a past defeat as a motivator. Remind yourself you have nowhere to go except',
      url: '#',
    },
    { id: 2, item: 'Give yourself the power of responsibility.', url: '#' },
    {
      id: 3,
      item: 'Remind yourself the only thing stopping you is yourself.',
      url: '#',
    },
    {
      id: 4,
      item: 'Make a list of your achievements toward your long-term',
      url: '#',
    },
    {
      id: 5,
      item: "goal and remind yourself that intentions don't count, only actions.",
      url: '#',
    },
  ];

  /*const benefitList = [
    { id: 1, item: 'Use a past defeat', url: '#' },
    { id: 2, item: 'Give yourself the power', url: '#' },
    { id: 3, item: 'Remind yourself', url: '#' },
    { id: 4, item: 'Achievements toward', url: '#' },
    { id: 5, item: 'goal and remind yourself', url: '#' },
  ];*/

  return (
    <>
      <div className="site-content">
        <PageHeader
          title={servicedata.title}
          PagaHeaderBg={PagaHeaderImg}
          description={servicedata.description}
          breadCrumbItems={[
            { label: 'Home', path: '/' },
            { label: 'Pages', path: '#' },
            { label: servicedata.title, path: '#', active: true },
          ]}
        />
        <div className="content-wrapper page-template">
          <Container>
            <Row className="justify-content-center">
              <Col xl={10}>
                <div className="mb-3">
                  <h2>{servicedata.title}</h2>
                </div>
                <div className="mb-5">
                  <p>
                  {servicedata.para1}
                  </p>
                </div>

                <div className="mb-5">
                  <img
                    className="w-100 border-radius-5"
                    src={servicedata.imgsrc}
                    alt=""
                  />
                </div>

                <p>
                {servicedata.para2}
                </p>

                <List
                  className="mt-4 mb-4 mt-md-5 mb-md-5"
                  icon="fas fa-check"
                  data={servicedata.listItems}
                />

                <p className="mb-4 mb-md-5">
                {servicedata.para3}
                </p>

                <Row className="mb-4 mb-md-5">
                  <Col md={6} className="mb-4 mb-md-0">
                    <img
                      className="img-fluid border-radius-5"
                      src={BenefitImg}
                      alt=""
                    />
                  </Col>
                  <Col md={6}>
                    <h4 className="fw-bold">The Benefit</h4>
                    <p className="mb-0">
                    {servicedata.para4}
                    </p>
                    <List
                      className="mt-4 mb-4"
                      icon="fas fa-check"
                      data={servicedata.benefitList}
                    />
                    <p className="mb-0">
                    {servicedata.para5}
                    </p>
                  </Col>
                </Row>

                <div className="">
                  <h4>Please contact us via below from for more info</h4>
                  <ServiceForm />
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </>
  );
}

export default ServicesSingle;
