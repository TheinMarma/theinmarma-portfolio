"use client";

import { Avatar, Badge, Bar, Collapse, Count, Row, Stage, Text, Window, type Act } from "../stageshow";
import "./aaine.css";

// aaine's leads inbox receiving an inquiry: the row opens at the top of the
// list, the others make room and the count ticks over. No cursor, because
// nobody in the office did anything. Plays once when scrolled into view.

type S = { landed: boolean; fresh: boolean };

const initial: S = { landed: false, fresh: false };
const poster: S = { landed: true, fresh: false };

const NAV = ["Leads", "Clients", "Matters", "Tasks", "Documents", "Profile"];
const LEADS = [
  { name: "James Whitlock", matter: "Contract drafting" },
  { name: "Priya Nair", matter: "Work permit" },
  { name: "Ellen Marsh", matter: "Tenancy" },
];

async function script(a: Act<S>) {
  // Side by side, this one follows the Whatisdue card; stacked, it is the
  // only one in view and starts at once.
  await a.wait(window.matchMedia("(min-width: 861px)").matches ? 3200 : 900);
  a.mark("inquiry");
  a.put({ landed: true, fresh: true });
  await a.wait(1700);
  a.put({ fresh: false });
  await a.wait(1500);
}

function Lead({ name, matter, isNew, fresh }: { name: string; matter: string; isNew?: boolean; fresh?: boolean }) {
  return (
    <div className="an-lead" data-fresh={fresh || undefined}>
      <Row pad={8} lead={<Avatar name={name} size={28} />} title={<Text>{name}</Text>} subtitle={<Text>{matter}</Text>} />
      <Badge className="an-status" data-new={isNew || undefined}>{isNew ? "New" : "Contacted"}</Badge>
    </div>
  );
}

export function AaineDemo() {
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
      className="an"
    >
      {(s, _rect, layout) => (
        <Window
          className="an-window"
          sidebarWidth={layout === "compact" ? 68 : 104}
          sidebar={
            <div className="an-nav">
              {NAV.map((label, i) => (
                <div key={label} className="an-nav__item" data-on={i === 0 || undefined}>
                  {layout === "compact" ? <span className="an-nav__bar" /> : <Text>{label}</Text>}
                </div>
              ))}
            </div>
          }
          title="Leads"
          lead={<Count className="an-count" value={s.landed ? 13 : 12} />}
        >
          <div className="an-list">
            <Collapse open={s.landed} reveal="drop">
              <Lead name="Nadia Karim" matter="Title dispute" isNew fresh={s.fresh} />
            </Collapse>
            {LEADS.map((lead) => (
              <Lead key={lead.name} {...lead} />
            ))}
            {[84, 66, 92].map((w) => (
              <div key={w} className="an-lead">
                <Row pad={8} lead={<Avatar plain size={28} />} title={<Bar w={w} tone={3} />} subtitle={<Bar w={w - 22} tone={2} />} />
                <Bar w={48} tone={2} className="an-status" />
              </div>
            ))}
          </div>
        </Window>
      )}
    </Stage>
  );
}
