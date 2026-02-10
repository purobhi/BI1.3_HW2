import { useState, useEffect } from "react";
import useFetch from "../useFetch";
import EventCard from "./EventCard";
import Filters from "./Filters";

const EventList = ({ setSelectedEvent }) => {
  const [type, setType] = useState("Both");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Apply debounce (wait 300ms before calling API)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  const queryParams = new URLSearchParams();
  if (type !== "Both") queryParams.append("type", type);
  if (debouncedSearch.trim() !== "") queryParams.append("search", debouncedSearch);

  const url = `https://bi-assignment1-backend-fawn.vercel.app/events?${queryParams.toString()}`;
  const { data: events, loading } = useFetch(url);

  return (
    <div className="container">
      <Filters
        type={type}
        setType={setType}
        search={search}
        setSearch={setSearch}
      />

      <div className="event-list">
        {loading ? (
          <h2>Loading...</h2>
        ) : (
          events?.map(event => (
            <EventCard
              key={event._id}
              event={event}
              onClick={() => setSelectedEvent(event)}
            />
          ))
        )}
      </div>
    </div>
  );
};



export default EventList;