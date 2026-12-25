"use client";

import { Badge, Bar, Button, Count, Meter, Stage, Text, type Act } from "../stageshow";
import "./whatisdue.css";

// Whatisdue's partial payments, as one small action: the second payment is
// recorded, its button becomes the same Paid pill as the row above, and the
// balance, share and bar follow. Plays once when scrolled into view.

type S = { paid: boolean };

const initial: S = { paid: false };
const poster: S = { paid: true };
const dollars = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const percent = (n: number) => `${Math.round(n)}%`;

async function script(a: Act<S>) {
  await a.wait(900);
  a.mark("record");
  await a.click({ at: "record", x: 0.86, y: 0.88 });
  a.put({ paid: true });
  await a.wait(280);
  // Off the pill, onto the empty middle of the next row
  await a.move({ at: "final", x: 0.42, y: 0.55 });
  await a.wait(2000);
}

export function WhatisdueDemo() {
  return (
    <Stage<S>
      width={424}
      height={320}
      compact={{ below: 400, width: 348, height: 320 }}
      fill
      initial={initial}
      poster={poster}
      script={script}
      play="once"
      cursor={{ at: { wide: { x: 214, y: 306 }, compact: { x: 176, y: 300 } } }}
      className="wd"
    >
      {(s) => (
        <div className="wd-panel">
          <div className="wd-head">
            <div className="wd-project">
              <Text className="wd-title">Landing Page</Text>
              <Text className="wd-sub">Lakeside Dental</Text>
            </div>
            <Text className="wd-sub">$5,000 contract</Text>
          </div>
          <div className="wd-balance">
            <span className="wd-left">
              <Count className="wd-total" value={s.paid ? 1500 : 3000} format={dollars} duration={900} />
              <Text className="wd-unit">remaining</Text>
            </span>
            <span className="wd-share">
              <Count value={s.paid ? 70 : 40} format={percent} duration={900} />
              <Text>paid</Text>
            </span>
          </div>
          <Meter className="wd-meter" value={s.paid ? 0.7 : 0.4} />
          <div className="wd-list">
            <div className="wd-row">
              <Text className="wd-name">Deposit</Text>
              <Text className="wd-amount">$2,000</Text>
              <Badge tone="success" className="wd-status">Paid</Badge>
            </div>
            <div className="wd-row">
              <Text className="wd-name">Second payment</Text>
              <Text className="wd-amount">$1,500</Text>
              <Button variant="primary" size="small" className="wd-record" data-target="record" data-cursor="hand" data-paid={s.paid || undefined}>
                {s.paid ? "Paid" : "Record"}
              </Button>
            </div>
            <div className="wd-row" data-target="final">
              <Text className="wd-name">Final payment</Text>
              <Text className="wd-amount">$1,500</Text>
              <Badge className="wd-status">Upcoming</Badge>
            </div>
            <div className="wd-row">
              <Bar w={74} tone={3} />
              <Bar w={38} tone={2} />
              <Bar w={52} tone={2} />
            </div>
          </div>
        </div>
      )}
    </Stage>
  );
}
