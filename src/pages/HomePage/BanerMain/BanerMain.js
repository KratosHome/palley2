import React from "react";
import "./BanerMain.css";

const BanerMain = () => {
  return (
    <>
      <div className="BanerMain_img wow bounceInLeft">
        <div className="BanerMain_block wow bounceInRight">
          <h3 className="BanerMain_h3">POUCH WITH POCKET</h3>
          <div className="BanerMain_text">
            Forsake bulky cases without compromising protectiveness
          </div>
          <button className="BanerMain_button">show now</button>
        </div>
      </div>
    </>
  );
};

export default BanerMain;
