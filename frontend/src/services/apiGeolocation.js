export async function getClinicsWithin({ lat, lng, distance = 10, unit = "km" }) {
  const res = await fetch(
    `/api/v1/clinics/clinics-within/${distance}/center/${lat},${lng}/unit/${unit}`,
    { credentials: "include" }
  );
  if (!res.ok) throw new Error("تعذّر جلب العيادات القريبة");
  const { data } = await res.json();
  return data?.clincis ?? [];
}

export async function getClinicDistances({ lat, lng, unit = "km" }) {
  const res = await fetch(
    `/api/v1/clinics/clinic-distances/${lat},${lng}/unit/${unit}`,
    { credentials: "include" }
  );
  if (!res.ok) throw new Error("تعذّر حساب المسافات");
  const { data } = await res.json();
  return data?.distances ?? [];
}

export function getBrowserLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("المتصفح لا يدعم تحديد الموقع"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => {
        if (err.code === 1) reject(new Error("تم رفض إذن الوصول للموقع"));
        else if (err.code === 2) reject(new Error("تعذّر تحديد الموقع الجغرافي"));
        else reject(new Error("انتهت مهلة تحديد الموقع"));
      },
      { timeout: 10000, maximumAge: 60000 }
    );
  });
}
