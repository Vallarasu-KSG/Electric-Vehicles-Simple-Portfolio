import React from "react";
import "./Background.css";

import image1 from "../../Assets/image1.png";
import image2 from "../../Assets/image2.png";
import image3 from "../../Assets/image3.png";

import video from "../../Assets/video1.mp4";

const Background = ({ playStatus, heroCount }) => {
  
  if (playStatus) {
    return (
      <video className="background fade-in" autoPlay loop muted>
        <source src={video} type="video/mp4" />
      </video>
    );
  }

  return (
    <img
      src={
        heroCount === 0
          ? image1
          : heroCount === 1
          ? image2
          : image3
      }
      className="background fade-in"
      alt=""
    />
  );
};

export default Background;