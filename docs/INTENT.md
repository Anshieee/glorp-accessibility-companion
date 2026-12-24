# Offline control intent check

After npm ci and npm run build, run node scripts/intent.mjs with one JSON object per line. No new hosted API, network access or MCP tool is involved.

    {"gate":"pass","reference":{"tag":"button","name":"Zoom in","cls":"zoom-in","shape":"v1","uniqueClassAtBaseline":true},"candidates":[{"tag":"button","cls":"zoom-in","shape":"v2","name":"Zoom out","action":true}]}

The example rejects the opposite name. Supply the actual Glorp verification gate, a trusted expected action for the current state, and candidates with browser-reported names. Supply role on both sides if different from the native tag, and a digest of normalized child markup as shape. Only set uniqueClassAtBaseline when the nonempty CSS class set occurred exactly once among all controls in the baseline scope. Missing evidence can force review. A class match only nominates a control. Ranking cannot inspect names or task outcomes.

Use action true or false only for a measured task outcome against a working baseline. Omit it if unavailable. Optional top-level aliases and conflicts are trusted lists of exact phrases. A candidate's optional similarity is a locally computed cosine in [-1,1] for review suggestions. It cannot authorize acceptance. The English direction parser treats an explicit opposite as a conflict and abstains on many compound or unrecognized commands. Matching direction does not establish that the object is right. Unsupported languages, contradictory aliases and unsettled tasks need review.

This diagnostic complements the scan. Never replace Glorp's gate, clear a finding on the strength of this check, or interpret an acceptance as accessibility conformance. Do not send private page evidence to an external model.
