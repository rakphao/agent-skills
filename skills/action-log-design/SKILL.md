---
name: action-log-design
description: Design or review action logs, audit trails, and operational logging by purpose, data importance, necessity, sensitivity, retention, and expected growth. Use when adding or changing logged events, payload capture, or logging storage. Do not use for simply reading existing logs.
---

# Action log design

Select evidence for the system's actual needs before selecting fields or storage.

## Decide what needs to be known

Identify who will read each event and the question it must answer: operational outcome, security investigation, business traceability, dispute resolution, or a concrete contractual/legal requirement. Distinguish ordinary reads and synchronization from state-changing or financial transactions. Requirements for one flow do not automatically apply to another.

For proposed data, assess necessity, business/evidentiary importance, sensitivity, and the cost of losing detail. Prefer event identity, time, actor/correlation, operation, outcome, relevant counts, duration, and a bounded diagnostic when those answer the question. Keep required transaction evidence according to its verified contract.

Routine data retrieval and bulk synchronization normally need metadata. Read data belongs in the application's intended data store; copying each complete snapshot into logs needs a separate, justified purpose. A payload file, object-store copy, or hash/archive pipeline is also a design choice, not the automatic replacement for an oversized log row.

Capture full bodies, headers, or artifacts only when their specific necessity is established. Follow existing secret/PII rules and authorization; reducing logging does not authorize deleting historical evidence.

## Budget growth and runtime cost

Estimate using measured or explicitly labeled assumptions:

`retained bytes ≈ bytes per event × events per operation × operations per day × retention days`

Account for pages, repeated syncs/retries, and typical versus largest payloads. Include storage/encoding overhead, indexes, transaction logs, replicas and backups when material. Compression may change disk use; it does not justify assuming no growth. When volumes are unknown, state the unknown and measure rather than invent a forecast.

Check memory and latency on the write/read path too: buffering, JSON/base64/hex expansion, duplicate serialization, synchronous round trips and readback can exceed the original payload cost. Choose bounded fields and processing appropriate to the workload.

Set retention, rotation/expiry, access and size limits according to importance and volume. Distinguish keeping operational events from keeping business records or required evidence. Changes to existing retention or removal require their own authority.

## Verify proportionately

For the logging change, state the selected fields and why they are needed, payload/artifact policy, estimated growth and retention, and runtime/storage limits. A short explanation in the existing design or change description is enough; a new document or logging subsystem is not required.

Verify with representative small/large inputs and repeated operations when volume is the risk. Confirm logs stay within the chosen size policy, required evidence remains available, and returned/business data and unrelated logging contracts stay correct. Use the project's existing test/runtime tools. Do not claim a source fix is active on a deployed system without checking that artifact.
