# 16. Data structures and algorithms

Implementations of the structures and algorithms that come up in interviews and real code, each with tests in `tests/topics.test.js`.

| Topic | Time complexity |
| --- | --- |
| Stack push/pop, queue enqueue/dequeue | O(1) |
| Linked list append (no tail pointer) / prepend | O(n) / O(1) |
| Binary search, lower bound | O(log n) |
| Bubble and insertion sort | O(n^2) |
| Merge sort, quick sort (average) | O(n log n) |
| BFS / DFS | O(V + E) |
| Dijkstra with a linear scan | O(V^2) |
| Coin change, LCS, edit distance, knapsack | O(n * m) |
| LRU cache get/set (Map order) | O(1) |

## Files

| File | Topic |
| --- | --- |
| [`01_stack_and_queue.js`](01_stack_and_queue.js) | Stack and queue |
| [`02_linked_list.js`](02_linked_list.js) | Singly linked list |
| [`03_searching.js`](03_searching.js) | Linear and binary search |
| [`04_sorting_algorithms.js`](04_sorting_algorithms.js) | Sorting algorithms |
| [`05_graphs.js`](05_graphs.js) | Graphs: BFS, DFS and Dijkstra |
| [`06_dynamic_programming.js`](06_dynamic_programming.js) | Dynamic programming |
| [`07_lru_cache.js`](07_lru_cache.js) | LRU cache |

## Run

```bash
node 16_data_structures_algorithms/01_stack_and_queue.js
for f in 16_data_structures_algorithms/*.js; do node "$f"; done   # all of them
```

## Exercises

1. Add a `tail` pointer so `LinkedList.append` is O(1).
2. Replace the linear scan in Dijkstra with a binary heap.
3. Write `topologicalSort(graph)` and detect cycles.
