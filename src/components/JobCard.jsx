import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { toast } from "react-toastify";
import useFetch from "../hooks/useFetch";

const JobCard = (props) => {
  const { searchByTitle } = props;

  const { data, loading, error, refetch } = useFetch(
    searchByTitle
      ? `https://be-job-posting-app.vercel.app/job/title/${searchByTitle}`
      : "https://be-job-posting-app.vercel.app/job/"
  );

  const handleDelete = async (id) => {
    try {
      const response = await fetch(
        `https://be-job-posting-app.vercel.app/job/delete/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error);
      }
      toast.success(result.message);
      refetch();
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  return (
    <>
      <div className="row g-4">
        {loading && <p className="alert alert-info text-center">Loading...</p>}

        {!loading &&
          data?.map((job) => (
            <div key={job._id} className="col-12 col-sm-6 col-lg-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{job.jobTitle}</h5>
                  <p className="card-text">
                    <strong>Company Name:</strong> {job.companyName}
                  </p>
                  <p className="card-text">
                    <strong>Location:</strong> {job.location}
                  </p>
                  <p className="card-text">
                    <strong>Job Type:</strong> {job.jobType}
                  </p>
                  <div className="mt-auto d-flex flex-wrap gap-2">
                    <NavLink
                      to={`/job/${job._id}`}
                      className="btn btn-primary px-4 py-1 flex-grow-1"
                    >
                      See Details
                    </NavLink>
                    <button
                      onClick={() => handleDelete(job._id)}
                      className="btn btn-danger px-5 py-1 flex-grow-1"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </>
  );
};
export default JobCard;
