import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, FreeMode } from "swiper/modules";
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
import img from "../assets/pic.jpg";
import img2 from "../assets/pic2.png"

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const SlickSlider = () => {
  return (
    <div className="w-full  ">
      <div className="relative ">
        <button className="prev-btn absolute top-1/2 -translate-y-1/2 cursor-pointer text-3xl  left-4 text-[#5eb6b0] z-3 ">
          <FaArrowLeft />
        </button>
        <button className="next-btn  absolute top-1/2 -translate-y-1/2  cursor-pointer text-3xl right-4 text-bold text-[#5eb6b0] z-3 ">
          <FaArrowRight />
        </button>
        <Swiper
          modules={[Navigation, Pagination, Autoplay, FreeMode]}
          navigation={{
            prevEl: ".prev-btn ",
            nextEl: ".next-btn",
          }}
          pagination={{ clickable: true }}
          // autoplay={{
          //   delay: 3000,
          //   disableOnInteraction: false,
          // }}
          loop={true}
          freeMode={{ enabled: true, sticky: true }}
          className="w-full"
        >
          <SwiperSlide className="w-full">
            <img
              className="w-full  h-55 lg:h-145 md:h-100  rounded-2xl"
              src="https://picsum.photos/800/300?1"
              alt="Slide 1"
            />
          </SwiperSlide>

          <SwiperSlide>
            <img
              className="w-full  h-55 lg:h-145 md:h-100  rounded-2xl"
              src="https://picsum.photos/800/300?2"
              alt="Slide 2"
            />
          </SwiperSlide>

          <SwiperSlide>
            <img
              className="w-full  h-55 lg:h-145 md:h-100  rounded-2xl"
              src="https://picsum.photos/800/300?3"
              alt="Slide 3"
            />
          </SwiperSlide>
          <SwiperSlide>
            <div>
              <img
                className="w-full h-55 lg:h-145 md:h-100 rounded-2xl"
                src={img}
                alt="Slide 4"
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div>
              <img
                className="w-full h-55 lg:h-145 md:h-100 rounded-2xl"
                src={img2}
                alt="Slide 5"
              />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default SlickSlider;
