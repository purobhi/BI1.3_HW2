const EventCard = ({ event, onClick }) => {
  return (
    <div className="event-card" onClick={onClick}>
      <img
        src={event.image || "https://via.placeholder.com/150"}
        alt={event.title}
        className="event-thumbnail"
      />
      <div className="event-details">
        <h3>{event.title}</h3>
        <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
        <p><strong>Type:</strong> {event.type}</p>
      </div>
    </div>
  );
};

export default EventCard;