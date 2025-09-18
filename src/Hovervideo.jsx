import React, { useState } from 'react';
import './Hovervideo.css';
import video5 from './asset/video5.mp4';
import video6 from './asset/video6.mp4';

const HoverVideo = () => {
  const [firstVideoElement, setFirstVideoElement] = useState(null);
  const [secondVideoElement, setSecondVideoElement] = useState(null);

  const playFirst = () => {
    if (firstVideoElement && secondVideoElement) {
      secondVideoElement.pause();
      secondVideoElement.currentTime = 0;

      const firstPlayAttempt = firstVideoElement.play();
      if (firstPlayAttempt !== undefined) {
        firstPlayAttempt.catch((err) => {
          console.log("Error playing first video:", err);
        });
      }
    }
  };

  const playSecond = () => {
    if (firstVideoElement && secondVideoElement) {
      firstVideoElement.pause();
      firstVideoElement.currentTime = 0;

      const secondPlayAttempt = secondVideoElement.play();
      if (secondPlayAttempt !== undefined) {
        secondPlayAttempt.catch((err) => {
          console.log("Error playing second video:", err);
        });
      }
    }
  };

  return (
    <div className="video-container">
      <video
        id="video1"
        src={video5}
        className="hover-video"
        muted
        loop
        onMouseEnter={playFirst}
        onMouseLeave={() => firstVideoElement?.pause()}
        ref={(el) => setFirstVideoElement(el)}
      ></video>

      <video
        id="video2"
        src={video6}
        className="hover-video"
        muted
        loop
        onMouseEnter={playSecond}
        onMouseLeave={() => secondVideoElement?.pause()}
        ref={(el) => setSecondVideoElement(el)}
        
      ></video>

      <div className="video-overlay">YINARI</div>
    </div>
  );
};

export default HoverVideo;
