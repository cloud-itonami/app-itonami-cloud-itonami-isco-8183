export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8183" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-818-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.packcoordisco8183" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8183" as const;
export const ONTOLOGY_DISPLAY_NAME = "Packing Bottling Labelling Plant Scheduling Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8183 packing, bottling and labelling machine operator crews, their plant scheduling records, and the governor-gated logistics coordination workflow." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pack-coord-isco-8183-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorCrew": "entityId",
  "PlantSchedule": "entityId",
  "LogisticsCoordination": "entityId",
  "GovernorGate": "entityId",
  "SafetyAuditLedger": "entityId",
  "PhysaiMeasurement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-crew": {
    "objectType": "OperatorCrew",
    "primaryKey": "entityId"
  },
  "publish-plant-schedule": {
    "objectType": "PlantSchedule",
    "primaryKey": "entityId"
  },
  "escalate-governor-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "entityId"
  },
  "record-safety-audit": {
    "objectType": "SafetyAuditLedger",
    "primaryKey": "entityId"
  },
  "validate-physai-measurement": {
    "objectType": "PhysaiMeasurement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
