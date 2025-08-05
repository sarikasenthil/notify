import React from "react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import File from "./Components/File";


const App = () => {
    return (
        <Router>
        <Routes>
            <Route path="/" element={<File />} />
          
        </Routes>
        </Router>
    );
};

export default App;

