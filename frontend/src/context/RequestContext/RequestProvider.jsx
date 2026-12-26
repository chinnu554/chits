import RequestContext from "./RequestContext.js";
import { useCallback, useMemo, useState } from "react";
import { requestService } from "../../features/request/services/requestService.js";

export function RequestProvider({ children }) {
  const [sentRequests, setSentRequests] = useState([]);
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [loading, setLoading] = useState(false);

  const getSentRequests = useCallback(async () => {
    setLoading(true);
    try {
      const response = await requestService.getAllSent();
      if (!Array.isArray(response?.data)) {
        throw new Error("Unable to load sent requests");
      }
      setSentRequests(response.data);
    } finally {
      setLoading(false);
    }
  }, []);

  const getReceivedRequests = useCallback(async ()=>{
    setLoading(true);
    try{
      const response = await requestService.getAllReceived();
      if(!Array.isArray(response?.data)){
        throw new Error("Unable to load received data");
      }
      setReceivedRequests(response.data);
    }
    catch(err){
      throw err;
    }
    finally{
      setLoading(false);
    }
  },[])

  const createRequest = useCallback(async (userId) => {
    setLoading(true);
    try {
      const response = await requestService.create(userId);
      const request = response?.data;
      if (!request) {
        throw new Error("Unable to create request");
      }
      setSentRequests((current) => [...current, request]);
      return request;
    } finally {
      setLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      sentRequests,
      setSentRequests,
      getSentRequests,
      getReceivedRequests,
      receivedRequests,
      setReceivedRequests,
      loading,
      createRequest,
    }),
    [sentRequests, getSentRequests, receivedRequests, loading, createRequest , getReceivedRequests],
  );

  return (
    <RequestContext.Provider value={value}>{children}</RequestContext.Provider>
  );
}
