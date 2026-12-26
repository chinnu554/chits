import { useGetRequests } from "../hooks/useGetRequests.js";
import { useRequest } from "../../../context/RequestContext/useRequest.js";
import RequestCard from "./RequestCard.jsx";
import { useEffect, useState } from "react";

function RequestList() {
  const {
    handleGetSentRequests,
    handleGetReceivedRequest,
    loading,
    error,
  } = useGetRequests();
  const { sentRequests, receivedRequests } = useRequest();
  const [isSentRequest, setIsSentRequest] = useState(true);

  useEffect(() => {
    void handleGetSentRequests();
    void handleGetReceivedRequest();
  }, [handleGetSentRequests, handleGetReceivedRequest]);

  const requests = isSentRequest ? sentRequests : receivedRequests;

  console.log(sentRequests)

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
      {!loading && !error && requests.length === 0 && (
        <p>
          No {isSentRequest ? "sent" : "received"} requests.
        </p>
      )}
      <div>
        {requests.map((request) => (
          <RequestCard
            key={request._id}
            request={request}
            direction={isSentRequest ? "sent" : "received"}
          />
        ))}
      </div>
    </section>
  );
}

export default RequestList;
