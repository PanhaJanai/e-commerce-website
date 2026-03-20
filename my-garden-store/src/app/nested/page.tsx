// Import Swiper React components
"use client";
import type { Swiper as SwiperType } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import Navbar from '../components/NavigationBar';
import { useEffect, useRef, useState } from 'react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './styles.css';

// import required modules
import { Mousewheel, Pagination } from 'swiper/modules';
import NestedSwiper from './components/nestedSwiper';
import ProductCard from './components/ProductCard';

export default function App() {
  const categories = ["Women", "Men", "Kids", "Baby"];
  const [activeCategory, setActiveCategory] = useState("Women");
  // activeCategory is updated when a new category is clicked

  const swiperRef = useRef<SwiperType | null>(null);

  const handleNext = () => {
    if (swiperRef.current) {
      swiperRef.current.slideTo(categories.indexOf(activeCategory), 800);
    }
  };

  handleNext();

  return (
    <>
      {/* <button onClick={handleNext} className="btn-next bg-amber-900">Next Category</button> */}
      <Navbar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      <Swiper
        className="mySwiper swiper-h"
        spaceBetween={10}
        direction={'horizontal'}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        onSlideChange={(swiper) => {
          const currentIndex = swiper.activeIndex;
    
          // Wrap the state update to prevent the "render while rendering" error
          setTimeout(() => {
            setActiveCategory(categories[currentIndex]);
          }, 0);

          console.log("Current Index:", currentIndex);
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
      >
        <SwiperSlide>
          <Swiper
            className="mySwiper2 swiper-v"
            direction={'vertical'}
            parallax={true}
            loop={true}
            spaceBetween={10}
            pagination={{
              clickable: true,
            }}
            modules={[Pagination, Mousewheel]}
            mousewheel={true}
            speed={800}
            
          >
            <SwiperSlide>
              <ProductCard image='400S.png' name='Lawn Mover' description='This premium product features a sleek design and high-quality materials, perfect for your modern lifestyle.'/>
            </SwiperSlide>
            <SwiperSlide>Vertical Slide 2</SwiperSlide>
            <SwiperSlide>Vertical Slide 3</SwiperSlide>
            <SwiperSlide>Vertical Slide 4</SwiperSlide>
            <SwiperSlide>Vertical Slide 5</SwiperSlide>
          </Swiper>
        </SwiperSlide>
        <SwiperSlide>
          <NestedSwiper />
        </SwiperSlide>  
        <SwiperSlide>
          <NestedSwiper />
        </SwiperSlide> 
        <SwiperSlide>
          <NestedSwiper />
        </SwiperSlide> 
      </Swiper>
    </>
  );
}
