import { Outlet } from "react-router-dom";
import Footer from "../layout/footer";
import Header from "../layout/header";
import Menu from "../layout/menu";
import { HelmetProvider } from "react-helmet-async";
import Meta from "../HOC/meta";
export default function Layout() {
  return (
    <>
     <HelmetProvider>
     <Meta />
      <Header />
      <Menu/>
      <div className="container-fluid min-vh-100 bg-light">
        <div className="container py-4">
          <Outlet />
        </div>
      </div>
      <Footer />
      </HelmetProvider>
    </>
  );
}
