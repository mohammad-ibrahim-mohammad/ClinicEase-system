export async function getClinics({ filter, sortBy, pagination, search, ratingMin }) {
  const queryParams = new URLSearchParams();

  if (filter) {
    queryParams.append(filter.field, filter.value);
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

  if (search) {
    queryParams.append("search", search);
  }

  if (ratingMin) {
    queryParams.append("ratingsAverage[gte]", ratingMin);
  }

  const res = await fetch(
    `/api/v1/clinics?${queryParams.toString()}`,
    {
      credentials: "include",
    },
  );

  if (!res.ok) throw new Error("could not fetch clinics");

  const { data, total } = await res.json();
  return { data, total };
}

export async function createClinic(newClinic) {
  const res = await fetch("/api/v1/clinics", {
    method: "POST",
    body: JSON.stringify(newClinic),
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  const data = await res.json();

  if (!res.ok) {
    console.error(data);
    throw new Error(data.message || "Could not create new clinic");
  }

  return data;
}

export async function deleteClinic(id) {
  const res = await fetch(`/api/v1/clinics/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!res.ok) throw new Error("could not delete clinic");

  return null;
}

export async function getClinic(id) {
  const res = await fetch(`/api/v1/clinics/${id}`, {
    credentials: "include",
  });

  if (!res.ok) throw new Error("could not get clinic");

  const { data } = await res.json();
  return data;
}

export async function getMyClinic() {
  const res = await fetch(`/api/v1/clinics/myclinic`, {
    credentials: "include",
  });

  if (res.status === 404) return null;

  if (!res.ok) {
    throw new Error("Could not get clinic");
  }

  const { data } = await res.json();
  return data;
}

export async function getTopClinics() {
  const res = await fetch(`/api/v1/clinics/top-5-clinics`, {
    credentials: "include",
  });

  if (!res.ok) throw new Error("Could not fetch top clinics");

  const { data } = await res.json();
  return data;
}

export async function getClinicOverallStats() {
  const res = await fetch(`/api/v1/clinics/overAll-stats`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Could not fetch clinic stats");
  const { data } = await res.json();
  return data.overallStats?.[0] ?? null;
}

export async function getClinicSpecializationStats() {
  const res = await fetch(`/api/v1/clinics/specialization-stats`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Could not fetch specialization stats");
  const { data } = await res.json();
  return data.stats ?? [];
}

export async function updateClinic(id, newClinic) {
  const res = await fetch(`/api/v1/clinics/${id}`, {
    method: "PATCH",
    body: JSON.stringify(newClinic),
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  const data = await res.json();

  if (!res.ok) {
    console.error(data);
    throw new Error(data.message || "Could not update clinic");
  }

  return data;
}

/** Upload clinic images only — sends multipart/form-data so multer can process them */
export async function uploadClinicImages(id, { imageCover, images }) {
  const formData = new FormData();

  if (imageCover) {
    formData.append("imageCover", imageCover);
  }

  if (images && images.length > 0) {
    images.forEach((img) => {
      formData.append("images", img);
    });
  }

  const res = await fetch(`/api/v1/clinics/${id}`, {
    method: "PATCH",
    body: formData,
    credentials: "include",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Could not upload clinic images");
  }

  return data;
}
