import HeaderBeforeLogin from "./HeaderBeforeLogin";
import { Outlet } from "react-router-dom";
import FooterBeforeLogin from "./FooterBeforeLogin";

export default function BeforeLoginLayout() {
  return (
    <>
      <HeaderBeforeLogin />
      <Outlet />
      <FooterBeforeLogin />
    </>
  );
}
