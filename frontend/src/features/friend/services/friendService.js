import apiRequest from "../../../services/apiRequest.js";

export const friendService = {
    getAll: () => apiRequest.get("/friend"),

    toggleCloseFriend: (friendId) =>
        apiRequest.post(`/friend/close-friend/${friendId}`),
};
