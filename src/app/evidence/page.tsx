import type { Metadata } from "next";
import { Rich } from "@/components/Rich";
import { checkedOn, constraints, decisions, evidence, hourChanges } from "@/content/overview";

export const metadata: Metadata = { title: "Evidence and decisions" };

export default function EvidencePage() {
  return (
    <main className="page" id="content">
      <header className="page-head">
        <h1>Evidence and decisions</h1>
        <p className="lead">
          What the plan is built on, which parts were checked against sources on {checkedOn}, and which parts are
          judgement.
        </p>
      </header>

      <section className="phase" aria-labelledby="ev-h">
        <div className="section-head">
          <h2 id="ev-h">Checked against sources</h2>
        </div>
        <ul className="rows surface measure-wide">
          {evidence.map((e) => (
            <li className="evidence-item" key={e.claim}>
              <h3>{e.claim}</h3>
              <p>
                <Rich text={e.finding} />
              </p>
              <p className="source">
                Source: {e.source.name}{" "}
                <a href={e.source.url} target="_blank" rel="noreferrer">
                  {new URL(e.source.url).hostname.replace(/^www\./, "")}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="phase" aria-labelledby="hours-h">
        <div className="section-head">
          <h2 id="hours-h">Hours I changed, and why</h2>
        </div>
        <div className="table-wrap surface measure-wide">
          <table className="table">
            <thead>
              <tr>
                <th scope="col" style={{ width: "32%" }}>
                  Module
                </th>
                <th scope="col" style={{ width: "12%" }}>
                  Asked
                </th>
                <th scope="col" style={{ width: "12%" }}>
                  Planned
                </th>
                <th scope="col">Reason</th>
              </tr>
            </thead>
            <tbody>
              {hourChanges.map((h) => (
                <tr key={h.module}>
                  <th scope="row">{h.module}</th>
                  <td className="num">{h.yours} h</td>
                  <td className="num">{h.mine} h</td>
                  <td>{h.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="phase" aria-labelledby="dec-h">
        <div className="section-head">
          <h2 id="dec-h">Decisions that are my judgement</h2>
        </div>
        <ul className="bullets">
          {decisions.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </section>

      <section className="phase" aria-labelledby="con-h">
        <div className="section-head">
          <h2 id="con-h">Your constraints</h2>
        </div>
        <dl className="rows surface measure-wide">
          {constraints.map((c) => (
            <div className="kv" key={c.label}>
              <dt>{c.label}</dt>
              <dd>{c.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
