import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import styled, { keyframes, createGlobalStyle } from "styled-components";
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from "react-leaflet";
import { useTranslation } from "react-i18next";
import { getBrowserLocation, getClinicsWithin, getClinicDistances } from "../services/apiGeolocation";
import { getSpecialtyColors, getSpecialtyImage } from "../../data";

/* Fix Leaflet default marker icons (broken by Vite bundler) */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

/* ─── Custom div icons ─── */
const makeUserIcon = () =>
  L.divIcon({
    className: "",
    html: `<div style="
      width:22px;height:22px;border-radius:50%;
      background:#6063ee;border:3px solid #fff;
      box-shadow:0 2px 10px rgba(96,99,238,0.5);
      position:relative;
    ">
      <div style="
        position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);
        width:8px;height:8px;background:#fff;border-radius:50%;
      "></div>
    </div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });

const makeClinicIcon = (isActive) =>
  L.divIcon({
    className: "",
    html: `<div style="
      width:34px;height:34px;border-radius:50% 50% 50% 0;
      transform:rotate(-45deg);
      background:${isActive ? "#6063ee" : "#334155"};
      border:2px solid #fff;
      box-shadow:0 3px 10px rgba(0,0,0,0.25);
      display:flex;align-items:center;justify-content:center;
    ">
      <div style="transform:rotate(45deg);font-size:14px;color:#fff;">🏥</div>
    </div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 34],
    popupAnchor: [0, -36],
  });

/* ─── Animations ─── */
const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(96,99,238,0.35); }
  70% { box-shadow: 0 0 0 18px rgba(96,99,238,0); }
  100% { box-shadow: 0 0 0 0 rgba(96,99,238,0); }
`;
const spin = keyframes`to { transform: rotate(360deg); }`;
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const LeafletOverrides = createGlobalStyle`
  .leaflet-popup-content-wrapper {
    border-radius: 14px !important;
    box-shadow: 0 8px 24px rgba(0,0,0,0.12) !important;
    padding: 0 !important;
    overflow: hidden;
  }
  .leaflet-popup-content { margin: 0 !important; width: auto !important; }
  .leaflet-popup-tip-container { display: none; }
`;

/* ─── Layout ─── */
const Wrapper = styled.div`
  min-height: calc(100vh - 70px);
  background: var(--bg-primary);
  padding: 0 20px 60px;
`;

const ResultsWrapper = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 32px 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: ${fadeIn} 0.5s ease;
`;

/* ─── Permission Screen ─── */
const PermScreen = styled.div`
  max-width: 680px;
  margin: 0 auto;
  padding: 80px 0 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  text-align: center;
  animation: ${fadeIn} 0.5s ease;
`;

const IconCircle = styled.div`
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-brand-600), #7c3aed);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 44px;
  animation: ${pulse} 2.2s infinite;
`;

const PermTitle = styled.h1`
  font-size: 36px;
  font-weight: 800;
  color: var(--color-grey-900);
  margin: 0;
  line-height: 1.3;
  span { color: var(--color-brand-600); }
`;

const PermDesc = styled.p`
  font-size: 17px;
  color: var(--color-grey-500);
  max-width: 500px;
  line-height: 1.7;
  margin: 0;
`;

const LocateBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 16px 40px;
  background: var(--color-brand-600);
  color: #fff;
  border: none;
  border-radius: 14px;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
  &:hover { background: var(--color-brand-700); transform: translateY(-2px); }
  &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  width: 100%;
  @media (max-width: 640px) { grid-template-columns: 1fr; }
`;

const FeatureCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: 14px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

/* ─── Loading / Error ─── */
const CenterScreen = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 120px 0;
  text-align: center;
  animation: ${fadeIn} 0.4s ease;
`;

const Spinner = styled.div`
  width: 56px;
  height: 56px;
  border: 4px solid var(--color-grey-200);
  border-top-color: var(--color-brand-600);
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

/* ─── Results Toolbar ─── */
const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
`;

const ToolbarLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const ResultsTitle = styled.h2`
  font-size: 24px;
  font-weight: 800;
  color: var(--color-grey-900);
  margin: 0;
  span { color: var(--color-brand-600); }
`;

const SubMeta = styled.div`
  font-size: 13px;
  color: var(--color-grey-500);
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ToolbarRight = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

const RadiusRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

const RadiusLabel = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: var(--color-grey-600);
`;

