**Objective:** Create a simple coding exercise to fetch bus arrival timings from a web API using async functions and a provided URL.

API_URL = `https://sg-bus-arrivals.vercel.app/?id=${busStopId}`

## Steps

1. Create an `async function` named `fetchBusArrivalTimings` that accepts a parameter `busStopId`.
2. Inside the function, use the `fetch` method to send a request to the provided URL with the `busStopId`. Replace `${busStopId}` in the URL with the `busStopId` parameter you received.
3. Use `await` to get the response from the request and store it in a variable named `response`.
4. Call `response.json()` using `await` to convert the response to a JSON object and store it in a variable named `busArrivalData`.
5. Iterate through the `busArrivalData.services` array using a `for of` loop. Inside the loop, print each bus service and its next bus arrival time using a template literal: `console.log(`Bus no: ${service.bus_no} - Next arrival in ${service.next_bus_mins} minutes`);`.
6. In your `index.js` file, call the `fetchBusArrivalTimings` function with the sample `busStopId` `18141`.

When you run the code, you will see the bus arrival timings printed to the console:

Output 1:

```
Enter bus stop ID: > 18141
```

Output 2:

```
Bus no: 14 - Next arrival in 11 minutes
Bus no: 191 - Next arrival in 2 minutes
Bus no: 196 - Next arrival in 4 minutes
Bus no: 198 - Next arrival in 10 minutes
Bus no: 200 - Next arrival in 8 minutes
Bus no: 74 - Next arrival in 2 minutes
Bus no: 91 - Next arrival in 4 minutes
Bus no: 92 - Next arrival in 11 minutes
Bus no: 95 - Next arrival in 0 minutes
```

<details>
<summary>Full Code</summary>

```javascript
// index.js
async function fetchBusArrivalTimings(busStopId) {
  const response = await fetch(
    `https://sg-bus-arrivals.vercel.app/?id=${busStopId}`
  );
  const busArrivalData = await response.json();

  for (const service of busArrivalData.services) {
    console.log(
      `Bus no: ${service.bus_no} - Next arrival in ${service.next_bus_mins} minutes`
    );
  }
}

fetchBusArrivalTimings('18141');
```

</details>

---

_This is a good coding exercise that demonstrates fetching data from a web API using async functions, the fetch method, and JSON object handling. It follows the best practices mentioned, such as camel case, for of loops, and template literals._
