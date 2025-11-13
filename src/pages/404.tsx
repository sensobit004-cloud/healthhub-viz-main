import Link from "next/link";
import Head from "next/head";

const NotFoundPage = () => {
  return (
    <>
      <Head>
        <title>Page Not Found | MediCare Diagnostics</title>
        <meta name="robots" content="noindex" />
      </Head>
      <div className="flex min-h-screen items-center justify-center bg-muted px-4">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold">404</h1>
          <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found.</p>
          <Link href="/" className="text-primary underline hover:text-primary/90">
            Return to Home
          </Link>
        </div>
      </div>
    </>
  );
};

export default NotFoundPage;
