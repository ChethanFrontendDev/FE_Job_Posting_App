import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import JobDetail from "./pages/jobDetail";
import JobPosting from "./pages/JobPosting";
import PostNewJob from "./pages/PostNewJob";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<JobPosting />} />
          <Route path="/new" element={<PostNewJob />} />
          <Route path="/job/:id" element={<JobDetail />} />
        </Routes>
      </Router>

      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </>
  );
}

export default App;
