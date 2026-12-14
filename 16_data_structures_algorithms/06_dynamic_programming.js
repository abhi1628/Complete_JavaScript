// Dynamic programming
// Break a problem into overlapping subproblems and store their answers.
//
// Run: node 16_data_structures_algorithms/06_dynamic_programming.js

// Fewest coins that add up to amount (-1 if impossible)
export function coinChange(coins, amount) {
  const best = new Array(amount + 1).fill(Infinity);
  best[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) if (c <= a && best[a - c] + 1 < best[a]) best[a] = best[a - c] + 1;
  }
  return best[amount] === Infinity ? -1 : best[amount];
}

// Longest common subsequence
export function lcs(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  let out = '';
  for (let i = a.length, j = b.length; i && j; ) {
    if (a[i - 1] === b[j - 1]) {
      out = a[i - 1] + out;
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
    else j--;
  }
  return out;
}

// Edit distance (Levenshtein): inserts, deletes and substitutions
export function editDistance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

// 0/1 knapsack: best value within a weight limit
export function knapsack(items, capacity) {
  const best = new Array(capacity + 1).fill(0);
  for (const { weight, value } of items) {
    for (let w = capacity; w >= weight; w--) best[w] = Math.max(best[w], best[w - weight] + value);
  }
  return best[capacity];
}

if (import.meta.main) {
  console.log('coinChange([1, 5, 10, 25], 63) =', coinChange([1, 5, 10, 25], 63));
  console.log('lcs("AGGTAB", "GXTXAYB") =', lcs('AGGTAB', 'GXTXAYB'));
  console.log('editDistance("kitten", "sitting") =', editDistance('kitten', 'sitting'));
  const items = [
    { weight: 1, value: 1 },
    { weight: 3, value: 4 },
    { weight: 4, value: 5 },
    { weight: 5, value: 7 },
  ];
  console.log('knapsack capacity 7 =', knapsack(items, 7));
}
