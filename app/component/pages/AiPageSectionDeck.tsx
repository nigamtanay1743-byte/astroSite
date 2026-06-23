"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useReducedMotion } from "@/app/component/features/useReducedMotion";
import "./ai-page-transitions.css";

export interface AiPageSection {
  id: string;
  label: string;
  content: ReactNode;
}

interface AiPageSectionDeckProps {
  sections: AiPageSection[];
}

const KEYS = {
  BACKSPACE: 8,
  DOWN: 40,
  ENTER: 13,
  LEFT: 37,
  RIGHT: 39,
  SPACE: 32,
  PAGE_DOWN: 34,
  PAGE_UP: 33,
} as const;

const TRANSITION_MS = 820;
const WHEEL_THRESHOLD = 42;
const WHEEL_COOLDOWN_MS = TRANSITION_MS + 100;

function canScrollWithinPanel(panel: HTMLElement, deltaY: number) {
  const { scrollTop, scrollHeight, clientHeight } = panel;
  const maxScroll = scrollHeight - clientHeight;

  if (maxScroll <= 1) return false;

  if (deltaY > 0) return scrollTop < maxScroll - 1;
  if (deltaY < 0) return scrollTop > 1;
  return false;
}

export default function AiPageSectionDeck({ sections }: AiPageSectionDeckProps) {
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wheelAccumulator = useRef(0);
  const wheelCooldown = useRef(false);
  const activeIndexRef = useRef(0);
  const transitioningRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [leavingIndex, setLeavingIndex] = useState<number | null>(null);
  const [enteringIndex, setEnteringIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<"forward" | "back" | null>(null);
  const transitionToken = useRef(0);
  const fallbackTimer = useRef<number | null>(null);
  const wheelCooldownTimer = useRef<number | null>(null);
  const transitioning = leavingIndex !== null;

  activeIndexRef.current = activeIndex;
  transitioningRef.current = transitioning;

  const completeTransition = useCallback((targetIndex: number) => {
    if (fallbackTimer.current !== null) {
      window.clearTimeout(fallbackTimer.current);
      fallbackTimer.current = null;
    }

    setActiveIndex(targetIndex);
    setLeavingIndex(null);
    setEnteringIndex(null);
    setDirection(null);

    requestAnimationFrame(() => {
      panelRefs.current[targetIndex]?.scrollTo({ top: 0, behavior: "auto" });
    });
  }, []);

  const goTo = useCallback(
    (targetIndex: number, travel: "forward" | "back") => {
      if (
        targetIndex < 0 ||
        targetIndex >= sections.length ||
        targetIndex === activeIndex ||
        leavingIndex !== null
      ) {
        return;
      }

      if (reduced) {
        setActiveIndex(targetIndex);
        requestAnimationFrame(() => {
          panelRefs.current[targetIndex]?.scrollTo({ top: 0, behavior: "auto" });
        });
        return;
      }

      const token = ++transitionToken.current;

      setDirection(travel);
      setLeavingIndex(activeIndex);
      setEnteringIndex(targetIndex);

      fallbackTimer.current = window.setTimeout(() => {
        if (transitionToken.current === token) {
          completeTransition(targetIndex);
        }
      }, TRANSITION_MS);
    },
    [activeIndex, completeTransition, leavingIndex, reduced, sections.length]
  );

  const goForward = useCallback(() => {
    goTo(activeIndex + 1, "forward");
  }, [activeIndex, goTo]);

  const goBack = useCallback(() => {
    goTo(activeIndex - 1, "back");
  }, [activeIndex, goTo]);

  useEffect(() => {
    const onKeyUp = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      const key = event.keyCode;
      if (
        key === KEYS.RIGHT ||
        key === KEYS.SPACE ||
        key === KEYS.ENTER ||
        key === KEYS.DOWN ||
        key === KEYS.PAGE_DOWN
      ) {
        event.preventDefault();
        goForward();
      }
      if (key === KEYS.LEFT || key === KEYS.BACKSPACE || key === KEYS.PAGE_UP) {
        event.preventDefault();
        goBack();
      }
    };

    window.addEventListener("keyup", onKeyUp);
    return () => window.removeEventListener("keyup", onKeyUp);
  }, [goBack, goForward]);

  const handleAnimationEnd = useCallback(
    (index: number) => {
      if (index === leavingIndex && enteringIndex !== null) {
        transitionToken.current += 1;
        completeTransition(enteringIndex);
      }
    },
    [completeTransition, enteringIndex, leavingIndex]
  );

  useEffect(() => {
    const onWheel = (event: WheelEvent) => {
      if (transitioningRef.current || wheelCooldown.current) return;

      const target = event.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      const panel = panelRefs.current[activeIndexRef.current];
      if (!panel) return;

      if (canScrollWithinPanel(panel, event.deltaY)) {
        wheelAccumulator.current = 0;
        return;
      }

      wheelAccumulator.current += event.deltaY;
      if (Math.abs(wheelAccumulator.current) < WHEEL_THRESHOLD) return;

      const scrollingDown = wheelAccumulator.current > 0;
      wheelAccumulator.current = 0;

      const index = activeIndexRef.current;

      if (scrollingDown && index < sections.length - 1) {
        event.preventDefault();
        wheelCooldown.current = true;
        goTo(index + 1, "forward");
      } else if (!scrollingDown && index > 0) {
        event.preventDefault();
        wheelCooldown.current = true;
        goTo(index - 1, "back");
      }

      if (wheelCooldown.current) {
        if (wheelCooldownTimer.current !== null) {
          window.clearTimeout(wheelCooldownTimer.current);
        }
        wheelCooldownTimer.current = window.setTimeout(() => {
          wheelCooldown.current = false;
          wheelCooldownTimer.current = null;
        }, WHEEL_COOLDOWN_MS);
      }
    };

    const node = wrapRef.current;
    node?.addEventListener("wheel", onWheel, { passive: false });
    return () => node?.removeEventListener("wheel", onWheel);
  }, [goTo, sections.length]);

  useEffect(() => {
    return () => {
      if (fallbackTimer.current !== null) {
        window.clearTimeout(fallbackTimer.current);
      }
      if (wheelCooldownTimer.current !== null) {
        window.clearTimeout(wheelCooldownTimer.current);
      }
    };
  }, []);

  return (
    <div
      className={`ai-page-pt-wrap${transitioning ? " ai-page-pt-wrap--transitioning" : ""}`}
      ref={wrapRef}
    >
      <div className="pt-perspective ai-page-pt" id="pt-main">
        {sections.map((section, index) => {
          const isLeaving = index === leavingIndex;
          const isEntering = index === enteringIndex;
          const isActive = index === activeIndex && !transitioning;
          const isVisible = isActive || isLeaving || isEntering;

          const motionClass =
            isLeaving && direction === "forward"
              ? "ai-page-pt-leave-forward"
              : isEntering && direction === "forward"
                ? "ai-page-pt-enter-forward"
                : isLeaving && direction === "back"
                  ? "ai-page-pt-leave-back"
                  : isEntering && direction === "back"
                    ? "ai-page-pt-enter-back"
                    : "";

          const classList = [
            "pt-page",
            "ai-page-pt-panel",
            isVisible && "pt-page-current",
            isLeaving && "ai-page-pt-panel--leaving",
            isEntering && "ai-page-pt-panel--entering",
            motionClass,
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <div
              key={section.id}
              id={`pt-page-${section.id}`}
              ref={(node) => {
                panelRefs.current[index] = node;
              }}
              className={classList}
              onAnimationEnd={(event) => {
                if (
                  event.target === event.currentTarget &&
                  event.animationName.startsWith("ai-pt-")
                ) {
                  handleAnimationEnd(index);
                }
              }}
              aria-hidden={!isVisible}
            >
              <div className="ai-page-pt-panel-inner">{section.content}</div>
            </div>
          );
        })}
      </div>

      <nav className="ai-page-pt-nav" aria-label="Section navigation">
        <button
          type="button"
          className="ai-page-pt-nav-btn"
          onClick={goBack}
          disabled={activeIndex === 0 || transitioning}
          aria-label="Previous section"
        >
          <ChevronUp size={18} strokeWidth={2} />
        </button>

        <div className="ai-page-pt-dots">
          {sections.map((section, index) => (
            <button
              key={section.id}
              type="button"
              className="ai-page-pt-dot"
              aria-label={`Go to ${section.label}`}
              aria-current={index === activeIndex ? true : undefined}
              onClick={() =>
                goTo(index, index > activeIndex ? "forward" : "back")
              }
              disabled={transitioning}
            />
          ))}
        </div>

        <button
          type="button"
          className="ai-page-pt-nav-btn"
          onClick={goForward}
          disabled={activeIndex === sections.length - 1 || transitioning}
          aria-label="Next section"
        >
          <ChevronDown size={18} strokeWidth={2} />
        </button>
      </nav>

      <p className="ai-page-pt-hint" aria-live="polite">
        {sections[activeIndex].label} · {activeIndex + 1}/{sections.length}
      </p>
    </div>
  );
}
