"use client";

import { m } from "motion/react";

export default function TimelineConnector() {
  return (
    <>
      <m.span
        aria-hidden="true"
        className="timeline-connector timeline-connector-mobile"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <m.span
        aria-hidden="true"
        className="timeline-connector timeline-connector-desktop"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
      />
    </>
  );
}
