import SingleSeriesChart from "./SingleSeriesChart";
import MultiSeriesChart from "./MultiSeriesChart";

const Chart = ({ chartData }) => {
  const isMultiSeries = chartData.data.some((d) => Array.isArray(d[1]));


  return (
    <div className="mb-10 flex flex-col items-center">
      <h2 className="text-xl text-center font-semibold mb-10">{chartData.title}</h2>
      {
        isMultiSeries?
        <MultiSeriesChart data={chartData.data} />
        :
        <SingleSeriesChart data={chartData.data} />
      }
    </div>
  );
};

export default Chart;
