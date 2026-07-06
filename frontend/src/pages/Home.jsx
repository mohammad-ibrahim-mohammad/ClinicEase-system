import styled from "styled-components";
import { useQuery } from "@tanstack/react-query";

import Hero from "./components/home/Hero";
import Specialties from "./components/home/Specialties";
import Steps from "./components/home/Steps";
import Stats from "./components/home/Stats";
import FeaturedClinics from "./components/home/FeaturedClinics";
import FeaturesSection from "./components/home/FeaturesSection";
import FAQ from "./components/home/FAQ";
import CTA from "./components/home/CTA";
import { getTopClinics } from "../services/apiClinics";

const PageContainer = styled.div`
  min-height: 100vh;
  background-color: var(--bg-primary);
  transition: background-color 0.2s;
`;

export default function Home() {
  const { data: topClinics, isLoading } = useQuery({
    queryKey: ["topClinics"],
    queryFn: getTopClinics,
  });

  return (
    <PageContainer id="home-page-container">
      <Hero />
      <FeaturesSection />
      <Specialties />
      <Steps />
      <Stats />
      {!isLoading && topClinics && <FeaturedClinics featuredClinics={topClinics} />}
      <FAQ />
      <CTA onExploreButtonClick={() => {}} />
    </PageContainer>
  );
}
