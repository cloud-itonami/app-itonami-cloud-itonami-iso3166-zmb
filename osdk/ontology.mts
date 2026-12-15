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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-zmb under ADR-2608130100 and ADR-0093.",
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

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An already-incorporated business entity (co-op, ISCO, UNSPSC segment, or ISIC fork) seeking to enter the Zambian public-procurement market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    incorporationDate: ts(),
    isForeignEntity: bool(),
    annualRevenueZar: dbl(),
    primaryIsicCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistration = defineObject({
  apiName: "ProcurementRegistration",
  displayName: "Procurement Registration",
  pluralDisplayName: "Procurement Registrations",
  description: "A registration record for an operator on the Zambian public-procurement portal (ZPPRA / e-procurement system).",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    status: str(),
    submittedDate: ts(),
    expiryDate: ts(),
    isRenewal: bool(),
    registrationFeeZar: dbl(),
    entityId: str(),
    obligationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxComplianceRecord = defineObject({
  apiName: "TaxComplianceRecord",
  displayName: "Tax Compliance Record",
  pluralDisplayName: "Tax Compliance Records",
  description: "A record tracking an operator's local business and tax registration obligations in Zambia (ZRA, VAT, PAYE, etc.).",
  primaryKeyPropertyApiName: "complianceId",
  titlePropertyApiName: "complianceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    complianceId: str(),
    zraTaxPayerNumber: str(),
    vatRegistrationStatus: str(),
    payeEmployerNumber: str(),
    lastFilingDate: ts(),
    isCompliant: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLocalContentObligation = defineObject({
  apiName: "LocalContentObligation",
  displayName: "Local Content Obligation",
  pluralDisplayName: "Local Content Obligations",
  description: "A local-content rule or obligation applicable to a government contract under the Zambia Local Content and Local Participation Regulations.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    regulationReference: str(),
    minimumLocalContentPercent: dbl(),
    applicableSector: str(),
    effectiveDate: ts(),
    isEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A phase in the market-entry compliance workflow, tracked through the phase state machine (src/marketentry/phase.cljk).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocking: bool(),
    registrationId: str(),
    changeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryChange = defineObject({
  apiName: "RegulatoryChange",
  displayName: "Regulatory Change",
  pluralDisplayName: "Regulatory Changes",
  description: "A monitored regulatory change affecting market-entry or procurement compliance in Zambia.",
  primaryKeyPropertyApiName: "changeId",
  titlePropertyApiName: "changeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    changeId: str(),
    sourceAuthority: str(),
    changeDescription: str(),
    impactLevel: str(),
    detectedAt: ts(),
    requiresAction: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasProcurementRegistration = defineLink({
  apiName: "operatorHasProcurementRegistration",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "procurementRegistrations",
      displayName: "procurementRegistrations",
      pluralDisplayName: "procurementRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorHasTaxCompliance = defineLink({
  apiName: "operatorHasTaxCompliance",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "taxComplianceRecords",
      displayName: "taxComplianceRecords",
      pluralDisplayName: "taxComplianceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxComplianceRecord,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementRegistrationInPhase = defineLink({
  apiName: "procurementRegistrationInPhase",
  one: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "compliancePhases",
      displayName: "compliancePhases",
      pluralDisplayName: "compliancePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "procurementRegistration",
      displayName: "procurementRegistration",
      pluralDisplayName: "procurementRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkLocalContentObligationAppliesToRegistration = defineLink({
  apiName: "localContentObligationAppliesToRegistration",
  one: {
    object: objLocalContentObligation,
    metadata: {
      apiName: "applicableRegistrations",
      displayName: "applicableRegistrations",
      pluralDisplayName: "applicableRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "localContentObligation",
      displayName: "localContentObligation",
      pluralDisplayName: "localContentObligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "obligationId",
});

export const linkRegulatoryChangeAffectsPhase = defineLink({
  apiName: "regulatoryChangeAffectsPhase",
  one: {
    object: objRegulatoryChange,
    metadata: {
      apiName: "affectedPhases",
      displayName: "affectedPhases",
      pluralDisplayName: "affectedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "regulatoryChange",
      displayName: "regulatoryChange",
      pluralDisplayName: "regulatoryChange",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "changeId",
});

export const actionSubmitProcurementRegistration = defineCreateObjectAction({
  objectType: objProcurementRegistration,
  apiName: "submit-procurement-registration",
  displayName: "Submit Procurement Registration",
  description: "Submit a new procurement registration for an operator, transitioning status from DRAFT to SUBMITTED.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    status: reqStr(),
    submittedDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Mark the current compliance phase as completed and transition to the next phase in the workflow.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagTaxNonCompliance = defineCreateObjectAction({
  objectType: objTaxComplianceRecord,
  apiName: "flag-tax-non-compliance",
  displayName: "Flag Tax Non-Compliance",
  description: "Set isCompliant to false and record the reason for tax non-compliance detection.",
  status: "active",
  parameterConfiguration: {
    complianceId: reqStr(),
    zraTaxPayerNumber: reqStr(),
    vatRegistrationStatus: reqStr(),
    payeEmployerNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeRegulatoryChange = defineCreateObjectAction({
  objectType: objRegulatoryChange,
  apiName: "acknowledge-regulatory-change",
  displayName: "Acknowledge Regulatory Change",
  description: "Acknowledge a detected regulatory change and trigger review of affected compliance phases.",
  status: "active",
  parameterConfiguration: {
    changeId: reqStr(),
    sourceAuthority: reqStr(),
    changeDescription: reqStr(),
    impactLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewProcurementRegistration = defineCreateObjectAction({
  objectType: objProcurementRegistration,
  apiName: "renew-procurement-registration",
  displayName: "Renew Procurement Registration",
  description: "Initiate a renewal of an expiring procurement registration, creating a new SUBMITTED record linked to the operator.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    status: reqStr(),
    submittedDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
