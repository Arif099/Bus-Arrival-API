// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

async function fetchBusArrivalTimings(busStopId) {
  try {
    const response = await fetch(
      `https://sg-bus-arrivals.vercel.app/?id=${busStopId}`
    );
    const busArrivalData = await response.json();
    for (const service of busArrivalData.services) {
      console.log(
        `Bus No.: ${service.bus_no} - Next arrival in ${service.next_bus_mins} minutes`
      );
    }
  } catch (error) {
    console.log('Error in fetch, ', error);
  }
}

fetchBusArrivalTimings(18141);
