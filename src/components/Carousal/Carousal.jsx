import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import prevArrow from "../../assets/previous.png";
import nextArrow from "../../assets/next.svg";
import styles from "./Carousal.module.css";
import { useId } from "react";

export default function Carousal({ items }) {
  const id = useId();

  return (
    <div className={styles.carousal}>
      <button className={`${styles.prev} ${id}-prev`}>
        <img src={prevArrow} alt="Previous" />
      </button>
      <Swiper
        modules={[Navigation]}
        slidesPerView={7}
        spaceBetween={16}
        slidesPerGroup={1}
        navigation={{
          prevEl: `.${id}-prev`,
          nextEl: `.${id}-next`,
        }}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          480: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          1024: {
            slidesPerView: 4,
          },
          1170: {
            slidesPerView: 5,
          },
          1440: {
            slidesPerView: 6,
          },
          1620: {
            slidesPerView: 7,
          },
        }}
      >
        {items.map((item) => (
          <SwiperSlide key={item.key}>{item.content}</SwiperSlide>
        ))}
      </Swiper>
      <button className={`${styles.next} ${id}-next`}>
        <img src={nextArrow} alt="Next" />
      </button>
    </div>
  );
}
