import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import { buildGraph } from "../utils/buildGraph.js";
import { dijkstra } from "./dijkstraService.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadEdges() {
  const edgesPath = path.join(__dirname, "../data/edges.json");
  const edgesData = fs.readFileSync(edgesPath, "utf-8");
  return JSON.parse(edgesData);
}

export function getShortestRoute(start, end) {
  const edges = loadEdges();
  const graph = buildGraph(edges);

  const result = dijkstra(graph, start, end);

  return {
    start,
    end,
    distance: result.distance,
    path: result.path,
  };
}
