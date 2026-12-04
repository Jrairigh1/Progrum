import {
  aboutWeekSpan,
  aboutWeeks,
  formatDays,
  FUNDING_CALIFORNIA_NOTE,
  FUNDING_CONTINUED,
  FUNDING_COUNTY_NOTE,
  FUNDING_FILE_COUNT,
  FUNDING_HARRIS,
  FUNDING_OVERALL,
  FUNDING_STATE_NOTE,
  FUNDING_STATES,
  FUNDING_STEPS,
  FUNDING_TIMELINE_CAVEAT,
  FUNDING_TIMELINE_MEASURED_FROM,
  FUNDING_TIMELINE_SOURCE,
  FUNDING_TIMELINE_TYPICAL,
} from "../config/fundingTimelines";

export function FundingTimelinesPage() {
  return (
    <section className="page calc-page">
      <p className="crumbs">
        <a href="#/">Reps</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Funding Timelines</span>
      </p>
      <div className="page-head">
        <div>
          <h1>Funding Timelines</h1>
          <p className="hint source-note">{FUNDING_TIMELINE_SOURCE}</p>
          <p>
            {FUNDING_TIMELINE_MEASURED_FROM} {FUNDING_TIMELINE_TYPICAL}
          </p>
        </div>
      </div>

      <div className="calc-results">
        <h2>Overall</h2>
        <p>
          Once the file is sent to the attorney, funding typically takes {FUNDING_OVERALL.weeks} (middle value{" "}
          {FUNDING_OVERALL.medianWeeks} / {formatDays(FUNDING_OVERALL.medianDays)} days, n={FUNDING_OVERALL.n}; typical range{" "}
          {formatDays(FUNDING_OVERALL.typicalLowDays)}–{formatDays(FUNDING_OVERALL.typicalHighDays)} days).
        </p>
        <table>
          <caption className="sr">Steps from the file being sent to the attorney through funding, n={FUNDING_FILE_COUNT}</caption>
          <thead>
            <tr>
              <th scope="col">Step</th>
              <th scope="col">Median</th>
              <th scope="col">Typical range</th>
            </tr>
          </thead>
          <tbody>
            {FUNDING_STEPS.map((step) => (
              <tr key={step.id}>
                <th scope="row">{step.label}</th>
                <td>
                  {formatDays(step.medianDays)} days
                  <span className="quiet timeline-weeks">{aboutWeeks(step.medianDays)}</span>
                </td>
                <td>
                  {formatDays(step.typicalLowDays)}–{formatDays(step.typicalHighDays)} days
                  <span className="quiet timeline-weeks">{step.pace}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>{FUNDING_CONTINUED.summary}</p>
      </div>

      <div className="calc-results">
        <h2>By state</h2>
        <p>Sent to attorney to funding, sorted by median.</p>
        <table className="timeline-table">
          <caption className="sr">State funding timelines for states with at least 10 funded files</caption>
          <thead>
            <tr>
              <th scope="col">State</th>
              <th scope="col">Median</th>
              <th scope="col">Typical range</th>
              <th scope="col">n</th>
            </tr>
          </thead>
          <tbody>
            {FUNDING_STATES.map((state) => (
              <tr key={state.code}>
                <th scope="row">{state.name}</th>
                <td>
                  {formatDays(state.medianDays)} days
                  <span className="quiet timeline-weeks">{aboutWeeks(state.medianDays)}</span>
                </td>
                <td>
                  {formatDays(state.typicalLowDays)}–{formatDays(state.typicalHighDays)} days
                  <span className="quiet timeline-weeks">{aboutWeekSpan(state.typicalLowDays, state.typicalHighDays)}</span>
                </td>
                <td>{state.n}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>{FUNDING_CALIFORNIA_NOTE}</p>
        <p className="hint">{FUNDING_STATE_NOTE}</p>
      </div>

      <div className="calc-results">
        <h2>County</h2>
        <p>
          {FUNDING_HARRIS.name}: median {formatDays(FUNDING_HARRIS.medianDays)} days ({aboutWeeks(FUNDING_HARRIS.medianDays)}; typical{" "}
          {formatDays(FUNDING_HARRIS.typicalLowDays)}–{formatDays(FUNDING_HARRIS.typicalHighDays)} days,{" "}
          {aboutWeekSpan(FUNDING_HARRIS.typicalLowDays, FUNDING_HARRIS.typicalHighDays)}; range {formatDays(FUNDING_HARRIS.rangeLowDays)} to{" "}
          {formatDays(FUNDING_HARRIS.rangeHighDays)} days), {FUNDING_HARRIS.n} files.
        </p>
        <p className="hint">{FUNDING_COUNTY_NOTE}</p>
      </div>

      <ul className="calc-notes">
        <li>{FUNDING_TIMELINE_CAVEAT}</li>
      </ul>
    </section>
  );
}
