import React from "react";
import ReactDom from "react-dom/client";

const root = ReactDom.createRoot(document.getElementById("root"));

root.render(
  <>
    <Greet />
    <Hello />
  </>,
);

function Greet() {
  return <div>
    <h1>Welcome</h1>
    <Name />
    <Trello />
    <Place />
  </div>;
}

function Hello() {
  return <h1>Hello</h1>;
}

function Trello(){
    return <h3>I'm working on trello project</h3>
}

const Name = () => <h3>My name is Shounak</h3>

const Place = () => {return <h2>I'm currently located in Bangalore</h2>};