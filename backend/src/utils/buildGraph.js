export function buildGraph(edges) {
  const graph = {};

  for (const edge of edges) {
    const { from, to, distance } = edge;

    if (!graph[from]) graph[from] = [];
    if (!graph[to]) graph[to] = [];

    graph[from].push({ node: to, weight: distance });
    graph[to].push({ node: from, weight: distance }); // undirected
  }

  return graph;
}
