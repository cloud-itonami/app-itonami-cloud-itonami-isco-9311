export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9311" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-931-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mininglaborcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9311" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-9311 Mining Labor Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for mining and quarrying labor-crew scheduling, shift management, and supply coordination under ISCO-08 code 9311." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mining-labor-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MiningCrew": "entityId",
  "ShiftRecord": "entityId",
  "SupplyOrder": "entityId",
  "SafetyIncident": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-shift": {
    "objectType": "ShiftRecord",
    "primaryKey": "entityId"
  },
  "submit-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "report-safety-incident": {
    "objectType": "SafetyIncident",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
