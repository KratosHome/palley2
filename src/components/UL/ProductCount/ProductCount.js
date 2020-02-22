import React, { useState } from "react";
import { FaCaretSquareDown, FaCaretSquareUp } from "react-icons/fa";
import "./ProductCount.css";

const ProductCount = ({
  count,
  maxCount,
  ProductIncriment,
  ProducttDecrement,
  minCount,
}) => {
  return (
    <form className="PodoctPageCounter">
      <button
        className="ProductIncriment"
        onClick={(e) => ProductIncriment(e)}
        disabled={count >= maxCount}
      >
        <FaCaretSquareUp className="BsFileArrowUpFill" />
      </button>
      <input className="PodoctPageCounterInput" value={count} readOnly/>
      <button
        className="ProducttDecrement"
        onClick={(e) => ProducttDecrement(e)}
        disabled={count <= minCount}
      >
        <FaCaretSquareDown className="BsFileArrowDownFill" />
      </button>
    </form>
  );
};

export default ProductCount;
