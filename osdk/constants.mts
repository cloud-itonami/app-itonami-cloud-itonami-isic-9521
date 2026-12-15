export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9521" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-952-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.repairconsumerelectronics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9521" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 9521 Repair Shop Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the consumer-electronics repair lifecycle: ticket intake, jurisdiction assessment, post-repair safety screening, repair completion, and device return." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/repair-consumer-electronics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RepairTicket": "ticketId",
  "JurisdictionAssessment": "assessmentId",
  "RepairOperation": "operationId",
  "SafetyScreening": "screeningId",
  "DeviceReturn": "returnId",
  "RepairShopRegistry": "shopId"
} as const;
export const ACTION_BINDINGS = {
  "open-repair-ticket": {
    "objectType": "RepairTicket",
    "primaryKey": "ticketId"
  },
  "run-jurisdiction-check": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "assessmentId"
  },
  "advance-repair-phase": {
    "objectType": "RepairOperation",
    "primaryKey": "operationId"
  },
  "conduct-safety-screening": {
    "objectType": "SafetyScreening",
    "primaryKey": "screeningId"
  },
  "complete-device-return": {
    "objectType": "DeviceReturn",
    "primaryKey": "returnId"
  },
  "register-repair-shop": {
    "objectType": "RepairShopRegistry",
    "primaryKey": "shopId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
