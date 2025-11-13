import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Diagnosis from "@/components/Diagnosis";

const DiagnosisPage = () => {
  return (
    <>
      <Head>
        <title>Diagnosis Process | MediCare Diagnostics</title>
        <meta
          name="description"
          content="Understand MediCare Diagnostics step-by-step diagnosis process from booking to report delivery."
        />
      </Head>
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-16">
          <Diagnosis />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default DiagnosisPage;
