import React from "react";
import Navbar from "./Components/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import News from "./Components/News";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <>
      <Router>
        <Navbar />

        <Routes style={{ paddingTop: "70px" }}>
          <Route
            path="/"
            element={<News key="general" pageSize={20} category="general" />}
          />

          <Route
            path="/technology"
            element={
              <News key="technology" pageSize={20} category="technology" />
            }
          />

          <Route
            path="/business"
            element={<News key="business" pageSize={20} category="business" />}
          />

          <Route
            path="/entertainment"
            element={
              <News
                key="entertainment"
                pageSize={20}
                category="entertainment"
              />
            }
          />

          <Route
            path="/general"
            element={<News key="general2" pageSize={20} category="general" />}
          />

          <Route
            path="/health"
            element={<News key="health" pageSize={20} category="health" />}
          />

          <Route
            path="/science"
            element={<News key="science" pageSize={20} category="science" />}
          />

          <Route
            path="/sports"
            element={<News key="sports" pageSize={20} category="sports" />}
          />
        </Routes>
      </Router>
    </>
  );
};

export default App;
