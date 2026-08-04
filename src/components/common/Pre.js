import React from "react";

function Pre(props) {
  return (
    <div id={props.load ? "preloader" : "preloader-none"}>
      <div className="loader-content">
        <div className="cyber-ring"></div>
        <div className="cyber-ring ring-2"></div>
        <div className="loader-text font-monospace">
          &gt;_ INITIALIZING DEV ENVIRONMENT...
        </div>
      </div>
    </div>
  );
}

export default Pre;