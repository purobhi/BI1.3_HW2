import { useState } from "react";
import EventList from "./components/EventList";
import EventDetails from "./components/EventDetails";

const App = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <div className="container">
      <h1>Meetup Events</h1>

      {selectedEvent ? (
        <EventDetails event={selectedEvent} close={() => setSelectedEvent(null)} />
      ) : (
        <EventList setSelectedEvent={setSelectedEvent} />
      )}
    </div>
  );
};

export default App;
