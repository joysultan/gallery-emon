import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect } from "react";
import Lenis from "lenis";

export const Route = createFileRoute("/")({
  component: Index,
});

type Work = { src: string; video?: boolean };

const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;

// Autoplay reels — Mixkit CDN (reliable cross-origin autoplay)
const reels: Work[] = [
  { src: "https://assets.mixkit.co/videos/4067/4067-720.mp4", video: true },
  { src: "https://assets.mixkit.co/videos/18306/18306-720.mp4", video: true },
  { src: "https://assets.mixkit.co/videos/39767/39767-720.mp4", video: true },
  { src: "https://assets.mixkit.co/videos/29608/29608-720.mp4", video: true },
  { src: "https://assets.mixkit.co/videos/4067/4067-720.mp4", video: true },
  { src: "https://assets.mixkit.co/videos/50421/50421-720.mp4", video: true },
];

// 40 high-quality design / branding / poster / typography / social-media work stills
const stills: Work[] = [
  "1626785774573-4b799315345d", // branding mockup
  "1561070791-2526d30994b8",    // typography poster
  "1558655146-9f40138edfeb",    // graphic design workspace
  "1611162616305-c69b3fa7fbe0", // logo branding
  "1618005182384-a83a8bd57fbe", // colorful poster
  "1620207418302-439b387441b0", // editorial
  "1505373877841-8d25f7d46678", // brand identity
  "1579546929518-9e396f3cc809", // gradient art
  "1557672172-298e090bd0f1",    // 3d render
  "1614849963640-9cc74b2a826f", // abstract poster
  "1604871000636-074fa5117945", // business card mockup
  "1618220179428-22790b461013", // type design
  "1558180077-09f158c76707",    // brand book
  "1550684376-efcbd6e3f031",    // packaging
  "1618556450994-a6a128ef0d9d", // stationery mockup
  "1611162617213-7d7a39e9b1d7", // graphic art
  "1561214115-f2f134cc4912",    // poster design
  "1611162618071-b39a2ec055fb", // logo mark
  "1561214078-f3247647fc5e",    // gradient poster
  "1618005198919-d3d4b5a92ead", // editorial spread
  "1633354931133-fed6c0a1c0e9", // motion still
  "1611532735837-9b6e4ff84c45", // 3d abstract
  "1567721913486-6585f069b332", // brand identity
  "1554189097-ffe88e998a2b",    // social design
  "1572044162444-ad60f128bdea", // packaging mockup
  "1542435503-956c469947f6",    // print spread
  "1614851099175-e5b30eb6f696", // typography
  "1631160246994-1b9d4fb3897d", // 3d motion
  "1635776062764-e025521e3df3", // social tile
  "1606326608690-4e0281b1e588", // poster
  "1517511620798-cec17d428bc0", // workspace design
  "1513364776144-60967b0f800f", // editorial photo
  "1542744095-fcf48d80b0fd",    // creative direction
  "1607706189992-eae578626c86", // colorful abstract
  "1517336714731-489689fd1ca8", // ui design
  "1454165804606-c3d57bc86b40", // moodboard
  "1517048676732-d65bc937f952", // designer at work
  "1542903660-eedba2cda473",    // poster collage
  "1561070791-36c11767b26a",    // branding closeup
  "1626785774573-4b799315345d", // identity system
].map((id) => ({ src: u(id) }));

// Interleave videos throughout the grid so each column gets some motion
const works: Work[] = [];
{
  const r = [...reels];
  stills.forEach((s, i) => {
    works.push(s);
    // sprinkle a reel every ~8 items
    if ((i + 1) % 8 === 0 && r.length) works.push(r.shift()!);
  });
  // dump any leftover reels at the end
  works.push(...r);
}

function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.3, smoothWheel: true });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
}

function Card({ work, index }: { work: Work; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay: (index % 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="break-inside-avoid overflow-hidden group block leading-[0]"
    >
      {work.video ? (
        <video
          src={work.src}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-auto block align-top transition-transform duration-[1100ms] ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <img
          src={work.src}
          alt=""
          loading="lazy"
          className="w-full h-auto block align-top transition-transform duration-[1100ms] ease-out group-hover:scale-[1.04]"
        />
      )}
    </motion.div>
  );
}

function Index() {
  useLenis();
  return (
    <main className="min-h-screen bg-background">
      <section className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-0 [&>*]:mb-0">
        {works.map((w, i) => (
          <Card key={i} work={w} index={i} />
        ))}
      </section>
    </main>
  );
}
