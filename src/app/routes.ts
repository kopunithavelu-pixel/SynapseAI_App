import { createBrowserRouter } from "react-router";
import { Welcome } from "./screens/Welcome";
import { PatientLogin } from "./screens/PatientLogin";
import { PatientSignup } from "./screens/PatientSignup";
import { PatientHome } from "./screens/PatientHome";
import { AppointmentsList } from "./screens/AppointmentsList";
import { SecurityConsent } from "./screens/SecurityConsent";
import { MedicareIntegration } from "./screens/MedicareIntegration";
import { SymptomInput } from "./screens/SymptomInput";
import { SymptomDetails } from "./screens/SymptomDetails";
import { VoiceRecording } from "./screens/VoiceRecording";
import { ReviewSummary } from "./screens/ReviewSummary";
import { DoctorSelection } from "./screens/DoctorSelection";
import { TimeSelection } from "./screens/TimeSelection";
import { Confirmation } from "./screens/Confirmation";
import { DoctorLogin } from "./screens/DoctorLogin";
import { TraditionalEMR } from "./screens/TraditionalEMR";
import { DoctorDashboard } from "./screens/DoctorDashboard";
import { PatientList } from "./screens/PatientList";
import { PatientBrief } from "./screens/PatientBrief";
import { InConsultation } from "./screens/InConsultation";
import { Prescription } from "./screens/Prescription";
import { ConsultationSummary } from "./screens/ConsultationSummary";
import { Analytics } from "./screens/Analytics";
import { PatientCommunication } from "./screens/PatientCommunication";
import { PatientOutcomes } from "./screens/PatientOutcomes";
import { SystemAnalytics } from "./screens/SystemAnalytics";
import { Security } from "./screens/Security";
import { IntegrationArchitecture } from "./screens/IntegrationArchitecture";

export const router = createBrowserRouter([
  // Landing
  {
    path: "/",
    Component: Welcome,
  },
  
  // Patient App Routes
  {
    path: "/patient/login",
    Component: PatientLogin,
  },
  {
    path: "/patient/signup",
    Component: PatientSignup,
  },
  {
    path: "/patient/home",
    Component: PatientHome,
  },
  {
    path: "/patient/appointments",
    Component: AppointmentsList,
  },
  {
    path: "/security-consent",
    Component: SecurityConsent,
  },
  {
    path: "/medicare-integration",
    Component: MedicareIntegration,
  },
  {
    path: "/symptom-input",
    Component: SymptomInput,
  },
  {
    path: "/symptom-details",
    Component: SymptomDetails,
  },
  {
    path: "/voice-recording",
    Component: VoiceRecording,
  },
  {
    path: "/review-summary",
    Component: ReviewSummary,
  },
  {
    path: "/doctor-selection",
    Component: DoctorSelection,
  },
  {
    path: "/time-selection",
    Component: TimeSelection,
  },
  {
    path: "/confirmation",
    Component: Confirmation,
  },
  
  // Doctor App Routes
  {
    path: "/doctor/login",
    Component: DoctorLogin,
  },
  {
    path: "/doctor/dashboard",
    Component: DoctorDashboard,
  },
  {
    path: "/traditional-emr",
    Component: TraditionalEMR,
  },
  {
    path: "/patient-list",
    Component: PatientList,
  },
  {
    path: "/patient-brief",
    Component: PatientBrief,
  },
  {
    path: "/in-consultation",
    Component: InConsultation,
  },
  {
    path: "/prescription",
    Component: Prescription,
  },
  {
    path: "/consultation-summary",
    Component: ConsultationSummary,
  },
  {
    path: "/analytics",
    Component: Analytics,
  },
  {
    path: "/patient-communication",
    Component: PatientCommunication,
  },
  {
    path: "/patient-outcomes",
    Component: PatientOutcomes,
  },
  {
    path: "/system-analytics",
    Component: SystemAnalytics,
  },
  {
    path: "/security",
    Component: Security,
  },
  {
    path: "/integration-architecture",
    Component: IntegrationArchitecture,
  },
], {
  basename: "/PatientApp" // <--- ADD THIS HERE
});