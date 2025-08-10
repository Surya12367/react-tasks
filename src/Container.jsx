import React from "react";
import VideoList from "./VideoList";
import VideoPlayer from "./VideoPlayer";

const Container = ({ state, vid, fun }) => {
  return (
    <div>
      <div id="navbar">
        <div className="nav-left">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg"
            alt="Logo"
          />
        </div>

        <div className="nav-center">
          <input type="text" placeholder="Search" />
          <button>🔍</button>
        </div>

        <div className="nav-right">
          <span>🔔</span>
          <span>👤</span>
        </div>
      </div>

      <article id="mainContainer">
        <aside id="videoPlayer">
          <VideoPlayer vid={vid}></VideoPlayer>
        </aside>

        <aside id="videoList">
          {state.map((lio) => {
            return <VideoList fun={fun} lio={lio}></VideoList>;
          })}
        </aside>
      </article>
    </div>
  );
};

export default Container;
