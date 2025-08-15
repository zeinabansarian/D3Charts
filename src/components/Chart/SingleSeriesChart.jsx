import { useEffect, useMemo, useRef } from "react";
import * as d3 from "d3";

export default function SingleSeriesChart({ data = [],
  width = 900,
  height = 400,
  margin = { top: 20, right: 30, bottom: 30, left: 44 }, }) {
  const svgRef = useRef(null);

  const filteredData = useMemo(() => {
    if (!Array.isArray(data)) return [];

    const parsed = data
      .filter((d) => d && d[0] != null && d[1] != null && !Number.isNaN(d[1]))
      .map(([t, v]) => {
        const x = Number(t);
        const y = +v;
        return { x, y };
      })
      .filter((d) => !Number.isNaN(d.y) && !Number.isNaN(d.x))
      .sort((a, b) => a.x - b.x);

    return parsed;
  }, [data]);

  const innerWidth = Math.max(0, width - margin.left - margin.right);
  const innerHeight = Math.max(0, height - margin.top - margin.bottom);
  const xScale = useMemo(() => {
    const extent = d3.extent(filteredData, (d) => d.x);
    const domain = extent && extent[0] && extent[1] ? extent : [0, 1];

    return d3.scaleLinear().domain(domain).range([0, innerWidth]);
  }, [filteredData, innerWidth]);
  const yScale = useMemo(() => {
    const extent = d3.extent(filteredData, (d) => d.y);
    const min = extent[0] ?? 0;
    const max = extent[1] ?? 1;
    const pad = (max - min) * 0.1 || 1;

    return d3.scaleLinear().domain([min - pad, max + pad]).nice().range([innerHeight, 0]);
  }, [filteredData, innerHeight]);


  useEffect(() => {
    const svgEl = svgRef.current;

    if (!svgEl) return;
    const svg = d3.select(svgEl);
    svg.selectAll("*").remove();
    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);
    const xAxis = d3.axisBottom(xScale).ticks(6);
    const yAxis = d3.axisLeft(yScale).ticks(6);
    g.append("g").attr("transform", `translate(0,${innerHeight})`).call(xAxis);

    g.append("g").call(yAxis);


    g.append("g")
      .call(d3.axisLeft(yScale).tickSize(-innerWidth).tickFormat(""))
      .attr("opacity", 0.2)
      .selectAll("line")
      .attr("shape-rendering", "crispEdges");

    const line = d3
      .line()
      .defined((d) => d.y != null && !Number.isNaN(d.y))
      .x((d) => xScale(d.x))
      .y((d) => yScale(d.y));


    const path = g
      .append("path")
      .datum(filteredData)
      .attr("fill", "none")
      .attr("stroke", "steelblue")
      .attr("stroke-width", 1.8)
      .attr("d", line);


    const totalLength = path.node()?.getTotalLength?.() ?? 0;


    path
      .attr("stroke-dasharray", `${totalLength} ${totalLength}`)
      .attr("stroke-dashoffset", totalLength)
      .transition()
      .duration(900)
      .ease(d3.easeCubicOut)
      .attr("stroke-dashoffset", 0);


  }, [filteredData, xScale, yScale, innerHeight, innerWidth, margin.left, margin.top]);

  return (

    <>
      <svg
        ref={svgRef}
        width={width}
        height={height}
      />
    </>
  );
}
