import aboutImage1 from '../../src/assets/images/choose/Prasanvi Choose Us.webp';
import aboutImage2 from '../../src/assets/images/choose/Prasanvi Choose Us 2.webp';
import Counter from '../component/counter/counter';
import List from '../component/list';

function CareersSection() {
  const listItems = [
    { id: 1, item: 'Commitment to Compliance and Industry Standards', url: '/' },
    {
      id: 2,
      item: 'A Partner You Can Trust',
      url: '/blog',
    },
    {
      id: 3,
      item: 'Continuous Improvement and Innovation',
      url: '/about-us',
    },
    { id: 4, item: 'Exceptional Customer Support', url: '/team' },
    // { id: 5, item: 'Making a decision to do something', url: '/404' },
  ];

  return (
    <>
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
        Experience the Difference with a Partner Who Understands Security Inside and Out
        </h2>
        <p className="mb-4">
        Choosing the right cybersecurity partner is crucial for the safety and success of your business. At Prasanvi CSS Pvt Ltd, we go beyond the basics of security to deliver comprehensive, customized solutions that address the unique challenges of your organization. Here’s why businesses across industries trust us to safeguard their digital assets:
        </p>
        <List icon="fas fa-check" data={listItems} />
      </div>
    </>
  );
}

export default CareersSection;
