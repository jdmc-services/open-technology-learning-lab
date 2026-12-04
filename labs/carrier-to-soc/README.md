# 🌐 Carrier to SOC

**Trace the network. Investigate the incident.** A 45-minute tabletop for enterprise networking and security operations.

Built by JD McClain.

**[Trace the network](network.md)** · **[Open the student worksheet](worksheet.md)** · [Financial event cards](events/financial.csv) · [Healthcare event cards](events/healthcare.csv)

## 🧭 Start here

Open the network diagrams, choose a scenario below, then use its event cards to build your incident timeline. The lab runs as a discussion exercise using the files in this folder.

## 🏢 Choose a scenario

| Scenario | Critical services | Evidence |
| --- | --- | --- |
| Mission-Critical Financial Environment | Branch transactions and customer-support voice | [Financial event cards](events/financial.csv) |
| Mission-Critical Healthcare Environment | Clinical application access and clinical voice | [Healthcare event cards](events/healthcare.csv) |

Both organizations are fictional. The diagrams, identifiers, service details and event records were invented for this exercise. Any IP addresses in the event cards come from documentation ranges. Students work from the supplied materials and discuss proposed actions.

## 🛡️ Run the tabletop

1. **Brief, 5 minutes.** Choose a scenario and trace the primary and backup paths on the [network diagrams](network.md). Assign a facilitator, a red team and a blue team.
2. **Review evidence, 15 minutes.** The facilitator releases the CSV rows in order. The red team represents the simulated threat actor by stating a high-level objective and presenting the supplied SOC cards. The blue team assigns NOC and SOC leads and records evidence and open questions.
3. **Propose a response, 15 minutes.** Complete the [student worksheet](worksheet.md). Specify the narrowest defensible response, approval and rollback, and how service continuity will be verified.
4. **Debrief, 10 minutes.** Deliver the leadership update. Compare decisions with a team using the other scenario if both scenarios are running.

## 📝 Portfolio deliverable

Submit the worksheet as a one-page incident record. Include the service path, event IDs, a distinction between observations and conclusions, proposed actions, and the next update time.

## ✅ Scoring rubric

| Scoring area | What earns full credit |
| --- | --- |
| Evidence and diagnosis | Traceable evidence for each conclusion and an explicit assessment of whether the signals share a cause |
| Scope and containment | Clear uncertainties, a narrowly scoped action, preserved evidence and a named approval owner |
| Service continuity | Verification of the application and voice on the active path, plus a controlled failback plan |
| Communications | One actionable update with impact, status, owners and timing |
| Improvement | One telemetry or control gap with an owner and a verification step |

Score each area from 0 to 2 points, for a maximum of 10.
