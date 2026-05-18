import { useLoaderData, json } from "react-router-dom";

import EventsList from "../components/EventsList";

function EventsPage() {
  const data = useLoaderData();
  const events = data.events;

  if (data.isError) {
    return <p>{data.message}</p>;
  }

  return <EventsList events={events} />;
}

export default EventsPage;

export async function loader() {
  // What you can code in loader functions? Any browswer api feature like locakstorage cookies e.t.c
  // What's not available useState() or code that you write inside react page

  const response = await fetch("http://localhost:8080/events");

  if (!response.ok) {
    // return { isError: true, message: "Could not fetch events" };
    // Alternative // use this if using v7
    throw new Response(JSON.stringify({ message: "Could not fetch events." }), {
      status: 500,
    });
    // return
    // throw json({ message: "Could not fetch events." }, { status: 500 }); // only use it in v6
  } else {
    return response; // automatically extracted by useLoader when using with fetch

    // const resData = await response.json();
    // return res;

    // const res = new Response("any data", { status: 201 });
  }
}
