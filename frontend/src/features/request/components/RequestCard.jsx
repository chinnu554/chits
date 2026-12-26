function RequestCard({ request, direction = "sent" }) {
  if (!request) {
    return null;
  }

  return (
    <article>
      <p>
        {direction === "sent" ? "Sent to" : "Received from"}:{" "}
        <strong>{request.username}</strong>
      </p>
      {request.email && <p>Email: {request.email}</p>}
    </article>
  );
}

export default RequestCard;
