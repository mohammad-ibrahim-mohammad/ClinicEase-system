export async function login({ email, password }) {
  const res = await fetch("/api/v1/users/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) throw new Error("could not logged in");
  const { data } = await res.json();

  return data?.user;
}
export async function signup(newUser) {
  const res = await fetch("/api/v1/users/signup", {
    method: "POST",
    body: JSON.stringify(newUser),
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) throw new Error("could not signup");
  const { data } = await res.json();

  return data?.user;
}

export async function logout() {
  const res = await fetch("/api/v1/users/logout", {
    method: "POST",
    credentials: "include",
  });
  if (!res.ok) throw new Error("could not logged out");
}

export async function forgotPassword({ email }) {
  const res = await fetch("/api/v1/users/forgotPassword", {
    method: "POST",
    body: JSON.stringify({ email }),
    headers: { "Content-Type": "application/json" },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.message || "Could not send reset email");
  return data;
}

export async function resetPassword({ token, password, passwordConfirm }) {
  const res = await fetch(`/api/v1/users/resetPassword/${token}`, {
    method: "PATCH",
    body: JSON.stringify({ password, passwordConfirm }),
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.message || "Could not reset password");
  return data;
}
