import { useRequest } from "../../../context/RequestContext/useRequest.js";
import { useState } from "react";

export function useCreateRequest() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { createRequest } = useRequest();

  async function handleCreateRequest(userId) {
    try {
      setLoading(true);
      setError(null);
      return await createRequest(userId);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      throw err;
    } finally {
      setLoading(false);
    }
  }
  return { handleCreateRequest, loading, error };
}

