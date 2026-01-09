//nested react element
//React.createElement(type, props, children)

//reactElement(obj) -> HTML(brower understands)

//javascript file
const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child1" }, [
    React.createElement("h1", {}, "Iam from h1 tag"), //if we have multiple children[siblings] then we have to put them in an array
    React.createElement("h2", {}, "Iam from h2 tag"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "Iam from h1 tag"),
    React.createElement("h2", {}, "Iam from h2 tag"),
  ]),
]);

//JSX makes this much easier to write and understand.
console.log(parent); //obj
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);

// const heading = React.createElement(
//   "h1",
//   {
//     id: "title",
//   },
//   "Hello world form REACT!"
// );
// console.log(heading); //obj
// const root = ReactDOM.createRoot(document.getElementById("demo"));
// root.render(heading);
