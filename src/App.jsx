import React from "react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Page from "./Components/page";


const App = () => {
    return (
        <Router>
        <Routes>
            <Route path="/" element={<Page />} />
          
        </Routes>
        </Router>
    );
};

export default App;

