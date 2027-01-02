// Reconcile each race with the signed tabulation before changing its source label.
export function ElectionReturnsNote() {
  return (
    <p className="mt-3 text-sm text-muted">
      Governor Greg Abbott certified the <a className="underline" href="https://www.sos.texas.gov/sites/default/files/form-library/documents/governor-statement-of-canvass-nov-3-2026-general-elec.pdf">November 3, 2026 canvass</a> on December 4, 2026.
      Totals on this page are the certified figures for offices the Governor canvasses.
      See the <a className="underline" href="https://www.sos.texas.gov/elections/research-election-data">Secretary of State’s results archive</a>.
    </p>
  );
}
