import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import RouteTransition from "@/components/RouteTransition";
import ScrollProgressBar from "@/components/ScrollProgressBar";

export default function RootLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgressBar />
      <Navbar />
      <RouteTransition className="flex-1">{children}</RouteTransition>
      <Footer />
    </div>
  );
}
