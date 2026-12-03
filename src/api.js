
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Save the login token for later requests
const saveToken = (token) => {
  sessionStorage.setItem("modoupToken", token);
};

export const getToken = () => {
  return sessionStorage.getItem("modoupToken");
};

// Handle API responses and errors
async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = Array.isArray(data.detail)
      ? data.detail.map((item) => item.msg).join(", ")
      : data.detail || data.message || "Something went wrong.";

    throw new Error(message);
  }

  return data;
}

// Signup and login functions
export const authClient = {

  async googleSignIn(token) {
  const response = await fetch(`${API_BASE_URL}/auth/google`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ token }),
  });

  const data = await handleResponse(response);

  // Save the token if the backend returns one.
  if (typeof data === "string" && data) {
    saveToken(data);
  } else if (data.access_token) {
    saveToken(data.access_token);
  }

  return data;
},
  // SIGNUP
  async signup(values) {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        full_name: values.full_name || values.name,
        email: values.email,
        password: values.password,
      }),
    });

    return handleResponse(response);
  },

  // LOGIN
  async login(values) {
    const formData = new URLSearchParams();

    formData.append("username", values.email || values.username);
    formData.append("password", values.password);

    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body: formData.toString(),
    });

    const data = await handleResponse(response);

    if (data.access_token) {
      saveToken(data.access_token);
    }

    return data;
  },


  // FORGOT PASSWORD
  async forgotPassword(values) {
    const response = await fetch(
      `${API_BASE_URL}/auth/forgot-password`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: values.email,
        }),
      }
    );

    return handleResponse(response);
  },


  // GET LOGGED-IN USER
  async getMe() {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${getToken()}`,
        Accept: "application/json",
      },
    });

    return handleResponse(response);
  },

  // LOGOUT
  async logout() {
    const response = await fetch(`${API_BASE_URL}/auth/logout`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${getToken()}`,
        Accept: "application/json",
      },
    });

    const data = await handleResponse(response);
    sessionStorage.removeItem("modoupToken");

    return data;
  },
};
