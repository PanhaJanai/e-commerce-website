"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel, Pagination } from 'swiper/modules';
import '../styles.css';

const NestedSwiper = () => {
  return (

      <Swiper
        className="mySwiper2 swiper-v"
        direction={'vertical'}
        loop={true}
        spaceBetween={50}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination, Mousewheel]}
        mousewheel={true}
        // style={{ height: '100%', width: '100%' }}
      >
        <SwiperSlide>Vertical Slide 1</SwiperSlide>
        <SwiperSlide>Vertical Slide 2</SwiperSlide>
        <SwiperSlide>Vertical Slide 3</SwiperSlide>
        <SwiperSlide>Vertical Slide 4</SwiperSlide>
        <SwiperSlide>Vertical Slide 5</SwiperSlide>
      </Swiper>

  );
}

export default NestedSwiper;