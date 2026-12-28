import React from "react";
import Login from "./Login";

const App = () => {
  return (
    
    
    <div className="min-h-screen w-full bg-[#090608] relative overflow-hidden isolate flex items-center justify-center">
  <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_left,rgba(225,29,72,0.18),transparent_50%)]" />

  <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(225,29,72,0.18),transparent_50%)]" />
      
      <div className="relative z-10 w-full">
        <Login />
      </div>

</div>
  );
};

export default App;
