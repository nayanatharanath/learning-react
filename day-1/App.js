const heading = React.createElement(
  "h1",
  {
    id: "heading",
    xyz: "abc",
  },
  "Hello from react",
);

console.log("Heading: ", heading);

/**
 * Create below parent - child in plain JavaScript
 * <div id="parent">
        <div id="child">
          <h1>Welcome React</h1>
        </div>
    </div>
 * 
 */

const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement(
    "div",
    { id: "child" },
    React.createElement("h1", {}, "Welcome React"),
  ),
);

/** with the continuation on the above question, now add a sibling tag to h1 */
const parent1 = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "Welcome React"),
    React.createElement("h2", {}, "This is a sibling"),
  ]),
);

ReactDOM.render(parent1, document.getElementById("root"));
