import { Suspense } from "react";

import PortfolioCarousel from "@/components/carousel/PortfolioCarousel";

export default function Home() {
  return (
    <Suspense fallback={<div className="portfolio-loading" />}>
      <PortfolioCarousel />
    </Suspense>
  );
}