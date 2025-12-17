import React, { Component } from "react";
import lg from "./lg.gif";
const Spinner = () => {
  return (
    <div className="text-center">
      <img src={lg} alt="loding" />
    </div>
  );
};

export default Spinner;
