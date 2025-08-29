import { Outlet } from "react-router-dom";
import { Header } from "../common";
const MainLayout = () => {
  return (
    <div>
      <Header />
      <div >
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
