import {
  RouterProvider,
  createBrowserRouter,
  Navigate,
} from "react-router-dom";
import Login from "../page/login/Login";
import VerifyEmail from "../page/verifyemail/VerifyEmail";
import VerifyOtp from "../page/verifyotp/VerifyOtp";
import Resetpassword from "../page/resetpassword/Resetpassword";
import ListEmployee from "../page/listemployee/ListEmployee";
import LeadOnline from "../page/leadonline/LeadOnline";
import LeadOffline from "../page/leadoffline/LeadOffline";
import Summarize from "./../page/summarize/Summarize";
import Layout from "./../layout/Layout";
import BeforeLoginLayout from "./../layout/BeforeLoginLayout";
import PathNotFound from "../component/PathNotFound";
import Authenticated from "./Authenticated";
import GuestOnly from "./GuestOnly";
const router = createBrowserRouter([
  // กลุ่มที่มีต้อง Login
  {
    path: "/",
    element: (
      <Authenticated>
        <Layout />
      </Authenticated>
    ),
    children: [
      { index: true, element: <Navigate to="listemployee" replace /> },
      { path: "listemployee", element: <ListEmployee /> },
      { path: "lead-online", element: <LeadOnline /> },
      { path: "lead-offline", element: <LeadOffline /> },
      { path: "summarize", element: <Summarize /> },
      { path: "*", element: <PathNotFound /> },
    ],
  },

  // กลุ่มที่ยังไม่ได้ Login ระบบ
  {
    element: (
      <GuestOnly>
        <BeforeLoginLayout />
      </GuestOnly>
    ),
    children: [
      { path: "/login", element: <Login /> },
      { path: "/verifyemail", element: <VerifyEmail /> },
      { path: "/verifyotp", element: <VerifyOtp /> },
      { path: "/resetpassword", element: <Resetpassword /> },
      { path: "*", element: <PathNotFound /> },
    ],
  },
]);

export default function Router() {
  return <RouterProvider router={router} />;
}
