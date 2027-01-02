

import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const VisitorLayout = () => {
    return (
        <>
            <Navbar />

            <main className="visitor-main">
                <Outlet />
            </main>

            <Footer />
        </>
    );
};

export default VisitorLayout;
