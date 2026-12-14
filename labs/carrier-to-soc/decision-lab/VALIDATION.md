# Phase 1 verification

Baseline main at ab75db5f130c2cbd9d8daacfa3abe6a571910725. Served locally under /open-technology-learning-lab/ in Chromium.

- Compared all 57 original files byte for byte with the baseline archive. Both source cases have five unique IDs each and matching session IDs for events 03 and 04. Reviewed the explanations against the event sequence and service-owner requests.
- Checked the new HTML with strict html5lib, CSS with tinycss2, SVG with an XML parser and JavaScript with Node syntax checking. Loaded all 13 HTML pages without uncaught page errors.
- Checked 194 local HTML references. Seven references use five JavaScript routes. Confirmed their headings in Chromium on navigation or fresh entry. The existing walkthrough reads its initial hash on load. Changing only the hash from provider to SOC in an already open walkthrough left the provider step visible. No changes to that page.
- Completed financial and healthcare runs. Verified two, four and five visible events, locked answers, keyboard submission, downloaded text with three notes and expected totals of 0, 2 and 3 across runs. Blocking the financial CSV produced an error and re-enabled Start.
- Compared local storage with two existing progress keys seeded before the exercise. No change. Checked horizontal overflow and axe-core 4.10.3 at the final decision after answering at 320, 360 and 1366 CSS pixels. No overflow or automated violations detected there.
- Reviewed original questions, diagram, attribution and fictional data use. A limited pattern scan found no apparent credentials or personal email addresses in additions.

To repeat, serve the repository over HTTP, open the lab directly, expand the routes and complete each case. Compare each report to the selected choices and notes. Reload between cases and inspect local storage before and after. Test a failed CSV request with browser request blocking.

Limits include local hosting, simulated viewport sizes and Chromium only. No production deployment, external URL audit, full assistive technology review, exhaustive legacy exercise testing or legal clearance.