const RadiusPill = styled.button`
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  border: 1.5px solid ${p => p.$active ? "var(--color-brand-600)" : "var(--color-grey-200)"};
  background: ${p => p.$active ? "var(--color-brand-600)" : "var(--color-grey-0)"};
  color: ${p => p.$active ? "#fff" : "var(--color-grey-600)"};
  transition: 0.15s;
  &:hover { border-color: var(--color-brand-600); }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
`;

const ViewToggle = styled.div`
  display: flex;
  border: 1.5px solid var(--color-grey-200);
  border-radius: 10px;
  overflow: hidden;
`;

const ViewBtn = styled.button`
  padding: 7px 16px;
  font-size: 13px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  background: ${p => p.$active ? "var(--color-brand-600)" : "var(--color-grey-0)"};
  color: ${p => p.$active ? "#fff" : "var(--color-grey-600)"};
  transition: 0.15s;
  display: flex;
  align-items: center;
  gap: 6px;
  &:hover { background: ${p => p.$active ? "var(--color-brand-700)" : "var(--color-grey-100)"}; }
`;

const ResetBtn = styled.button`
  padding: 7px 14px;
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;
  border: 1.5px solid var(--color-grey-200);
  background: transparent;
  color: var(--color-grey-500);
  transition: 0.15s;
  &:hover { border-color: var(--color-grey-400); }
`;

/* ─── Map Layout ─── */
const MapLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 16px;
  height: 600px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    height: auto;
  }
`;

const MapBox = styled.div`
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--color-grey-200);
  box-shadow: 0 4px 20px rgba(0,0,0,0.06);
  height: 600px;

  .leaflet-container {
    height: 100%;
    width: 100%;
    font-family: inherit;
  }

  @media (max-width: 900px) {
    height: 400px;
  }
`;

const SideList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
  height: 600px;
  padding-right: 4px;

  &::-webkit-scrollbar { width: 4px; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb { background: var(--color-grey-300); border-radius: 4px; }

  @media (max-width: 900px) {
    height: 300px;
  }
`;

const SideCard = styled.div`
  background: var(--color-grey-0);
  border: 1.5px solid ${p => p.$active ? "var(--color-brand-600)" : "var(--color-grey-200)"};
  border-radius: 12px;
  padding: 14px;
  cursor: pointer;
  transition: 0.15s;
  display: flex;
  gap: 12px;
  align-items: flex-start;

  &:hover { border-color: var(--color-brand-400); transform: translateX(-2px); }
`;

const SideCardNum = styled.div`
  min-width: 28px;
  height: 28px;
  border-radius: 50%;
  background: ${p => p.$active ? "var(--color-brand-600)" : "var(--color-grey-100)"};
  color: ${p => p.$active ? "#fff" : "var(--color-grey-600)"};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
`;

const SideCardInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const SideCardName = styled.div`
  font-size: 14px;
  font-weight: 700;
  color: var(--color-grey-900);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const SideCardSpec = styled.div`
  font-size: 12px;
  color: var(--color-grey-500);
  margin-top: 2px;
