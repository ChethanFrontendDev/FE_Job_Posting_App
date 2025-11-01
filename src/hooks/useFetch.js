import { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setData(null)
      setError(null);
      setLoading(true);

      const response = await fetch(url);

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Oops! Something Went Wrong");
      }
      setData(result);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [url]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  return { data, loading, error, refetch: fetchData };
};
export default useFetch;
