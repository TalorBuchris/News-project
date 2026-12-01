import { useEffect, useState } from "react";

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (localStorage.getItem(url) !== null) {
      setLoading(false);
      setData(JSON.parse(localStorage.getItem(url)));
    } else {
      async function fetchData() {
        try {
          const response = await fetch(url);

          if (!response.ok) {
            throw new Error("Failed to fetch data");
          }

          const result = await response.json();

          setData(result);
          localStorage.setItem(url, JSON.stringify(result));
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      }
      fetchData();
    }
  }, []);
  return { data, loading };
}
