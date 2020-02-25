import React, { useEffect, useState } from "react";
import PostServer from "../../../API/PostServer";
import TestinoiaksItem from "./../TestinoiaksItem/TestinoiaksItem";
import "./TestinoiaksHome.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const TestinoiaksHome = () => {
  const [getTestinoiaksHome, setGetTestinoiaksHome] = useState([]);

  const carousel = React.useRef(null);

  function handleKeyDown(event) {
    if (event.target !== event.currentTarget || !carousel.current) return;
    if (event.key === "ArrowLeft") carousel.current.slickPrev();
    if (event.key === "ArrowRight") carousel.current.slickNext();
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const getTestinoiaksHome = await PostServer.TestinoiaksHome();
    setGetTestinoiaksHome(getTestinoiaksHome);
  }
  return (
    <div className="TestinoiaksHomeContainer wow bounceInUp">
      <div className="TestinoiaksHomeImeage">
        <h3 className="TestinoiaksHomeH3">TESTIMONIALS</h3>
        <div className="caruselHeigth wow bounceInLeft">
          {getTestinoiaksHome.length > 0 && (
            <div
              role="region"
              aria-label="Testimonials"
              tabIndex={0}
              onKeyDown={handleKeyDown}
            >
              <Slider ref={carousel} dots arrows={false} infinite={false} adaptiveHeight>
                {getTestinoiaksHome.map((reviews) => (
                  <TestinoiaksItem key={reviews.name} reviews={reviews} />
                ))}
              </Slider>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default TestinoiaksHome;
