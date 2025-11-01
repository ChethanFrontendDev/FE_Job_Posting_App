import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import useFetch from "../hooks/useFetch";

export default function JobDetail() {
  const params = useParams();

  const { data, loading, error } = useFetch(
    `https://be-job-posting-app.vercel.app/job/${params.id}`
  );

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  return (
    <>
      <header>
        <Navbar />
      </header>
      <main className="container">
        <div className="row">
          {loading && (
            <p className="alert alert-info text-center my-3">Loading...</p>
          )}

          {!loading && (
            <div className="col-12 col-md-10 col-lg-8">
              <h2 className="py-2">{data?.jobTitle}</h2>
              <ul className="list-group">
                <li className="list-group-item">
                  <p>
                    <strong>Company Name:</strong> {data?.companyName}
                  </p>
                  <p>
                    <strong>Location:</strong> {data?.location}
                  </p>
                  <p>
                    <strong>Salary:</strong> {data?.salary}
                  </p>
                  <p>
                    <strong>Job Type:</strong> {data?.jobType}
                  </p>
                  <p>
                    <strong>Description:</strong> {data?.jobDescription}
                  </p>
                  <strong>Qualifications:</strong> <br />
                  <ol>
                    {data?.requiredQualification?.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ol>
                </li>
              </ul>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
