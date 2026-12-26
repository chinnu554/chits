import RequestContext from "./RequestContext.js";
import { useCallback, useMemo, useState } from "react";
import { requestService } from "../../features/request/services/requestService.js";

export function RequestProvider({ children }) {
  const [requests, setRequests] = useState({
    sentRequests: [],
    receivedRequests: [],
  });
  const [loading, setLoading] = useState(false);

  const getRequests = useCallback(async () => {
    const response = await requestService.allRequest();
    const allRequests = response?.data;
    if (allRequests) {
      setRequests(allRequests);
    }
    return allRequests;
  }, []);

  const createRequest = useCallback(async (userId) => {
    setLoading(true);
    try {
      const response = await requestService.create(userId);
      const request = response?.data;
      if (!request) {
        throw new Error("Unable to create request");
      }
      await getRequests();
      return request;
    } finally {
      setLoading(false);
    }
  }, [getRequests]);

  const acceptRequest = useCallback(async(userId) => {
    setLoading(true);
    try{
      const response = await requestService.accept(userId);
      const request = response?.data;
      if(!request){
        throw new Error("Unable to accept request");
      }
      return request
    }
    catch(err){
      throw err;
    }
    finally{
      setLoading(false);
    }
  },[])

  const value = useMemo(
    () => ({
      getRequests,
      createRequest,
      acceptRequest,
      requests,
      loading,
    }),
    [getRequests, createRequest, requests, loading],
  );

  return (
    <RequestContext.Provider value={value}>{children}</RequestContext.Provider>
  );
}
