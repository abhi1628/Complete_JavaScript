// Graphs: BFS, DFS and Dijkstra
// The graph is an adjacency list: a Map from node to [neighbour, weight] pairs.
//
// Run: node 16_data_structures_algorithms/05_graphs.js

export function buildGraph(edges, directed = false) {
  const g = new Map();
  const add = (a, b, w) => {
    if (!g.has(a)) g.set(a, []);
    g.get(a).push([b, w]);
  };
  for (const [a, b, w = 1] of edges) {
    add(a, b, w);
    if (directed) {
      if (!g.has(b)) g.set(b, []);
    } else add(b, a, w);
  }
  return g;
}

export function bfs(g, start) {
  const seen = new Set([start]);
  const order = [];
  const queue = [start];
  while (queue.length) {
    const node = queue.shift();
    order.push(node);
    for (const [next] of g.get(node) ?? []) {
      if (!seen.has(next)) {
        seen.add(next);
        queue.push(next);
      }
    }
  }
  return order;
}

export function dfs(g, start, seen = new Set()) {
  seen.add(start);
  const order = [start];
  for (const [next] of g.get(start) ?? []) if (!seen.has(next)) order.push(...dfs(g, next, seen));
  return order;
}

// Dijkstra with a simple array as the priority queue (fine for small graphs)
export function shortestPath(g, from, to) {
  const dist = new Map([[from, 0]]);
  const prev = new Map();
  const todo = new Set(g.keys());
  while (todo.size) {
    let node = null;
    for (const n of todo) if (dist.has(n) && (node === null || dist.get(n) < dist.get(node))) node = n;
    if (node === null || node === to) break;
    todo.delete(node);
    for (const [next, w] of g.get(node)) {
      const d = dist.get(node) + w;
      if (d < (dist.get(next) ?? Infinity)) {
        dist.set(next, d);
        prev.set(next, node);
      }
    }
  }
  if (!dist.has(to)) return null;
  const path = [to];
  while (path[0] !== from) path.unshift(prev.get(path[0]));
  return { distance: dist.get(to), path };
}

if (import.meta.main) {
  const roads = buildGraph([
    ['Delhi', 'Jaipur', 280],
    ['Delhi', 'Agra', 230],
    ['Agra', 'Jaipur', 240],
    ['Jaipur', 'Ahmedabad', 670],
    ['Agra', 'Bhopal', 520],
    ['Bhopal', 'Ahmedabad', 590],
  ]);
  console.log('BFS from Delhi:', bfs(roads, 'Delhi').join(', '));
  console.log('DFS from Delhi:', dfs(roads, 'Delhi').join(', '));
  const route = shortestPath(roads, 'Delhi', 'Ahmedabad');
  console.log(`Shortest Delhi -> Ahmedabad: ${route.path.join(' -> ')} (${route.distance} km)`);
}
