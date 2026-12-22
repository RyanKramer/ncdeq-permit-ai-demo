(function () {
  var APPLICATIONS = [
    {
      id: "SW-2026-04182",
      division: "DEMLR — Stormwater",
      program: "State Stormwater (High-Density)",
      title: "Neuse River Logistics Park — Phase II",
      applicant: "Piedmont Industrial Partners LLC",
      county: "Wake County, NC",
      submitted: "2026-12-19 14:22 EST",
      permitTypeMatch: "Verified: SWU-101 High-Density State Stormwater (Impervious > 24%)",
      status: "Incomplete / Needs Info",
      statusTone: "fail",
      aiSummary: "4 items require remediation before technical review: missing NC P.E. wet seal on Basin B hydrology, outdated 15A NCAC 02H .1002 citation, 1.4-acre impervious discrepancy between Form SWU-101 and Sheet C-04, and unverified $505 fee receipt.",
      checks: [
        {
          id: "sw-1", category: "technical", status: "fail",
          title: "Missing NC Professional Engineer (P.E.) Seal on Basin B Calculations",
          citation: "15A NCAC 02H .1050(13)", confidence: "99.1%",
          desc: "Wet detention basin sizing calculations (Appendix B, p. 14) contain a typed engineer name without a valid NC P.E. seal, signature, or date.",
          docFile: "Appendix_B_Hydrology_Calc.pdf · Page 14",
          excerpt: "Prepared by: J. Vance, PE #044918\nBasin B 10-Yr Design Volume: 48,200 cu ft\n[SIGNATURE BLOCK: BLANK — NO SEAL DETECTED]\nDate: ___ / ___ / 2026",
          ruleText: "15A NCAC 02H .1050(13): All stormwater design plans, calculations, and O&M manuals shall be sealed, signed, and dated by a licensed NC Professional Engineer.",
          remediation: "Upload sealed, signed, and dated Basin B calculations (Appendix B, p. 14) bearing a valid NC P.E. seal.",
          reviewerAction: null
        },
        {
          id: "sw-2", category: "citation", status: "warn",
          title: "Outdated Statutory Citation Referenced in Narrative",
          citation: "15A NCAC 02H .1050 (Cited .1002)", confidence: "96.8%",
          desc: "Application narrative cites superseded 15A NCAC 02H .1002 design standards instead of current Minimum Design Criteria (MDC) under 15A NCAC 02H .1050–.1053.",
          docFile: "Project_Narrative_SWU101.docx · Page 3",
          excerpt: "Section 2.1 Regulatory Basis:\nThe wet pond forebay and vegetated shelf are designed in accordance with 15A NCAC 02H .1002 (2008).",
          ruleText: "Current NCDEQ Stormwater Minimum Design Criteria are codified in 15A NCAC 02H .1050 (General MDC) and .1053 (Wet Pond MDC).",
          remediation: "Update Project Narrative Section 2.1 to confirm compliance with current 15A NCAC 02H .1050 and .1053 MDC.",
          reviewerAction: null
        },
        {
          id: "sw-3", category: "technical", status: "fail",
          title: "Site-Plan vs. Form Impervious Area Discrepancy (1.40 Acres)",
          citation: "15A NCAC 02H .1042(3)", confidence: "97.4%",
          desc: "Structured Form SWU-101 lists 14.80 acres built-upon area (BUA), whereas Grading Plan Sheet C-04 totals 16.20 acres BUA across Lots 4–7.",
          docFile: "Form_SWU101.pdf (p. 2) vs. Sheet_C04_SitePlan.pdf",
          excerpt: "Form SWU-101 Field 4B: Total Proposed BUA = 14.80 acres\nSheet C-04 Impervious Table: Lot 4 (4.10) + Lot 5 (3.90) + Lot 6 (4.30) + Lot 7 (3.90) = 16.20 acres [DELTA: +1.40 ac]",
          ruleText: "15A NCAC 02H .1042(3): Application forms and engineering drawings must match on built-upon area to verify SCM sizing.",
          remediation: "Reconcile total proposed BUA between Form SWU-101 Field 4B and Sheet C-04, and confirm Basin B capacity covers 16.20 acres.",
          reviewerAction: null
        },
        {
          id: "sw-4", category: "administrative", status: "fail",
          title: "Application Processing Fee Receipt Not Attached ($505)",
          citation: "G.S. 143-215.3D(a)", confidence: "99.5%",
          desc: "No payment confirmation number or check copy detected for the required $505 High-Density State Stormwater permit fee.",
          docFile: "Intake_Checklist_Manifest.json",
          excerpt: "Fee Receipt Attachment: MISSING\nExpected Fee Schedule (High-Density SW): $505.00\nNCDEQ ePayment Ref: [EMPTY]",
          ruleText: "G.S. 143-215.3D(a): Application is administratively incomplete until full statutory processing fee is received.",
          remediation: "Submit $505.00 permit fee via NCDEQ ePayment portal and attach confirmation receipt.",
          reviewerAction: null
        },
        {
          id: "sw-5", category: "administrative", status: "pass",
          title: "Local Zoning & Deed Consistency Verified",
          citation: "15A NCAC 02H .1042(2)", confidence: "98.9%",
          desc: "Wake County zoning consistency letter (signed Dec 11, 2026) and recorded deed Book 19402 / Page 0811 match facility parcel PIN 1744-29-8812.",
          docFile: "WakeCounty_Zoning_Consistency.pdf · Page 1",
          excerpt: "Parcel PIN: 1744-29-8812 | Zoning: I-2 Heavy Industrial\nConsistency Determination: CONSISTENT\nSigned: M. Alvarez, Wake County Planning, 12/11/2026",
          ruleText: "15A NCAC 02H .1042(2): Property ownership and local zoning consistency documentation verified.",
          remediation: "No action required.",
          reviewerAction: null
        }
      ]
    },
    {
      id: "AQ-2026-09114",
      division: "DAQ — Air Quality",
      program: "Air Quality Construction & Operation",
      title: "Piedmont Advanced Composites Facility",
      applicant: "Triad AeroMaterials Corp.",
      county: "Guilford County, NC",
      submitted: "2026-12-20 09:45 EST",
      permitTypeMatch: "Alert: Potential Title V / Major Source Threshold (VOC PTE 42.6 tpy + HAPs) — Route to Senior DAQ Engineer",
      status: "Complex / Senior Review",
      statusTone: "warn",
      aiSummary: "Flagged for Complex Senior Review: VOC emissions near major-source modification threshold, Responsible Corporate Official signature missing on Form A3, AERMOD dispersion modeling missing, and handwritten stack-height edit on Appendix C requires verification.",
      checks: [
        {
          id: "aq-1", category: "administrative", status: "fail",
          title: "Unsigned Responsible Corporate Official Certification (Form A3)",
          citation: "15A NCAC 02Q .0304(j)", confidence: "99.4%",
          desc: "Form A3 Truth, Accuracy, and Completeness certification is signed by a plant consultant rather than an authorized Responsible Corporate Official.",
          docFile: "DAQ_Form_A3_Certification.pdf · Page 2",
          excerpt: "Signer Name: R. Patel | Title: Environmental Consultant (External)\nCorporate Officer Title Required: President, VP, or Plant Manager\nStatus: INVALID SIGNATORY",
          ruleText: "15A NCAC 02Q .0304(j): Applications must be signed by a Responsible Official as defined in 15A NCAC 02Q .0303.",
          remediation: "Provide Form A3 executed by an authorized corporate officer or plant manager meeting 15A NCAC 02Q .0303.",
          reviewerAction: null
        },
        {
          id: "aq-2", category: "technical", status: "fail",
          title: "AERMOD Air Dispersion Modeling Files Missing for Toxic Air Pollutants",
          citation: "15A NCAC 02D .1104", confidence: "97.9%",
          desc: "Styrene emission rate (18.4 lb/hr) exceeds NC Toxic Air Pollutant TPER threshold, requiring AERMOD dispersion modeling input/output files not present in package.",
          docFile: "Emissions_Inventory_Table3.xlsx · Tab TAPs",
          excerpt: "Pollutant: Styrene (CAS 100-42-5)\nProposed Uncontrolled Rate: 18.4 lb/hr | TPER Limit: 2.7 lb/hr\nModeling Appendix: NOT FOUND IN PACKAGE",
          ruleText: "15A NCAC 02D .1104 & 02Q .0711: Emissions exceeding TPER require dispersion modeling demonstrating compliance with Acceptable Ambient Levels (AAL).",
          remediation: "Submit complete AERMOD input/output files and AAL compliance demonstration for Styrene.",
          reviewerAction: null
        },
        {
          id: "aq-3", category: "technical", status: "warn",
          title: "Handwritten Stack Height Revision Detected on Appendix C",
          citation: "15A NCAC 02Q .0304(b)", confidence: "93.2%",
          desc: "OCR detected an uninitialed handwritten change altering Stack S-02 release height from 38 ft to 46 ft on scanned Appendix C.",
          docFile: "Appendix_C_Stack_Params_Scan.pdf · Page 4",
          excerpt: "Stack ID: S-02 (Curing Oven Exhaust)\nPrinted Height: [crossed out: 38 ft] -> Handwritten: 46 ft (uninitialed)\nForm B1 Still Lists: 38 ft",
          ruleText: "15A NCAC 02Q .0304(b): Stack parameters must be consistent across forms and modeling inputs.",
          remediation: "Confirm final Stack S-02 height (38 ft vs. 46 ft) and submit clean, reconciled Form B1 and Appendix C.",
          reviewerAction: null
        },
        {
          id: "aq-4", category: "citation", status: "pass",
          title: "NSPS & NESHAP Subpart Applicability Citations Validated",
          citation: "40 CFR 63 Subpart WWWW / 15A NCAC 02D .1111", confidence: "98.2%",
          desc: "Reinforced plastic composites NESHAP Subpart WWWW and 15A NCAC 02D .1111 citations are current and applicable.",
          docFile: "Regulatory_Applicability_Memo.pdf · Page 6",
          excerpt: "Applicable Federal Standard: 40 CFR Part 63, Subpart WWWW\nNC Incorporation by Reference: 15A NCAC 02D .1111 — VERIFIED CURRENT",
          ruleText: "15A NCAC 02D .1111 incorporates federal NESHAP standards by reference.",
          remediation: "No action required.",
          reviewerAction: null
        }
      ]
    },
    {
      id: "ES-2026-07305",
      division: "DEMLR — Land Quality",
      program: "Erosion & Sedimentation Control",
      title: "Blue Ridge Solar Farm West (28.5 ac)",
      applicant: "Appalachian Clean Energy Partners",
      county: "Buncombe County, NC",
      submitted: "2026-12-21 11:08 EST",
      permitTypeMatch: "Verified: E&SC Plan Approval (> 1 acre disturbed, Trout Waters buffer)",
      status: "Complete / Routine",
      statusTone: "pass",
      aiSummary: "All 4 administrative, technical, and 15A NCAC citation checks passed with >= 97% confidence. Ready for reviewer sign-off and automatic routing to standard DEMLR Asheville Regional Office review queue.",
      checks: [
        {
          id: "es-1", category: "administrative", status: "pass",
          title: "Financial Responsibility / Ownership Form (FRO-101) Executed",
          citation: "15A NCAC 04B .0118", confidence: "99.3%",
          desc: "Notarized FRO-101 signed by Managing Member with matching Secretary of State registered agent details.",
          docFile: "FRO_101_Notarized.pdf · Page 2",
          excerpt: "Financially Responsible Party: Appalachian Clean Energy Partners LLC\nNotary Seal: Buncombe County, NC · Expires 08/14/2029\nFee Paid: $2,850.00 (28.5 ac @ $100/ac)",
          ruleText: "15A NCAC 04B .0118: Completed FRO form and $100/acre fee required for plan completeness.",
          remediation: "No action required.",
          reviewerAction: null
        },
        {
          id: "es-2", category: "technical", status: "pass",
          title: "25-Foot Undisturbed Trout Waters Buffer Verified on Grading Sheets",
          citation: "G.S. 113A-57(1) / 15A NCAC 04B .0125", confidence: "97.6%",
          desc: "Grading sheets C-02 through C-05 maintain a minimum 25-foot vegetated buffer along Reems Creek (Class C-Tr waters).",
          docFile: "Sheet_C03_TroutBuffer.pdf",
          excerpt: "Receiving Water: Reems Creek (Class C-Tr Trout Waters)\nMinimum Buffer Shown: 28.4 ft (Exceeds 25 ft statutory minimum)",
          ruleText: "G.S. 113A-57(1): Minimum 25-foot undisturbed buffer required along designated trout waters.",
          remediation: "No action required.",
          reviewerAction: null
        },
        {
          id: "es-3", category: "technical", status: "pass",
          title: "Sediment Basin Skimmer & 25-Year Storm Calculations Sealed by NC P.E.",
          citation: "15A NCAC 04B .0124", confidence: "98.8%",
          desc: "NC P.E. seal (#039112) verified on sediment basin design and Faircloth skimmer sizing sheets.",
          docFile: "ESC_Hydrology_Sealed.pdf · Page 9",
          excerpt: "NC P.E. Seal #039112 DETECTED · Signed & Dated 12/18/2026\nDesign Storm: 25-Year Peak Runoff (Trout Waters Standard)",
          ruleText: "15A NCAC 04B .0124: Design calculations for trout water basins must meet 25-year storm criteria.",
          remediation: "No action required.",
          reviewerAction: null
        },
        {
          id: "es-4", category: "citation", status: "pass",
          title: "All 15A NCAC 04B Citations Verified Current",
          citation: "15A NCAC 04B .0105–.0125", confidence: "99.0%",
          desc: "All 11 statutory and administrative code references match current NC Office of Administrative Hearings text.",
          docFile: "ESC_Narrative_Specs.pdf",
          excerpt: "Citations Checked: 11 | Current: 11 | Outdated: 0",
          ruleText: "Automated cross-check against NCDEQ 15A NCAC Title 15A rule registry.",
          remediation: "No action required.",
          reviewerAction: null
        }
      ]
    }
  ];

  var RULES = [
    { id: "R-SW-01", program: "Stormwater (DEMLR)", citation: "15A NCAC 02H .1050(13)", desc: "Verify valid NC P.E. seal, signature, and date on all SCM calculations & plans", severity: "Mandatory", enabled: true },
    { id: "R-SW-02", program: "Stormwater (DEMLR)", citation: "15A NCAC 02H .1042(3)", desc: "Cross-check Built-Upon Area (BUA) totals between Form SWU-101 and Grading Plans", severity: "Mandatory", enabled: true },
    { id: "R-SW-03", program: "Stormwater (DEMLR)", citation: "15A NCAC 02H .1050", desc: "Flag superseded .1002 citations and recommend current MDC references", severity: "Advisory", enabled: true },
    { id: "R-AQ-01", program: "Air Quality (DAQ)", citation: "15A NCAC 02Q .0304(j)", desc: "Confirm Form A3 signed by Responsible Corporate Official (reject external consultants)", severity: "Mandatory", enabled: true },
    { id: "R-AQ-02", program: "Air Quality (DAQ)", citation: "15A NCAC 02D .1104", desc: "Require AERMOD dispersion files when TAP emissions exceed TPER thresholds", severity: "Mandatory", enabled: true },
    { id: "R-ES-01", program: "Erosion & Sed. (DEMLR)", citation: "G.S. 113A-57(1)", desc: "Verify >= 25-foot undisturbed buffer for projects adjacent to Trout Waters (Tr)", severity: "Mandatory", enabled: true }
  ];

  var APPLICANT_PROGRAMS = {
    stormwater: {
      project: "Neuse River Logistics Park — Phase II",
      verify: "Confirmed: High-Density State Stormwater (SWU-101)",
      items: [
        { id: "a1", title: "Local Zoning Consistency Letter & Recorded Deed", citation: "15A NCAC 02H .1042(2)", done: true, fixLabel: "Verified" },
        { id: "a2", title: "NC P.E. Wet Seal & Signature on Basin B Calculations", citation: "15A NCAC 02H .1050(13)", done: false, fixLabel: "Attach Sealed PDF" },
        { id: "a3", title: "Reconcile BUA Acreage (14.80 ac Form vs. 16.20 ac Sheet C-04)", citation: "15A NCAC 02H .1042(3)", done: false, fixLabel: "Sync Form to 16.20 ac" },
        { id: "a4", title: "Update Outdated 15A NCAC 02H .1002 Reference to .1050 MDC", citation: "15A NCAC 02H .1050", done: false, fixLabel: "Auto-Update Citation" },
        { id: "a5", title: "Attach $505.00 High-Density Processing Fee Receipt", citation: "G.S. 143-215.3D(a)", done: true, fixLabel: "Verified" }
      ]
    },
    air: {
      project: "Piedmont Advanced Composites Facility",
      verify: "Alert: VOC PTE 42.6 tpy — Pre-screened for Senior DAQ Review",
      items: [
        { id: "b1", title: "Form A3 Signed by Responsible Corporate Official", citation: "15A NCAC 02Q .0304(j)", done: false, fixLabel: "Upload Officer Signature" },
        { id: "b2", title: "AERMOD Air Dispersion Modeling Files (Styrene > TPER)", citation: "15A NCAC 02D .1104", done: false, fixLabel: "Attach AERMOD Bundle" },
        { id: "b3", title: "Reconcile Stack S-02 Height (38 ft vs. Handwritten 46 ft)", citation: "15A NCAC 02Q .0304(b)", done: false, fixLabel: "Confirm 46 ft on Form B1" },
        { id: "b4", title: "NESHAP Subpart WWWW Applicability Summary", citation: "15A NCAC 02D .1111", done: true, fixLabel: "Verified" }
      ]
    },
    erosion: {
      project: "Blue Ridge Solar Farm West (28.5 ac)",
      verify: "Confirmed: E&SC Plan Approval (Trout Waters Buffer)",
      items: [
        { id: "c1", title: "Notarized Financial Responsibility Form (FRO-101)", citation: "15A NCAC 04B .0118", done: true, fixLabel: "Verified" },
        { id: "c2", title: "25-ft Undisturbed Trout Waters Buffer on Grading Sheets", citation: "G.S. 113A-57(1)", done: true, fixLabel: "Verified" },
        { id: "c3", title: "NC P.E. Sealed 25-Year Storm Basin Calculations", citation: "15A NCAC 04B .0124", done: true, fixLabel: "Verified" }
      ]
    }
  };

  var selectedAppId = APPLICATIONS[0].id;
  var selectedCheckId = APPLICATIONS[0].checks[0].id;
  var activeFilter = "all";
  var overrideCount = 0;
  var currentApplicantProgram = "stormwater";
  var auditEvents = [
    { ts: "12:18:04 EST", msg: "AI ingestion completed for SW-2026-04182 (5 checks, 0 PII leaked)" },
    { ts: "12:19:11 EST", msg: "AI flagged AQ-2026-09114 as Complex / Senior Review (TPER trigger)" },
    { ts: "12:20:02 EST", msg: "AI verified ES-2026-07305 Complete / Routine (awaiting staff sign-off)" }
  ];

  var srStatus = document.getElementById("sr-status");
  function announce(text) {
    srStatus.textContent = "";
    requestAnimationFrame(function () { srStatus.textContent = text; });
  }

  function addAudit(msg) {
    var ts = new Date().toTimeString().slice(0, 8) + " EST";
    auditEvents.unshift({ ts: ts, msg: msg });
    renderAudit();
  }

  function renderAudit() {
    document.getElementById("audit-count").textContent = auditEvents.length + " events";
    var ul = document.getElementById("audit-log-list");
    ul.innerHTML = auditEvents.slice(0, 8).map(function (e) {
      return '<li class="audit-entry"><span class="audit-ts">' + e.ts + '</span><span>' + e.msg + '</span></li>';
    }).join("");
  }

  function getSelectedApp() {
    return APPLICATIONS.find(function (a) { return a.id === selectedAppId; }) || APPLICATIONS[0];
  }

  function badgeHtml(status, override) {
    if (override === "overridden") return '<span class="badge badge-pass">Staff Overridden · Pass</span>';
    if (override === "confirmed") return '<span class="badge badge-fail">Confirmed Deficiency</span>';
    if (override === "escalated") return '<span class="badge badge-warn">Escalated · Senior</span>';
    if (status === "fail") return '<span class="badge badge-fail">Deficient</span>';
    if (status === "warn") return '<span class="badge badge-warn">Review Warning</span>';
    return '<span class="badge badge-pass">Complete</span>';
  }

  function renderAppList() {
    var el = document.getElementById("staff-app-list");
    el.innerHTML = APPLICATIONS.map(function (app) {
      var toneClass = app.statusTone === "fail" ? "badge-fail" : app.statusTone === "warn" ? "badge-warn" : "badge-pass";
      var isSel = app.id === selectedAppId;
      return '<button type="button" class="app-card ' + (isSel ? "selected" : "") + '" role="option" aria-selected="' + isSel + '" data-app-id="' + app.id + '">' +
        '<div class="app-card-top"><span class="app-id">' + app.id + '</span><span class="badge ' + toneClass + '">' + app.status + '</span></div>' +
        '<div class="app-name">' + app.title + '</div>' +
        '<div class="app-meta">' + app.division + ' · ' + app.county + '</div></button>';
    }).join("");
    el.querySelectorAll(".app-card").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedAppId = btn.dataset.appId;
        var app = getSelectedApp();
        selectedCheckId = app.checks[0].id;
        activeFilter = "all";
        updateFilterButtons();
        renderAllStaff();
        announce("Loaded permit application " + app.id + ": " + app.title);
      });
    });
  }

  function renderBanner() {
    var app = getSelectedApp();
    var toneClass = app.statusTone === "fail" ? "badge-fail" : app.statusTone === "warn" ? "badge-warn" : "badge-pass";
    document.getElementById("app-banner").innerHTML =
      '<div class="banner-top"><div><span class="mono-tag">' + app.id + ' · ' + app.division + '</span><h2 class="banner-title">' + app.title + '</h2></div><span class="badge ' + toneClass + '">' + app.status + '</span></div>' +
      '<div class="banner-meta-row"><span><strong>Applicant:</strong> ' + app.applicant + '</span><span><strong>County:</strong> ' + app.county + '</span><span><strong>Submitted:</strong> <span class="mono">' + app.submitted + '</span></span></div>' +
      '<div class="banner-summary"><strong>Permit-Type Check:</strong> ' + app.permitTypeMatch + '<br/><strong>AI Intake Summary:</strong> ' + app.aiSummary + '</div>';
  }

  function renderChecklist() {
    var app = getSelectedApp();
    var filtered = app.checks.filter(function (c) {
      if (activeFilter === "all") return true;
      if (activeFilter === "deficiency") return (c.status === "fail" || c.status === "warn") && c.reviewerAction !== "overridden";
      return c.category === activeFilter;
    });
    var wrap = document.getElementById("checklist-container");
    if (!filtered.length) {
      wrap.innerHTML = '<div class="check-item"><p class="check-desc">No items match this filter for ' + app.id + '.</p></div>';
      return;
    }
    wrap.innerHTML = filtered.map(function (c) {
      var isAct = c.id === selectedCheckId;
      return '<article class="check-item ' + (isAct ? "active-check" : "") + '">' +
        '<div class="check-head"><div class="check-badges">' + badgeHtml(c.status, c.reviewerAction) + '<span class="badge badge-neutral">' + c.category.toUpperCase() + '</span><span class="rule-chip">' + c.citation + '</span></div><span class="conf-chip">AI Conf: ' + c.confidence + '</span></div>' +
        '<h3 class="check-title">' + c.title + '</h3><p class="check-desc">' + c.desc + '</p>' +
        '<div class="check-actions"><button type="button" class="btn-xs btn-xs-pine" data-inspect-id="' + c.id + '">Inspect Source Excerpt</button><span class="conf-chip">' + c.docFile + '</span></div></article>';
    }).join("");
    wrap.querySelectorAll("[data-inspect-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedCheckId = btn.dataset.inspectId;
        renderChecklist();
        renderEvidence();
        announce("Updated source evidence viewer");
      });
    });
  }

  function renderEvidence() {
    var app = getSelectedApp();
    var check = app.checks.find(function (c) { return c.id === selectedCheckId; }) || app.checks[0];
    document.getElementById("evidence-doc-tag").textContent = check.citation;
    var body = document.getElementById("evidence-body");
    var excerptHtml = check.excerpt.replace(/\n/g, "<br/>");
    body.innerHTML =
      '<div>' + badgeHtml(check.status, check.reviewerAction) + '<h3 class="check-title" style="margin-top:6px;">' + check.title + '</h3></div>' +
      '<div class="doc-excerpt" aria-label="Extracted source document excerpt"><div class="doc-excerpt-head">SOURCE: ' + check.docFile + '</div><div class="highlight-line">' + excerptHtml + '</div></div>' +
      '<div class="rule-box"><strong>Statutory / Rule Authority (' + check.citation + '):</strong><br/>' + check.ruleText + '</div>' +
      '<div class="rule-box"><strong>Recommended Remediation:</strong><br/>' + check.remediation + '</div>' +
      '<div class="override-box"><label for="reviewer-note">NCDEQ Reviewer Decision Note (Logged to Audit Trail)</label><input type="text" id="reviewer-note" class="note-input" placeholder="e.g., Confirmed missing seal; include in deficiency notice" value="' + (check.reviewerNote || "") + '" />' +
      '<div class="override-btns"><button type="button" class="btn-primary" id="btn-confirm-finding">Confirm Finding</button><button type="button" class="btn-secondary" id="btn-override-pass">Override &amp; Pass</button><button type="button" class="btn-secondary" id="btn-escalate-senior">Escalate</button></div></div>';

    function applyAction(action, label) {
      var note = document.getElementById("reviewer-note").value.trim() || label;
      check.reviewerAction = action;
      check.reviewerNote = note;
      if (action === "overridden") {
        overrideCount += 1;
        document.getElementById("kpi-overrides").textContent = String(overrideCount);
      }
      addAudit(app.id + " [" + check.citation + "]: Reviewer marked \"" + label + "\" — " + note);
      renderChecklist();
      renderEvidence();
      announce("Recorded reviewer decision: " + label);
    }
    document.getElementById("btn-confirm-finding").addEventListener("click", function () { applyAction("confirmed", "Confirmed Deficiency"); });
    document.getElementById("btn-override-pass").addEventListener("click", function () { applyAction("overridden", "Overridden as Complete"); });
    document.getElementById("btn-escalate-senior").addEventListener("click", function () { applyAction("escalated", "Escalated to Senior Reviewer"); });
  }

  function updateFilterButtons() {
    document.querySelectorAll(".filter-pill").forEach(function (p) {
      p.classList.toggle("active", p.dataset.filter === activeFilter);
    });
  }

  function renderAllStaff() {
    renderAppList();
    renderBanner();
    renderChecklist();
    renderEvidence();
  }

  document.querySelectorAll(".filter-pill").forEach(function (pill) {
    pill.addEventListener("click", function () {
      activeFilter = pill.dataset.filter;
      updateFilterButtons();
      renderChecklist();
    });
  });

  document.getElementById("btn-deficiency-letter").addEventListener("click", function () {
    var app = getSelectedApp();
    var activeDefs = app.checks.filter(function (c) { return (c.status === 'fail' || c.status === 'warn') && c.reviewerAction !== 'overridden'; });
    var lines = [
      "NORTH CAROLINA DEPARTMENT OF ENVIRONMENTAL QUALITY (NCDEQ)",
      app.division,
      "Date: December 22, 2026",
      "",
      "NOTICE OF INCOMPLETE PERMIT APPLICATION",
      "Application ID: " + app.id,
      "Project: " + app.title + " (" + app.county + ")",
      "Applicant: " + app.applicant,
      ""
    ];
    if (activeDefs.length === 0) {
      lines.push("All completeness checks are currently satisfied or overridden by NCDEQ staff. No deficiency letter is required — this application is ready for standard technical routing.");
    } else {
      lines.push("Dear Applicant,");
      lines.push("");
      lines.push("NCDEQ has completed an initial completeness review of the above-referenced permit application. Before technical review can proceed, please address the following " + activeDefs.length + " item(s):");
      lines.push("");
      activeDefs.forEach(function (d, idx) {
        lines.push((idx + 1) + ". " + d.title + " [" + d.citation + "]");
        lines.push("   Finding: " + d.desc);
        lines.push("   Required Action: " + d.remediation);
        lines.push("");
      });
      lines.push("Please upload revised materials via the NCDEQ Permit Portal referencing Application ID " + app.id + ".");
      lines.push("");
      lines.push("Sincerely,");
      lines.push("NCDEQ Permitting Review Staff (Human-Verified Review)");
    }
    document.getElementById("letter-textarea").value = lines.join("\n");
    document.getElementById("letter-modal").classList.remove("hidden");
    announce("Opened draft deficiency letter dialog");
  });

  document.getElementById("btn-copy-letter").addEventListener("click", function () {
    var txt = document.getElementById("letter-textarea").value;
    if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(function () {});
    addAudit("Copied staff-reviewed deficiency letter for " + selectedAppId);
    announce("Copied deficiency letter to clipboard");
  });

  document.getElementById("btn-download-letter").addEventListener("click", function () {
    var txt = document.getElementById("letter-textarea").value;
    var blob = new Blob([txt], { type: "text/plain" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "NCDEQ-Deficiency-Notice-" + selectedAppId + ".txt";
    a.click();
    addAudit("Exported & logged deficiency notice for " + selectedAppId);
    document.getElementById("letter-modal").classList.add("hidden");
    announce("Downloaded deficiency notice and logged action");
  });

  document.getElementById("btn-route-approve").addEventListener("click", function () {
    var app = getSelectedApp();
    app.status = "Routed · Staff Approved";
    app.statusTone = "pass";
    addAudit(app.id + " approved by reviewer and routed to " + app.division + " queue");
    renderAppList();
    renderBanner();
    announce("Approved and routed " + app.id);
  });

  function renderApplicant() {
    var prog = APPLICANT_PROGRAMS[currentApplicantProgram];
    document.getElementById("applicant-project-name").textContent = prog.project;
    document.getElementById("applicant-permit-verify").textContent = prog.verify;
    var doneCount = prog.items.filter(function (i) { return i.done; }).length;
    var pct = Math.round((doneCount / prog.items.length) * 100);
    document.getElementById("applicant-score").textContent = pct + "%";
    document.getElementById("applicant-progress-fill").style.width = pct + "%";
    document.getElementById("applicant-progressbar").setAttribute("aria-valuenow", String(pct));
    var container = document.getElementById("applicant-checks");
    container.innerHTML = prog.items.map(function (item) {
      return '<div class="app-check-row"><div><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px;"><span class="badge ' + (item.done ? "badge-pass" : "badge-fail") + '">' + (item.done ? "Ready" : "Missing / Action Needed") + '</span><span class="rule-chip">' + item.citation + '</span></div><strong>' + item.title + '</strong></div><button type="button" class="' + (item.done ? "btn-secondary" : "btn-primary") + '" data-fix-id="' + item.id + '">' + (item.done ? "Verified ✓" : item.fixLabel) + '</button></div>';
    }).join("");
    container.querySelectorAll("[data-fix-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = prog.items.find(function (i) { return i.id === btn.dataset.fixId; });
        if (target && !target.done) {
          target.done = true;
          renderApplicant();
          announce("Resolved pre-submission item: " + target.title);
        }
      });
    });
  }

  document.getElementById("applicant-program").addEventListener("change", function (e) {
    currentApplicantProgram = e.target.value;
    renderApplicant();
  });

  document.getElementById("btn-applicant-submit").addEventListener("click", function () {
    var prog = APPLICANT_PROGRAMS[currentApplicantProgram];
    var remaining = prog.items.filter(function (i) { return !i.done; }).length;
    if (remaining > 0) {
      announce("Warning: " + remaining + " completeness items still need attention before submitting.");
      addAudit("Applicant pre-check flagged " + remaining + " unresolved items for " + prog.project);
    } else {
      announce("Validated package for " + prog.project + " queued for NCDEQ intake.");
      addAudit("Applicant submitted 100% pre-validated package: " + prog.project);
    }
  });

  function renderRules() {
    var tbody = document.getElementById("rules-tbody");
    tbody.innerHTML = RULES.map(function (r) {
      return '<tr><td class="mono">' + r.id + '</td><td>' + r.program + '</td><td><span class="rule-chip">' + r.citation + '</span></td><td>' + r.desc + '</td><td><span class="badge ' + (r.severity === "Mandatory" ? "badge-fail" : "badge-warn") + '">' + r.severity + '</span></td><td><button type="button" class="btn-xs ' + (r.enabled ? "btn-xs-pine" : "") + '" data-rule-id="' + r.id + '">' + (r.enabled ? "Active (v2.4)" : "Staged Off") + '</button></td></tr>';
    }).join("");
    tbody.querySelectorAll("[data-rule-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var rule = RULES.find(function (r) { return r.id === btn.dataset.ruleId; });
        if (rule) {
          rule.enabled = !rule.enabled;
          addAudit("Rule Studio: " + rule.id + " (" + rule.citation + ") set to " + (rule.enabled ? "Active" : "Staged Off") + " (pending SME publish)");
          renderRules();
        }
      });
    });
  }

  document.querySelectorAll(".mode-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mode = btn.dataset.mode;
      document.querySelectorAll(".mode-btn").forEach(function (b) {
        var isAct = b.dataset.mode === mode;
        b.classList.toggle("active", isAct);
        b.setAttribute("aria-pressed", String(isAct));
      });
      document.getElementById("view-staff").classList.toggle("hidden", mode !== "staff");
      document.getElementById("view-applicant").classList.toggle("hidden", mode !== "applicant");
      document.getElementById("view-rules").classList.toggle("hidden", mode !== "rules");
      announce("Switched workspace view to " + btn.textContent.trim());
    });
  });

  document.getElementById("open-privacy-modal").addEventListener("click", function () {
    document.getElementById("privacy-modal").classList.remove("hidden");
  });
  document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.getElementById(btn.dataset.closeModal).classList.add("hidden");
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.getElementById("letter-modal").classList.add("hidden");
      document.getElementById("privacy-modal").classList.add("hidden");
    }
  });

  renderAllStaff();
  renderAudit();
  renderApplicant();
  renderRules();
})();