import { useEffect, useMemo, useRef } from "react";
import * as d3 from "d3";

export default function MultiSeriesChart({
  data = [],
  width = 900,
  height = 400,
  margin = { top: 20, right: 30, bottom: 30, left: 44 },
}) {
  const svgRef = useRef(null);
  const filteredSeries = useMemo(() => {
    if (!Array.isArray(data)) return [];

    const series = [0, 1, 2].map((i) =>

      data
        .map(([x, y]) => {
          const val = Array.isArray(y) ? y[i] : null;
          return { x: Number(x), y: val != null ? +val : null };
        })
        .filter((d) => d.y != null && !Number.isNaN(d.y) && !Number.isNaN(d.x))
        .sort((a, b) => a.x - b.x)
    );

    return series

  }, [data]);


  const innerWidth = Math.max(0, width - margin.left - margin.right);
  const innerHeight = Math.max(0, height - margin.top - margin.bottom);

  const xScale = useMemo(() => {

    const allX = data.map((d) => Number(d[0]));
    const extent = d3.extent(allX);
    return d3.scaleLinear().domain(extent).range([0, innerWidth]);

  }, [data, innerWidth]);


  const yScale = useMemo(() => {
    const allY = filteredSeries.flat().map((d) => d.y);
    const min = d3.min(allY) ?? 0;
    const max = d3.max(allY) ?? 1;
    const pad = (max - min) * 0.1 || 1;

    return d3
      .scaleLinear()
      .domain([min - pad, max + pad])
      .nice()
      .range([innerHeight, 0]);
  }, [filteredSeries, innerHeight]);

  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const svg = d3.select(svgEl);
    svg.selectAll("*").remove();

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);
    g.append("g")
      .attr("transform", `translate(0,${innerHeight})`)
      .call(d3.axisBottom(xScale).ticks(6));

    g.append("g").call(d3.axisLeft(yScale).ticks(6));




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



    const colors = ["blue", "green", "red"];



    filteredSeries.forEach((seriesData, i) => {
  
      const path = g
        .append("path")
        .datum(seriesData)
        .attr("fill", "none")
        .attr("stroke", colors[i])
        .attr("stroke-width", 0.5)
        .attr("d", line);

      const totalLength = path.node()?.getTotalLength?.() ?? 0;
      path
        .attr("stroke-dasharray", `${totalLength} ${totalLength}`)
        .attr("stroke-dashoffset", totalLength)
        .transition()
        .duration(900)
        .ease(d3.easeCubicOut)
        .attr("stroke-dashoffset", 0);

    })
  }, [filteredSeries, xScale, yScale, innerHeight, innerWidth, margin.left, margin.top]);



  return <svg ref={svgRef} width={width} height={height} />;

}