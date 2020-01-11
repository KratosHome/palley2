import React from "react";
import "./TestinoiaksSlider.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const TestinoiaksSlider = ({ reviews }) => {
  console.log(reviews);
  const onSlideChange = (index) => console.log(`changed to slide ${index}`);
  return (
    <Slider
      initialSlide={1}
      autoplay
      autoplaySpeed={1000}
      dots
      afterChange={onSlideChange}
      customPaging={i => <button type="button" aria-label={`Slide ${i + 1}`} />}
      prevArrow={<button type="button" aria-label="Previous" />}
      nextArrow={<button type="button" aria-label="Next" />}
    >
      <div>bvfd</div>
      <div>sfvdf</div>
      <div>sfvdf</div>
      <div>sfvdf</div>
    </Slider>
  );
};
export default TestinoiaksSlider;
