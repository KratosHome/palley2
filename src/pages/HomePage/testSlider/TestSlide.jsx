import React, { useEffect, useState } from "react";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const TestSlider = () => {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex, e) => {
    setIndex(selectedIndex);
  };

  return (
    <>
      <Slider arrows dots infinite={false}>
        <p className="fvas">bla1</p>
        <p className="fvas"> bla2</p>
        <div className="fvas">bla3</div>
      </Slider>
    </>
  );
};
export default TestSlider;
