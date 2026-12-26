function RequestCard({ request, direction = "sent" }) {
  const person = direction === "sent" ? request.recipient : request.sender;
  

  return (
    <article>
      <p>
        Request {relationship} <span>{personLabel}</span>
      </p>
      <p>
        Status: {request.status}
      </p>
    </article>
  );
}

export default RequestCard;
