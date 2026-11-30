# Representative technologies by layer

Reviewed 2026-11-30. This is an instructional capability map, not a market-share ranking, purchasing shortlist, or promise of free licensing. Product capabilities and licensing change; check official sources before implementation. The pilot uses synthetic documents instead of deploying these products.

| Layer | Technologies to understand | Representative examples | What the learner demonstrates | Low-cost pilot method |
|---|---|---|---|---|
| Provider / handoff | Fiber/Ethernet handoff, bandwidth, service boundary, diverse paths | Generic fictional carriers; no real service recommended | Identify demarcation ownership and shared dependencies | Draw the service path |
| Premises network | Ethernet switching, VLANs, IP routing, Wi-Fi, DNS | Vendor-neutral reference architecture | Explain which layer connects a device and which rule restricts access | Review the inventory and matrix |
| Edge security | Stateful firewall, routing, access rules | OPNsense (open-source firewall/routing platform) | Explain permitted and denied flows and management access | Correct R03 on paper |
| Identity | Authentication, authorization, MFA, conditional access | Microsoft Entra ID | Separate successful sign-in from permitted resource action | Compare EV04 with EV05 and EV07 |
| Compute / application | OS, VM/container concepts, web application, database, APIs | Generic fictional portal and database | Describe service and identity dependencies | Annotate application stack |
| Data protection | TLS, encryption at rest, key management, backups, recovery tests | Vendor-neutral patterns; Chapter 3 expansion planned | Separate confidentiality, integrity, and recovery objectives | Record requirements; no cryptographic deployment claimed |
| Endpoint | Endpoint prevention, detection, investigation, response | Microsoft Defender for Endpoint | Interpret the limits of a healthy-device record | Review EV06 alongside cloud events |
| Network detection | IDS/IPS, network security monitoring, traffic evidence | Suricata (OISF) | Explain detection versus inline prevention | Describe sensor placement and visibility limits |
| SOC / analytics | SIEM, normalization, detection, triage | Microsoft Sentinel | Build a timeline and test a teaching detection heuristic | Review the normalized CSV |
| AI assistance | Evidence summarization, claim verification, human approval | Fixed AI-style draft; optional institution-approved assistant | Reject unsupported claims and preserve authority boundaries | Complete E05 without an AI account |

## Where the evidence goes

Provider status and local equipment logs help isolate connectivity failures. Identity events describe sign-ins and access decisions. Endpoint telemetry describes device observations. Application/database events are needed to investigate data access. A SIEM collects selected sources; it cannot reason from events it never receives. Neither encryption nor a firewall makes every activity visible to every sensor.

## Product source links

- [OPNsense introduction](https://docs.opnsense.org/intro.html)
- [Microsoft Entra overview](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
- [Defender for Endpoint overview](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint)
- [Suricata overview](https://docs.suricata.io/en/latest/what-is-suricata.html) — use the stable version appropriate to a later lab; the latest documentation may describe development features.
- [Microsoft Sentinel overview](https://learn.microsoft.com/en-us/azure/sentinel/overview)

Primary documentation supports the general capability descriptions. It does not establish that the fictional environment is implemented or validated. No third-party product screenshots or logos are redistributed.
