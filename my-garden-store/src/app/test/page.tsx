"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import Navbar from '../components/NavigationBar';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './styles.css';

// import required modules
import { Mousewheel, Pagination } from 'swiper/modules';

export default function App() {
  return (
    <>
      <Navbar activeCategory="" setActiveCategory={() => {}} />
      <Swiper
        direction={'vertical'}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination, Mousewheel]}
        mousewheel={true}
        speed={800}
        className="mySwiper"
      >
        <SwiperSlide>
          <div className="relative w-full h-full overflow-hidden">
            {/* This image will move slower than the slide change */}
            <img 
              src="400S.png" 
              data-swiper-parallax="-20%" 
              className="h-full w-full object-cover" 
            />
            <h1 data-swiper-parallax="-500" className="absolute top-10 left-10 text-5xl">
              Smooth Slide
            </h1>
          </div>
        </SwiperSlide>
        <SwiperSlide>Slide 2</SwiperSlide>
        <SwiperSlide>Slide 3</SwiperSlide>
        <SwiperSlide>Slide 4</SwiperSlide>
        <SwiperSlide>Slide 5</SwiperSlide>
        <SwiperSlide>Slide 6</SwiperSlide>
        <SwiperSlide>Slide 7</SwiperSlide>
        <SwiperSlide>Slide 8</SwiperSlide>
        <SwiperSlide>Slide 9</SwiperSlide>
      </Swiper>
    </>
  );
}
