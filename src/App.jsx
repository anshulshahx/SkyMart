import React from "react";
import Login from "./Login";

const App = () => {
  return (
    <div className="min-h-screen w-full bg-black relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(225,29,72,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(225,29,72,0.1),transparent_50%)]" />

      <Login />
    </div>
  );
};

export default App;
