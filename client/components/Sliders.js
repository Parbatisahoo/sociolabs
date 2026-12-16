'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

export function SuccessStories({ images }) {
  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: 2500, disableOnInteraction: false }}
      loop
      spaceBetween={16}
      breakpoints={{ 0: { slidesPerView: 1.2 }, 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
    >
      {images.map((src, i) => (
        <SwiperSlide key={i}>
          <img src={src} alt={`Success story ${i + 1}`} loading="lazy" className="w-full rounded-xl" />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export function Testimonials({ items }) {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      pagination={{ clickable: true }}
      autoplay={{ delay: 6000 }}
      loop
      spaceBetween={24}
      breakpoints={{ 0: { slidesPerView: 1 }, 1024: { slidesPerView: 2 } }}
      className="pb-12"
    >
      {items.map((t) => (
        <SwiperSlide key={t.name} style={{ height: 'auto' }}>
          <div className="h-full rounded-xl bg-white p-6 shadow">
            <p className="text-gray-700">“{t.text}”</p>
            <p className="mt-4 font-semibold">{t.name}</p>
            <p className="text-sm text-gray-500">{t.role}</p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}