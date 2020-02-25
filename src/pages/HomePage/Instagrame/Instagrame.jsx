import React, { useEffect, useState } from "react";
import PostServer from "../../../API/PostServer";
import InstagramItem from "../../../components/InstagramItem/InstagramItem";
import "./Instagrame.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Instagrame = () => {
  const [getInstagrame, setGetInstagram] = useState([]);

  useEffect(() => {
    fetchInstagrame();
  }, []);

  async function fetchInstagrame() {
    const getInstagrame = await PostServer.Instagram();
    setGetInstagram(getInstagrame);
  }

  const [width, setWidth] = useState(0);
  useEffect(() => {
    const resize = () => setWidth(window.innerWidth);
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  const visible = 1 + [730, 1025, 1571, 2025, 3020].filter(limit => width > limit).length;
  const padding = width < 760 ? 0 : "0 70px";

  const carousel = React.useRef(null);

  function handleKeyDown(event) {
    if (event.target !== event.currentTarget || !carousel.current) return;
    if (event.key === "ArrowLeft") carousel.current.slickPrev();
    if (event.key === "ArrowRight") carousel.current.slickNext();
  }


  return (
    <div className="InstagramePage wow bounceInDown">
      <h3>#INSTAGRAM</h3>
      {getInstagrame.length > 0 && (
        <div
          role="region"
          aria-label="Instagram"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          style={{ padding }}
        >
          <Slider
            ref={carousel}
            arrows={false}
            autoplay
            autoplaySpeed={3000}
            infinite={getInstagrame.length > visible}
            slidesToShow={Math.min(getInstagrame.length, visible)}
          >
            {getInstagrame.map((inst) => (
              <InstagramItem key={inst.id} inst={inst} />
            ))}
          </Slider>
        </div>
      )}
    </div>
  );
};
export default Instagrame;
