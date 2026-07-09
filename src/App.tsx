import Feedback from "./feedbackform";
import { BrowserRouter,Routes, Route } from "react-router-dom";
import Home from "./Home";
import Enrollment from "./Enrollment";
import Attendance from "./Attendance";
function App() {
  return(
  <BrowserRouter>
    <Routes>
     <Route path="/" element={<Home />} />
     <Route path="/feedbackform" element={<Feedback />} />
     <Route path="/enrollment" element={<Enrollment />} />
     <Route path="/attendance" element={<Attendance />} />
    </Routes>
  </BrowserRouter>
  );
}

export default App;