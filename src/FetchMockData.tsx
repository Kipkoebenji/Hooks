import { useEffect } from "react";

export default function FetchMockData() {
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos");
        const data = await response.json();
        
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);
  return (
    <div>
      <h1>Fetch Mock Data</h1>
      <p>{data}</p>
    </div>
  );
}
