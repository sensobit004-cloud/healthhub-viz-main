import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HealthPackages from "@/components/HealthPackages";

const HealthPackagesPage = () => {
  return (
    <>
      <Head>
        <title>Health Packages | MediCare Diagnostics</title>
        <meta
          name="description"
          content="Select from MediCare Diagnostics health packages designed for comprehensive wellness."
        />
      </Head>
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-16">
          <HealthPackages />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default HealthPackagesPage;
