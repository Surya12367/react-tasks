import React from "react";

const VideoPlayer = ({ vid }) => {
  return (
    <div>
      <video
        id="video"
        width={1000}
        height={1200}
        controls
        autoPlay
        muted
        src={vid}
      ></video>
    </div>
  );
};

export default VideoPlayer;
