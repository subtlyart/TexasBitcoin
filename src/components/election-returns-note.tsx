// Reconcile each race with the signed tabulation before changing its source label.
export function ElectionReturnsNote() {
  return (
    <p className="mt-3 text-sm text-muted">
      The <a className="underline" href="https://electionresults.sos.state.tx.us/results.html">November 4, 2026 returns</a> are unofficial.
      Texas uses the <a className="underline" href="https://tcss.legis.texas.gov/resources/EL/htm/EL.67.htm#67.014">state canvass</a> for the final count.
      See the <a className="underline" href="https://www.sos.texas.gov/elections/research-election-data">Secretary of State’s results archive</a>.
    </p>
  );
}
