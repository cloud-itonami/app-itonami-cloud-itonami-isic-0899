import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objQuarrySite = defineObject({
  apiName: "QuarrySite",
  displayName: "Quarry Site",
  pluralDisplayName: "Quarry Sites",
  description: "A physical quarry-extraction site operating under ISIC 0899 n.e.c. classification, producing industrial abrasives such as quartz and feldspar.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    regionCode: str(),
    extractionCapacityTonsPerDay: dbl(),
    operationalStatus: str(),
    lastInspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMineralProductLine = defineObject({
  apiName: "MineralProductLine",
  displayName: "Mineral Product Line",
  pluralDisplayName: "Mineral Product Lines",
  description: "A distinct mineral product line produced at a quarry site under the n.e.c. category, such as quartz grit or feldspar concentrate.",
  primaryKeyPropertyApiName: "productLineId",
  titlePropertyApiName: "productLineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    productLineId: str(),
    productName: str(),
    gradeSpecification: str(),
    annualOutputTons: dbl(),
    isCertified: bool(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQuarryOperationPhase = defineObject({
  apiName: "QuarryOperationPhase",
  displayName: "Quarry Operation Phase",
  pluralDisplayName: "Quarry Operation Phases",
  description: "A discrete phase in the quarry-operations lifecycle (intake, advise, govern, decide, commit/hold) as modeled by the langgraph-clj StateGraph.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    isHumanApprovalRequired: bool(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisoryRecommendation = defineObject({
  apiName: "AdvisoryRecommendation",
  displayName: "Advisory Recommendation",
  pluralDisplayName: "Advisory Recommendations",
  description: "A recommendation produced by the QuarryOpsAdvisor during the advise phase, informing the site governor's decision.",
  primaryKeyPropertyApiName: "recommendationId",
  titlePropertyApiName: "recommendationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recommendationId: str(),
    recommendationText: str(),
    riskScore: dbl(),
    confidenceLevel: str(),
    generatedAt: ts(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A binding decision made by the QuarrySiteGovernor during the govern/decide phase, including commit or hold outcomes.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    decidedBy: str(),
    rationale: str(),
    decidedAt: ts(),
    recommendationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit-ledger record capturing state transitions, approvals, and governance events for traceability.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteProducesProductLine = defineLink({
  apiName: "siteProducesProductLine",
  one: {
    object: objQuarrySite,
    metadata: {
      apiName: "productLines",
      displayName: "productLines",
      pluralDisplayName: "productLines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMineralProductLine,
    metadata: {
      apiName: "producingSite",
      displayName: "producingSite",
      pluralDisplayName: "producingSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkSiteHasOperationPhase = defineLink({
  apiName: "siteHasOperationPhase",
  one: {
    object: objQuarrySite,
    metadata: {
      apiName: "operationPhases",
      displayName: "operationPhases",
      pluralDisplayName: "operationPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuarryOperationPhase,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkPhaseYieldsRecommendation = defineLink({
  apiName: "phaseYieldsRecommendation",
  one: {
    object: objQuarryOperationPhase,
    metadata: {
      apiName: "recommendations",
      displayName: "recommendations",
      pluralDisplayName: "recommendations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisoryRecommendation,
    metadata: {
      apiName: "sourcePhase",
      displayName: "sourcePhase",
      pluralDisplayName: "sourcePhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkRecommendationInformsDecision = defineLink({
  apiName: "recommendationInformsDecision",
  one: {
    object: objAdvisoryRecommendation,
    metadata: {
      apiName: "informedDecisions",
      displayName: "informedDecisions",
      pluralDisplayName: "informedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "supportingRecommendation",
      displayName: "supportingRecommendation",
      pluralDisplayName: "supportingRecommendation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recommendationId",
});

export const linkDecisionRecordedInLedger = defineLink({
  apiName: "decisionRecordedInLedger",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceDecision",
      displayName: "sourceDecision",
      pluralDisplayName: "sourceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionRegisterQuarrySite = defineCreateObjectAction({
  objectType: objQuarrySite,
  apiName: "register-quarry-site",
  displayName: "Register Quarry Site",
  description: "Registers a new quarry-extraction site under ISIC 0899 n.e.c. classification with initial operational parameters.",
  status: "active",
  parameterConfiguration: {
    siteId: reqStr(),
    siteName: reqStr(),
    regionCode: reqStr(),
    extractionCapacityTonsPerDay: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateOperationPhase = defineCreateObjectAction({
  objectType: objQuarryOperationPhase,
  apiName: "initiate-operation-phase",
  displayName: "Initiate Operation Phase",
  description: "Transitions a quarry site into a new lifecycle phase (intake, advise, govern, decide, commit, or hold).",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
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

export const actionGenerateAdvisoryRecommendation = defineCreateObjectAction({
  objectType: objAdvisoryRecommendation,
  apiName: "generate-advisory-recommendation",
  displayName: "Generate Advisory Recommendation",
  description: "Produces an advisory recommendation from the QuarryOpsAdvisor for a given operation phase.",
  status: "active",
  parameterConfiguration: {
    recommendationId: reqStr(),
    recommendationText: reqStr(),
    riskScore: reqDbl(),
    confidenceLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "record-governance-decision",
  displayName: "Record Governance Decision",
  description: "Records a binding commit, hold, or escalate decision by the QuarrySiteGovernor or human approver.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    decidedBy: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger capturing a state transition or governance event.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
