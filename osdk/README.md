<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-iso3166-zmb — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1`
- **Display Name**: ISO3166-ZMB Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `iso3166ZmbToRepositoryAnchor` -> `gov.RepositoryAnchor`, `iso3166ZmbToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Iso3166ZmbSchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (ISO3166-ZMB).
- `Iso3166ZmbConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.KuniChiikiBunrui.
- `Iso3166ZmbCrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting ISO3166-ZMB concepts to external registries.
- `Iso3166ZmbReceipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for ISO3166-ZMB.
