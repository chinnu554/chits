import api from "./api.js";

const validateResponse = async(response) =>{
    const result = await response.json().catch(()=>null);
   if (!response.ok) {
        throw new Error(
            result?.message || `Request failed: ${response.status}`
        );
    }
    return result;
}

const getHeaders = (options = {}) => {
    const token = localStorage.getItem("token");
    return {
        "Content-Type": "application/json",
        ...options.headers,
        ...(token && {
            Authorization: `Bearer ${token}`,
        }),
    };
};

const apiRequest = {
    get: async(path,options = {}) =>{
        const response = await fetch(`${api}/api${path}`,{
            method:"GET",
            headers:getHeaders(options)
        })
        return validateResponse(response);
    },
    post: async(path,body,options={}) =>{
        const response = await fetch(`${api}/api${path}`,{
            method:"POST",
            headers:getHeaders(options),
            body:JSON.stringify(body)
        })
        return validateResponse(response);
    },
    patch: async(path,body,options={}) =>{
        const response = await fetch(`${api}/api${path}`,{
            method:"PATCH",
            headers:getHeaders(options),
            body:JSON.stringify(body)
        })
        return validateResponse(response);
    },
    delete: async(path,options={}) =>{
        const response = await fetch(`${api}/api${path}`,{
            method:"DELETE",
            headers:getHeaders(options)
        })
        return validateResponse(response);
    }
    
}

export default apiRequest