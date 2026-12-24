# Checking localized actions

Build the root package and pass one JSON object per line to node scripts/intent.mjs. This is an offline companion to verify_fixes. Read INTENT.md first. The original verification gate is authoritative.

    {"gate":"pass","locale":"es-ES","reference":{"tag":"button","cls":"audio","shape":"x","name":"Activar el sonido"},"candidates":[{"tag":"button","cls":"audio","shape":"x","name":"Desactivar el sonido","action":true}],"context":{"family":"muted","before":true,"after":false,"mode":"action"}}

This rejects a label that promises to mute an already muted player. Replace the candidate name with the expected name for a matching control. Only use a true action observation if the actual task succeeded.

The parser supports en, de, es, fr, hi, it, ja, nl, pt and zh. Language tags are reduced to the primary subtag. English is the default. A locale may still have untranslated cues. The lexicon is incomplete. An unknown direction does not prove the name is right. Only a trusted identity or alias plus the gate and task checks can permit acceptance.

For a binary property use context.mode action when the label specifies the next action. The property before the click determines the direction. A mute action sets muted to true. An unmute action sets it to false. Use stable when the name stays constant and state is reported separately, as in an aria-pressed toggle. In both modes an absent after value requires review unless another check fails. If a measured property did not change, the action fails. Do not pass context for a descriptive status label or a control without a binary state change. The family list is exported from src/localized.ts. Use the measured state of the same control and its trusted specification, never the proposed repair alone.

Standalone localized() classifies direction only. For the English path verifyIntent retains its prior imperative parser before a locale fallback. Output polarity and transition are evidence, not a WCAG verdict. Do not use the model to translate, infer an object, accept unknown aliases or rewrite a label automatically.
