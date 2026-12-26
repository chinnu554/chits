import { useCallback, useState } from "react";
import { useRequest } from "../../../context/RequestContext/useRequest.js";

export function useGetRequests() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { getSentRequests , getReceivedRequests } = useRequest();

  const handleGetSentRequests = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      await getSentRequests();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }, [getSentRequests]);

  const handleGetReceivedRequest = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      await getReceivedRequests();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }, [getReceivedRequests]);

  return {
    handleGetSentRequests,
    handleGetReceivedRequest,
    loading,
    error,
  };
}
