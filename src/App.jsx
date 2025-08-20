import React from "react";
import Movie from "./pages/Movie";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div>
      <Navbar theme="dark" />
      <div className="container-fluid">
        <Movie header="Movie Gallery" />
      </div>
    </div>
  );
}
