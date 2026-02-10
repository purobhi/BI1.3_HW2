const EventDetails = ({ event, close }) => {
  return (
    <div className="container">
      <div className="details-container">
        <button onClick={close}>Close</button>

        <h2>{event.title}</h2>
        <img src={event.image} alt="event" className="event-image" />
        <p><strong>Date:</strong> {event.date}</p>
        <p><strong>Type:</strong> {event.type}</p>
        <p><strong>Description:</strong> {event.description}</p>
        <p><strong>Topic:</strong> {event.topic}</p>
        <p><strong>Timings:</strong> {event.sessionTimings}</p>
        <p><strong>Speakers:</strong> {event.speakers.join(", ")}</p>
        <p><strong>Price:</strong> ₹{event.price}</p>
        <p><strong>Venue:</strong> {event.venue}</p>
        <p><strong>Address:</strong> {event.address}</p>
        <p><strong>Additional Info:</strong> {event.additionalInfo}</p>
        <p><strong>Tags:</strong> {event.tags.join(", ")}</p>
      </div>
    </div>


  );
};

export default EventDetails;
