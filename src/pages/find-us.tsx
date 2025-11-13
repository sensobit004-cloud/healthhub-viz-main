import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Location from "@/components/Location";

const FindUsPage = () => {
  return (
    <>
      <Head>
        <title>Find Us | MediCare Diagnostics</title>
        <meta
          name="description"
          content="Locate MediCare Diagnostics and get in touch with our diagnostics center."
        />
      </Head>
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-16">
          <Location />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default FindUsPage;
