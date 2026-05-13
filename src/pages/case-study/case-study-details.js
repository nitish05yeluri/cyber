import React from 'react';
import { useParams, Link } from 'react-router-dom';

// Libraries
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

// Components
import PageHeader from '../../layouts/page-header/PageHeader';
import ActionBox from '../../component/action-box';
import CaseStudyStyle1 from '../../component/case-study';

// Site Data
import PagaHeaderImg from '../../assets/images/page-header/Header-Bg.webp';
import CaseStudyList from '../../data/case-study-list';
import OverviewImage from '../../assets/images/case-study/Jukshio.webp';
import ChallengeImage from '../../assets/images/bg/02.webp';

function CaseStudySingle() {
  let { id } = useParams();
  const caseStudyData = CaseStudyList.find((e) => e.id === parseInt(id));

  return (
    <>
      <div className="site-content">
        <PageHeader
          title="Cyber Security Testing for Jukshio"
          PagaHeaderBg={PagaHeaderImg}
          description=" Jukshio is one of the oldest and largest companies in its industry. Founded in 1975, Jukshio has grown to become a major player in the technology sector."
          breadCrumbItems={[
            { label: 'Home', path: '/' },
            { label: 'Pages', path: '#' },
            { label: caseStudyData.title, path: '#', active: true },
          ]}
        />
        <div className="content-wrapper page-template case-studies-single">
          <Container>
            <div className="mb-3">
              {/* <h2>{caseStudyData.title} Overview</h2> */}
              <h2>Overview</h2>
            </div>
            <div className="mb-5">
              <p>
                Jukshio is one of the oldest and largest companies in its industry. Founded in 1975, Jukshio has grown to become a major player in the technology sector. The company provides a wide range of services, including software development, IT consulting, and cybersecurity solutions. Jukshio has a strong presence in India, with a network of over 150 locations nationwide. The company also operates in other countries like the United States, the United Kingdom, and Australia. Jukshio has built a notable reputation for its Corporate Social Responsibility initiatives and its support of the Indian economy.
              </p>
            </div>

            <div className="mb-4 mt-md-5">
              <img
                className="border-radius-5 w-100"
                src={OverviewImage}
                alt=""
              />
              {/* <ul className="clients-detail">
                <li>
                  <label>Client</label>
                  <span>{caseStudyData.client}</span>
                </li>
                <li>
                  <label>Categories</label>
                  <span>{caseStudyData.categories}</span>
                </li>
                <li>
                  <label>Budgets</label>
                  <span>{caseStudyData.budgets}</span>
                </li>
                <li>
                  <label>Location</label>
                  <span>{caseStudyData.location}</span>
                </li>
                <li>
                  <label>Project Url</label>
                  <Link to={caseStudyData.url}>{caseStudyData.url}</Link>
                </li>
              </ul> */}
            </div>

            <Row className="justify-content-center mb-4 mt-md-5">
              <Col xl={10}>
                <h2>Challenge</h2>
                <div className="mb-3 d-flex">
                  {/* <i className="fas fa-arrow-right pe-3 pt-1 text-secondary"></i> */}
                  <div>
                    {/* <h6 className="text-secondary">
                      The majority of people carry with them, an entire series
                      of self-limiting beliefs that will absolutely stop.
                    </h6> */}
                    <p>
                      Jukshio is a large technology organization with complex functionalities and a diverse range of systems and networks. As it has a vast user base and processes, stores, and uses sensitive data, it must be safeguarded against all kinds of threats. Jukshio is subject to various laws and regulations governing the technology sector, which must be considered during testing. In addition to aiming for a zero-error percentage during tests, our primary focus should be on preventing unauthorized data leaks and financial losses that could harm the organization.



                    </p>
                    {/* <p>
                      We all carry a lot of baggage, thanks to our upbringing.
                      The majority of people carry with them, an entire series
                      of self-limiting beliefs that will absolutely stop, and
                      hold them back from, success. Things like I’m not good
                      enough, I’m not smart enough.
                    </p> */}
                  </div>
                </div>
                {/* <div className="mb-3 d-flex">
                  <i className="fas fa-arrow-right pe-3 pt-1 text-secondary"></i>
                  <div>
                    <h6 className="text-secondary">
                      Open your eyes and begin to plan your future and take
                      action to achieve that outcome. Your unconscious mind now
                      knows what it is working towards.
                    </h6>
                    <p>
                      Imagine reaching deep inside you for all the strength and
                      wisdom that you need to make this decision today. As you
                      do so, imagine that when you choose to make that decision
                      that deep inside your mind you are switching off the
                      alternative path, you are switching off the opportunity to
                      drift back to that place. Then step out and take your
                      future path. Absorb yourself in the sensations.
                    </p>
                  </div>
                </div>
                <div className="mb-3 d-flex">
                  <i className="fas fa-arrow-right pe-3 pt-1 text-secondary"></i>
                  <div>
                    <h6 className="text-secondary">
                      Have some fun and hypnotize yourself to be your very own
                      “Ghost of Christmas future” and see what the future.
                    </h6>
                    <p className="mb-0">
                      The first thing to remember about success is that it is a
                      process – nothing more, nothing less. There is really no
                      magic to it and it’s not reserved only for a select few
                      people. As such, success really has nothing to do with
                      luck, coincidence or fate.
                    </p>
                  </div>
                </div> */}
              </Col>
            </Row>
            {/* 
            <Row className="justify-content-center mb-4 mt-md-5">
              <Col sm={12}>
                <img
                  className="border-radius-5 w-100"
                  src={ChallengeImage}
                  alt=""
                />
              </Col>
            </Row> */}

            <Row className="justify-content-center mb-4">
              <div className="col-xl-10">
                <h2>Solution</h2>
                <p>As this is a sensitive project dealing with finance and banking services, we adhered to our specialized security checklist tailored for the banking sector, alongside established security frameworks such as OWASP, SANS25, and PCI DSS guidelines. Initially, we thoroughly reviewed the application's workflow to gain a comprehensive understanding before conducting any security testing. All tests were performed on a staging server to ensure a controlled environment.</p>

                <p>Our audit began with a team of highly experienced penetration testers, who were assigned to different modules to ensure timely completion of the project. We initiated an automation scan using paid enterprise tools and identified several low-hanging bugs. During manual testing, our team first conducted black box testing, which revealed multiple vulnerabilities, including a critical issue: Blind XSS during a signup process that directly affected the banking administrator portal, potentially leading to a complete account takeover.</p>

                <p>Further, during white box testing, we discovered that a malicious user could access other users' personal financial information. In total, we identified several significant bugs within the portal.</p>

                <p>The team has gathered all necessary evidence, identified root causes, and proposed preventative measures for the issues found. We compiled a detailed security report (v1.0) and maintained continuous coordination with the development team to address the raised security issues. After confirming that the issues had been resolved, we provided the final version of the security report (v2.0).</p>
              </div>
            </Row>

            <Row className="justify-content-center pb-5 mb-2 mt-md-5">
              <Col xl={10}>
                <h2>Results</h2>
                <p className="text-secondary mb-0">
                Prasanvi has completed the security testing on time successfully, and the application code has been updated with the fixed code on the live server. Now, the portal is running securely and providing financial services to thousands of users flawlessly. This means Prasanvi is protecting and ensuring the entire Jukshio infrastructure is secure.
                </p>
              </Col>
              {/* <Col lg={10}>
                <Row>
                  <Col md={4} className="mt-3 mt-md-5">
                    <h2 className="text-primary fw-bold">81%</h2>
                    <p className="fw-normal mt-2 mb-0">
                      A totally new way to grow your business
                    </p>
                  </Col>
                  <Col md={4} className="mt-3 mt-md-5">
                    <h2 className="text-primary fw-bold">Improved</h2>
                    <p className="fw-normal mt-2 mb-0">
                      We are adding extra value for your business
                    </p>
                  </Col>
                  <Col md={4} className="mt-3 mt-md-5">
                    <h2 className="text-primary fw-bold">Increased</h2>
                    <p className="fw-normal mt-2 mb-0">
                      Award-winning website design &amp; creative digital agency
                      services
                    </p>
                  </Col>
                </Row>
              </Col> */}
            </Row>

            <Row>
              <Col sm={12}>
                <ActionBox
                  btnClass="btn-primary-round text-light"
                  title="Are you ready for a better, safer, more productive, stressfree business?"
                  content="Stop worrying about Cyber Security problems. Focus on your business. Let us provide the best Cyber Security Services you deserve. Let’s Discuss about your Cyber Security Risks & Requirements."
                  btnText="Svhedule a Meeting"
                  btnURL="/about-us"
                />
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </>
  );
}

export default CaseStudySingle;
