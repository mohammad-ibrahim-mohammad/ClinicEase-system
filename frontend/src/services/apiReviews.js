const url = "/api/v1/reviews";

export async function getReviews({ filter, sortBy, pagination }) {
  const queryParams = new URLSearchParams();
  if (filter) queryParams.append(filter.field, filter.value);
  if (sortBy)
    queryParams.append(
      "sort",
      `${sortBy.direction === "asc" ? "" : "-"}${sortBy.field}`,
    );
  if (pagination) {
    queryParams.append("page", pagination.page);
    queryParams.append("limit", pagination.limit);
  }
  const res = await fetch(`${url}?${queryParams.toString()}`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("could not get reviews");
  const { data, total } = await res.json();
  return { data, total };
}

export async function getMyReviews({ sortBy, pagination } = {}) {
  const queryParams = new URLSearchParams();
  if (sortBy)
    queryParams.append(
      "sort",
      `${sortBy.direction === "asc" ? "" : "-"}${sortBy.field}`,
    );
  if (pagination) {
    queryParams.append("page", pagination.page);
    queryParams.append("limit", pagination.limit);
  }
  const res = await fetch(`${url}/my-reviews?${queryParams.toString()}`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Could not get your reviews");
  const { data, total } = await res.json();
  return { data, total };
}

export async function getDoctorReviews({ sortBy, pagination } = {}) {
  const queryParams = new URLSearchParams();
  if (sortBy)
    queryParams.append(
      "sort",
      `${sortBy.direction === "asc" ? "" : "-"}${sortBy.field}`,
    );
  if (pagination) {
    queryParams.append("page", pagination.page);
    queryParams.append("limit", pagination.limit);
  }
  const res = await fetch(`${url}/doctor-reviews?${queryParams.toString()}`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Could not get reviews");
  const { data, total } = await res.json();
  return { data, total };
}

export async function getClinicsSummary({ page = 1, limit = 20 } = {}) {
  const queryParams = new URLSearchParams({ page, limit });
  const res = await fetch(`${url}/clinics-summary?${queryParams}`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Could not get clinics summary");
  const { data, total } = await res.json();
  return { data, total };
}

export async function getClinicReviews(
  clinicId,
  { page = 1, limit = 10 } = {},
) {
  const queryParams = new URLSearchParams({ page, limit });
  const res = await fetch(`${url}/clinic/${clinicId}?${queryParams}`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Could not get clinic reviews");
  const { data, total } = await res.json();
  return { data, total };
}

export async function getPublicClinicReviews(
  clinicId,
  { page = 1, limit = 30 } = {},
) {
  const queryParams = new URLSearchParams({ page, limit });
  const res = await fetch(`${url}/public/${clinicId}?${queryParams}`);
  if (!res.ok) throw new Error("Could not get clinic reviews");
  const { data, total } = await res.json();
  return { data, total };
}

export async function createReview(review) {
  const res = await fetch(`/api/v1/clinics/69f8c0c5bfb2738c28643ac3/reviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(review),
  });
  if (!res.ok) throw new Error("could not create review");
  const { data } = await res.json();
  return data;
}

export async function createClinicReview(clinicId, review) {
  const res = await fetch(`/api/v1/clinics/${clinicId}/reviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(review),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "تعذّر إرسال التقييم");
  }
  const { data } = await res.json();
  return data;
}

export async function deleteReview(id) {
  const res = await fetch(`${url}/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("could not delete review");
}

export async function deleteMyReview(id) {
  const res = await fetch(`${url}/my-reviews/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("could not delete review");
}

export async function editReview(id, newReview) {
  const res = await fetch(`${url}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(newReview),
  });
  if (!res.ok) throw new Error("could not edit review");
  const { data } = await res.json();
  return data;
}

export async function editMyReview(id, newReview) {
  const res = await fetch(`${url}/my-reviews/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(newReview),
  });
  if (!res.ok) throw new Error("could not edit review");
  const { data } = await res.json();
  return data;
}

export async function getReview(id) {
  const res = await fetch(`${url}/${id}`, { credentials: "include" });
  if (!res.ok) throw new Error("could not get review");
  const { data } = await res.json();
  return data;
}
