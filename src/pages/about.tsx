import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import About from "@/components/About";

const AboutPage = () => {
  return (
    <>
      <Head>
        <title>About | MediCare Diagnostics</title>
        <meta
          name="description"
          content="Learn more about MediCare Diagnostics, our expert team, and our commitment to healthcare."
        />
      </Head>
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-16">
          <About />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AboutPage;
