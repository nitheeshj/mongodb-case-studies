## MovieFlix Aggregation Case Study

### Problem
Analyze watch history to find:
- total views per genre
- average rating per genre
- only genres with views > 10000

### Approach
1. Filter 2024 data
2. Group by genre
3. Calculate totalViews and avgRating
4. Filter genres with totalViews > 10000
5. Sort by totalViews descending
6. Format output

### How to run
npm install
npx ts-node solution.ts

### Sample Output
[
  { genre: "Sci-Fi", totalViews: 35000, avgRating: 8.5 },
  { genre: "Action", totalViews: 18000, avgRating: 8.2 }
]