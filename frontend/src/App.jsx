import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import GlobalStyles from "./styles/GlobalStyles";
import { SocketProvider } from "./context/SocketContext";
import { DarkModeProvider } from "./context/DarkModeContext";
import { LanguageProvider } from "./context/LanguageContext";
import "./i18n/i18n";
import "./styles/rtl.css";
import "./styles/dark-mode-fix.css";

import AppLayout from "./ui/AppLayout";
import Layout from "./pages/Layout";
import ProtectedRoute from "./ui/ProtectedRoute";
import Spinner from "./ui/Spinner";
import ScrollToTop from "./ui/ScrollToTop";
import BackToTop from "./ui/BackToTop";

const Home                 = lazy(() => import("./pages/Home"));
const ClinicsPage          = lazy(() => import("./pages/ClinicsPage"));
const ClinicDetailsPage    = lazy(() => import("./pages/ClinicDetailsPage"));
const Contact              = lazy(() => import("./pages/Contact"));
const About                = lazy(() => import("./pages/About"));
const NearbyPage           = lazy(() => import("./pages/NearbyPage"));
const Signup               = lazy(() => import("./pages/Signup"));
const Account              = lazy(() => import("./pages/Account"));
const Success              = lazy(() => import("./pages/Success"));
const ForgotPassword       = lazy(() => import("./pages/ForgotPassword"));
const ResetPassword        = lazy(() => import("./pages/ResetPassword"));

const Login                = lazy(() => import("./pages/dashboard/Login"));
const PageNotFound         = lazy(() => import("./pages/dashboard/PageNotFound"));
const Dashboard            = lazy(() => import("./pages/dashboard/Dashboard"));
const Settings             = lazy(() => import("./pages/dashboard/Settings"));
const Bookings             = lazy(() => import("./pages/dashboard/Bookings"));
const Booking              = lazy(() => import("./pages/dashboard/Booking"));
const Checkin              = lazy(() => import("./pages/dashboard/Checkin"));
const Clinics              = lazy(() => import("./pages/dashboard/Clinics"));
const Users                = lazy(() => import("./pages/dashboard/Users"));
const UserDetails          = lazy(() => import("./pages/dashboard/UserDetails"));
const Reviews              = lazy(() => import("./pages/dashboard/Reviews"));
const TimeSlots            = lazy(() => import("./pages/dashboard/TimeSlots"));
const UserDashboard        = lazy(() => import("./pages/dashboard/UserDashboard"));
const Chat                 = lazy(() => import("./pages/dashboard/Chat"));
const MyBookings           = lazy(() => import("./pages/dashboard/MyBookings"));
const MyReviews            = lazy(() => import("./pages/dashboard/MyReviews"));
const MyClinic             = lazy(() => import("./pages/dashboard/MyClinic"));
const AdminClinicBookings  = lazy(() => import("./pages/dashboard/AdminClinicBookings"));
const DoctorReviews        = lazy(() => import("./pages/dashboard/DoctorReviews"));
const NotificationsPage    = lazy(() => import("./pages/dashboard/NotificationsPage"));
const BestClinics          = lazy(() => import("./pages/dashboard/BestClinics"));
const AddClinicPage        = lazy(() => import("./pages/dashboard/AddClinicPage"));
const EditClinicPage       = lazy(() => import("./pages/dashboard/EditClinicPage"));
const ClinicDetailAdminPage = lazy(() => import("./pages/dashboard/ClinicDetailAdminPage"));

const ReviewDetails        = lazy(() => import("./features/reviews/ReviewDetails"));
const DashboardRedirect    = lazy(() => import("./features/authentication/DashboardRedirect"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
    },
  },
});

const PageLoader = (
  <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
    <Spinner />
  </div>
);

function App() {
  return (
    <LanguageProvider>
      <DarkModeProvider>
        <QueryClientProvider client={queryClient}>
          <GlobalStyles />
          <BrowserRouter>
            <ScrollToTop />
            <BackToTop />
            <SocketProvider>
              <Suspense fallback={PageLoader}>
                <Routes>
                  <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="/allclinics" element={<ClinicsPage />} />
                    <Route path="/allclinics/:clinicId" element={<ClinicDetailsPage />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/nearby" element={<NearbyPage />} />
                  </Route>

                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute>
                        <AppLayout />
                      </ProtectedRoute>
                    }
                  >
                    <Route index element={<DashboardRedirect />} />
                    <Route path="user" element={<UserDashboard />} />
                    <Route path="account" element={<Account />} />
                    <Route path="settings" element={<Settings />} />
                    <Route path="chat" element={<Chat />} />

                    <Route
                      path="my-bookings"
                      element={
                        <ProtectedRoute allowedRoles={["user"]}>
                          <MyBookings />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="bookings"
                      element={
                        <ProtectedRoute allowedRoles={["admin", "doctor"]}>
                          <Bookings />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="bookings/:bookingId"
                      element={
                        <ProtectedRoute allowedRoles={["admin", "doctor"]}>
                          <Booking />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="checkin/:bookingId"
                      element={
                        <ProtectedRoute allowedRoles={["admin", "doctor"]}>
                          <Checkin />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="clinic-bookings"
                      element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                          <AdminClinicBookings />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="clinic-stats"
                      element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                          <div />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="clinics"
                      element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                          <Clinics />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="clinics/add"
                      element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                          <AddClinicPage />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="clinics/:clinicId"
                      element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                          <ClinicDetailAdminPage />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="clinics/:clinicId/edit"
                      element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                          <EditClinicPage />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="my-clinic"
                      element={
                        <ProtectedRoute allowedRoles={["doctor"]}>
                          <MyClinic />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="timeslots"
                      element={
                        <ProtectedRoute allowedRoles={["doctor"]}>
                          <TimeSlots />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="reviews"
                      element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                          <Reviews />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="reviews/:reviewId"
                      element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                          <ReviewDetails />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="doctor-reviews"
                      element={
                        <ProtectedRoute allowedRoles={["doctor"]}>
                          <DoctorReviews />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="my-reviews"
                      element={
                        <ProtectedRoute allowedRoles={["user"]}>
                          <MyReviews />
                        </ProtectedRoute>
                      }
                    />

                    <Route path="notifications" element={<NotificationsPage />} />

                    <Route
                      path="best-clinics"
                      element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                          <BestClinics />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="users"
                      element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                          <Users />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="users/:userId"
                      element={
                        <ProtectedRoute allowedRoles={["admin"]}>
                          <UserDetails />
                        </ProtectedRoute>
                      }
                    />
                  </Route>

                  <Route path="/success" element={<Success />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route path="/reset-password/:token" element={<ResetPassword />} />
                  <Route path="*" element={<PageNotFound />} />
                </Routes>
              </Suspense>
            </SocketProvider>
          </BrowserRouter>
          <Toaster
            position="top-center"
            gutter={12}
            containerStyle={{ margin: "8px" }}
            toastOptions={{
              success: { duration: 3000 },
              error: { duration: 5000 },
              style: {
                fontSize: "16px",
                maxWidth: "500px",
                padding: "16px 24px",
                backgroundColor: "var(--color-grey-0)",
                color: "var(--color-grey-700)",
              },
            }}
          />
        </QueryClientProvider>
      </DarkModeProvider>
    </LanguageProvider>
  );
}

export default App;
