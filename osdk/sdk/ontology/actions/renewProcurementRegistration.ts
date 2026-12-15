import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewProcurementRegistration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRenewal: {
      displayName: 'IsRenewal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    obligationId: {
      displayName: 'ObligationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationFeeZar: {
      displayName: 'RegistrationFeeZar';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    registrationId: {
      displayName: 'RegistrationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedDate: {
      displayName: 'SubmittedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
  };

  /**
   * Initiate a renewal of an expiring procurement registration, creating a new SUBMITTED record linked to the operator.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRenewal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly obligationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationFeeZar?: ActionParam.PrimitiveType<'double'> | null;

    readonly registrationId: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly submittedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a renewal of an expiring procurement registration, creating a new SUBMITTED record linked to the operator.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewProcurementRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewProcurementRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a renewal of an expiring procurement registration, creating a new SUBMITTED record linked to the operator.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiryDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRenewal]
 * @param {ActionParam.PrimitiveType<"string">} [obligationId]
 * @param {ActionParam.PrimitiveType<"double">} [registrationFeeZar]
 * @param {ActionParam.PrimitiveType<"string">} registrationId
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renewProcurementRegistration extends ActionDefinition<renewProcurementRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewProcurementRegistration';
    description: 'Initiate a renewal of an expiring procurement registration, creating a new SUBMITTED record linked to the operator.';
    displayName: 'Renew Procurement Registration';
    modifiedEntities: {
      ProcurementRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: renewProcurementRegistration.ParamsDefinition;
    rid: 'ri.action.renew-procurement-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-procurement-registration';

    signatures: renewProcurementRegistration.Signatures;
  };
  apiName: 'renewProcurementRegistration';
  type: 'action';
  unsanitizedApiName: 'renew-procurement-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewProcurementRegistration: renewProcurementRegistration = {
  apiName: 'renewProcurementRegistration',
  type: 'action',
  unsanitizedApiName: 'renew-procurement-registration',
  osdkMetadata: $osdkMetadata,
};