`;

const SideCardDist = styled.div`
  font-size: 12px;
  font-weight: 700;
  color: var(--color-brand-600);
  background: var(--color-brand-50, #eef2ff);
  border-radius: 6px;
  padding: 2px 8px;
  white-space: nowrap;
  align-self: center;
`;

/* ─── Popup content ─── */
const PopupBox = styled.div`
  width: 220px;
  font-family: inherit;
`;

const PopupImg = styled.div`
  height: 90px;
  img { width: 100%; height: 100%; object-fit: cover; }
`;

const PopupBody = styled.div`
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const PopupName = styled.div`
  font-size: 14px;
  font-weight: 700;
  color: var(--color-grey-900);
`;

const PopupRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: var(--color-grey-500);
`;

const PopupDistBadge = styled.span`
  background: var(--color-brand-50);
  color: var(--color-brand-600);
  font-weight: 700;
  border-radius: 6px;
  padding: 2px 8px;
  font-size: 12px;
`;

const PopupBookBtn = styled.button`
  width: 100%;
  padding: 8px;
  background: var(--color-brand-600);
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s;
  &:hover { background: var(--color-brand-700); }
`;

/* ─── Card Grid ─── */
const ClinicsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 640px) { grid-template-columns: 1fr; }
`;

const Card = styled.div`
  background: var(--color-grey-0);
  border-radius: 16px;
  border: 1px solid var(--color-grey-200);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 1px 3px rgba(0,0,0,0.03);
  position: relative;
  overflow: hidden;
  &:hover { transform: translateY(-4px); box-shadow: 0 12px 24px -8px rgba(0,0,0,0.1); }
`;

const DistanceBadge = styled.div`
  position: absolute;
  top: 16px;
  left: 16px;
  background: var(--color-brand-600);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 20px;
  z-index: 2;
`;

const CardTopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

const SpecBadge = styled.div`
  background: ${p => p.$bg};
  color: ${p => p.$text};
  border: 1px solid ${p => p.$border};
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 100px;
`;

const CardImg = styled.div`
  height: 130px;
  border-radius: 10px;
  overflow: hidden;
  background: var(--color-grey-100);
  img { width: 100%; height: 100%; object-fit: cover; }
`;

const ClinicName = styled.h3`
  font-size: 17px;
  font-weight: 700;
  color: var(--color-grey-900);
  margin: 0;
`;

const BioText = styled.p`
  font-size: 13px;
  color: var(--color-grey-500);
  margin: 4px 0 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Divider = styled.div`
  height: 1px;
  background: var(--color-grey-100);
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  color: var(--color-grey-600);
`;

const PriceRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Price = styled.span`
  font-size: 16px;
  font-weight: 800;
  color: var(--color-grey-900);
  span { font-size: 12px; font-weight: 400; color: var(--color-grey-500); }
`;

const AvailPill = styled.span`
  font-size: 12px;
  font-weight: 600;
  color: ${p => p.$ok ? "var(--color-green-500)" : "var(--color-red-500)"};
  display: flex;
  align-items: center;
  gap: 5px;
  &::before {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${p => p.$ok ? "var(--color-green-500)" : "var(--color-red-500)"};
  }
`;

const BookBtn = styled.button`
  width: 100%;
  height: 40px;
  background: var(--color-grey-900);
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  &:hover { background: var(--color-brand-600); }
`;

const EmptyResults = styled.div`
  text-align: center;
  padding: 60px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`;

const BtnPrimary = styled.button`
  padding: 12px 28px;
  background: var(--color-brand-600);
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  &:hover { background: var(--color-brand-700); }
`;

const BtnOutline = styled.button`
  padding: 12px 28px;
  background: transparent;
  color: var(--color-brand-600);
  border: 1.5px solid var(--color-brand-300);
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  &:hover { background: var(--color-brand-50); }
`;

const BtnRow = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
`;

/* ─── Helper: auto-fly map when coords/radius change ─── */
function MapController({ center, radius }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      const zoom = radius <= 5 ? 13 : radius <= 10 ? 12 : radius <= 20 ? 11 : 10;
      map.flyTo(center, zoom, { duration: 1.2 });
    }
  }, [center, radius, map]);
  return null;
}

/* ─── Popup content (plain HTML for Leaflet) ─── */
function ClinicPopup({ clinic, navigate }) {
  const img = getSpecialtyImage(clinic.specialization);
  const distLabel = clinic.distanceKm !== undefined
    ? clinic.distanceKm < 1
      ? `${Math.round(clinic.distanceKm * 1000)} م`
      : `${clinic.distanceKm.toFixed(1)} كم`
    : "";

  return (
    <PopupBox>
      <PopupImg><img src={img} alt={clinic.name} referrerPolicy="no-referrer" /></PopupImg>
      <PopupBody>
        <PopupName>{clinic.name}</PopupName>
        <PopupRow>
          <span>⭐ {clinic.ratingsAverage?.toFixed(1)} · {clinic.specialization}</span>
          {distLabel && <PopupDistBadge>📍 {distLabel}</PopupDistBadge>}
        </PopupRow>
        <PopupRow>
          <span style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a" }}>
            {clinic.consultationFee} ج.م
          </span>
          <span style={{ color: clinic.isAvailable ? "#22c55e" : "#ef4444", fontWeight: 600 }}>
            {clinic.isAvailable ? "متاح" : "مكتمل"}
          </span>
        </PopupRow>
        <PopupBookBtn onClick={() => navigate(`/allclinics/${clinic._id || clinic.id}`)}>
          احجز موعداً الآن
        </PopupBookBtn>
      </PopupBody>
    </PopupBox>
  );
}

