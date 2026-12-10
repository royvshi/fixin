"use client";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useIsMobile } from "@/lib/hooks";
import { cn } from "@/lib/utils";

let locks = 0;
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

interface Props {
  open: boolean;
  onClose: () => void;
  label: string;
  children: React.ReactNode;
  /** tailwind max-width class for desktop */
  width?: string;
  footer?: React.ReactNode;
  className?: string;
}

/** Centred card on desktop, drag-to-dismiss bottom sheet on mobile. */
export function Modal({ open, onClose, label, children, width = "max-w-[520px]", footer, className }: Props) {
  return <AnimatePresence>{open && <Panel {...{ onClose, label, width, footer, className }}>{children}</Panel>}</AnimatePresence>;
}

function Panel({ onClose, label, children, width, footer, className }: Omit<Props, "open">) {
  const mobile = useIsMobile();
  const ref = useRef<HTMLDivElement>(null);
  const drag = useDragControls();
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    locks += 1;
    document.body.style.overflow = "hidden";
    const node = ref.current;
    const t = setTimeout(() => {
      if (node && !node.contains(document.activeElement)) node.focus();
    }, 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        closeRef.current();
      }
      if (e.key !== "Tab" || !node) return;
      const els = Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === node)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      locks -= 1;
      if (locks <= 0) {
        document.body.style.overflow = "";
        previous?.focus?.();
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center md:items-center md:p-6">
      <motion.div
        data-testid="modal-backdrop"
        className="absolute inset-0 bg-black/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.15 } }}
        onClick={onClose}
      />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={cn("relative flex w-full flex-col outline-none", width)}
        initial={mobile ? { y: "100%" } : { opacity: 0, scale: 0.96, y: 12 }}
        animate={mobile ? { y: 0 } : { opacity: 1, scale: 1, y: 0 }}
        exit={mobile ? { y: "100%", transition: { duration: 0.2 } } : { opacity: 0, scale: 0.96, y: 12, transition: { duration: 0.15 } }}
        transition={{ type: "spring", damping: 30, stiffness: 320 }}
        drag={mobile ? "y" : false}
        dragControls={drag}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.7 }}
        onDragEnd={(_, info) => (info.offset.y > 110 || info.velocity.y > 600) && onClose()}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute -top-12 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-soft transition hover:bg-tile md:right-0"
        >
          <X className="h-5 w-5" />
        </button>
        <div className={cn("flex max-h-[88vh] flex-col overflow-hidden rounded-t-card bg-white md:max-h-[86vh] md:rounded-card", className)}>
          <div
            className="flex shrink-0 cursor-grab touch-none justify-center pb-1 pt-2.5 md:hidden"
            onPointerDown={(e) => drag.start(e)}
            aria-hidden
          >
            <span className="h-1 w-10 rounded-full bg-line" />
          </div>
          <div data-modal-scroll className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {children}
          </div>
          {footer}
        </div>
      </motion.div>
    </div>
  );
}
