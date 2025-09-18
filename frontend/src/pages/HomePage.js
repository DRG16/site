import React from "react";
import Header from "../components/Header";
import TopBanner from "../components/TopBanner";
import Sidebar from "../components/Sidebar";
import MainContent from "../components/MainContent";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <TopBanner />
      <Header />
      <div className="flex">
        <Sidebar />
        <MainContent />
      </div>
      <Footer />
    </div>
  );
};

export default HomePage;