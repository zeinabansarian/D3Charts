import { useState, useEffect } from "react";
import Chart from "./components/Chart/Chart";
import axios from "axios";

const App = () => {
  const [charts, setCharts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("data.json");
        setCharts(response.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div>Loading ....</div>;
  if (error) return <div>Error {error}</div>;
  return (
    <div style={{ padding: "20px" }}>
      <h1 className="text-center text-2xl font-bold mb-12" dir="rtl">نمایش داده‌ها با D3.js و React</h1>
      {charts.map((chart, index) => (
        <Chart key={index} chartData={chart} />
      ))}
    </div>
  );
};

export default App;
