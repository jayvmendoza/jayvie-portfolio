"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { portfolioSlides } from "@/data/slides";
import SlideCard from "./SlideCard";

export default function PortfolioCarousel() {
  const router = useRouter();
  const searchParams = useSearchParams();

  /*
  |--------------------------------------------------------------------------
  | INITIAL ACTIVE SLIDE
  |--------------------------------------------------------------------------
  |
  | Example:
  |
  | /?slide=about
  | /?slide=projects
  | /?slide=now
  |
  | Kapag bumalik galing detail page,
  | ito ang dahilan kung bakit yung dating selected card
  | pa rin ang nasa gitna.
  |
  */

  const requestedSlide = searchParams.get("slide");

  const requestedIndex = portfolioSlides.findIndex(
    (slide) => slide.id === requestedSlide
  );

  const initialIndex = requestedIndex >= 0 ? requestedIndex : 0;

  /*
  |--------------------------------------------------------------------------
  | STATES
  |--------------------------------------------------------------------------
  */

  const [activeIndex, setActiveIndex] = useState(initialIndex);

  const [isEntering, setIsEntering] = useState(true);

  const [showSlideHint, setShowSlideHint] = useState(true);

  /*
  |--------------------------------------------------------------------------
  | REFS
  |--------------------------------------------------------------------------
  */

  const touchStart = useRef(null);
  const touchEnd = useRef(null);

  const wheelLocked = useRef(false);

  /*
  |--------------------------------------------------------------------------
  | DATA
  |--------------------------------------------------------------------------
  */

  const totalSlides = portfolioSlides.length;

  const activeSlide = portfolioSlides[activeIndex];

  /*
  |--------------------------------------------------------------------------
  | HIDE SLIDE HINT
  |--------------------------------------------------------------------------
  */

  const hideSlideHint = () => {
    setShowSlideHint(false);
  };

  /*
  |--------------------------------------------------------------------------
  | PREVIOUS SLIDE
  |--------------------------------------------------------------------------
  */

  const previousSlide = () => {
    hideSlideHint();

    setActiveIndex((current) =>
      current === 0
        ? totalSlides - 1
        : current - 1
    );
  };

  /*
  |--------------------------------------------------------------------------
  | NEXT SLIDE
  |--------------------------------------------------------------------------
  */

  const nextSlide = () => {
    hideSlideHint();

    setActiveIndex((current) =>
      current === totalSlides - 1
        ? 0
        : current + 1
    );
  };

  /*
  |--------------------------------------------------------------------------
  | TOUCHPAD / HORIZONTAL WHEEL
  |--------------------------------------------------------------------------
  |
  | Two-finger swipe sa laptop touchpad.
  |
  | Horizontal movement lang ang kinukuha natin.
  | Hindi gagalawin ang normal vertical wheel/scroll.
  |
  */

  const handleWheel = (event) => {
    const horizontalMovement = Math.abs(event.deltaX);
    const verticalMovement = Math.abs(event.deltaY);

    // Ignore normal vertical scrolling.
    if (horizontalMovement <= verticalMovement) {
      return;
    }

    // Ignore very small accidental movement.
    if (horizontalMovement < 25) {
      return;
    }

    // Prevent one gesture from skipping several cards.
    if (wheelLocked.current) {
      return;
    }

    wheelLocked.current = true;

    hideSlideHint();

    if (event.deltaX > 0) {
      nextSlide();
    } else {
      previousSlide();
    }

    setTimeout(() => {
      wheelLocked.current = false;
    }, 700);
  };

  /*
  |--------------------------------------------------------------------------
  | MOBILE TOUCH
  |--------------------------------------------------------------------------
  */

  const handleTouchStart = (event) => {
    touchEnd.current = null;

    touchStart.current =
      event.targetTouches[0].clientX;
  };

  const handleTouchMove = (event) => {
    touchEnd.current =
      event.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (
      touchStart.current === null ||
      touchEnd.current === null
    ) {
      return;
    }

    const distance =
      touchStart.current - touchEnd.current;

    const swipeLeft = distance > 50;
    const swipeRight = distance < -50;

    if (swipeLeft) {
      nextSlide();
    }

    if (swipeRight) {
      previousSlide();
    }

    touchStart.current = null;
    touchEnd.current = null;
  };

  /*
  |--------------------------------------------------------------------------
  | CARD CLICK
  |--------------------------------------------------------------------------
  |
  | SIDE CARD:
  |     click → magiging center muna
  |
  | CENTER CARD:
  |     click → open detail page
  |
  */

  const handleSlideClick = (index) => {
    const slide = portfolioSlides[index];

    hideSlideHint();

    /*
    |--------------------------------------------------------------------------
    | SIDE CARD
    |--------------------------------------------------------------------------
    */

    if (index !== activeIndex) {
      setActiveIndex(index);
      return;
    }

    /*
    |--------------------------------------------------------------------------
    | ACTIVE / CENTER CARD
    |--------------------------------------------------------------------------
    */

    if (!slide.href) {
      console.log(
        `No page yet for: ${slide.id}`
      );

      return;
    }

    /*
    |--------------------------------------------------------------------------
    | OPEN DETAIL PAGE
    |--------------------------------------------------------------------------
    |
    | Example:
    |
    | /about?slide=about
    |
    */

    router.push(
      `${slide.href}?slide=${slide.id}`
    );
  };

  /*
  |--------------------------------------------------------------------------
  | SLIDE POSITION
  |--------------------------------------------------------------------------
  |
  | Example:
  |
  | -2  -1   0   1   2
  |
  |          ↑
  |       active
  |
  */

  const getPosition = (index) => {
    let difference = index - activeIndex;

    if (difference > totalSlides / 2) {
      difference -= totalSlides;
    }

    if (difference < -totalSlides / 2) {
      difference += totalSlides;
    }

    return difference;
  };

  /*
  |--------------------------------------------------------------------------
  | SLIDE HINT TIMER
  |--------------------------------------------------------------------------
  |
  | SLIDE
  | ───────→
  |
  | Mawawala after 5 seconds.
  |
  */

  useEffect(() => {
    const hintTimer = setTimeout(() => {
      setShowSlideHint(false);
    }, 5000);

    return () => {
      clearTimeout(hintTimer);
    };
  }, []);

  /*
  |--------------------------------------------------------------------------
  | ENTRANCE ANIMATION
  |--------------------------------------------------------------------------
  |
  | Cards deal into their positions one by one.
  |
  */

  useEffect(() => {
    const entranceTimer = setTimeout(() => {
      setIsEntering(false);
    }, 1600);

    return () => {
      clearTimeout(entranceTimer);
    };
  }, []);

  /*
  |--------------------------------------------------------------------------
  | RENDER
  |--------------------------------------------------------------------------
  */

  return (
    <main className="portfolio-home">
      <section
        className="carousel-section"
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* =====================================================
            CARDS
            ===================================================== */}

        <div className="carousel-stage">
          {portfolioSlides.map(
            (slide, index) => {
              const position =
                getPosition(index);

              /*
              |--------------------------------------------------------------------------
              | Only render cards near the active card
              |--------------------------------------------------------------------------
              */

              if (Math.abs(position) > 2) {
                return null;
              }

              /*
              |--------------------------------------------------------------------------
              | ENTRANCE ORDER
              |--------------------------------------------------------------------------
              |
              | far left
              | far right
              | near left
              | near right
              | CENTER LAST
              |
              */

              const entranceOrderMap = {
                "-2": 0,
                "2": 1,
                "-1": 2,
                "1": 3,
                "0": 4,
              };

              const entranceOrder =
                entranceOrderMap[position] ?? 0;

              return (
                <SlideCard
                  key={slide.id}
                  slide={slide}
                  position={position}
                  active={position === 0}
                  isEntering={isEntering}
                  entranceOrder={
                    entranceOrder
                  }
                  onClick={() =>
                    handleSlideClick(index)
                  }
                />
              );
            }
          )}
        </div>

        {/* =====================================================
            SLIDE GESTURE HINT
            ===================================================== */}

        <div
          className={`
            slide-hint
            ${
              showSlideHint
                ? "is-visible"
                : "is-hidden"
            }
          `}
        >
          <span className="slide-hint-title">
            SLIDE
          </span>

          <span className="slide-hint-direction">
            <span className="slide-hint-line" />

            <span className="slide-hint-arrow">
              →
            </span>
          </span>
        </div>

        {/* =====================================================
            ACTIVE CARD LABEL
            ===================================================== */}

        <div className="carousel-label">
          <span className="carousel-bracket">
            &lt;
          </span>

          <span>
            {activeSlide.title}
          </span>

          <span className="carousel-bracket">
            &gt;
          </span>
        </div>
      </section>
    </main>
  );
}