/* ─── List clinic card ─── */
function NearbyClinicCard({ clinic, distanceKm }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const colors = getSpecialtyColors(clinic.specialization);
  const img = getSpecialtyImage(clinic.specialization);

  return (
    <Card onClick={() => navigate(`/allclinics/${clinic._id || clinic.id}`)}>
      {distanceKm !== undefined && (
        <DistanceBadge>
          📍 {distanceKm < 1 ? `${Math.round(distanceKm * 1000)} م` : `${distanceKm.toFixed(1)} كم`}
        </DistanceBadge>
      )}
      <CardTopRow>
        <SpecBadge $bg={colors.bg} $text={colors.text} $border={colors.border}>
          {clinic.specialization}
        </SpecBadge>
        <span style={{ fontSize: "14px", fontWeight: 600 }}>⭐ {clinic.ratingsAverage?.toFixed(1)}</span>
      </CardTopRow>
      <CardImg><img src={img} alt={clinic.name} referrerPolicy="no-referrer" /></CardImg>
      <div>
        <ClinicName>{clinic.name}</ClinicName>
        <BioText>{clinic.bio}</BioText>
      </div>
      <Divider />
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <MetaRow>📍 <span>{clinic.clinicAddress?.address || clinic.clinicAddress?.description || "—"}</span></MetaRow>
        <MetaRow>📞 <span style={{ direction: "ltr" }}>{clinic.phone?.[0] || "—"}</span></MetaRow>
        <MetaRow>👨‍⚕️ <span>{t("consultantsCount", { count: clinic.doctors?.length || 0 })}</span></MetaRow>
      </div>
      <Divider />
      <PriceRow>
        <Price>{clinic.consultationFee} {t("currency")} <span>{t("perVisit")}</span></Price>
        <AvailPill $ok={clinic.isAvailable}>{clinic.isAvailable ? t("availableToday") : t("fullyBooked")}</AvailPill>
      </PriceRow>
      <BookBtn onClick={(e) => { e.stopPropagation(); navigate(`/allclinics/${clinic._id || clinic.id}`); }}>
        {t("bookNowCard")}
      </BookBtn>
    </Card>
  );
}

const RADII = [5, 10, 20, 50];

