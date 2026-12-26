import { useGetRequests } from "../hooks/useGetRequests.js";
import { useRequest } from "../../../context/RequestContext/useRequest.js";
import RequestCard from "./RequestCard.jsx";
import { useEffect, useState } from "react";

function RequestList() {
  const {
    handleGetRequests,
    loading,
    error,
  } = useGetRequests();
  const { requests } = useRequest();
  const [isSentRequest, setIsSentRequest] = useState(true);

  useEffect(() => {
    handleGetRequests();
  }, [handleGetRequests]);

  const sentRequests = Array.isArray(requests?.sentRequests)
    ? requests.sentRequests
    : [];
  const receivedRequests = Array.isArray(requests?.receivedRequests)
    ? requests.receivedRequests
    : [];
  const visibleRequests = isSentRequest
    ? sentRequests
    : receivedRequests;

  return (
    <section>
      <h1>Request List</h1>
      <div>
        <button
          type="button"
          aria-pressed={isSentRequest}
          onClick={() => setIsSentRequest(true)}
        >
          Sent requests
        </button>
        <button
          type="button"
          aria-pressed={!isSentRequest}
          onClick={() => setIsSentRequest(false)}
        >
          Received requests
        </button>
      </div>

      {loading && <p>Loading requests...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && visibleRequests.length === 0 && (
        <p>
          No {isSentRequest ? "sent" : "received"} requests.
        </p>
      )}
      <div>
        {visibleRequests.map((request) => (
          <RequestCard
            key={request.userId}
            request={request}
            direction={isSentRequest ? "sent" : "received"}
          />
        ))}
      </div>
    </section>
  );
}

export default RequestList;
