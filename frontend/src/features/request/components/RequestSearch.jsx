import { useState , useRef } from "react";
import { authService } from "../../auth/services/authService.js";
import { useCreateRequest } from "../hooks/useCreateRequest.js";

function RequestSearch() {
  const usernameRef = useRef("");
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);

  const [searchLoading, setSearchLoading] = useState(false);
  const [requestLoading, setRequestLoading] = useState(false);

  const [hasSearched, setHasSearched] = useState(false);
  const [message, setMessage] = useState("");

  const { handleCreateRequest } = useCreateRequest();

  async function createRequest(userId) {
    setMessage("");
    setRequestLoading(true);

    try {
      const request = await handleCreateRequest(userId);

      if (request) {
        setMessage("Request sent successfully");
      }
    } catch (err) {
      setMessage(err.message || "Failed to send request");
    } finally {
      setRequestLoading(false);
    }
  }

  async function onSubmit(e) {
    e.preventDefault();

    const username = usernameRef.current.value.trim();

    setUsername(username);

    if (!username.trim()) return;

    setSearchLoading(true);
    setUser(null);
    setMessage("");
    setHasSearched(false);

    try {
      const response = await authService.getUserByUsername(username.trim());

      const userData = response?.data;

      if (userData) {
        setUser(userData);
      }

      setHasSearched(true);
    } catch (err) {
      console.error(err);
      setMessage(err.message || "Something went wrong");
      setHasSearched(true);
    } finally {
      setSearchLoading(false);
    }
  }

  console.log(user);

  return (
    <>
      <h1>Request Search</h1>

      <form onSubmit={onSubmit}>
        <input
          type="text"
          name="username"
          ref={usernameRef}
          placeholder="Enter username"
        />

        <button type="submit" disabled={searchLoading}>
          {searchLoading ? "Searching..." : "Search"}
        </button>
      </form>

      {!username.trim() ? (
        <p>Enter a username</p>
      ) : searchLoading ? (
        <p>Searching for user...</p>
      ) : hasSearched ? (
        user ? (
          <div>
            <p>
              <strong>{user.username}</strong>
            </p>

            <p>{user.email}</p>
            {user.friends ? (
              <button disabled>friends</button>
            ) : user.requestDirection != "none" ? (
              user.requestDirection == "sent" ? (
                <div>
                  <p>Pending</p>
                </div>
              ) : (
                <div>
                  <button>accept</button>
                  <button>reject</button>
                </div>
              )
            ) : (
              <button
                type="button"
                onClick={() => createRequest(user._id)}
                disabled={requestLoading}
              >
                {requestLoading ? "Sending..." : "Send Request"}
              </button>
            )}
          </div>
        ) : (
          <p>{message || "User not found"}</p>
        )
      ) : null}

    </>
  );
}

export default RequestSearch;
