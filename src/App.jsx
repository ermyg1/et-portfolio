import React from "react";
import { Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";

import Layout from "@/components/Layout";
import HomePage from "@/pages/HomePage";
import Blog from "@/pages/Blog";
import ResumePage from "@/pages/ResumePage";
import { Toaster } from "@/components/ui/toaster";

const App = () => {
  return (
    <>
      <MotionConfig reducedMotion="user">
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/resume" element={<ResumePage />} />
          </Routes>
        </Layout>
      </MotionConfig>
      <Toaster />
    </>
  );
};

export default App;
