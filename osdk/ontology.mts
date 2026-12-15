import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9521 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRepairTicket = defineObject({
  apiName: "RepairTicket",
  displayName: "Repair Ticket",
  pluralDisplayName: "Repair Tickets",
  description: "A customer-initiated repair request for a consumer electronic device, tracking the full lifecycle from intake to return.",
  primaryKeyPropertyApiName: "ticketId",
  titlePropertyApiName: "ticketId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ticketId: str(),
    deviceModel: str(),
    deviceSerial: str(),
    faultDescription: str(),
    intakeTimestamp: ts(),
    status: str(),
    estimatedCost: dbl(),
    shopId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "Regulatory and warranty assessment determining whether a device is eligible for repair under applicable consumer-protection and safety rules.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    jurisdictionCode: str(),
    warrantyStatus: str(),
    safetyClearance: bool(),
    assessmentTimestamp: ts(),
    regulatoryNotes: str(),
    ticketId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairOperation = defineObject({
  apiName: "RepairOperation",
  displayName: "Repair Operation",
  pluralDisplayName: "Repair Operations",
  description: "A discrete repair step or phase executed on a device, tracked through the repairshop operation pipeline.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    technicianId: str(),
    partsUsed: int(),
    outcome: str(),
    ticketId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyScreening = defineObject({
  apiName: "SafetyScreening",
  displayName: "Safety Screening",
  pluralDisplayName: "Safety Screenings",
  description: "Post-repair electrical and mechanical safety verification ensuring the repaired device meets consumer safety standards before return.",
  primaryKeyPropertyApiName: "screeningId",
  titlePropertyApiName: "screeningId",
  implementsInterfaces: interfaceMapping,
  properties: {
    screeningId: str(),
    screeningTimestamp: ts(),
    electricalTestResult: str(),
    mechanicalTestResult: str(),
    thermalTestResult: str(),
    overallPass: bool(),
    screeningScore: dbl(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeviceReturn = defineObject({
  apiName: "DeviceReturn",
  displayName: "Device Return",
  pluralDisplayName: "Device Returns",
  description: "Record of the repaired device being returned to the customer, including handoff verification and final billing.",
  primaryKeyPropertyApiName: "returnId",
  titlePropertyApiName: "returnId",
  implementsInterfaces: interfaceMapping,
  properties: {
    returnId: str(),
    returnTimestamp: ts(),
    finalCost: dbl(),
    customerSignature: str(),
    returnCondition: str(),
    warrantyExtended: bool(),
    screeningId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairShopRegistry = defineObject({
  apiName: "RepairShopRegistry",
  displayName: "Repair Shop Registry",
  pluralDisplayName: "Repair Shop Registrys",
  description: "Master registry of repair-shop operators, their capabilities, certifications, and governance profile.",
  primaryKeyPropertyApiName: "shopId",
  titlePropertyApiName: "shopId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shopId: str(),
    shopName: str(),
    certificationLevel: str(),
    maxConcurrentTickets: int(),
    registeredAt: ts(),
    active: bool(),
    governorProfile: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTicketHasAssessment = defineLink({
  apiName: "ticketHasAssessment",
  one: {
    object: objRepairTicket,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "ticket",
      displayName: "ticket",
      pluralDisplayName: "ticket",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ticketId",
});

export const linkTicketHasOperations = defineLink({
  apiName: "ticketHasOperations",
  one: {
    object: objRepairTicket,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairOperation,
    metadata: {
      apiName: "ticket",
      displayName: "ticket",
      pluralDisplayName: "ticket",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ticketId",
});

export const linkOperationFollowedByScreening = defineLink({
  apiName: "operationFollowedByScreening",
  one: {
    object: objRepairOperation,
    metadata: {
      apiName: "screenings",
      displayName: "screenings",
      pluralDisplayName: "screenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyScreening,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkScreeningEnablesReturn = defineLink({
  apiName: "screeningEnablesReturn",
  one: {
    object: objSafetyScreening,
    metadata: {
      apiName: "returns",
      displayName: "returns",
      pluralDisplayName: "returns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceReturn,
    metadata: {
      apiName: "screening",
      displayName: "screening",
      pluralDisplayName: "screening",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "screeningId",
});

export const linkShopOperatesTicket = defineLink({
  apiName: "shopOperatesTicket",
  one: {
    object: objRepairShopRegistry,
    metadata: {
      apiName: "tickets",
      displayName: "tickets",
      pluralDisplayName: "tickets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairTicket,
    metadata: {
      apiName: "shop",
      displayName: "shop",
      pluralDisplayName: "shop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shopId",
});

export const actionOpenRepairTicket = defineCreateObjectAction({
  objectType: objRepairTicket,
  apiName: "open-repair-ticket",
  displayName: "Open Repair Ticket",
  description: "Create a new repair ticket from customer intake, capturing device details and fault description.",
  status: "active",
  parameterConfiguration: {
    ticketId: reqStr(),
    deviceModel: reqStr(),
    deviceSerial: reqStr(),
    faultDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunJurisdictionCheck = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "run-jurisdiction-check",
  displayName: "Run Jurisdiction Check",
  description: "Evaluate a device against applicable jurisdiction rules and warranty status to determine repair eligibility.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    jurisdictionCode: reqStr(),
    warrantyStatus: reqStr(),
    safetyClearance: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceRepairPhase = defineCreateObjectAction({
  objectType: objRepairOperation,
  apiName: "advance-repair-phase",
  displayName: "Advance Repair Phase",
  description: "Transition a repair operation to the next phase in the pipeline, recording timing and outcome.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductSafetyScreening = defineCreateObjectAction({
  objectType: objSafetyScreening,
  apiName: "conduct-safety-screening",
  displayName: "Conduct Safety Screening",
  description: "Execute post-repair electrical, mechanical, and thermal safety tests on a repaired device.",
  status: "active",
  parameterConfiguration: {
    screeningId: reqStr(),
    screeningTimestamp: reqTs(),
    electricalTestResult: reqStr(),
    mechanicalTestResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteDeviceReturn = defineCreateObjectAction({
  objectType: objDeviceReturn,
  apiName: "complete-device-return",
  displayName: "Complete Device Return",
  description: "Finalize the return of a repaired device to the customer, recording handoff and billing.",
  status: "active",
  parameterConfiguration: {
    returnId: reqStr(),
    returnTimestamp: reqTs(),
    finalCost: reqDbl(),
    customerSignature: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterRepairShop = defineCreateObjectAction({
  objectType: objRepairShopRegistry,
  apiName: "register-repair-shop",
  displayName: "Register Repair Shop",
  description: "Onboard a new repair shop operator with certification and governance profile.",
  status: "active",
  parameterConfiguration: {
    shopId: reqStr(),
    shopName: reqStr(),
    certificationLevel: reqStr(),
    maxConcurrentTickets: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
