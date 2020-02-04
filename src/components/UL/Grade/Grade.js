import React from "react";
import "./Grade.css";
import { MdStarBorder } from "react-icons/md";

const Grade = ({ grade }) => {
  return (
    <div className="TestinoiaksItemGrade">
      {+grade === 0 ? (
        <p>No reviews</p>
      ) : +grade === 1 ? (
        <MdStarBorder />
      ) : +grade === 2 ? (
        <div>
          <MdStarBorder />
          <MdStarBorder />
        </div>
      ) : +grade === 3 ? (
        <div>
          <MdStarBorder />
          <MdStarBorder />
          <MdStarBorder />
        </div>
      ) : +grade === 4 ? (
        <div>
          <MdStarBorder />
          <MdStarBorder />
          <MdStarBorder />
          <MdStarBorder />
        </div>
      ) : +grade === 5 ? (
        <div>
          <MdStarBorder />
          <MdStarBorder />
          <MdStarBorder />
          <MdStarBorder />
          <MdStarBorder />
        </div>
      ) : null}
    </div>
  );
};

export default Grade;