export default function NearbyPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [phase, setPhase] = useState("idle");
  const [loadingStep, setLoadingStep] = useState("");
  const [error, setError] = useState("");
  const [coords, setCoords] = useState(null);
  const [radius, setRadius] = useState(10);
  const [clinics, setClinics] = useState([]);
  const [fetching, setFetching] = useState(false);
  const [view, setView] = useState("map");
  const [activeIdx, setActiveIdx] = useState(null);
  const markerRefs = useRef({});
  const sideCardRefs = useRef({});

  async function fetchClinics(lat, lng, dist) {
    setFetching(true);
    try {
      const [nearby, distances] = await Promise.all([
        getClinicsWithin({ lat, lng, distance: dist }),
        getClinicDistances({ lat, lng }),
      ]);
      const distMap = {};
      distances.forEach((d) => { distMap[d._id || d.id] = d.distances; });
      const enriched = nearby
        .map((c) => ({ ...c, distanceKm: distMap[c._id || c.id] }))
        .sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999));
      setClinics(enriched);
    } catch (err) {
      console.error(err);
    } finally {
      setFetching(false);
    }
  }

  async function handleLocate(tFn) {
    setPhase("loading");
    setLoadingStep(tFn("requestingPermission"));
    try {
      const { lat, lng } = await getBrowserLocation();
      setCoords({ lat, lng });
      setLoadingStep(tFn("searchingNearby"));
      await fetchClinics(lat, lng, radius);
      setPhase("results");
    } catch (err) {
      setError(err.message);
      setPhase("error");
    }
  }

  async function handleRadiusChange(newRadius) {
    setRadius(newRadius);
    if (coords) {
      setActiveIdx(null);
      await fetchClinics(coords.lat, coords.lng, newRadius);
    }
  }

  function handleMarkerClick(idx) {
    setActiveIdx(idx);
    const el = sideCardRefs.current[idx];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function handleSideCardClick(idx) {
    setActiveIdx(idx);
    const marker = markerRefs.current[idx];
    if (marker) marker.openPopup();
  }

  function distLabel(km) {
    if (km === undefined) return "";
    return km < 1 ? `${Math.round(km * 1000)} م` : `${km.toFixed(1)} كم`;
  }

  /* ── Loading ── */
  if (phase === "loading") {
    return (
      <Wrapper>
        <CenterScreen>
          <Spinner />
          <p style={{ fontSize: 17, fontWeight: 600, color: "var(--color-grey-600)", margin: 0 }}>{t("nearbyWaiting")}</p>
          <p style={{ fontSize: 13, color: "var(--color-grey-400)", margin: 0 }}>{loadingStep}</p>
        </CenterScreen>
      </Wrapper>
    );
  }

  /* ── Error ── */
  if (phase === "error") {
    return (
      <Wrapper>
        <CenterScreen>
          <div style={{ fontSize: 56 }}>📵</div>
          <p style={{ fontSize: 22, fontWeight: 700, color: "var(--color-grey-800)", margin: 0 }}>{t("locationDenied")}</p>
          <p style={{ fontSize: 15, color: "var(--color-grey-500)", margin: 0 }}>{error}</p>
          <p style={{ fontSize: 13, color: "var(--color-grey-400)", margin: 0 }}>
            {t("locationPermDesc")}
          </p>
          <BtnRow>
            <BtnPrimary onClick={() => setPhase("idle")}>{t("tryAgain")}</BtnPrimary>
            <BtnOutline onClick={() => navigate("/allclinics")}>{t("browseAllClinics")}</BtnOutline>
          </BtnRow>
        </CenterScreen>
      </Wrapper>
    );
  }

  /* ── Results ── */
  if (phase === "results") {
    const center = [coords.lat, coords.lng];
    const hasCoords = (c) => c.clinicAddress?.coordinates?.length === 2;

    return (
      <Wrapper>
        <LeafletOverrides />
        <ResultsWrapper>

          {/* Toolbar */}
          <Toolbar>
            <ToolbarLeft>
              <ResultsTitle>
                {t("clinicsInRadius", { radius })}
                {fetching && (
                  <span style={{ fontSize: 14, fontWeight: 400, color: "var(--color-grey-400)", marginRight: 10 }}>
                    {t("updatingResults")}
                  </span>
                )}
              </ResultsTitle>
              <SubMeta>
                <span>📍 {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}</span>
                <span>·</span>
                <span>{t("clinicCount", { count: clinics.length })}</span>
                <ResetBtn onClick={() => { setPhase("idle"); setClinics([]); }} style={{ padding: "3px 10px", fontSize: 12 }}>
                  {t("changeLocation")}
                </ResetBtn>
              </SubMeta>
            </ToolbarLeft>

            <ToolbarRight>
              <RadiusRow>
                <RadiusLabel>{t("radiusLabel")}</RadiusLabel>
                {RADII.map((r) => (
                  <RadiusPill
                    key={r}
                    $active={radius === r}
                    onClick={() => handleRadiusChange(r)}
                    disabled={fetching}
                  >
                    {r} كم
                  </RadiusPill>
                ))}
              </RadiusRow>

              <ViewToggle>
                <ViewBtn $active={view === "map"} onClick={() => setView("map")}>
                  🗺️ {t("mapView")}
                </ViewBtn>
                <ViewBtn $active={view === "list"} onClick={() => setView("list")}>
                  ☰ {t("listView")}
                </ViewBtn>
              </ViewToggle>
            </ToolbarRight>
          </Toolbar>

          {/* Empty */}
          {clinics.length === 0 && !fetching && (
            <EmptyResults>
              <div style={{ fontSize: 52 }}>🏥</div>
              <p style={{ fontSize: 20, fontWeight: 700, color: "var(--color-grey-700)", margin: 0 }}>
                {t("noClinicsInRadius")}
              </p>
              <p style={{ fontSize: 15, color: "var(--color-grey-500)", margin: 0 }}>
                {t("expandSearch")}
              </p>
              <BtnRow>
                <BtnPrimary onClick={() => handleRadiusChange(50)}>{t("expandTo50km")}</BtnPrimary>
                <BtnOutline onClick={() => navigate("/allclinics")}>{t("allClinicsBtn")}</BtnOutline>
              </BtnRow>
            </EmptyResults>
          )}

          {/* ── Map View ── */}
          {view === "map" && clinics.length > 0 && (
            <MapLayout>
              <MapBox>
                <MapContainer
                  center={center}
                  zoom={12}
                  scrollWheelZoom={true}
                  style={{ height: "100%", width: "100%" }}
                >
                  <MapController center={center} radius={radius} />
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  {/* User location */}
                  <Marker position={center} icon={makeUserIcon()}>
                    <Popup>
                      <div style={{ padding: "10px 14px", textAlign: "center", fontWeight: 600, fontSize: 13, color: "#6063ee" }}>
                        {t("currentLocation")}
                      </div>
                    </Popup>
                  </Marker>

                  {/* Radius circle */}
                  <Circle
                    center={center}
                    radius={radius * 1000}
                    pathOptions={{
                      color: "#6063ee",
                      fillColor: "#6063ee",
                      fillOpacity: 0.06,
                      weight: 1.5,
                      dashArray: "6 4",
                    }}
                  />

                  {/* Clinic markers */}
                  {clinics.map((clinic, idx) => {
                    if (!hasCoords(clinic)) return null;
                    const [lng, lat] = clinic.clinicAddress.coordinates;
                    return (
                      <Marker
                        key={clinic._id || clinic.id}
                        position={[lat, lng]}
                        icon={makeClinicIcon(activeIdx === idx)}
                        ref={(ref) => { markerRefs.current[idx] = ref; }}
                        eventHandlers={{ click: () => handleMarkerClick(idx) }}
                      >
                        <Popup>
                          <ClinicPopup clinic={clinic} navigate={navigate} />
                        </Popup>
                      </Marker>
                    );
                  })}
                </MapContainer>
              </MapBox>

              {/* Side list */}
              <SideList>
                {clinics.map((clinic, idx) => (
                  <SideCard
                    key={clinic._id || clinic.id}
                    $active={activeIdx === idx}
                    ref={(el) => { sideCardRefs.current[idx] = el; }}
                    onClick={() => handleSideCardClick(idx)}
                  >
                    <SideCardNum $active={activeIdx === idx}>{idx + 1}</SideCardNum>
                    <SideCardInfo>
                      <SideCardName>{clinic.name}</SideCardName>
                      <SideCardSpec>{clinic.specialization} · ⭐ {clinic.ratingsAverage?.toFixed(1)}</SideCardSpec>
                      <SideCardSpec style={{ marginTop: 4, color: "var(--color-grey-600)" }}>
                        {clinic.clinicAddress?.address || clinic.clinicAddress?.description || ""}
                      </SideCardSpec>
                    </SideCardInfo>
                    {clinic.distanceKm !== undefined && (
                      <SideCardDist>📍 {distLabel(clinic.distanceKm)}</SideCardDist>
                    )}
                  </SideCard>
                ))}
              </SideList>
            </MapLayout>
          )}

          {/* ── List View ── */}
          {view === "list" && clinics.length > 0 && (
            <ClinicsGrid style={{ opacity: fetching ? 0.6 : 1, transition: "opacity 0.2s" }}>
              {clinics.map((clinic) => (
                <NearbyClinicCard
                  key={clinic._id || clinic.id}
                  clinic={clinic}
                  distanceKm={clinic.distanceKm}
                />
              ))}
            </ClinicsGrid>
          )}

        </ResultsWrapper>
      </Wrapper>
    );
  }

  /* ── Permission / Idle ── */
  return (
    <Wrapper>
      <PermScreen>
        <IconCircle>📍</IconCircle>
        <PermTitle>{t("discoverClinicsTitle")}</PermTitle>
        <PermDesc>{t("nearbyPermDesc2")}</PermDesc>
        <LocateBtn onClick={() => handleLocate(t)}>
          <span>📍</span>
          <span>{t("locateNowBtn")}</span>
        </LocateBtn>
        <div style={{ fontSize: 13, color: "var(--color-grey-400)" }}>
          {t("locationPrivacy")}
        </div>
        <FeaturesGrid>
          <FeatureCard>
            <div style={{ fontSize: 28 }}>🗺️</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--color-grey-800)" }}>{t("nearbyFeature1Title")}</div>
            <div style={{ fontSize: 13, color: "var(--color-grey-500)" }}>{t("nearbyFeature1Desc")}</div>
          </FeatureCard>
          <FeatureCard>
            <div style={{ fontSize: 28 }}>🎯</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--color-grey-800)" }}>{t("nearbyFeature2Title")}</div>
            <div style={{ fontSize: 13, color: "var(--color-grey-500)" }}>{t("nearbyFeature2Desc")}</div>
          </FeatureCard>
          <FeatureCard>
            <div style={{ fontSize: 28 }}>⚡</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--color-grey-800)" }}>{t("nearbyFeature3Title")}</div>
            <div style={{ fontSize: 13, color: "var(--color-grey-500)" }}>{t("nearbyFeature3Desc")}</div>
          </FeatureCard>
        </FeaturesGrid>
      </PermScreen>
    </Wrapper>
  );
}
