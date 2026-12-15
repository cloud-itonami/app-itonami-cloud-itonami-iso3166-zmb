import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagTaxNonCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceId: {
      displayName: 'ComplianceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastFilingDate: {
      displayName: 'LastFilingDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    payeEmployerNumber: {
      displayName: 'PayeEmployerNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vatRegistrationStatus: {
      displayName: 'VatRegistrationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    zraTaxPayerNumber: {
      displayName: 'ZraTaxPayerNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Set isCompliant to false and record the reason for tax non-compliance detection.
   */
  export interface Params {
    readonly complianceId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastFilingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly payeEmployerNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vatRegistrationStatus: ActionParam.PrimitiveType<'string'>;

    readonly zraTaxPayerNumber: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set isCompliant to false and record the reason for tax non-compliance detection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagTaxNonCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagTaxNonCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set isCompliant to false and record the reason for tax non-compliance detection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} complianceId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastFilingDate]
 * @param {ActionParam.PrimitiveType<"string">} payeEmployerNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vatRegistrationStatus
 * @param {ActionParam.PrimitiveType<"string">} zraTaxPayerNumber
 */
export interface flagTaxNonCompliance extends ActionDefinition<flagTaxNonCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagTaxNonCompliance';
    description: 'Set isCompliant to false and record the reason for tax non-compliance detection.';
    displayName: 'Flag Tax Non-Compliance';
    modifiedEntities: {
      TaxComplianceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: flagTaxNonCompliance.ParamsDefinition;
    rid: 'ri.action.flag-tax-non-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-tax-non-compliance';

    signatures: flagTaxNonCompliance.Signatures;
  };
  apiName: 'flagTaxNonCompliance';
  type: 'action';
  unsanitizedApiName: 'flag-tax-non-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagTaxNonCompliance: flagTaxNonCompliance = {
  apiName: 'flagTaxNonCompliance',
  type: 'action',
  unsanitizedApiName: 'flag-tax-non-compliance',
  osdkMetadata: $osdkMetadata,
};
