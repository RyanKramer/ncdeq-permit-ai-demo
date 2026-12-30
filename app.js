(() => {
  "use strict";

  const INITIAL_RULES = [
    { id: "SW-01", program: "Stormwater", citation: "15A NCAC 02H .1042(1)", requirement: "Signed & notarized SWU-101 Financial Responsibility / Ownership form", severity: "fail", active: true },
    { id: "SW-02", program: "Stormwater", citation: "15A NCAC 02H .1042(2)", requirement: "NC PE seal & signature on Stormwater Management Calculations & Site Plans", severity: "fail", active: true },
    { id: "SW-03", program: "Stormwater", citation: "15A NCAC 02H .1050(10)", requirement: "Recorded Operation & Maintenance (O&M) Agreement draft for SCMs", severity: "warn", active: true },
    { id: "AQ-01", program: "Air Quality", citation: "15A NCAC 02Q .0304(j)", requirement: "Responsible Official signature on Form A1 & Zoning Consistency Determination", severity: "fail", active: true },
    { id: "AQ-02", program: "Air Quality", citation: "15A NCAC 02D .1104", requirement: "AERMOD dispersion modeling for Toxic Air Pollutants exceeding TPER", severity: "fail", active: true },
    { id: "AQ-03", program: "Air Quality", citation: "15A NCAC 02Q .0304(b)", requirement: "Stack parameter consistency across Form B1 and Appendix C", severity: "warn", active: true },
    { id: "ESC-01", program: "Erosion & Sedimentation", citation: "15A NCAC 04B .0118", requirement: "Signed Financial Responsibility / Ownership (FRO) Form with deed reference", severity: "fail", active: true },
    { id: "ESC-02", program: "Erosion & Sedimentation", citation: "15A NCAC 04B .0124", requirement: "Sediment basin design calculations for 10-year / 25-year storm events", severity: "fail", active: true },
    { id: "ESC-03", program: "Erosion & Sedimentation", citation: "15A NCAC 04B .0107", requirement: "25-ft trout buffer / HQW zone delineation on grading plan sheets", severity: "warn", active: true },
    { id: "NP-01", program: "Wastewater / NPDES", citation: "15A NCAC 02H .0105(c)", requirement: "EPA Form 2A / 2C effluent characterization & certified lab QA/QC", severity: "fail", active: true },
    { id: "NP-02", program: "Wastewater / NPDES", citation: "15A NCAC 02H .0105(a)", requirement: "Municipal / Industrial Engineering Alternatives Analysis (EAA) stamped by PE", severity: "fail", active: true },
    { id: "NP-03", program: "Wastewater / NPDES", citation: "15A NCAC 02T .0105", requirement: "Nutrient management & residual solids disposal plan consistency", severity: "warn", active: true },
    { id: "UST-01", program: "UST", citation: "15A NCAC 02N .0903", requirement: "Secondary containment interstitial monitoring & spill bucket integrity cert", severity: "fail", active: true },
    { id: "UST-02", program: "UST", citation: "15A NCAC 02N .0904", requirement: "UST-6B Notice of Intent & Certified Installer license verification", severity: "warn", active: true },
    { id: "DAM-01", program: "Dam Safety", citation: "15A NCAC 02K .0201", requirement: "High-Hazard Emergency Action Plan (EAP) & inundation map update", severity: "fail", active: true },
    { id: "DAM-02", program: "Dam Safety", citation: "15A NCAC 02K .0205", requirement: "Geotechnical slope stability & spillway hydraulic routing stamped by NC PE", severity: "fail", active: true }
  ];

  const APPLICATIONS = [
    {
      id: "SWU-2026-0418",
      program: "Stormwater",
      division: "DEMLR",
      region: "Raleigh",
      county: "Wake County",
      title: "Neuse River Logistics Park — Phase II",
      applicant: "Piedmont Industrial Partners LLC",
      contact: "Elena Vance, PE (evance@piedmont-civil.example)",
      received: "2026-12-19",
      clockDays: "Day 4 of 90",
      reviewer: "M. Alvarez, PE",
      summary: "High-Density State Stormwater permit application covering 18.4 impervious acres with two wet detention basins and bioretention cells.",
      manualStatus: null,
      checks: [
        { id: "sw1-1", ruleId: "SW-01", category: "administrative", status: "fail", title: "SWU-101 Financial Responsibility Form Missing Notary Seal", citation: "15A NCAC 02H .1042(1)", confidence: "98.6%", desc: "Owner signature appears on page 3, but notary acknowledgment block and commission expiration date are blank.", docFile: "SWU-101_Application_Form.pdf · Page 3", excerpt: "Owner Signature: /s/ R. Holloway (Date: 12/14/2026)\nNotary Public Signature: [BLANK]\nMy Commission Expires: [BLANK]", ruleText: "15A NCAC 02H .1042(1): Financial responsibility and ownership form must be signed and notarized by the legally responsible party.", remediation: "Submit notarized Page 3 of Form SWU-101 with valid commission seal and expiration date.", reviewerAction: null },
        { id: "sw1-2", ruleId: "SW-02", category: "technical", status: "fail", title: "Bioretention Routing Calculations Missing NC PE Seal", citation: "15A NCAC 02H .1042(2)", confidence: "97.4%", desc: "Appendix B hydraulic calculations for SCM-02 carry 'DRAFT - NOT FOR CONSTRUCTION' watermark without NC PE seal.", docFile: "Appendix_B_Hydro_Calcs.pdf · Page 1", excerpt: "SCM-02 Bioretention Cell — 1-yr/24-hr Routing\nWatermark Detected: DRAFT - NOT FOR CONSTRUCTION\nPE Seal Block: EMPTY", ruleText: "15A NCAC 02H .1042(2): All engineering calculations and design plans must be sealed, signed, and dated by a North Carolina Professional Engineer.", remediation: "Replace Appendix B with final NC PE-sealed and signed hydraulic calculations.", reviewerAction: null },
        { id: "sw1-3", ruleId: "SW-03", category: "administrative", status: "warn", title: "Draft O&M Agreement References Outdated 2017 Rule Citation", citation: "15A NCAC 02H .1050(10)", confidence: "94.1%", desc: "O&M covenant cites repealed 15A NCAC 02H .1003(c) instead of current .1050(10) maintenance inspection schedule.", docFile: "Draft_OM_Agreement.pdf · Page 2", excerpt: "Section 4.1: Maintenance shall follow 15A NCAC 02H .1003(c)...\n[Flagged: Superseded citation]", ruleText: "15A NCAC 02H .1050(10): O&M agreements must reference current SCM inspection and annual certification rules.", remediation: "Update Section 4.1 citation to 15A NCAC 02H .1050(10) prior to deed recordation.", reviewerAction: null },
        { id: "sw1-4", ruleId: "SW-02", category: "citation", status: "pass", title: "Neuse Nutrient Offset Payment Receipt Verified", citation: "15A NCAC 02B .0711", confidence: "99.1%", desc: "Nitrogen offset calculation (4.22 lb/ac/yr) matches DMS mitigation bank receipt #DMS-2026-884.", docFile: "DMS_Offset_Receipt.pdf · Page 1", excerpt: "Mitigation Bank: Neuse 03020201 | Credits: 77.6 lb N\nStatus: VERIFIED PAID", ruleText: "15A NCAC 02B .0711: Projects exceeding 3.6 lb/ac/yr nitrogen export must document offset purchase.", remediation: "No action required.", reviewerAction: null }
      ]
    },
    {
      id: "AQ-2026-0192",
      program: "Air Quality",
      division: "DAQ",
      region: "Mooresville",
      county: "Iredell County",
      title: "Piedmont Composite Manufacturing Expansion",
      applicant: "Piedmont Advanced Composites Inc.",
      contact: "D. Patel, EHS Manager (dpatel@piedmontcomposites.example)",
      received: "2026-12-18",
      clockDays: "Day 5 of 90",
      reviewer: "K. Brooks",
      summary: "Synthetic Minor construction & operation permit modification adding two resin transfer molding lines and curing oven S-02.",
      manualStatus: null,
      checks: [
        { id: "aq1-1", ruleId: "AQ-01", category: "administrative", status: "fail", title: "Zoning Consistency Determination Missing Local Official Signature", citation: "15A NCAC 02Q .0304(j)", confidence: "98.8%", desc: "Iredell County zoning consistency letter is attached as an unsigned Word export without municipal seal or date.", docFile: "Zoning_Consistency_Form.pdf · Page 1", excerpt: "Local Zoning Official: [UNSIGNED]\nMunicipality/County: Iredell County Planning", ruleText: "15A NCAC 02Q .0304(j): Permit applications for new or expanded facilities require a signed local zoning consistency determination.", remediation: "Submit signed Zoning Consistency Determination from Iredell County Planning.", reviewerAction: null },
        { id: "aq1-2", ruleId: "AQ-02", category: "technical", status: "fail", title: "AERMOD Air Dispersion Modeling Files Missing for Styrene", citation: "15A NCAC 02D .1104", confidence: "97.9%", desc: "Styrene emission rate (18.4 lb/hr) exceeds NC Toxic Air Pollutant TPER threshold (2.7 lb/hr); AERMOD files absent.", docFile: "Emissions_Inventory_Table3.xlsx · Tab TAPs", excerpt: "Pollutant: Styrene (CAS 100-42-5)\nUncontrolled Rate: 18.4 lb/hr | TPER: 2.7 lb/hr\nAERMOD Appendix: NOT FOUND", ruleText: "15A NCAC 02D .1104 & 02Q .0711: Emissions exceeding TPER require dispersion modeling demonstrating AAL compliance.", remediation: "Upload complete AERMOD input/output files and AAL compliance table for Styrene.", reviewerAction: null },
        { id: "aq1-3", ruleId: "AQ-03", category: "technical", status: "warn", title: "Handwritten Stack Height Revision on Appendix C", citation: "15A NCAC 02Q .0304(b)", confidence: "93.2%", desc: "OCR detected uninitialed handwritten edit changing Stack S-02 height from 38 ft to 46 ft; Form B1 still lists 38 ft.", docFile: "Appendix_C_Stack_Params_Scan.pdf · Page 4", excerpt: "Stack S-02: [crossed out: 38 ft] -> 46 ft (uninitialed)\nForm B1 Lists: 38 ft", ruleText: "15A NCAC 02Q .0304(b): Stack parameters must be consistent across forms and dispersion inputs.", remediation: "Reconcile Stack S-02 release height across Form B1 and Appendix C.", reviewerAction: null },
        { id: "aq1-4", ruleId: "AQ-01", category: "citation", status: "pass", title: "Application Fee & Form A1 Corporate Officer Signature Verified", citation: "15A NCAC 02Q .0203", confidence: "99.4%", desc: "Fee receipt #DAQ-99104 ($400 modification fee) and VP Operations signature confirmed.", docFile: "Form_A1_Signed.pdf · Page 2", excerpt: "Responsible Official: T. Lindholm, VP Operations\nFee Paid: $400.00", ruleText: "15A NCAC 02Q .0203: Appropriate permit processing fee must accompany application.", remediation: "No action required.", reviewerAction: null }
      ]
    },
    {
      id: "ESC-2026-0884",
      program: "Erosion & Sedimentation",
      division: "DEMLR",
      region: "Winston-Salem",
      county: "Alamance County",
      title: "Haw River Solar Array Site Grading (42 Acres)",
      applicant: "Carolina SunGrid Energy LLC",
      contact: "M. Chen, PE (mchen@sungrid-eng.example)",
      received: "2026-12-20",
      clockDays: "Day 3 of 30",
      reviewer: "S. Whitaker",
      summary: "Erosion & Sedimentation Control plan for 42.6 disturbed acres including 4 skimmer sediment basins and perimeter silt fencing.",
      manualStatus: null,
      checks: [
        { id: "esc1-1", ruleId: "ESC-01", category: "administrative", status: "fail", title: "FRO Form Missing Recorded Deed Book & Page Reference", citation: "15A NCAC 04B .0118", confidence: "98.2%", desc: "Financial Responsibility / Ownership (FRO) form lists parcel PIN but omits Alamance County Deed Book/Page and landowner lease consent.", docFile: "FRO_Form_HawRiver.pdf · Page 1", excerpt: "Parcel PIN: 9842-11-4402\nDeed Book / Page: [LEFT BLANK]\nLandowner Consent Attachment: MISSING", ruleText: "15A NCAC 04B .0118: FRO form must include deed reference and written landowner authorization when applicant is lessee.", remediation: "Complete Deed Book/Page and attach signed landowner authorization letter.", reviewerAction: null },
        { id: "esc1-2", ruleId: "ESC-02", category: "technical", status: "fail", title: "Basin #3 Skimmer Sizing Uses 10-yr Storm Instead of HQW 25-yr", citation: "15A NCAC 04B .0124", confidence: "96.7%", desc: "Drainage area discharges to High Quality Waters tributary; Basin #3 emergency spillway was sized for 10-yr storm instead of required 25-yr storm.", docFile: "Basin_Sizing_Calcs.pdf · Page 9", excerpt: "Basin #3 Spillway Design Storm: 10-yr (4.8 in)\nReceiving Stream: Haw River HQW Buffer -> Requires 25-yr", ruleText: "15A NCAC 04B .0124: Sediment basins draining to High Quality Waters must safely pass the 25-year storm event.", remediation: "Revise Basin #3 spillway calculations to 25-year storm and update Sheet C-14.", reviewerAction: null },
        { id: "esc1-3", ruleId: "ESC-03", category: "technical", status: "pass", title: "25-ft Undisturbed Stream Buffer Delineated on Grading Sheets", citation: "15A NCAC 04B .0107", confidence: "97.5%", desc: "25-ft riparian buffer clearly hatched on Sheets C-04 through C-09 with orange tree-protection fencing callouts.", docFile: "Grading_Plan_Set.pdf · Sheet C-05", excerpt: "Callout Verified: 25' MIN UNDISTURBED BUFFER — NO GRADING", ruleText: "15A NCAC 04B .0107: Sufficient buffer zone must be retained along lakes and natural watercourses.", remediation: "No action required.", reviewerAction: null },
        { id: "esc1-4", ruleId: "ESC-01", category: "citation", status: "pass", title: "Plan Review Fee ($100/acre × 43 acres = $4,300) Confirmed", citation: "G.S. 113A-54.2", confidence: "99.3%", desc: "ePayment confirmation #DEMLR-44109 matches rounded disturbed acreage (42.6 -> 43 acres).", docFile: "Fee_Receipt_ESC.pdf · Page 1", excerpt: "Disturbed Acres: 42.6 (Billed: 43 ac) | Paid: $4,300.00", ruleText: "G.S. 113A-54.2: Plan review fee is $100 per disturbed acre or fraction thereof.", remediation: "No action required.", reviewerAction: null }
      ]
    },
    {
      id: "NPDES-2026-0309",
      program: "Wastewater / NPDES",
      division: "DWR",
      region: "Washington",
      county: "Beaufort County",
      title: "Tar-Pamlico Municipal WWTP Headworks Upgrade",
      applicant: "Town of Chocowinity Public Utilities",
      contact: "J. Holloway, Utilities Director (jholloway@chocowinity-util.example)",
      received: "2026-12-17",
      clockDays: "Day 6 of 180",
      reviewer: "R. Jenkins, PE",
      summary: "Major NPDES permit renewal & 0.85 MGD headworks/clarifier expansion discharging to Tar-Pamlico nutrient-sensitive waters.",
      manualStatus: null,
      checks: [
        { id: "np1-1", ruleId: "NP-01", category: "technical", status: "fail", title: "EPA Form 2A Effluent Metals Lab QA/QC Chain-of-Custody Missing", citation: "15A NCAC 02H .0105(c)", confidence: "97.8%", desc: "Form 2A Table C reports Copper and Zinc values, but NC-certified laboratory QA/QC report and chain-of-custody sheets are omitted.", docFile: "EPA_Form_2A_Renewal.pdf · Page 11", excerpt: "Total Recoverable Copper: 14.2 ug/L | Lab Cert #: [NOT ATTACHED]\nChain of Custody: MISSING", ruleText: "15A NCAC 02H .0105(c): Effluent sampling data must include NC DWR-certified laboratory documentation.", remediation: "Attach NC-certified lab analytical package and chain-of-custody sheets for Table C metals.", reviewerAction: null },
        { id: "np1-2", ruleId: "NP-02", category: "technical", status: "pass", title: "Engineering Alternatives Analysis (EAA) Stamped by NC PE", citation: "15A NCAC 02H .0105(a)", confidence: "99.0%", desc: "EAA evaluates regionalization, land application, and surface discharge options with valid NC PE seal (#041928).", docFile: "EAA_Headworks_Final.pdf · Page 2", excerpt: "NC PE Seal #041928 | Signed & Dated 12/15/2026", ruleText: "15A NCAC 02H .0105(a): Expanding discharges require a PE-sealed Engineering Alternatives Analysis.", remediation: "No action required.", reviewerAction: null },
        { id: "np1-3", ruleId: "NP-03", category: "administrative", status: "warn", title: "Tar-Pamlico Nutrient Association Allocation Letter Expires Dec 31", citation: "15A NCAC 02B .0732", confidence: "95.1%", desc: "Attached TPBA nutrient credit allocation letter covers 2026 cycle; 2027 renewal confirmation is pending.", docFile: "TPBA_Allocation_2026.pdf · Page 1", excerpt: "Allocation Term: Jan 1, 2026 – Dec 31, 2026 (Renewal Pending)", ruleText: "15A NCAC 02B .0732: Dischargers must maintain active nutrient allocation compliance.", remediation: "Upload 2027 TPBA allocation confirmation letter before draft permit public notice.", reviewerAction: null }
      ]
    },
    {
      id: "UST-2026-0512",
      program: "UST",
      division: "DWM",
      region: "Fayetteville",
      county: "Cumberland County",
      title: "I-85 Corridor Fleet Fueling Facility Replacement",
      applicant: "Sandhills Logistics Fleet Services",
      contact: "C. Ramirez (cramirez@sandhillsfleet.example)",
      received: "2026-12-21",
      clockDays: "Day 2 of 30",
      reviewer: "L. McAllister",
      summary: "Replacement of three 20,000-gallon double-walled fiberglass diesel/gasoline USTs with pressurized piping and interstitial monitoring.",
      manualStatus: null,
      checks: [
        { id: "ust1-1", ruleId: "UST-01", category: "technical", status: "fail", title: "Interstitial Monitoring Sensor Spec Sheet Missing for Piping Run #2", citation: "15A NCAC 02N .0903", confidence: "96.4%", desc: "Veeder-Root sump sensor specs provided for Tanks 1–3, but secondary-containment piping run #2 dispenser sump sensor is omitted.", docFile: "UST_Containment_Specs.pdf · Page 6", excerpt: "Dispenser Sump 2B Sensor Model: [BLANK]\nHydrostatic Test Cert: Pending", ruleText: "15A NCAC 02N .0903: All new UST systems must provide continuous interstitial monitoring across tanks and piping sumps.", remediation: "Provide sensor model specification and sump integrity test plan for Piping Run #2.", reviewerAction: null },
        { id: "ust1-2", ruleId: "UST-02", category: "administrative", status: "warn", title: "Certified UST Installer License Number Needs Renewal Check", citation: "15A NCAC 02N .0904", confidence: "92.8%", desc: "Form UST-6B lists installer license #NC-UST-2091 expiring 12/31/2026 ahead of planned Jan 2027 installation.", docFile: "Form_UST-6B_Intent.pdf · Page 2", excerpt: "Installer: Cape Fear Tank Co. | Lic #: NC-UST-2091 (Exp 12/31/2026)", ruleText: "15A NCAC 02N .0904: Installation must be performed by an actively certified installer.", remediation: "Confirm 2027 installer license renewal prior to pre-installation inspection.", reviewerAction: null },
        { id: "ust1-3", ruleId: "UST-01", category: "citation", status: "pass", title: "Financial Responsibility Insurance Endorsement Verified", citation: "15A NCAC 02O .0304", confidence: "99.2%", desc: "Commercial UST pollution liability endorsement ($1M per occurrence / $2M aggregate) active through Nov 2027.", docFile: "UST_FR_Endorsement.pdf · Page 1", excerpt: "Policy #ENV-88410 | Per Occurrence: $1,000,000 | Active", ruleText: "15A NCAC 02O .0304: Owners/operators must demonstrate financial responsibility for corrective action.", remediation: "No action required.", reviewerAction: null }
      ]
    },
    {
      id: "DAM-2026-0074",
      program: "Dam Safety",
      division: "DEMLR",
      region: "Asheville",
      county: "Henderson County",
      title: "Blue Ridge Reservoir Spillway Rehabilitation",
      applicant: "Henderson Water Conservancy District",
      contact: "A. Lindstrom, PE (alindstrom@hendersonwater.example)",
      received: "2026-12-16",
      clockDays: "Day 7 of 60",
      reviewer: "T. Galloway, PE",
      summary: "High-Hazard (Class C) earthen dam concrete auxiliary spillway armoring and toe-drain rehabilitation.",
      manualStatus: null,
      checks: [
        { id: "dam1-1", ruleId: "DAM-01", category: "administrative", status: "fail", title: "High-Hazard Emergency Action Plan (EAP) Inundation Map Outdated", citation: "15A NCAC 02K .0201", confidence: "98.1%", desc: "Submitted EAP references 2018 downstream parcel data and lacks Henderson County Emergency Management concurrence signature.", docFile: "BlueRidge_EAP_2018.pdf · Page 14", excerpt: "Inundation Study Date: April 2018\nCounty EM Concurrence: [NOT SIGNED]", ruleText: "15A NCAC 02K .0201: High-Hazard dam repair applications require a current EAP with updated downstream hazard mapping.", remediation: "Update EAP inundation map to current downstream development and obtain County EM signature.", reviewerAction: null },
        { id: "dam1-2", ruleId: "DAM-02", category: "technical", status: "pass", title: "Geotechnical Slope Stability & PMP Spillway Routing PE-Sealed", citation: "15A NCAC 02K .0205", confidence: "98.9%", desc: "Factor of safety (1.62 steady-state, 1.38 rapid drawdown) and 1/2 PMP routing sealed by NC PE #038714.", docFile: "Geotech_Spillway_Report.pdf · Page 1", excerpt: "NC PE Seal #038714 | Min FS Steady-State: 1.62 (Req >= 1.50)", ruleText: "15A NCAC 02K .0205: Geotechnical and hydrologic design must be sealed by an NC PE.", remediation: "No action required.", reviewerAction: null },
        { id: "dam1-3", ruleId: "DAM-02", category: "citation", status: "pass", title: "Construction Inspection Schedule & Quality Control Plan Included", citation: "15A NCAC 02K .0208", confidence: "97.6%", desc: "Compaction testing frequency and PE resident inspection milestones documented in Section 7.", docFile: "QC_Inspection_Plan.pdf · Page 4", excerpt: "Resident PE Inspection: Daily during concrete & filter placement", ruleText: "15A NCAC 02K .0208: Construction QC plan required prior to approval to repair.", remediation: "No action required.", reviewerAction: null }
      ]
    },
    {
      id: "SWU-2026-0445",
      program: "Stormwater",
      division: "DEMLR",
      region: "Wilmington",
      county: "New Hanover County",
      title: "Cape Fear Coastal Marina Stormwater Retrofit",
      applicant: "Wrightsville Harbor Properties LLC",
      contact: "B. Thornton, PE (bthornton@coastalcivil.example)",
      received: "2026-12-22",
      clockDays: "Day 1 of 90",
      reviewer: "E. Morales, PE",
      summary: "Coastal Stormwater permit modification replacing gravel parking with permeable interlocking concrete pavement and infiltration trenches.",
      manualStatus: null,
      checks: [
        { id: "sw2-1", ruleId: "SW-01", category: "administrative", status: "pass", title: "Notarized SWU-101 Ownership Form Verified", citation: "15A NCAC 02H .1042(1)", confidence: "99.3%", desc: "Owner signature, corporate title, and New Hanover County notary seal confirmed on Page 3.", docFile: "SWU-101_Marina.pdf · Page 3", excerpt: "Notary Seal: VERIFIED (Exp 08/2029)", ruleText: "15A NCAC 02H .1042(1): Notarized ownership certification required.", remediation: "No action required.", reviewerAction: null },
        { id: "sw2-2", ruleId: "SW-02", category: "technical", status: "pass", title: "Infiltration Trench & Seasonal High Water Table Calcs PE-Sealed", citation: "15A NCAC 02H .1042(2)", confidence: "98.7%", desc: "2-ft vertical separation to SHWT documented with soil boring logs and NC PE seal (#044110).", docFile: "Coastal_Infiltration_Calcs.pdf · Page 5", excerpt: "SHWT Depth: 4.8 ft | Trench Invert: 2.5 ft (2.3 ft sep >= 2.0 ft)", ruleText: "15A NCAC 02H .1042(2): PE-sealed coastal infiltration design required.", remediation: "No action required.", reviewerAction: null },
        { id: "sw2-3", ruleId: "SW-03", category: "administrative", status: "warn", title: "Permeable Pavement Vacuum-Sweeping Log Template Missing", citation: "15A NCAC 02H .1050(10)", confidence: "93.8%", desc: "O&M agreement lists quarterly sweeping but omits the required annual infiltration-rate verification checklist.", docFile: "Marina_OM_Draft.pdf · Page 4", excerpt: "Quarterly sweeping listed; Annual infiltration check: NOT FOUND", ruleText: "15A NCAC 02H .1050(10): O&M plan must include SCM-specific inspection checklist.", remediation: "Append DEMLR Permeable Pavement O&M inspection checklist to Exhibit B.", reviewerAction: null }
      ]
    },
    {
      id: "AQ-2026-0215",
      program: "Air Quality",
      division: "DAQ",
      region: "Mooresville",
      county: "Catawba County",
      title: "Catawba Valley Wood Pellets Boiler Modification",
      applicant: "Catawba Biomass Energy LLC",
      contact: "H. Okafor (hokafor@catawbabiomass.example)",
      received: "2026-12-21",
      clockDays: "Day 2 of 90",
      reviewer: "K. Brooks",
      summary: "Title V minor modification installing multicyclone and electrostatic precipitator upgrade on Biomass Boiler B-01.",
      manualStatus: null,
      checks: [
        { id: "aq2-1", ruleId: "AQ-01", category: "administrative", status: "pass", title: "Responsible Official Title V Certification & Zoning Letter Complete", citation: "15A NCAC 02Q .0304(j)", confidence: "99.5%", desc: "Signed Form A1, Title V compliance certification (Form E5), and Catawba County zoning letter verified.", docFile: "Form_A1_E5_Catawba.pdf · Page 1", excerpt: "Signed by Plant General Manager | Zoning: Industrial M-2 Confirmed", ruleText: "15A NCAC 02Q .0304(j) & .0520: Signed certification and zoning consistency required.", remediation: "No action required.", reviewerAction: null },
        { id: "aq2-2", ruleId: "AQ-02", category: "technical", status: "pass", title: "PM10 / PM2.5 & TAP Emissions Below TPER Thresholds", citation: "15A NCAC 02D .1104", confidence: "98.4%", desc: "Controlled particulate and formaldehyde emissions verified below 15A NCAC 02Q .0711 TPER limits.", docFile: "Boiler_B01_Emissions.xlsx · Tab Summary", excerpt: "Formaldehyde: 0.019 lb/hr (TPER: 0.04 lb/hr) — PASS", ruleText: "15A NCAC 02D .1104: Modeling exempt when controlled rates remain below TPER.", remediation: "No action required.", reviewerAction: null },
        { id: "aq2-3", ruleId: "AQ-03", category: "technical", status: "pass", title: "Stack B-01 Parameters Reconciled Across Form B1 & ESP Spec", citation: "15A NCAC 02Q .0304(b)", confidence: "98.9%", desc: "Stack height (85 ft), diameter (4.5 ft), and exit velocity match across all submitted forms.", docFile: "Form_B1_Boiler.pdf · Page 3", excerpt: "Stack B-01: 85 ft H × 4.5 ft D | Consistent across 3 documents", ruleText: "15A NCAC 02Q .0304(b): Stack parameters must be consistent.", remediation: "No action required.", reviewerAction: null }
      ]
    },
    {
      id: "NPDES-2026-0341",
      program: "Wastewater / NPDES",
      division: "DWR",
      region: "Winston-Salem",
      county: "Guilford County",
      title: "Triad Food Processing Pretreatment & Land Application",
      applicant: "Triad Heritage Foods Co.",
      contact: "P. Kowalski, PE (pkowalski@triadfoods-env.example)",
      received: "2026-12-20",
      clockDays: "Day 3 of 90",
      reviewer: "R. Jenkins, PE",
      summary: "Non-discharge spray irrigation & DAF pretreatment system modification handling 0.12 MGD process wastewater.",
      manualStatus: null,
      checks: [
        { id: "np2-1", ruleId: "NP-02", category: "technical", status: "pass", title: "PE-Sealed Process Flow & Hydraulic Loading Calculations Verified", citation: "15A NCAC 02T .0504", confidence: "98.6%", desc: "Water balance and 100-day winter storage lagoon calculations sealed by NC PE #039412.", docFile: "Water_Balance_2026.pdf · Page 3", excerpt: "Storage Capacity: 112 days (Min Req: 100 days) | NC PE Sealed", ruleText: "15A NCAC 02T .0504: Spray irrigation systems require PE-sealed hydraulic water balance.", remediation: "No action required.", reviewerAction: null },
        { id: "np2-2", ruleId: "NP-03", category: "technical", status: "warn", title: "Agronomic Nitrogen Uptake Table Uses 2021 Crop Yield Baseline", citation: "15A NCAC 02T .0105", confidence: "94.6%", desc: "Fescue/Bermuda nutrient management plan cites 2021 soil test; 15A NCAC 02T requires soil testing within 3 years.", docFile: "NMP_SprayFields.pdf · Page 7", excerpt: "NCDA&CS Soil Test Date: Oct 2021 (Exceeds 3-year currency window)", ruleText: "15A NCAC 02T .0105: Agronomic loading plans must rely on current soil test reports.", remediation: "Attach updated 2025/2026 NCDA&CS soil test results for Fields 1–4.", reviewerAction: null },
        { id: "np2-3", ruleId: "NP-01", category: "administrative", status: "pass", title: "Certified Operator Grade II Designation Form Signed", citation: "15A NCAC 02T .0105", confidence: "99.1%", desc: "Operator in Responsible Charge (ORC) #NC-SA-4182 signed acceptance block.", docFile: "ORC_Designation.pdf · Page 1", excerpt: "ORC Cert #NC-SA-4182 (Land Application) | Active & Signed", ruleText: "15A NCAC 02T .0105: Active ORC designation required for wastewater systems.", remediation: "No action required.", reviewerAction: null }
      ]
    }
  ];

  const APPLICANT_TEMPLATES = {
    stormwater: {
      programLabel: "Stormwater",
      division: "DEMLR",
      region: "Raleigh",
      project: "Neuse River Logistics Park — Phase II",
      county: "Wake County · Raleigh RO",
      verify: "Confirmed Permit Subtype: High-Density State Stormwater (SWU-101 · 15A NCAC 02H .1000)",
      docs: [
        { id: "d1", name: "Form SWU-101 Financial Responsibility & Ownership", file: "SWU-101_Notarized.pdf (4 pp)", citation: "15A NCAC 02H .1042(1)", initialIssue: "Missing notary acknowledgment & commission date on Page 3." },
        { id: "d2", name: "NC PE-Sealed Stormwater Calculations & Site Plans", file: "Hydro_Calcs_PE_Sealed.pdf (28 pp)", citation: "15A NCAC 02H .1042(2)", initialIssue: "Draft watermark detected; NC PE seal missing on cover sheet." },
        { id: "d3", name: "Draft Operation & Maintenance (O&M) Agreement", file: "SCM_OM_Agreement.pdf (6 pp)", citation: "15A NCAC 02H .1050(10)", initialIssue: "Outdated 2017 rule citation on Page 2." },
        { id: "d4", name: "Nutrient Offset Receipt & Application Fee", file: "DMS_Receipt_and_Fee.pdf (2 pp)", citation: "15A NCAC 02B .0711", initialIssue: null }
      ]
    },
    air: {
      programLabel: "Air Quality",
      division: "DAQ",
      region: "Mooresville",
      project: "Piedmont Composite Manufacturing Expansion",
      county: "Iredell County · Mooresville RO",
      verify: "Confirmed Permit Subtype: Synthetic Minor Construction & Operation (15A NCAC 02Q .0300)",
      docs: [
        { id: "d1", name: "Form A1 Facility Info & Responsible Official Signature", file: "Form_A1_Signed.pdf (5 pp)", citation: "15A NCAC 02Q .0304", initialIssue: null },
        { id: "d2", name: "Local Zoning Consistency Determination Letter", file: "Zoning_Consistency_Signed.pdf (2 pp)", citation: "15A NCAC 02Q .0304(j)", initialIssue: "Missing local planning official signature and date." },
        { id: "d3", name: "Toxic Air Pollutant Emissions & AERMOD Modeling", file: "AERMOD_Styrene_Package.zip (14 pp)", citation: "15A NCAC 02D .1104", initialIssue: "Styrene exceeds TPER (18.4 lb/hr); AERMOD output absent." },
        { id: "d4", name: "Form B1 & Appendix C Stack Parameters", file: "Stack_Params_Reconciled.pdf (6 pp)", citation: "15A NCAC 02Q .0304(b)", initialIssue: "Uninitialed handwritten stack height change (38 ft vs 46 ft)." }
      ]
    },
    erosion: {
      programLabel: "Erosion & Sedimentation",
      division: "DEMLR",
      region: "Winston-Salem",
      project: "Haw River Solar Array Site Grading",
      county: "Alamance County · Winston-Salem RO",
      verify: "Confirmed Permit Subtype: E&SC Plan Approval (> 1 Acre Disturbed · 15A NCAC 04B .0100)",
      docs: [
        { id: "d1", name: "Financial Responsibility / Ownership (FRO) Form", file: "FRO_Deed_Signed.pdf (3 pp)", citation: "15A NCAC 04B .0118", initialIssue: "Deed Book/Page blank and landowner lease consent missing." },
        { id: "d2", name: "Sediment Basin & Skimmer Hydraulic Calculations", file: "Basin_25yr_Calcs.pdf (16 pp)", citation: "15A NCAC 04B .0124", initialIssue: "Basin #3 sized for 10-yr storm instead of HQW 25-yr requirement." },
        { id: "d3", name: "Sealed Grading & Stream Buffer Plan Sheets", file: "ESC_Plan_Sheets_C01-C14.pdf (14 pp)", citation: "15A NCAC 04B .0107", initialIssue: null },
        { id: "d4", name: "DEMLR Plan Review Fee Receipt ($100/acre)", file: "DEMLR_Fee_Receipt.pdf (1 pp)", citation: "G.S. 113A-54.2", initialIssue: null }
      ]
    },
    npdes: {
      programLabel: "Wastewater / NPDES",
      division: "DWR",
      region: "Washington",
      project: "Tar-Pamlico Municipal WWTP Headworks Upgrade",
      county: "Beaufort County · Washington RO",
      verify: "Confirmed Permit Subtype: NPDES Major Municipal Renewal/Modification (15A NCAC 02H .0100)",
      docs: [
        { id: "d1", name: "EPA Form 2A & Certified Lab QA/QC Package", file: "EPA_Form_2A_Lab_QAQC.pdf (22 pp)", citation: "15A NCAC 02H .0105(c)", initialIssue: "Lab certification # and metals chain-of-custody missing." },
        { id: "d2", name: "PE-Sealed Engineering Alternatives Analysis (EAA)", file: "EAA_Final_PE.pdf (19 pp)", citation: "15A NCAC 02H .0105(a)", initialIssue: null },
        { id: "d3", name: "Tar-Pamlico Nutrient Allocation Confirmation", file: "TPBA_2027_Allocation.pdf (2 pp)", citation: "15A NCAC 02B .0732", initialIssue: "2026 allocation letter expires Dec 31; 2027 letter needed." }
      ]
    },
    ust: {
      programLabel: "UST",
      division: "DWM",
      region: "Fayetteville",
      project: "I-85 Corridor Fleet Fueling Facility Replacement",
      county: "Cumberland County · Fayetteville RO",
      verify: "Confirmed Permit Subtype: UST System Installation / Upgrade (15A NCAC 02N .0900)",
      docs: [
        { id: "d1", name: "Form UST-6B Notice of Intent & Installer License", file: "Form_UST-6B_2027.pdf (3 pp)", citation: "15A NCAC 02N .0904", initialIssue: "Installer license expires 12/31/2026 prior to install date." },
        { id: "d2", name: "Secondary Containment & Interstitial Sensor Specs", file: "Containment_Sensors_Full.pdf (11 pp)", citation: "15A NCAC 02N .0903", initialIssue: "Piping Run #2 dispenser sump sensor model omitted." },
        { id: "d3", name: "Financial Responsibility Pollution Liability Endorsement", file: "UST_FR_Endorsement.pdf (4 pp)", citation: "15A NCAC 02O .0304", initialIssue: null }
      ]
    },
    dam: {
      programLabel: "Dam Safety",
      division: "DEMLR",
      region: "Asheville",
      project: "Blue Ridge Reservoir Spillway Rehabilitation",
      county: "Henderson County · Asheville RO",
      verify: "Confirmed Permit Subtype: High-Hazard Dam Repair / Alteration (15A NCAC 02K .0200)",
      docs: [
        { id: "d1", name: "Emergency Action Plan (EAP) & Inundation Map", file: "BlueRidge_EAP_2026.pdf (34 pp)", citation: "15A NCAC 02K .0201", initialIssue: "2018 inundation map outdated; County EM signature missing." },
        { id: "d2", name: "PE-Sealed Geotechnical & PMP Spillway Routing", file: "Geotech_Spillway_PE.pdf (42 pp)", citation: "15A NCAC 02K .0205", initialIssue: null },
        { id: "d3", name: "Construction Quality Control & Inspection Plan", file: "Dam_QC_Plan.pdf (9 pp)", citation: "15A NCAC 02K .0208", initialIssue: null }
      ]
    }
  };

  const BENCHMARK_METRICS = [
    { program: "Stormwater", division: "DEMLR", baselineMin: 58, pilotMin: 6.4, recall: 98.8, overrideRate: 3.6 },
    { program: "Air Quality", division: "DAQ", baselineMin: 64, pilotMin: 7.1, recall: 97.9, overrideRate: 4.8 },
    { program: "Erosion & Sedimentation", division: "DEMLR", baselineMin: 46, pilotMin: 5.2, recall: 98.6, overrideRate: 3.2 },
    { program: "Wastewater / NPDES", division: "DWR", baselineMin: 62, pilotMin: 6.9, recall: 98.1, overrideRate: 4.5 },
    { program: "UST", division: "DWM", baselineMin: 39, pilotMin: 4.8, recall: 99.1, overrideRate: 2.9 },
    { program: "Dam Safety", division: "DEMLR", baselineMin: 55, pilotMin: 6.8, recall: 97.7, overrideRate: 5.4 }
  ];

  let rules = INITIAL_RULES.map(r => Object.assign({}, r));
  let apps = APPLICATIONS.map(a => Object.assign({}, a, { checks: a.checks.map(c => Object.assign({}, c)) }));
  let selectedAppId = apps[0].id;
  let selectedCheckId = apps[0].checks[0].id;
  let checkFilter = "all";
  let queueProgramFilter = "all";
  let queueRegionFilter = "all";
  let queueStatusFilter = "all";
  let queueSearch = "";
  let totalOverrides = 0;

  let auditLog = [
    { ts: "09:14:02", text: "NCID SSO login verified: M. Alvarez, PE (DEMLR)" },
    { ts: "09:14:19", text: "Ingested 9 sample packages across 6 NCDEQ programs" },
    { ts: "09:14:24", text: "15A NCAC Rule Engine v2.4 completed completeness triage" },
    { ts: "09:15:01", text: "Human-in-the-loop gate active (zero auto-routing)" }
  ];

  let wizardStep = 1;
  let applicantProgramKey = "stormwater";
  let applicantDocsState = [];
  let applicantRechecks = 0;
  let letterIncludedIds = new Set();

  const byId = (id) => document.getElementById(id);
  const announce = (msg) => { const el = byId("sr-status"); if (el) el.textContent = msg; };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function nowTime() { return new Date().toTimeString().slice(0, 8); }
  function addAudit(text) { auditLog.unshift({ ts: nowTime(), text }); renderAuditLog(); }
  function getRule(ruleId) { return rules.find(r => r.id === ruleId); }

  function effectiveCheckStatus(check, ruleSet) {
    const rs = ruleSet || rules;
    if (check.reviewerAction === "override") return "pass";
    const rule = rs.find(r => r.id === check.ruleId);
    if (rule && !rule.active) return "pass";
    if (check.status === "pass") return "pass";
    if (rule) return rule.severity;
    return check.status;
  }

  function computeAppStatus(app, ruleSet) {
    if (app.manualStatus === "approved") return { key: "ready", label: "Approved & Routed", badge: "badge-pass" };
    if (app.manualStatus === "deficiency_issued") return { key: "deficient", label: "Deficiency Issued", badge: "badge-fail" };
    let fails = 0, warns = 0;
    for (const c of app.checks) {
      const st = effectiveCheckStatus(c, ruleSet);
      if (st === "fail") fails++;
      else if (st === "warn") warns++;
    }
    if (fails > 0) return { key: "deficient", label: fails + " Blocker" + (fails > 1 ? "s" : ""), badge: "badge-fail" };
    if (warns > 0) return { key: "review", label: warns + " Warning" + (warns > 1 ? "s" : ""), badge: "badge-warn" };
    return { key: "ready", label: "Ready to Route", badge: "badge-pass" };
  }

  function getSelectedApp() { return apps.find(a => a.id === selectedAppId) || apps[0]; }

  function switchMode(mode) {
    document.querySelectorAll(".mode-btn").forEach(btn => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    ["staff", "applicant", "metrics", "rules"].forEach(m => {
      const view = byId("view-" + m);
      if (view) view.classList.toggle("hidden", m !== mode);
    });
    if (mode === "metrics") renderMetrics();
    if (mode === "rules") renderRules();
    if (mode === "applicant") renderApplicantWizard();
    announce("Switched to " + mode + " view");
  }

  function getFilteredApps() {
    return apps.filter(a => {
      if (queueProgramFilter !== "all" && a.program !== queueProgramFilter) return false;
      if (queueRegionFilter !== "all" && a.region !== queueRegionFilter) return false;
      const st = computeAppStatus(a).key;
      if (queueStatusFilter !== "all" && st !== queueStatusFilter) return false;
      if (queueSearch.trim()) {
        const q = queueSearch.trim().toLowerCase();
        const hay = (a.id + " " + a.title + " " + a.program + " " + a.county + " " + a.region + " " + a.applicant).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderQueue() {
    const filtered = getFilteredApps();
    byId("kpi-queue").textContent = apps.length + " Applications";
    byId("queue-count-tag").textContent = filtered.length + " OF " + apps.length;
    const list = byId("staff-app-list");

    if (filtered.length === 0) {
      list.innerHTML = '<div style="padding:14px;color:var(--slate-500);font-size:12.5px;">No applications match the active filters.</div>';
      return;
    }

    if (!filtered.some(a => a.id === selectedAppId)) {
      selectedAppId = filtered[0].id;
      selectedCheckId = filtered[0].checks[0] ? filtered[0].checks[0].id : null;
    }

    list.innerHTML = filtered.map(a => {
      const st = computeAppStatus(a);
      const isSelected = a.id === selectedAppId;
      return '<button type="button" class="app-card ' + (isSelected ? 'active' : '') + '" data-app-id="' + esc(a.id) + '" role="option" aria-selected="' + isSelected + '">' +
        '<div class="app-card-top"><span class="mono app-id">' + esc(a.id) + '</span><span class="badge ' + st.badge + '">' + esc(st.label) + '</span></div>' +
        '<div class="app-card-title">' + esc(a.title) + '</div>' +
        '<div class="app-card-meta">' + esc(a.program) + ' · ' + esc(a.division) + '</div>' +
        '<div class="app-item-region">' + esc(a.county) + ' (' + esc(a.region) + ' RO) · ' + esc(a.clockDays) + '</div>' +
      '</button>';
    }).join("");

    list.querySelectorAll("[data-app-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        selectedAppId = btn.dataset.appId;
        const app = getSelectedApp();
        selectedCheckId = app.checks[0] ? app.checks[0].id : null;
        renderStaffWorkbench();
      });
    });
  }

  function renderAppBanner() {
    const app = getSelectedApp();
    const st = computeAppStatus(app);
    const total = app.checks.length;
    const passed = app.checks.filter(c => effectiveCheckStatus(c) === "pass").length;
    byId("app-banner").innerHTML =
      '<div class="banner-top">' +
        '<div>' +
          '<div class="banner-eyebrow mono">' + esc(app.id) + ' · ' + esc(app.program.toUpperCase()) + ' (' + esc(app.division) + ') · ' + esc(app.region.toUpperCase()) + ' RO</div>' +
          '<h2 class="banner-title">' + esc(app.title) + '</h2>' +
          '<p class="banner-sub">' + esc(app.applicant) + ' · ' + esc(app.county) + ' · Received ' + esc(app.received) + ' · <strong>' + esc(app.clockDays) + '</strong></p>' +
        '</div>' +
        '<div class="banner-status">' +
          '<span class="badge ' + st.badge + '">' + esc(st.label) + '</span>' +
          '<div class="banner-score mono">' + passed + '/' + total + ' Checks Clear</div>' +
        '</div>' +
      '</div>' +
      '<p class="banner-desc">' + esc(app.summary) + '</p>';
  }

  function renderChecklist() {
    const app = getSelectedApp();
    const container = byId("checklist-container");
    const visible = app.checks.filter(c => {
      const eff = effectiveCheckStatus(c);
      if (checkFilter === "all") return true;
      if (checkFilter === "deficiency") return eff === "fail" || eff === "warn";
      return c.category === checkFilter;
    });

    if (!visible.length) {
      container.innerHTML = '<div class="check-card" style="text-align:center;color:var(--slate-500);">No completeness checks in this filter category.</div>';
      return;
    }

    if (!visible.some(c => c.id === selectedCheckId)) {
      selectedCheckId = visible[0].id;
    }

    container.innerHTML = visible.map(c => {
      const eff = effectiveCheckStatus(c);
      const badgeClass = eff === "fail" ? "badge-fail" : eff === "warn" ? "badge-warn" : "badge-pass";
      const badgeLabel = c.reviewerAction === "override" ? "OVERRIDDEN (PASS)" : eff === "fail" ? "DEFICIENCY" : eff === "warn" ? "NEEDS REVIEW" : "VERIFIED";
      const rule = getRule(c.ruleId);
      const pausedTag = (rule && !rule.active) ? '<span class="mono-tag" style="margin-left:6px;">RULE PAUSED</span>' : "";
      return '<article class="check-card ' + (c.id === selectedCheckId ? 'selected' : '') + '" data-check-id="' + esc(c.id) + '" tabindex="0">' +
        '<div class="check-head">' +
          '<span class="badge ' + badgeClass + '">' + badgeLabel + '</span>' +
          '<span class="mono check-cite">' + esc(c.citation) + '</span>' +
          pausedTag +
          '<span class="mono check-conf">Conf: ' + esc(c.confidence) + '</span>' +
        '</div>' +
        '<h3 class="check-title">' + esc(c.title) + '</h3>' +
        '<p class="check-desc">' + esc(c.desc) + '</p>' +
        '<div class="check-foot"><span class="mono check-doc">' + esc(c.docFile) + '</span><span class="check-cat">' + esc(c.category) + '</span></div>' +
      '</article>';
    }).join("");

    container.querySelectorAll("[data-check-id]").forEach(card => {
      const open = () => { selectedCheckId = card.dataset.checkId; renderChecklist(); renderEvidence(); };
      card.addEventListener("click", open);
      card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
  }

  function renderEvidence() {
    const app = getSelectedApp();
    const check = app.checks.find(c => c.id === selectedCheckId) || app.checks[0];
    if (!check) {
      byId("evidence-doc-tag").textContent = "NO CHECK";
      byId("evidence-body").innerHTML = "";
      return;
    }
    const eff = effectiveCheckStatus(check);
    byId("evidence-doc-tag").textContent = check.ruleId;
    byId("evidence-body").innerHTML =
      '<div class="ev-section">' +
        '<div class="ev-label">Source Document &amp; Page Citation</div>' +
        '<div class="ev-file mono">' + esc(check.docFile) + '</div>' +
        '<pre class="ev-excerpt">' + esc(check.excerpt) + '</pre>' +
      '</div>' +
      '<div class="ev-section">' +
        '<div class="ev-label">Governing Rule (' + esc(check.citation) + ')</div>' +
        '<p class="ev-text">' + esc(check.ruleText) + '</p>' +
      '</div>' +
      '<div class="ev-section">' +
        '<div class="ev-label">Recommended Applicant Remediation</div>' +
        '<p class="ev-text">' + esc(check.remediation) + '</p>' +
      '</div>' +
      '<div class="ev-section">' +
        '<div class="ev-label">Human-in-the-Loop Reviewer Action</div>' +
        '<div class="ev-actions">' +
          '<button type="button" class="btn-secondary" id="btn-confirm-finding" ' + (check.reviewerAction === "confirm" ? "disabled" : "") + '>' +
            (check.reviewerAction === "confirm" ? "Finding Confirmed" : "Confirm AI Finding") +
          '</button>' +
          '<button type="button" class="btn-primary" id="btn-override-finding">' +
            (check.reviewerAction === "override" ? "Restore AI Flag" : "Override as Sufficient") +
          '</button>' +
        '</div>' +
        '<p class="ev-note">Current effective status: <strong class="mono">' + eff.toUpperCase() + '</strong>. All overrides write to the immutable audit log.</p>' +
      '</div>';

    byId("btn-confirm-finding").addEventListener("click", () => {
      check.reviewerAction = "confirm";
      addAudit("Confirmed " + check.citation + " finding on " + app.id);
      renderStaffWorkbench();
    });

    byId("btn-override-finding").addEventListener("click", () => {
      if (check.reviewerAction === "override") {
        check.reviewerAction = null;
        totalOverrides = Math.max(0, totalOverrides - 1);
        addAudit("Restored AI flag on " + app.id + " (" + check.ruleId + ")");
      } else {
        check.reviewerAction = "override";
        totalOverrides++;
        addAudit("Reviewer overrode " + check.ruleId + " on " + app.id + " as sufficient");
      }
      byId("kpi-overrides").textContent = String(totalOverrides);
      renderStaffWorkbench();
    });
  }

  function renderAuditLog() {
    byId("audit-count").textContent = auditLog.length + " events";
    byId("audit-log-list").innerHTML = auditLog.slice(0, 8).map(e =>
      '<li class="audit-item"><span class="mono audit-ts">' + esc(e.ts) + '</span><span>' + esc(e.text) + '</span></li>'
    ).join("");
  }

  function renderStaffWorkbench() {
    renderQueue();
    renderAppBanner();
    renderChecklist();
    renderEvidence();
    renderAuditLog();
  }

  // Deficiency Letter Modal
  function buildLetterText(app) {
    const recipient = byId("letter-recipient").value.trim() || app.contact;
    const deadline = byId("letter-deadline").value.trim() || "30 calendar days from notice date";
    const items = app.checks.filter(c => letterIncludedIds.has(c.id));
    const out = [
      "NORTH CAROLINA DEPARTMENT OF ENVIRONMENTAL QUALITY (NCDEQ)",
      app.division + " · " + app.region + " Regional Office",
      "Date: December 23, 2026",
      "",
      "NOTICE OF INCOMPLETE PERMIT APPLICATION",
      "Permit / Tracking ID: " + app.id,
      "Project: " + app.title + " (" + app.county + ")",
      "Applicant: " + app.applicant,
      "Attention: " + recipient,
      "",
      "Dear Applicant / Consulting Engineer,",
      "",
      "NCDEQ has completed an administrative and technical completeness review of the above-referenced " + app.program + " permit application received on " + app.received + ". Before technical review can proceed, please address the following " + items.length + " item(s):",
      ""
    ];
    if (items.length === 0) {
      out.push("(No deficiencies selected — application appears complete for technical routing.)");
    } else {
      items.forEach((c, idx) => {
        out.push((idx + 1) + ". " + c.title + " [" + c.citation + "]");
        out.push("   Source: " + c.docFile);
        out.push("   Finding: " + c.desc);
        out.push("   Required Action: " + c.remediation);
        out.push("");
      });
    }
    out.push("Please upload revised documentation through the NCDEQ Applicant Pre-Submission Portal within " + deadline + ".");
    out.push("");
    out.push("Sincerely,");
    out.push(app.reviewer);
    out.push("NCDEQ " + app.division + " — " + app.region + " Regional Office");
    return out.join("\n");
  }

  function openLetterModal() {
    const app = getSelectedApp();
    byId("letter-recipient").value = app.contact;
    const flagged = app.checks.filter(c => {
      const eff = effectiveCheckStatus(c);
      return eff === "fail" || eff === "warn";
    });
    letterIncludedIds = new Set(flagged.map(c => c.id));

    const toggleWrap = byId("letter-item-toggles");
    if (!flagged.length) {
      toggleWrap.innerHTML = '<div style="font-size:12.5px;color:var(--emerald-700);">All checks currently clear — no open deficiencies for ' + esc(app.id) + '.</div>';
    } else {
      toggleWrap.innerHTML = flagged.map(c =>
        '<label class="letter-toggle-row">' +
          '<input type="checkbox" data-letter-check="' + esc(c.id) + '" checked />' +
          '<span class="mono">' + esc(c.citation) + '</span>' +
          '<span>' + esc(c.title) + '</span>' +
        '</label>'
      ).join("");
      toggleWrap.querySelectorAll("[data-letter-check]").forEach(cb => {
        cb.addEventListener("change", () => {
          if (cb.checked) letterIncludedIds.add(cb.dataset.letterCheck);
          else letterIncludedIds.delete(cb.dataset.letterCheck);
          byId("letter-textarea").value = buildLetterText(app);
        });
      });
    }

    byId("letter-textarea").value = buildLetterText(app);
    byId("letter-modal").classList.remove("hidden");
  }

  // Applicant Step-by-Step Wizard
  function initApplicantProgram(key) {
    applicantProgramKey = key;
    const tpl = APPLICANT_TEMPLATES[key];
    byId("applicant-project-input").value = tpl.project;
    byId("applicant-county-input").value = tpl.county;
    byId("applicant-permit-verify").textContent = tpl.verify;
    applicantDocsState = tpl.docs.map(d => Object.assign({}, d, {
      uploaded: d.initialIssue === null,
      fixed: d.initialIssue === null
    }));
    applicantRechecks = 0;
    updateApplicantScore();
  }

  function updateApplicantScore() {
    const total = applicantDocsState.length || 1;
    const readyCount = applicantDocsState.filter(d => d.uploaded && d.fixed).length;
    const pct = Math.round((readyCount / total) * 100);
    byId("applicant-score").textContent = pct + "%";
    byId("applicant-progress-fill").style.width = pct + "%";
    byId("applicant-progressbar").setAttribute("aria-valuenow", String(pct));
    return pct;
  }

  function gotoWizardStep(step) {
    wizardStep = step;
    renderApplicantWizard();
  }

  function renderApplicantWizard() {
    document.querySelectorAll("#applicant-stepper .step-item").forEach(li => {
      const s = Number(li.dataset.step);
      li.classList.toggle("active", s === wizardStep);
      li.classList.toggle("done", s < wizardStep);
    });
    [1, 2, 3, 4].forEach(s => {
      byId("wizard-step-" + s).classList.toggle("hidden", s !== wizardStep);
    });

    const tpl = APPLICANT_TEMPLATES[applicantProgramKey];
    byId("applicant-permit-verify").textContent = tpl.verify;
    const pct = updateApplicantScore();

    byId("applicant-upload-list").innerHTML = applicantDocsState.map(d => {
      const badgeCls = d.uploaded ? (d.fixed ? "badge-pass" : "badge-warn") : "badge-fail";
      const badgeTxt = d.uploaded ? (d.fixed ? "UPLOADED (FINAL)" : "UPLOADED (DRAFT)") : "NOT ATTACHED";
      return '<div class="applicant-row">' +
        '<div class="applicant-row-main">' +
          '<div class="applicant-row-head"><span class="badge ' + badgeCls + '">' + badgeTxt + '</span><span class="mono check-cite">' + esc(d.citation) + '</span></div>' +
          '<div class="applicant-row-title">' + esc(d.name) + '</div>' +
          '<div class="applicant-row-sub mono">' + (d.uploaded ? esc(d.file) : "No file attached yet") + '</div>' +
        '</div>' +
        '<div class="applicant-row-action">' +
          '<button type="button" class="btn-secondary" data-upload-doc="' + esc(d.id) + '">' + (d.uploaded ? "Replace File" : "Attach PDF") + '</button>' +
        '</div>' +
      '</div>';
    }).join("");

    byId("applicant-upload-list").querySelectorAll("[data-upload-doc]").forEach(btn => {
      btn.addEventListener("click", () => {
        const doc = applicantDocsState.find(x => x.id === btn.dataset.uploadDoc);
        if (doc) {
          if (!doc.uploaded) {
            doc.uploaded = true;
            doc.fixed = doc.initialIssue === null;
          } else {
            doc.fixed = true;
          }
          renderApplicantWizard();
        }
      });
    });

    const openIssues = applicantDocsState.filter(d => !d.uploaded || !d.fixed).length;
    byId("recheck-summary").textContent = openIssues === 0
      ? "All " + applicantDocsState.length + " required 15A NCAC checks passed (Re-checks run: " + applicantRechecks + "). Your package is 100% ready for NCDEQ submission."
      : "PermitCheck AI flagged " + openIssues + " item(s) requiring attention before submission. Use 'Fix & Re-Upload' on each flagged item, then click Re-Run Completeness Check.";

    byId("applicant-checks").innerHTML = applicantDocsState.map(d => {
      const ok = d.uploaded && d.fixed;
      const msg = !d.uploaded
        ? "Required document missing from submission package."
        : !d.fixed
          ? "AI Finding: " + d.initialIssue
          : "Verified against 15A NCAC checklist — signature, seal, and citations valid.";
      return '<div class="applicant-row">' +
        '<div class="applicant-row-main">' +
          '<div class="applicant-row-head"><span class="badge ' + (ok ? "badge-pass" : "badge-fail") + '">' + (ok ? "PASS" : !d.uploaded ? "MISSING" : "DEFICIENCY") + '</span><span class="mono check-cite">' + esc(d.citation) + '</span></div>' +
          '<div class="applicant-row-title">' + esc(d.name) + '</div>' +
          '<div class="applicant-row-sub">' + esc(msg) + '</div>' +
        '</div>' +
        '<div class="applicant-row-action">' +
          (ok
            ? '<span class="mono" style="color:var(--emerald-700);font-size:12px;font-weight:600;">Cleared</span>'
            : '<button type="button" class="btn-primary" data-fix-doc="' + esc(d.id) + '">Fix &amp; Re-Upload</button>') +
        '</div>' +
      '</div>';
    }).join("");

    byId("applicant-checks").querySelectorAll("[data-fix-doc]").forEach(btn => {
      btn.addEventListener("click", () => {
        const doc = applicantDocsState.find(x => x.id === btn.dataset.fixDoc);
        if (doc) {
          doc.uploaded = true;
          doc.fixed = true;
          applicantRechecks++;
          renderApplicantWizard();
        }
      });
    });

    const proj = byId("applicant-project-input").value.trim() || tpl.project;
    const county = byId("applicant-county-input").value.trim() || tpl.county;
    byId("applicant-confirm-box").innerHTML =
      '<div class="panel-head">' +
        '<div><span class="mono-tag">PRE-SUBMISSION VALIDATION SUMMARY</span><h3 class="sub-heading">' + esc(proj) + '</h3></div>' +
        '<span class="badge ' + (pct === 100 ? "badge-pass" : "badge-warn") + '">' + pct + '% Complete</span>' +
      '</div>' +
      '<p class="section-intro compact">' + esc(county) + ' · Program: ' + esc(tpl.programLabel) + ' (' + esc(tpl.division) + ')</p>' +
      '<div class="confirm-grid">' +
        '<div class="confirm-stat"><div class="meta-k">Documents Validated</div><div class="mono" style="font-size:16px;font-weight:700;">' + applicantDocsState.filter(d => d.uploaded && d.fixed).length + ' / ' + applicantDocsState.length + '</div></div>' +
        '<div class="confirm-stat"><div class="meta-k">Fix &amp; Re-Check Cycles</div><div class="mono" style="font-size:16px;font-weight:700;">' + applicantRechecks + '</div></div>' +
        '<div class="confirm-stat"><div class="meta-k">Privacy Boundary</div><div class="mono" style="font-size:13px;font-weight:600;color:var(--emerald-700);">US-Gov Cloud · Zero Training</div></div>' +
      '</div>' +
      '<p class="privacy-note" style="margin-top:12px;">' +
        (pct === 100
          ? "Package passed all automated 15A NCAC completeness checks. Submitting will route this package directly into the Staff First-Review Queue with a pre-validated receipt."
          : "Warning: Some items remain unresolved. You can go back to Step 3 to resolve them or submit as-is (staff will issue a Deficiency Notice).") +
      '</p>';
  }

  // Metrics View
  function renderMetrics() {
    byId("metrics-session-overrides").textContent = totalOverrides + " logged";
    const filterProg = byId("metrics-program-filter").value;

    byId("recall-bars").innerHTML = BENCHMARK_METRICS.map(m =>
      '<div>' +
        '<div class="bar-row-head"><span>' + esc(m.program) + '</span><span class="mono">' + m.recall.toFixed(1) + '% (Target 95%)</span></div>' +
        '<div class="bar-track" title="Red line marks 95% RFP target"><div class="bar-fill" style="width:' + m.recall + '%"></div><div class="bar-target-line" aria-hidden="true"></div></div>' +
      '</div>'
    ).join("");

    byId("time-bars").innerHTML = BENCHMARK_METRICS.map(m => {
      const baseW = Math.round((m.baselineMin / 70) * 100);
      const pilotW = Math.max(8, Math.round((m.pilotMin / 70) * 100));
      return '<div>' +
        '<div class="bar-row-head"><span>' + esc(m.program) + '</span><span class="mono">' + m.baselineMin + 'm &rarr; ' + m.pilotMin + 'm</span></div>' +
        '<div class="bar-track" style="height:7px;margin-bottom:3px;"><div class="bar-fill baseline" style="width:' + baseW + '%"></div></div>' +
        '<div class="bar-track" style="height:7px;"><div class="bar-fill" style="width:' + pilotW + '%"></div></div>' +
      '</div>';
    }).join("");

    const rows = BENCHMARK_METRICS.filter(m => filterProg === "all" || m.program === filterProg);
    byId("metrics-tbody").innerHTML = rows.map(m => {
      const count = apps.filter(a => a.program === m.program).length;
      return '<tr>' +
        '<td><strong>' + esc(m.program) + '</strong></td>' +
        '<td class="mono">' + esc(m.division) + '</td>' +
        '<td class="mono">' + m.baselineMin.toFixed(1) + ' min</td>' +
        '<td class="mono" style="color:var(--pine-800);font-weight:700;">' + m.pilotMin.toFixed(1) + ' min</td>' +
        '<td><span class="badge badge-pass mono">' + m.recall.toFixed(1) + '%</span></td>' +
        '<td class="mono">' + m.overrideRate.toFixed(1) + '%</td>' +
        '<td class="mono">' + count + ' in queue</td>' +
      '</tr>';
    }).join("");
  }

  // Rule Studio & Live Sandbox Impact Simulator
  function renderRules() {
    const diffs = [];
    for (const app of apps) {
      const before = computeAppStatus(app, INITIAL_RULES);
      const after = computeAppStatus(app, rules);
      if (before.label !== after.label || before.key !== after.key) {
        diffs.push({ app, before, after });
      }
    }

    const changedRulesCount = rules.filter((r, i) => r.active !== INITIAL_RULES[i].active || r.severity !== INITIAL_RULES[i].severity).length;
    const badge = byId("sandbox-affected-badge");
    badge.textContent = diffs.length + " Application" + (diffs.length === 1 ? "" : "s") + " Changed";
    badge.className = "badge " + (diffs.length > 0 ? "badge-warn" : "badge-pass");

    byId("sandbox-summary-title").textContent = changedRulesCount === 0
      ? "No unapplied rule changes yet — toggle a rule or adjust severity below to test queue impact."
      : changedRulesCount + " sandbox rule edit" + (changedRulesCount === 1 ? "" : "s") + " active — affecting " + diffs.length + " of " + apps.length + " queued applications.";

    byId("sandbox-diff-list").innerHTML = diffs.map(d =>
      '<div class="sandbox-diff-card">' +
        '<div class="sandbox-diff-title"><span class="mono">' + esc(d.app.id) + '</span> · ' + esc(d.app.title) + '</div>' +
        '<div style="color:var(--slate-600);">' + esc(d.app.program) + ' (' + esc(d.app.region) + ' RO)</div>' +
        '<div class="sandbox-diff-shift"><span class="badge ' + d.before.badge + '">' + esc(d.before.label) + '</span><span>&rarr;</span><span class="badge ' + d.after.badge + '">' + esc(d.after.label) + '</span></div>' +
      '</div>'
    ).join("");

    byId("rules-tbody").innerHTML = rules.map(r =>
      '<tr>' +
        '<td class="mono"><strong>' + esc(r.id) + '</strong></td>' +
        '<td>' + esc(r.program) + '</td>' +
        '<td class="mono">' + esc(r.citation) + '</td>' +
        '<td>' + esc(r.requirement) + '</td>' +
        '<td>' +
          '<select class="severity-select" data-rule-severity="' + esc(r.id) + '" aria-label="Severity for ' + esc(r.id) + '">' +
            '<option value="fail" ' + (r.severity === "fail" ? "selected" : "") + '>Blocker (Fail)</option>' +
            '<option value="warn" ' + (r.severity === "warn" ? "selected" : "") + '>Warning (Review)</option>' +
            '<option value="pass" ' + (r.severity === "pass" ? "selected" : "") + '>Advisory (Pass)</option>' +
          '</select>' +
        '</td>' +
        '<td>' +
          '<button type="button" class="btn-secondary" data-toggle-rule="' + esc(r.id) + '" style="padding:4px 10px;font-size:12px;">' +
            (r.active ? "Active (Pause)" : "Paused (Enable)") +
          '</button>' +
        '</td>' +
      '</tr>'
    ).join("");

    byId("rules-tbody").querySelectorAll("[data-rule-severity]").forEach(sel => {
      sel.addEventListener("change", () => {
        const rule = getRule(sel.dataset.ruleSeverity);
        if (rule) { rule.severity = sel.value; renderRules(); renderStaffWorkbench(); }
      });
    });

    byId("rules-tbody").querySelectorAll("[data-toggle-rule]").forEach(btn => {
      btn.addEventListener("click", () => {
        const rule = getRule(btn.dataset.toggleRule);
        if (rule) { rule.active = !rule.active; renderRules(); renderStaffWorkbench(); }
      });
    });
  }

  function bindEvents() {
    document.querySelectorAll(".mode-btn").forEach(btn => {
      btn.addEventListener("click", () => switchMode(btn.dataset.mode));
    });

    byId("queue-program-filter").addEventListener("change", e => { queueProgramFilter = e.target.value; renderStaffWorkbench(); });
    byId("queue-region-filter").addEventListener("change", e => { queueRegionFilter = e.target.value; renderStaffWorkbench(); });
    byId("queue-status-filter").addEventListener("change", e => { queueStatusFilter = e.target.value; renderStaffWorkbench(); });
    byId("queue-search").addEventListener("input", e => { queueSearch = e.target.value; renderStaffWorkbench(); });

    document.querySelectorAll(".filter-pill").forEach(pill => {
      pill.addEventListener("click", () => {
        checkFilter = pill.dataset.filter;
        document.querySelectorAll(".filter-pill").forEach(p => p.classList.toggle("active", p === pill));
        renderChecklist();
        renderEvidence();
      });
    });

    byId("btn-route-approve").addEventListener("click", () => {
      const app = getSelectedApp();
      app.manualStatus = "approved";
      addAudit("Approved & routed " + app.id + " for technical review (" + app.region + " RO)");
      renderStaffWorkbench();
    });

    byId("btn-deficiency-letter").addEventListener("click", openLetterModal);
    byId("letter-recipient").addEventListener("input", () => { byId("letter-textarea").value = buildLetterText(getSelectedApp()); });
    byId("letter-deadline").addEventListener("input", () => { byId("letter-textarea").value = buildLetterText(getSelectedApp()); });

    byId("btn-copy-letter").addEventListener("click", () => {
      if (navigator.clipboard) navigator.clipboard.writeText(byId("letter-textarea").value).catch(() => {});
      byId("btn-copy-letter").textContent = "Copied!";
      setTimeout(() => { byId("btn-copy-letter").textContent = "Copy Letter Text"; }, 1500);
    });

    byId("btn-download-letter").addEventListener("click", () => {
      const app = getSelectedApp();
      const blob = new Blob([byId("letter-textarea").value], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = app.id + "_Deficiency_Letter.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      addAudit("Downloaded draft deficiency letter for " + app.id);
    });

    byId("btn-issue-letter").addEventListener("click", () => {
      const app = getSelectedApp();
      app.manualStatus = "deficiency_issued";
      addAudit("Logged & marked Deficiency Notice issued for " + app.id);
      byId("letter-modal").classList.add("hidden");
      renderStaffWorkbench();
    });

    byId("open-privacy-modal").addEventListener("click", () => byId("privacy-modal").classList.remove("hidden"));
    document.querySelectorAll("[data-close-modal]").forEach(btn => {
      btn.addEventListener("click", () => byId(btn.dataset.closeModal).classList.add("hidden"));
    });
    document.querySelectorAll(".modal-backdrop").forEach(bd => {
      bd.addEventListener("click", e => { if (e.target === bd) bd.classList.add("hidden"); });
    });

    byId("applicant-program").addEventListener("change", e => {
      initApplicantProgram(e.target.value);
      renderApplicantWizard();
    });
    document.querySelectorAll("[data-goto-step]").forEach(btn => {
      btn.addEventListener("click", () => gotoWizardStep(Number(btn.dataset.gotoStep)));
    });
    byId("btn-step1-next").addEventListener("click", () => gotoWizardStep(2));
    byId("btn-upload-partial").addEventListener("click", () => {
      applicantDocsState.forEach(d => { d.uploaded = true; d.fixed = d.initialIssue === null; });
      renderApplicantWizard();
    });
    byId("btn-upload-all").addEventListener("click", () => {
      applicantDocsState.forEach(d => { d.uploaded = true; d.fixed = true; });
      renderApplicantWizard();
    });
    byId("btn-run-check").addEventListener("click", () => { applicantRechecks++; gotoWizardStep(3); });
    byId("btn-recheck-package").addEventListener("click", () => { applicantRechecks++; renderApplicantWizard(); });
    byId("btn-step3-next").addEventListener("click", () => gotoWizardStep(4));
    byId("btn-reset-applicant").addEventListener("click", () => { initApplicantProgram(applicantProgramKey); gotoWizardStep(1); });

    byId("btn-applicant-submit").addEventListener("click", () => {
      const tpl = APPLICANT_TEMPLATES[applicantProgramKey];
      const newId = "PRE-2026-" + String(Math.floor(1000 + Math.random() * 9000));
      const proj = byId("applicant-project-input").value.trim() || tpl.project;
      const countyRaw = byId("applicant-county-input").value.trim() || tpl.county;
      const firstRule = rules.find(r => r.program === tpl.programLabel);
      const newApp = {
        id: newId,
        program: tpl.programLabel,
        division: tpl.division,
        region: tpl.region,
        county: countyRaw.split("·")[0].trim(),
        title: proj + " (Applicant Pre-Checked)",
        applicant: "Self-Service Portal Applicant",
        contact: "applicant@example.org",
        received: "2026-12-23",
        clockDays: "Day 0 of 90",
        reviewer: "Unassigned Intake",
        summary: "Submitted via Applicant Pre-Submission Checker (" + updateApplicantScore() + "% readiness after " + applicantRechecks + " check cycle(s)).",
        manualStatus: null,
        checks: applicantDocsState.map((d, i) => ({
          id: newId + "-" + i,
          ruleId: firstRule ? firstRule.id : "SW-01",
          category: "administrative",
          status: (d.uploaded && d.fixed) ? "pass" : "fail",
          title: d.name,
          citation: d.citation,
          confidence: "98.5%",
          desc: (d.uploaded && d.fixed) ? "Pre-validated by applicant prior to submission." : (d.initialIssue || "Missing document."),
          docFile: d.file,
          excerpt: (d.uploaded && d.fixed) ? "Pre-Submission Validation: PASSED" : "Pre-Submission Validation: DEFICIENT",
          ruleText: d.citation + ": Required completeness item.",
          remediation: (d.uploaded && d.fixed) ? "No action required." : "Upload corrected document.",
          reviewerAction: null
        }))
      };
      apps.unshift(newApp);
      selectedAppId = newId;
      selectedCheckId = newApp.checks[0].id;
      addAudit("New pre-checked package " + newId + " received from Applicant Portal");
      switchMode("staff");
      renderStaffWorkbench();
    });

    byId("metrics-program-filter").addEventListener("change", renderMetrics);

    byId("btn-reset-rules").addEventListener("click", () => {
      rules = INITIAL_RULES.map(r => Object.assign({}, r));
      addAudit("Reset 15A NCAC Rule Studio sandbox to production baseline");
      renderRules();
      renderStaffWorkbench();
    });
    byId("btn-stage-rules").addEventListener("click", () => {
      addAudit("Staged 15A NCAC sandbox rule changes for NCDEQ SME approval");
      byId("btn-stage-rules").textContent = "Staged for SME Review ✓";
      setTimeout(() => { byId("btn-stage-rules").textContent = "Stage Changes for SME Approval"; }, 2000);
    });
  }

  initApplicantProgram("stormwater");
  bindEvents();
  renderStaffWorkbench();
})();

// --- Quality-bar polish: keyboard tabs, accessible form validation, dialog focus trap ---
(function initRfpQualityPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]') && !form.hasAttribute('data-qb-bound')) {
      form.setAttribute('novalidate', '');
      form.setAttribute('data-qb-bound', '1');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !emailRe.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
