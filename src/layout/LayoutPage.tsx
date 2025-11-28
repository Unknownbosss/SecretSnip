import { Outlet } from "react-router-dom";

export default function LayoutPage() {
  return (
    <>
      <h1>NAvBAr</h1>
      {/* NavBar */}
      <Outlet />
    </>
  );
}
