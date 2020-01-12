import React, { useState } from "react";
import "./TestinoiaksItem.css";
import test from "../../img/baner/slide-3.jpeg";
import { MdStarBorder } from "react-icons/md";

const TestinoiaksItem = ({ reviews }) => {
  return (
    <div className="TestinoiaksItemContiner">
      <div className="TestinoiaksItemText">{reviews.text}</div>
      <div className="TestinoiaksItemGrade">
        {+reviews.grade === 1 ? (
          <MdStarBorder />
        ) : +reviews.grade === 2 ? (
          <div>
            <MdStarBorder />
            <MdStarBorder />
          </div>
        ) : +reviews.grade === 3 ? (
          <div>
            <MdStarBorder />
            <MdStarBorder />
            <MdStarBorder />
          </div>
        ) : +reviews.grade === 4 ? (
          <div>
            <MdStarBorder />
            <MdStarBorder />
            <MdStarBorder />
            <MdStarBorder />
          </div>
        ) : +reviews.grade === 5 ? (
          <div>
            <MdStarBorder />
            <MdStarBorder />
            <MdStarBorder />
            <MdStarBorder />
            <MdStarBorder />
          </div>
        ) : null}
      </div>
      <img className="TestinoiaksItemImg" src={reviews.image}></img>
      <div className="TestinoiaksItemName">{reviews.name}</div>
      <div className="TestinoiaksItemPosition">{reviews.position}</div>
    </div>
  );
};

export default TestinoiaksItem;
