import { useState } from "react";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";

const PostNewJob = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    jobTitle: "",
    companyName: "",
    location: "",
    salary: "",
    jobType: "",
    jobDescription: "",
    jobQualification: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (name) {
      setFormData((prevValue) => ({
        ...prevValue,
        [name]: value,
      }));
    }
  };

  const handleNewform = async (event) => {
    event.preventDefault();

    const payload = {
      ...formData,
      salary: Number(formData.salary),
      requiredQualification: formData.jobQualification
        .split("\n")
        .map((word) => word.trim())
        .filter(Boolean),
    };

    try {
      setLoading(true);

      const response = await fetch(
        "https://be-job-posting-app.vercel.app/job",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Failed to add a job.");
      }
      toast.success(result.message);

      setFormData({
        jobTitle: "",
        companyName: "",
        location: "",
        salary: "",
        jobType: "",
        jobDescription: "",
        jobQualification: "",
      });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header>
        <Navbar />
      </header>
      <main className="container">
        <h3 className="py-2">Post a Job</h3>

        <form onSubmit={handleNewform}>
          <div className="mb-3">
            <label htmlFor="jobTitle" className="form-label">
              Job Title:
            </label>
            <input
              required
              id="jobTitle"
              className="form-control"
              type="text"
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="companyName" className="form-label">
              Company Name:
            </label>
            <input
              required
              id="companyName"
              className="form-control"
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="location" className="form-label">
              Location:
            </label>
            <input
              required
              id="location"
              className="form-control"
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="salary" className="form-label">
              Salary:
            </label>
            <input
              required
              id="salary"
              className="form-control"
              type="number"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="jobType" className="form-label">
              Job Type:
            </label>
            <select
              required
              id="jobType"
              className="form-select"
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
            >
              <option value="">Select Job Type</option>
              <option value="Full-time (On-site)">Full-time (On-site)</option>
              <option value="Part-time (On-site)">Part-time (On-site)</option>
              <option value="Full-time (Remote)">Full-time (Remote)</option>
              <option value="Part-time (Remote)">Part-time (Remote)</option>
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="jobDescription" className="form-label">
              Job Description:
            </label>
            <textarea
              required
              name="jobDescription"
              id="jobDescription"
              className="form-control"
              value={formData.jobDescription}
              onChange={handleChange}
              rows="2"
            ></textarea>
          </div>

          <div className="mb-3">
            <label htmlFor="jobQualification" className="form-label">
              Job Qualifications:
            </label>
            <textarea
              required
              name="jobQualification"
              id="jobQualification"
              className="form-control"
              value={formData.jobQualification}
              onChange={handleChange}
              rows="2"
            ></textarea>
          </div>

          <div className="mb-3">
            <button type="submit" className="btn btn-primary">
              {loading ? "Submitting" : "Submit"}
            </button>
          </div>
        </form>
      </main>
    </>
  );
};
export default PostNewJob;
