export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0899" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-089-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.quarryopsnec0899" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0899" as const;
export const ONTOLOGY_DISPLAY_NAME = "QuarryOps N.E.C. Coordination" as const;
export const ONTOLOGY_SUMMARY = "Governed-actor ontology for ISIC Rev.4 0899 (Other mining and quarrying n.e.c.) covering quartz/feldspar quarrying coordination, advisory, and site-governance workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/quarry-ops-nec-0899-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "QuarrySite": "siteId",
  "MineralProductLine": "productLineId",
  "QuarryOperationPhase": "phaseId",
  "AdvisoryRecommendation": "recommendationId",
  "GovernanceDecision": "decisionId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-quarry-site": {
    "objectType": "QuarrySite",
    "primaryKey": "siteId"
  },
  "initiate-operation-phase": {
    "objectType": "QuarryOperationPhase",
    "primaryKey": "phaseId"
  },
  "generate-advisory-recommendation": {
    "objectType": "AdvisoryRecommendation",
    "primaryKey": "recommendationId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
