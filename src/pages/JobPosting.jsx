import { useState } from "react";
import JobCard from "../components/JobCard";
import Navbar from "../components/Navbar";

export default function JobPosting() {
  const [searchByTitle, setSearchByTitle] = useState(null);

  return (
    <>
      <header>
        <Navbar />
      </header>
      <main className="container">
        <section className="py-3">
          <div className="col-md-6">
            <div>
              <input
                type="text"
                className="form-control"
                placeholder="Search by job title..."
                onChange={(event) => setSearchByTitle(event.target.value)}
              />
            </div>
          </div>
        </section>
        <section>
          <h3>All Jobs</h3>
          <JobCard searchByTitle={searchByTitle} />
        </section>
      </main>
    </>
  );
}
