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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8183 under ADR-2608130100 and ADR-0093.",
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

export const objOperatorCrew = defineObject({
  apiName: "OperatorCrew",
  displayName: "Operator Crew",
  pluralDisplayName: "Operator Crews",
  description: "A crew of packing, bottling and labelling machine operators assigned to a plant scheduling line.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    iscoCode: str(),
    headcount: int(),
    activeFlag: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantSchedule = defineObject({
  apiName: "PlantSchedule",
  displayName: "Plant Schedule",
  pluralDisplayName: "Plant Schedules",
  description: "A scheduling record for a packing/bottling/labelling production line within a plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lineId: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    throughputRate: dbl(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLogisticsCoordination = defineObject({
  apiName: "LogisticsCoordination",
  displayName: "Logistics Coordination Record",
  pluralDisplayName: "Logistics Coordination Records",
  description: "A record tracking supply-chain coordination events for packaging materials and finished goods.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplyChainRef: str(),
    materialType: str(),
    quantityOrdered: int(),
    deliveryEta: ts(),
    resilienceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "A governor-gated approval checkpoint in the packcoord actor pipeline (intake -> advise -> govern -> decide -> commit).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateStage: str(),
    approvalRequired: bool(),
    escalationLevel: int(),
    lastEvaluated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyAuditLedger = defineObject({
  apiName: "SafetyAuditLedger",
  displayName: "Safety Audit Ledger",
  pluralDisplayName: "Safety Audit Ledgers",
  description: "An immutable audit ledger entry recording worker-safety and industrial-continuity events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCategory: str(),
    severity: str(),
    incidentCount: int(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysaiMeasurement = defineObject({
  apiName: "PhysaiMeasurement",
  displayName: "Physical AI Measurement",
  pluralDisplayName: "Physical AI Measurements",
  description: "A measurement record produced by the physical-AI bot (physai_measure.py) for process-physics validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    probeId: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    validatedFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedToSchedule = defineLink({
  apiName: "crewAssignedToSchedule",
  one: {
    object: objOperatorCrew,
    metadata: {
      apiName: "assignedSchedules",
      displayName: "assignedSchedules",
      pluralDisplayName: "assignedSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantSchedule,
    metadata: {
      apiName: "assignedCrews",
      displayName: "assignedCrews",
      pluralDisplayName: "assignedCrews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScheduleRequiresCoordination = defineLink({
  apiName: "scheduleRequiresCoordination",
  one: {
    object: objPlantSchedule,
    metadata: {
      apiName: "coordinationRecords",
      displayName: "coordinationRecords",
      pluralDisplayName: "coordinationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogisticsCoordination,
    metadata: {
      apiName: "coordinatingSchedule",
      displayName: "coordinatingSchedule",
      pluralDisplayName: "coordinatingSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorGatesSchedule = defineLink({
  apiName: "governorGatesSchedule",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "gatedSchedules",
      displayName: "gatedSchedules",
      pluralDisplayName: "gatedSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantSchedule,
    metadata: {
      apiName: "governingGate",
      displayName: "governingGate",
      pluralDisplayName: "governingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerTracksCrew = defineLink({
  apiName: "auditLedgerTracksCrew",
  one: {
    object: objSafetyAuditLedger,
    metadata: {
      apiName: "trackedCrews",
      displayName: "trackedCrews",
      pluralDisplayName: "trackedCrews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorCrew,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhysaiMeasurementValidatesSchedule = defineLink({
  apiName: "physaiMeasurementValidatesSchedule",
  one: {
    object: objPhysaiMeasurement,
    metadata: {
      apiName: "validatedSchedules",
      displayName: "validatedSchedules",
      pluralDisplayName: "validatedSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantSchedule,
    metadata: {
      apiName: "measurements",
      displayName: "measurements",
      pluralDisplayName: "measurements",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterOperatorCrew = defineCreateObjectAction({
  objectType: objOperatorCrew,
  apiName: "register-operator-crew",
  displayName: "Register Operator Crew",
  description: "Create or update an operator crew record with ISCO-08 8183 occupation reference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewName: reqStr(),
    iscoCode: reqStr(),
    headcount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishPlantSchedule = defineCreateObjectAction({
  objectType: objPlantSchedule,
  apiName: "publish-plant-schedule",
  displayName: "Publish Plant Schedule",
  description: "Publish a new plant scheduling record for a packing/bottling/labelling production line.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lineId: reqStr(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorGate = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "escalate-governor-gate",
  displayName: "Escalate Governor Gate",
  description: "Trigger escalation when a governor gate approval is denied or times out.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateStage: reqStr(),
    approvalRequired: reqBool(),
    escalationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSafetyAudit = defineCreateObjectAction({
  objectType: objSafetyAuditLedger,
  apiName: "record-safety-audit",
  displayName: "Record Safety Audit Entry",
  description: "Append an immutable safety audit entry to the ledger for worker-safety or industrial-continuity tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventCategory: reqStr(),
    severity: reqStr(),
    incidentCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidatePhysaiMeasurement = defineCreateObjectAction({
  objectType: objPhysaiMeasurement,
  apiName: "validate-physai-measurement",
  displayName: "Validate Physical AI Measurement",
  description: "Run physics_spec validation on a physical-AI measurement record against the process-physics solver.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    probeId: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
