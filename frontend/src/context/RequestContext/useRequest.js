import { useContext } from "react";
import RequestContext from "./RequestContext.js";

export function useRequest(){
    return useContext(RequestContext)
}