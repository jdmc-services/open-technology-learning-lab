# Network and monitoring paths

These are logical views of the fictional campus. The primary carrier service is a private MPLS L3VPN. The backup is an encrypted IPsec overlay on a separate DIA service.

```mermaid
flowchart TD
    B["Branch endpoints and customer edge"]
    P["Primary carrier L3VPN"]
    S["Secondary DIA and IPsec"]
    C["Campus edge and firewall"]
    A["Approved application and voice services"]
    B --> P
    B --> S
    P --> C
    S --> C
    C --> A
```

## Trace the physical handoffs

| Location | Typical handoff and equipment | Evidence to consult |
| --- | --- | --- |
| Customer WAN edge | CE router to provider NID at the Ethernet UNI | Optical alarms, interface counters, BGP state |
| Carrier access | Local-loop fiber to central-office patch panel and aggregation switch | Loss of signal, Ethernet OAM, carrier ticket |
| Carrier backbone | Provider edge and core routers across DWDM optical transport | Carrier routing or transport alarms where available |
| Enterprise entrance | Campus NID, edge routers, firewalls and core in the MDF | BGP and IPsec state, firewall logs, application probes |
| Floor and server room | Fiber risers to IDFs, then access switches to endpoints. Routed links reach application, voice and data zones. | NAC, switch events, app audit, SIP registration |

CE means customer edge. NID means network interface device. UNI means user-network interface. MDF and IDF mean main and intermediate distribution frames. DWDM means dense wavelength division multiplexing.

## Compare the enterprise zones

```mermaid
flowchart TD
    M["MDF core and segmentation policy"]
    I["Floor IDF access switches"]
    V["Managed workstations and voice"]
    G["Guest internet-only network"]
    D["Protected application and data tiers"]
    M --- I
    I --- V
    I --- G
    M --- D
```

| Access area | Financial scenario | Healthcare scenario |
| --- | --- | --- |
| Managed endpoint | Branch operations workstation | Clinical workstation |
| Application | Transaction entry and processing | Clinical application and records |
| Voice | Contact-center and branch calls | Clinical and support calls |
| Policy controls | Verify user and device identity. Restrict application and database reachability by role and service. | Verify user and device identity. Restrict clinical and biomedical zones to approved services. |
| Guest access | Separate zone with internet egress | Separate zone with internet egress |

## Follow the telemetry

A **Network Operations Center (NOC)** monitors network health and leads service restoration and carrier escalation. A **Security Operations Center (SOC)** monitors threats, investigates incidents and coordinates containment. Both contribute to the incident timeline.

| Tool or practice | Role |
| --- | --- |
| SIEM | Security information and event management. Collects and correlates events such as identity, firewall and cloud logs. |
| SOAR | Security orchestration, automation and response. Enriches cases and executes approved playbook steps. |
| EDR and XDR | Endpoint detection and response provides device-level evidence. Extended detection and response correlates evidence across multiple security domains. |
| DLP | Data loss prevention applies policy to sensitive data movement and records whether an observed action was allowed, audited or blocked. |
| Vulnerability management | Tracks asset exposure, prioritizes weaknesses and verifies remediation. |
| NMS and service probes | Monitor circuit health, routing, jitter and application reachability. Use the results to validate recovery. |
