import { useCallback, useState } from "react";
import { useRequest } from "../../../context/RequestContext/useRequest.js";

export function useGetRequests() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { getRequests } = useRequest();

  const handleGetRequests = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await getRequests();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load requests");
    } finally {
      setLoading(false);
    }
  }, [getRequests]);

  return {
    handleGetRequests,
    loading,
    error,
  };
}
