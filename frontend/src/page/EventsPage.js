import { Suspense } from "react";
import { useLoaderData, json, Await } from "react-router-dom";

import EventsList from "../components/EventsList";

function EventsPage() {
  const data = useLoaderData();

  return (
    <Suspense fallback={<p style={{ textAlign: "center" }}>Loading...</p>}>
      <Await resolve={data.events}>
        {(loadedEvents) => <EventsList events={loadedEvents} />}
      </Await>
    </Suspense>
  );
}

export default EventsPage;

async function loadEvents() {
  const response = await fetch("http://localhost:8080/events");

  if (!response.ok) {
    throw new Response(JSON.stringify({ message: "Could not fetch events." }), {
      status: 500,
    });
  } else {
    const resData = await response.json();
    return resData.events; // automatically extracted by useLoader when using with fetch
  }
}

// react router v7
export async function loader() {
  return {
    events: loadEvents(),
  };
}

//v6 load events must return a Promise
// export function loader() {
//   return defer({
//     events: loadEvents(),
//   });
// }
