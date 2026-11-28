"use client";

import React, { useEffect, useLayoutEffect, useRef, useCallback } from "react";
import Lenis from "lenis";
import "./ScrollStack.css";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface ScrollStackItemProps {
  children: React.ReactNode;
  itemClassName?: string;
}

export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({
  children,
  itemClassName = "",
}) => (
  <div className={`scroll-stack-card ${itemClassName}`.trim()}>{children}</div>
);

export interface ScrollStackProps {
  children: React.ReactNode;
  className?: string;
  itemDistance?: number;
  itemScale?: number;
  itemStackDistance?: number;
  stackPosition?: string;
  scaleEndPosition?: string;
  baseScale?: number;
  scaleDuration?: number;
  rotationAmount?: number;
  blurAmount?: number;
  useWindowScroll?: boolean;
  onStackComplete?: () => void;
}

const ScrollStack: React.FC<ScrollStackProps> = ({
  children,
  className = "",
  itemDistance = 100,
  itemScale = 0.03,
  itemStackDistance = 30,
  stackPosition = "20%",
  scaleEndPosition = "10%",
  baseScale = 0.85,
  scaleDuration = 0.5,
  rotationAmount = 0,
  blurAmount = 0,
  useWindowScroll = false,
  onStackComplete,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const stackCompletedRef = useRef<boolean>(false);
  const animationFrameRef = useRef<number | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const cardOffsetsRef = useRef<number[]>([]);
  const endElementOffsetRef = useRef<number>(0);
  const lastTransformsRef = useRef<
    Map<
      number,
      { translateY: number; scale: number; rotation: number; blur: number }
    >
  >(new Map());
  const isUpdatingRef = useRef<boolean>(false);

  const calculateProgress = useCallback(
    (scrollTop: number, start: number, end: number) => {
      if (end <= start) return scrollTop >= start ? 1 : 0;
      if (scrollTop < start) return 0;
      if (scrollTop > end) return 1;
      return (scrollTop - start) / (end - start);
    },
    []
  );

  const parsePercentage = useCallback(
    (value: string | number, containerHeight: number) => {
      if (typeof value === "string" && value.includes("%")) {
        return (parseFloat(value) / 100) * containerHeight;
      }
      return parseFloat(value as string);
    },
    []
  );

  const getScrollData = useCallback(() => {
    if (useWindowScroll) {
      return {
        scrollTop: window.scrollY,
        containerHeight: window.innerHeight,
        scrollContainer: document.documentElement,
      };
    } else {
      const scroller = scrollerRef.current;
      return {
        scrollTop: scroller ? scroller.scrollTop : 0,
        containerHeight: scroller ? scroller.clientHeight : 0,
        scrollContainer: scroller,
      };
    }
  }, [useWindowScroll]);

  // Measure natural (untransformed) offsets only on mount/resize, never inside the scroll loop
  const measureOffsets = useCallback(() => {
    if (!cardsRef.current.length) return;

    if (useWindowScroll) {
      const scrollY = window.scrollY;
      cardOffsetsRef.current = cardsRef.current.map((card, i) => {
        const rect = card.getBoundingClientRect();
        const currentTranslateY =
          lastTransformsRef.current.get(i)?.translateY ?? 0;
        return rect.top + scrollY - currentTranslateY;
      });

      const endElement = document.querySelector(
        ".scroll-stack-end"
      ) as HTMLElement | null;
      endElementOffsetRef.current = endElement
        ? endElement.getBoundingClientRect().top + scrollY
        : 0;
    } else {
      cardOffsetsRef.current = cardsRef.current.map((card) => card.offsetTop);
      const endElement = scrollerRef.current?.querySelector(
        ".scroll-stack-end"
      ) as HTMLElement | null;
      endElementOffsetRef.current = endElement ? endElement.offsetTop : 0;
    }
  }, [useWindowScroll]);

  const updateCardTransforms = useCallback(
    (overrideScrollTop?: number) => {
      if (!cardsRef.current.length || isUpdatingRef.current) return;

      isUpdatingRef.current = true;
      try {
        const scrollData = getScrollData();
        const scrollTop =
          overrideScrollTop !== undefined
            ? overrideScrollTop
            : scrollData.scrollTop;
        const containerHeight = scrollData.containerHeight;

        const stackPositionPx = parsePercentage(stackPosition, containerHeight);
        const scaleEndPositionPx = parsePercentage(
          scaleEndPosition,
          containerHeight
        );

        const endElementTop = endElementOffsetRef.current;

        cardsRef.current.forEach((card, i) => {
          if (!card) return;

          const cardTop = cardOffsetsRef.current[i] ?? 0;
          const triggerStart = cardTop - stackPositionPx - itemStackDistance * i;
          const triggerEnd = cardTop - scaleEndPositionPx;
          const pinStart = cardTop - stackPositionPx - itemStackDistance * i;
          const pinEnd = endElementTop - containerHeight / 2;

          const scaleProgress = calculateProgress(
            scrollTop,
            triggerStart,
            triggerEnd
          );
          const targetScale = baseScale + i * itemScale;
          const scale = 1 - scaleProgress * (1 - targetScale);
          const rotation = rotationAmount
            ? i * rotationAmount * scaleProgress
            : 0;

          let blur = 0;
          if (blurAmount) {
            let topCardIndex = 0;
            for (let j = 0; j < cardsRef.current.length; j++) {
              const jCardTop = cardOffsetsRef.current[j] ?? 0;
              const jTriggerStart =
                jCardTop - stackPositionPx - itemStackDistance * j;
              if (scrollTop >= jTriggerStart) {
                topCardIndex = j;
              }
            }

            if (i < topCardIndex) {
              const depthInStack = topCardIndex - i;
              blur = Math.max(0, depthInStack * blurAmount);
            }
          }

          let translateY = 0;
          const isPinned = scrollTop >= pinStart && scrollTop <= pinEnd;

          if (isPinned) {
            translateY =
              scrollTop - cardTop + stackPositionPx + itemStackDistance * i;
          } else if (scrollTop > pinEnd) {
            translateY =
              pinEnd - cardTop + stackPositionPx + itemStackDistance * i;
          }

          const newTransform = {
            translateY: Math.round(translateY * 100) / 100,
            scale: Math.round(scale * 10000) / 10000,
            rotation: Math.round(rotation * 100) / 100,
            blur: Math.round(blur * 100) / 100,
          };

          const lastTransform = lastTransformsRef.current.get(i);
          const hasChanged =
            !lastTransform ||
            lastTransform.translateY !== newTransform.translateY ||
            lastTransform.scale !== newTransform.scale ||
            lastTransform.rotation !== newTransform.rotation ||
            lastTransform.blur !== newTransform.blur;

          if (hasChanged) {
            const transform = `translate3d(0, ${newTransform.translateY}px, 0) scale(${newTransform.scale}) rotate(${newTransform.rotation}deg)`;
            const filter =
              newTransform.blur > 0 ? `blur(${newTransform.blur}px)` : "";

            card.style.transform = transform;
            card.style.filter = filter;

            lastTransformsRef.current.set(i, newTransform);
          }

          if (i === cardsRef.current.length - 1) {
            const isInView = scrollTop >= pinStart && scrollTop <= pinEnd;
            if (isInView && !stackCompletedRef.current) {
              stackCompletedRef.current = true;
              onStackComplete?.();
            } else if (!isInView && stackCompletedRef.current) {
              stackCompletedRef.current = false;
            }
          }
        });
      } catch (err) {
        console.error("ScrollStack transform update error:", err);
      } finally {
        isUpdatingRef.current = false;
      }
    },
    [
      itemScale,
      itemStackDistance,
      stackPosition,
      scaleEndPosition,
      baseScale,
      rotationAmount,
      blurAmount,
      onStackComplete,
      calculateProgress,
      parsePercentage,
      getScrollData,
    ]
  );

  const handleNativeScroll = useCallback(() => {
    updateCardTransforms();
  }, [updateCardTransforms]);

  const handleLenisScroll = useCallback(
    (lenis: Lenis) => {
      updateCardTransforms(lenis.scroll);
    },
    [updateCardTransforms]
  );

  const handleResize = useCallback(() => {
    measureOffsets();
    updateCardTransforms();
  }, [measureOffsets, updateCardTransforms]);

  useIsomorphicLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller && !useWindowScroll) return;

    const cards = Array.from(
      (useWindowScroll
        ? scroller
          ? scroller.querySelectorAll(".scroll-stack-card")
          : document.querySelectorAll(".scroll-stack-card")
        : scroller
        ? scroller.querySelectorAll(".scroll-stack-card")
        : []) as NodeListOf<HTMLElement>
    );

    cardsRef.current = cards;
    const transformsCache = lastTransformsRef.current;

    cards.forEach((card, i) => {
      if (i < cards.length - 1) {
        card.style.marginBottom = `${itemDistance}px`;
      }
      card.style.willChange = "transform, filter";
      card.style.transformOrigin = "top center";
      card.style.backfaceVisibility = "hidden";
      card.style.transform = "translate3d(0, 0, 0)";
      card.style.webkitTransform = "translate3d(0, 0, 0)";
      card.style.perspective = "1000px";
      card.style.webkitPerspective = "1000px";
    });

    measureOffsets();
    updateCardTransforms();

    let attachedLenis: Lenis | null = null;

    const attachGlobalLenis = (lenis: Lenis) => {
      if (attachedLenis === lenis) return;
      if (attachedLenis) {
        attachedLenis.off("scroll", handleLenisScroll);
      }
      attachedLenis = lenis;
      lenisRef.current = lenis;
      lenis.on("scroll", handleLenisScroll);
      window.removeEventListener("scroll", handleNativeScroll);
    };

    const onLenisReady = (e: Event) => {
      const customEvent = e as CustomEvent<Lenis>;
      if (customEvent.detail) {
        attachGlobalLenis(customEvent.detail);
      }
    };

    if (useWindowScroll) {
      const globalLenis =
        typeof window !== "undefined"
          ? (window as unknown as { __lenis?: Lenis }).__lenis
          : null;
      if (globalLenis) {
        attachGlobalLenis(globalLenis);
      } else {
        window.addEventListener("scroll", handleNativeScroll, { passive: true });
        window.addEventListener("lenis-ready", onLenisReady);
      }
    } else if (scroller) {
      const lenis = new Lenis({
        wrapper: scroller,
        content: scroller.querySelector(".scroll-stack-inner") as HTMLElement,
        lerp: 0.11,
        wheelMultiplier: 0.6,
        touchMultiplier: 0.8,
        smoothWheel: true,
        syncTouch: false,
      });

      attachedLenis = lenis;
      lenisRef.current = lenis;
      lenis.on("scroll", handleLenisScroll);

      const raf = (time: number) => {
        lenis.raf(time);
        animationFrameRef.current = requestAnimationFrame(raf);
      };
      animationFrameRef.current = requestAnimationFrame(raf);
    }

    // Re-measure offsets if card heights change (e.g. images finishing load)
    let resizeObserver: ResizeObserver | null = null;
    const inner = scroller?.querySelector(".scroll-stack-inner");
    if (typeof ResizeObserver !== "undefined" && inner) {
      resizeObserver = new ResizeObserver(() => {
        handleResize();
      });
      resizeObserver.observe(inner);
    }

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("load", handleResize);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("load", handleResize);

      if (useWindowScroll) {
        window.removeEventListener("scroll", handleNativeScroll);
        window.removeEventListener("lenis-ready", onLenisReady);
        if (attachedLenis) {
          attachedLenis.off("scroll", handleLenisScroll);
        }
      } else {
        if (attachedLenis) {
          attachedLenis.off("scroll", handleLenisScroll);
          attachedLenis.destroy();
        }
      }

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      lenisRef.current = null;
      stackCompletedRef.current = false;
      cardsRef.current = [];
      cardOffsetsRef.current = [];
      transformsCache.clear();
      isUpdatingRef.current = false;
    };
  }, [
    itemDistance,
    itemScale,
    itemStackDistance,
    stackPosition,
    scaleEndPosition,
    baseScale,
    scaleDuration,
    rotationAmount,
    blurAmount,
    useWindowScroll,
    onStackComplete,
    measureOffsets,
    updateCardTransforms,
    handleNativeScroll,
    handleLenisScroll,
    handleResize,
  ]);

  return (
    <div
      className={`scroll-stack-scroller ${
        useWindowScroll ? "use-window-scroll" : ""
      } ${className}`.trim()}
      ref={scrollerRef}
    >
      <div className="scroll-stack-inner">
        {children}
        {/* Spacer so the last pin can release cleanly */}
        <div className="scroll-stack-end" />
      </div>
    </div>
  );
};

export default ScrollStack;
