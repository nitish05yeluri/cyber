// import React from 'react';
// import { Link } from 'react-router-dom';

// // Libraries
// import { Navigation,A11y, Autoplay  } from 'swiper/modules';
// import { Swiper, SwiperSlide} from 'swiper/react';

// // Import Swiper styles
// import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';

// // Site Data
// import BannerImg1 from '../../assets/images/banner/banner-1.png';
// import BannerImg2 from '../../assets/images/banner/banner-2.png';

// function Slider() {
//   return (
//     <>
//       <section className="banner-section banner-slider">
//         <Swiper
//           className="mySwiper swiper-slider-light h-100"
//           modules={[Navigation, A11y, Autoplay]}
//           navigation
//           autoplay={{
//             delay: 5000,
//             disableOnInteraction: false,
//           }}
//           loop={true}
//           slidesPerView={1}
//           spaceBetween={0}
//           lazy="true"
//         >
//           <SwiperSlide
//             key="1"
//             className="d-flex justify-content-center align-items-center bg-overlay-secondary overlay-30"
//             style={{
//               backgroundImage: `url(${BannerImg1})`,
//               backgroundSize: 'cover',
//               backgroundPosition: 'center',
//               backgroundRepeat: 'no-repeat',
//             }}
//           >
//             <div className="banner-item">
//               <div className="banner-content">
//                 <h2 className="title">
//                 Securing Your Digital Future
//                 </h2>
//                 <h6>Empowering businesses with cutting-edge security solutions, compliance readiness, and proactive defense strategies.</h6>
//                 <Link className="btn-secondary" to="/about-us">
//                 Explore Our Services <i className="fas fa-arrow-right"></i>
//                 </Link>
//               </div>
//             </div>
//           </SwiperSlide>

//           <SwiperSlide
//             key="2"
//             className="d-flex justify-content-center align-items-center bg-overlay-secondary overlay-30"
//             style={{
//               backgroundImage: `url(${BannerImg2})`,
//               backgroundSize: 'cover',
//               backgroundPosition: 'center',
//               backgroundRepeat: 'no-repeat',
//             }}
//           >
//             <div className="banner-item">
//               <div className="banner-content">
//                 <h2 className="title">DevSecOps for Modern Enterprises</h2>
//                 <h6>Shift-left security to integrate safety at every stage of the development lifecycle.</h6>
//                 <Link className="btn-secondary" to="/about-us">
//                 Learn More About DevSecOps <i className="fas fa-arrow-right"></i>
//                 </Link>
//               </div>
//             </div>
//           </SwiperSlide>
//         </Swiper>
//       </section>
//     </>
//   );
// }

// export default Slider;

import React from 'react';
import { Link } from 'react-router-dom';

// Libraries
import { Navigation, A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Site Data
import BannerVideo1 from '../../assets/images/banner/bg.mp4'; // Path to your video
// import BannerVideo2 from '../../assets/images/banner/GettyImages-1330204434.mp4'; // Path to your second video

function Slider() {
  return (
    <>
      <section className="banner-section banner-slider">
        <Swiper
          className="mySwiper swiper-slider-light h-100"
          modules={[Navigation, A11y, Autoplay]}
          // navigation
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop={true}
          slidesPerView={1}
          spaceBetween={0}
          lazy="true"
        >
          {/* First slide with video background */}
          <SwiperSlide
            key="1"
            className="d-flex justify-content-center align-items-center bg-overlay-secondary overlay-90"
          >
            <div className="video-container">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="background-video"
              >
                <source src={BannerVideo1} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="banner-item">
              <div className="banner-content">
                <h2 className="title">Securing Your Digital Future</h2>
                <h6 className="mb-5">
                  Empowering businesses with cutting-edge security solutions,
                  compliance readiness, and proactive defense strategies.
                </h6>
                <Link className="btn-secondary me-2" to="/about-us">
                  Explore Our Services <i className="fas fa-arrow-right"></i>
                </Link>
                {/* <Link className="btn-secondary" to="/about-us">
                  About Us <i className="fas fa-arrow-right"></i>
                </Link> */}
              </div>
            </div>
          </SwiperSlide>

          {/* Second slide with video background */}
          {/* <SwiperSlide
            key="2"
            className="d-flex justify-content-center align-items-center bg-overlay-secondary overlay-30"
          >
            <div className="video-container">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="background-video"
              >
                <source src={BannerVideo2} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="banner-item">
              <div className="banner-content">
                <h2 className="title">DevSecOps for Modern Enterprises</h2>
                <h6>
                  Shift-left security to integrate safety at every stage of the
                  development lifecycle.
                </h6>
                <Link className="btn-secondary" to="/about-us">
                  Learn More About DevSecOps <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
          </SwiperSlide> */}
        </Swiper>
      </section>
    </>
  );
}

export default Slider;

