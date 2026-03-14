import dynamic from "next/dynamic";
import Head from "next/head";

// Dynamic import with ssr:false — prevents hydration mismatches from
// Math.random() calls inside the animation components
const LevelTree = dynamic(() => import("../components/LevelTree"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "radial-gradient(ellipse at 50% 0%,#1a0e2e,#0d0a1a 40%,#060410)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontFamily: "'Cinzel',serif",
          color: "#b8960c",
          fontSize: "14px",
          letterSpacing: "6px",
          textTransform: "uppercase",
          animation: "pulse 1.5s ease-in-out infinite",
        }}
      >
        ✦ Loading ✦
      </div>
    </div>
  ),
});

export default function Home() {
  return (
    <>
      <Head>
        <title>Mahabharata — The Eternal Path of Dharma</title>
        <meta name="description" content="Journey through the seven chapters of the Mahabharata" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        {/* Preconnect for Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </Head>
      <LevelTree />
    </>
  );
}
