# Synthetic dataset dictionary

All rows are fabricated. Addresses in 192.0.2.0/24, 198.51.100.0/24, and 203.0.113.0/24 are documentation ranges. The 10.20.x.x networks are fictional private networks. `.example` names are reserved examples. No host or domain is a live target.

`assets.csv`: asset identifiers, responsibility, dependencies, and illustrative data classifications. A public example address is a label, not a configured service. Bandwidth is a scenario assumption, not a measurement or recommendation.

`access-matrix.csv`: proposed policy candidates. R03 deliberately contains a weakness; this is not a configuration to deploy. R04 requires identity/device/role checks at the gateway in addition to network policy. Rule evaluation order must be reviewed when implementing any real platform.

`events.csv`: normalized teaching records, not an export or exact schema of a named product. All timestamps use UTC. `event_id` is unique. `session_or_job` links only the relevant identity/gateway sequence; a device health record does not establish who used a cloud session. `password_only` describes a deliberately weak temporary portal exception. `phishing_resistant` labels the comparison event, not proof of a configured product.

EV01–EV05 share a synthetic session label and account. They support investigation, not proof of compromise or theft. EV06 is contextual endpoint health. EV07 is a normal comparison. EV08 records job completion, not restoration verification. There are no file-transfer events, database-read records, or confirmed malicious binaries in this dataset.
