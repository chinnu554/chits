import apiRequest from "../../../services/apiRequest.js";

export const requestService = {
    create: (recipient) =>
        apiRequest.post(`/request/create/${recipient}`, { status: "pending" }),

    allRequest: () => apiRequest.get(`/request`),

    accept: (sender) =>
        apiRequest.post(`/request/accept/${sender}`),

    reject: (sender) =>
        apiRequest.delete(`/request/reject/${sender}`),
};
