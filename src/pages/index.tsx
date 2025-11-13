import Head from "next/head";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

const HomePage = () => {
  return (
    <>
      <Head>
        <title>MediCare Diagnostics | Advanced Health Diagnostics</title>
        <meta
          name="description"
          content="Expert diagnostic services with cutting-edge technology. Book your health checkup today."
        />
        <meta property="og:title" content="MediCare Diagnostics" />
        <meta
          property="og:description"
          content="Expert diagnostic services with cutting-edge technology. Book your health checkup today."
        />
        <meta property="og:type" content="website" />
      </Head>
      <div className="min-h-screen">
        <Navbar />
        <Hero />
        <Footer />
      </div>
    </>
  );
};

export default HomePage;
