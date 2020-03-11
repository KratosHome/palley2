import React from "react";
import "./TestinoiaksItem.css";
import Grade from "./../../../components/UL/Grade/Grade";

const TestinoiaksItem = ({ reviews }) => {
  return (
    <div className="TestinoiaksItemContiner">
      <div className="TestinoiaksItemText">{reviews.text}</div>
      <Grade grade={reviews.grade} />
      <img className="TestinoiaksItemImg" src={reviews.image} alt="bla"></img>
      <div className="TestinoiaksItemName">{reviews.name}</div>
      <div className="TestinoiaksItemPosition">{reviews.position}</div>
    </div>
  );
};

export default TestinoiaksItem;
