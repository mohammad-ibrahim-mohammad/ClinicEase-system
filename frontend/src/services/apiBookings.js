export async function getBookings({ filter, sortBy, pagination }) {
  const queryParams = new URLSearchParams();

  if (filter) {
    queryParams.append("status", filter);
  }

  if (sortBy) {
    queryParams.append(
      "sort",
      `${sortBy.direction === "asc" ? "" : "-"}${sortBy.field}`,
    );
  }

  if (pagination) {
    queryParams.append("page", pagination.page);
    queryParams.append("limit", pagination.limit);
  }
  const res = await fetch(`/api/v1/bookings?${queryParams.toString()}`, {
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Bookings could not get loaded");
  }

  const { data, total, results } = await res.json();

  return { data, total, results };
}

export async function getDoctorBookings({ filter, sortBy, pagination } = {}) {
  const queryParams = new URLSearchParams();

  if (filter) {
    queryParams.append("status", filter);
  }

  if (sortBy) {
    queryParams.append(
      "sort",
      `${sortBy.direction === "asc" ? "" : "-"}${sortBy.field}`,
    );
  }

  if (pagination) {
    queryParams.append("page", pagination.page);
    queryParams.append("limit", pagination.limit);
  }

  const res = await fetch(
    `/api/v1/bookings/doctor-bookings?${queryParams.toString()}`,
    { credentials: "include" },
  );

  if (!res.ok) throw new Error("Could not load doctor bookings");

  const { data, total, results } = await res.json();
  return { data, total, results };
}

export async function getBooking(id) {
  const res = await fetch(`/api/v1/bookings/${id}`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("could not get booking");

  const { data } = await res.json();

  return data;
}

export async function updateBooking(id, newBooking) {
  const res = await fetch(`/api/v1/bookings/${id}`, {
    method: "PATCH",
    body: JSON.stringify(newBooking),
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) throw new Error("could not update booking");

  const { data } = await res.json();

  return data;
}

export async function createBooking(newBooking) {
  const res = await fetch(`/api/v1/bookings`, {
    method: "POST",
    body: JSON.stringify(newBooking),
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) throw new Error("could not create booking");

  const { data } = await res.json();

  return data;
}

export async function getMyBookings({ sortBy, pagination, filter } = {}) {
  const queryParams = new URLSearchParams();
  if (filter) {
    queryParams.append("status", filter);
  }
  if (sortBy) {
    queryParams.append(
      "sort",
      `${sortBy.direction === "asc" ? "" : "-"}${sortBy.field}`,
    );
  }
  if (pagination) {
    queryParams.append("page", pagination.page);
    queryParams.append("limit", pagination.limit);
  }
  const res = await fetch(
    `/api/v1/bookings/my-bookings?${queryParams.toString()}`,
    {
      credentials: "include",
    },
  );
  if (!res.ok) throw new Error("Could not get your bookings");
  const { data, total, results } = await res.json();
  return { data, total, results };
}

export async function cancelMyBooking(id) {
  const res = await fetch(`/api/v1/bookings/my-bookings/${id}/cancel`, {
    method: "PATCH",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Could not cancel booking");
  }
  const { data } = await res.json();
  return data;
}

export async function approveBooking(id) {
  const res = await fetch(`/api/v1/bookings/${id}/approve`, {
    method: "PATCH",
    credentials: "include",
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Could not approve booking");
  }
  const { data } = await res.json();
  return data;
}

export async function rejectBooking(id) {
  const res = await fetch(`/api/v1/bookings/${id}/reject`, {
    method: "PATCH",
    credentials: "include",
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Could not reject booking");
  }
  const { data } = await res.json();
  return data;
}

export async function deleteBooking(id) {
  const res = await fetch(`/api/v1/bookings/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!res.ok) throw new Error("could not delete booking");
}

export async function getBookingsByClinic(clinicId, { filter, sortBy, pagination } = {}) {
  const queryParams = new URLSearchParams();
  if (filter) queryParams.append("status", filter);
  if (sortBy) {
    queryParams.append(
      "sort",
      `${sortBy.direction === "asc" ? "" : "-"}${sortBy.field}`,
    );
  }
  if (pagination) {
    queryParams.append("page", pagination.page);
    queryParams.append("limit", pagination.limit);
  }
  const res = await fetch(
    `/api/v1/bookings/clinic/${clinicId}?${queryParams.toString()}`,
    { credentials: "include" },
  );
  if (!res.ok) throw new Error("Could not load clinic bookings");
  const { data, total, results } = await res.json();
  return { data, total, results };
}

export async function getBookingsAfterDate(date) {
  const res = await fetch(`/api/v1/bookings/bookings-after-date?date=${date}`, {
    credentials: "include",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Bookings could not get loaded");
  }

  return data.data;
}
