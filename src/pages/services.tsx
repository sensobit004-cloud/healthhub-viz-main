import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Services from "@/components/Services";

const ServicesPage = () => {
  return (
    <>
      <Head>
        <title>Services | MediCare Diagnostics</title>
        <meta
          name="description"
          content="Explore MediCare Diagnostics services including pathology, radiology, and specialized tests."
        />
      </Head>
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-16">
          <Services />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default ServicesPage;
