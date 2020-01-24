import React, {Component} from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import slider1 from "../../../img/baner/slide2.1.jpg";
import slider2 from "../../../img/baner/slide1.1.jpg";
import slider3 from "../../../img/baner/slide-3.jpeg";
import SliderTitel from "../../../components/SliderTatel/SliderTitel";
import "./SwaipSlider.css";

export default class SimpleSlider extends Component {
  render() {
    const settings = {
      infinite: true,
      arrows: false,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 2000,
      fade: true,
      pauseOnHover: false,
    };
    return (
        <div className="SwipeSliderHeader">
            <Slider {...settings}>
                <img className="SwaipSlider" src={slider1} alt="slider1"/>
                <img className="SwaipSlider" src={slider2} alt="slider2"/>
                <img className="SwaipSlider" src={slider3} alt="slider3"/>
            </Slider>
            <SliderTitel/>
        </div>
    );
  }
}
