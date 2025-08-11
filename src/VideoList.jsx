import React from "react";

const VideoList = (props) => {
  let { thumbnailUrl, title, author, views, uploadTime, duration } = props.lio;

  return (
    <div className="video-item" onClick={() => props.fun(props.lio)}>
      {/* Thumbnail with duration overlay */}
      <div className="thumbnail-wrapper">
        <img id="image" src={thumbnailUrl} alt={title} />
        {duration && <span className="video-duration">{duration}</span>}
      </div>

      {/* Video details */}
      <div className="video-info">
        <h1 id="title" className="video-title">
          {title}
        </h1>
        {author && <p className="video-channel">{author}</p>}
        <p className="video-meta">
          {views && `${views} views`}
          {views && uploadTime && " • "}
          {uploadTime}
        </p>
      </div>
    </div>
  );
};

export default VideoList;
