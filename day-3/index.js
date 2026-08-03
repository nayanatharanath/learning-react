import React from "react";
import ReactDOM from "react-dom/client";

// Core React
const heading = React.createElement(
  "h1",
  { id: "heading" },
  "Hello from JS file!",
);
console.log("Heading: ", heading);

// JSX - HTML alike syntax
const JSXheading = <h1 id="heading"> Hello JSX </h1>;
console.log("JSXHeading: ", JSXheading);

// React Element
const headingR = (
  <h1 className="heading" tabIndex="30">
    {" "}
    This is a react element{" "}
  </h1>
);

// Functional Element
const FunctionalHeading = () => {
  return <h1> This is a functional heading component </h1>;
};

// Functional Element - way 2
const FunctionalHeading2 = () => (
  <h1>
    {" "}
    This is a functional heading component of type 2, basically different way to
    do it.{" "}
  </h1>
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(headingR);
