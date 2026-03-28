// src/components/GlobalScroll.jsx
import React from "react";

const GlobalScroll = () => {
  return (
    <style>{`
      /* Apply to the main wrapper */
      .custom-scrollbar-app, body {
        scrollbar-width: thin;
        scrollbar-color: rgba(0,150,255,0.8) rgba(0,0,50,0.05);
      }

      .custom-scrollbar-app::-webkit-scrollbar,
      body::-webkit-scrollbar {
        width: 12px;
      }

      .custom-scrollbar-app::-webkit-scrollbar-track,
      body::-webkit-scrollbar-track {
        background: rgba(0,0,50,0.05);
        border-radius: 12px;
      }

      .custom-scrollbar-app::-webkit-scrollbar-thumb,
      body::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, rgba(0,150,255,0.6), rgba(0,80,255,0.8));
        border-radius: 12px;
        backdrop-filter: blur(4px);
        transition: all 0.3s ease-in-out;
      }

      .custom-scrollbar-app::-webkit-scrollbar-thumb:hover,
      body::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(180deg, rgba(0,200,255,0.8), rgba(0,120,255,1));
        box-shadow: 0 0 10px rgba(0,200,255,0.6);
      }

      .custom-scrollbar-app::-webkit-scrollbar-thumb:active,
      body::-webkit-scrollbar-thumb:active {
        box-shadow: 0 0 15px rgba(0,200,255,0.9);
      }

      /* Smooth scroll */
      html {
        scroll-behavior: smooth;
      }
    `}</style>
  );
};

export default GlobalScroll;