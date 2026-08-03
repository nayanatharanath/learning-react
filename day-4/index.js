import React from "react";
import ReactDOM from "react-dom/client";

const Title = () => {
  return (
    <h1 className="title" tabIndex="5">
      Title
    </h1>
  );
};

const Content = () => (
  <div id="content">
    <Title />
    <p className="content-para"> Here we can add some content. Wow miracle. </p>
  </div>
);

// React element
const title = <h1>This is a React element</h1>;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Content />);
