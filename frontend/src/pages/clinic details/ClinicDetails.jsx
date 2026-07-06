import "./ClinicDetails.css";
import ReviewsSection from "./components/ReviewsSection";
import AppointmentSection from "./components/AppointmentSection";
import HeaderSection from "./components/HeaderSection";
import ImagesSection from "./components/ImagesSection";
import DoctorsSection from "./components/DoctorsSection";
import Map from "../components/Map";
import { useParams } from "react-router-dom";
import useClinic from "../../features/clinics/useClinic";
import Spinner from "../../ui/Spinner";

export default function ClinicDetails() {
  const { clinicId } = useParams();
  const { clinic, isLoading } = useClinic({ clinicId });
  const { coordinates } = clinic?.clinicAddress || {};

  if (isLoading) return <Spinner />;

  return (
    <main className="main">
      <div>
        <ImagesSection clinic={clinic} />
        <HeaderSection clinic={clinic} />
        <DoctorsSection clinic={clinic} />
        <Map lat={coordinates?.[1]} lng={coordinates?.[0]} />
        <ReviewsSection clinicId={clinicId} />
        <AppointmentSection clinic={clinic} />
      </div>
    </main>
  );
}
