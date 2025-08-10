import React from "react";

const VideoList = (props) => {
  let { thumbnailUrl, title } = props.lio;
  return (
    <div>
      <div
        id="aside"
        onClick={() => {
          props.fun(props.lio);
        }}
      >
        <img id="image" src={thumbnailUrl} alt="" />
        <h1 id="title">{title}</h1>
      </div>
    </div>
  );
};

export default VideoList;
