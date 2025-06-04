import { Outlet } from "react-router";
import { LayoutTopbar } from "~/components";

export default function Layout() {
  return (
    <>
      <LayoutTopbar className="z-1 fixed top-0 left-0 right-0 h-16 px-6" />
      <div className="pt-16">
        <Outlet />
      </div>
    </>
  );
}
