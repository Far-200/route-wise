export function dijkstra(graph, start, end) {
  const distances = {};
  const previous = {};
  const visited = new Set();

  const nodes = Object.keys(graph);

  for (const node of nodes) {
    distances[node] = Infinity;
    previous[node] = null;
  }

  distances[start] = 0;

  while (nodes.length) {
    nodes.sort((a, b) => distances[a] - distances[b]);
    const closest = nodes.shift();

    if (distances[closest] === Infinity) break;
    if (closest === end) break;

    visited.add(closest);

    for (const neighbor of graph[closest]) {
      const { node, weight } = neighbor;

      if (visited.has(node)) continue;

      const newDist = distances[closest] + weight;

      if (newDist < distances[node]) {
        distances[node] = newDist;
        previous[node] = closest;
      }
    }
  }

  // Build path
  const path = [];
  let current = end;

  while (current) {
    path.unshift(current);
    current = previous[current];
  }

  return {
    distance: distances[end],
    path,
  };
}
