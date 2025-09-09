import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import WriteArticle from "./pages/WriteArticle";
import GenerateImages from "./pages/GenerateImages";
import BlogTitles from "./pages/BlogTitles";
import Community from "./pages/Community";
import RemoveBackground from "./pages/RemoveBackground";
import RemoveObject from "./pages/RemoveObject";
import ReviewResume from "./pages/ReviewResume";
import Dashboard from "./pages/Dashboard";
import Layout from "./pages/Layout";
import { useAuth } from "@clerk/clerk-react";
import { useEffect } from "react";
import {Toaster} from "react-hot-toast"

const App = () => {


  return (
    <div>
      <Toaster></Toaster> {/*use to give toast notification on any page */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ai" element={<Layout />}>
          <Route index element={<Dashboard />} />{" "}
          {/*Home page or default child page of Layout or "ai"  path*/}
          <Route path="write-article" element={<WriteArticle />} />
          <Route path="generate-Images" element={<GenerateImages />} />
          <Route path="blog-titles" element={<BlogTitles />} />
          <Route path="community" element={<Community />} />
          <Route path="remove-background" element={<RemoveBackground />} />
          <Route path="remove-object" element={<RemoveObject />} />
          <Route path="review-resume" element={<ReviewResume />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
