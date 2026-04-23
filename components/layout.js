import Nav from "./nav";
import Footer from "./footer";

export default function Layout({ children, fullWidth = false }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Nav />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
