import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace acknowledgeRegulatoryChange {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    changeDescription: {
      displayName: 'ChangeDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    changeId: {
      displayName: 'ChangeId';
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
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    impactLevel: {
      displayName: 'ImpactLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresAction: {
      displayName: 'RequiresAction';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceAuthority: {
      displayName: 'SourceAuthority';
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
  };

  /**
   * Acknowledge a detected regulatory change and trigger review of affected compliance phases.
   */
  export interface Params {
    readonly changeDescription: ActionParam.PrimitiveType<'string'>;

    readonly changeId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly impactLevel: ActionParam.PrimitiveType<'string'>;

    readonly requiresAction?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceAuthority: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Acknowledge a detected regulatory change and trigger review of affected compliance phases.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: acknowledgeRegulatoryChange.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<acknowledgeRegulatoryChange.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Acknowledge a detected regulatory change and trigger review of affected compliance phases.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} changeDescription
 * @param {ActionParam.PrimitiveType<"string">} changeId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} impactLevel
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresAction]
 * @param {ActionParam.PrimitiveType<"string">} sourceAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface acknowledgeRegulatoryChange extends ActionDefinition<acknowledgeRegulatoryChange.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acknowledgeRegulatoryChange';
    description: 'Acknowledge a detected regulatory change and trigger review of affected compliance phases.';
    displayName: 'Acknowledge Regulatory Change';
    modifiedEntities: {
      RegulatoryChange: {
        created: true;
        modified: false;
      };
    };
    parameters: acknowledgeRegulatoryChange.ParamsDefinition;
    rid: 'ri.action.acknowledge-regulatory-change';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'acknowledge-regulatory-change';

    signatures: acknowledgeRegulatoryChange.Signatures;
  };
  apiName: 'acknowledgeRegulatoryChange';
  type: 'action';
  unsanitizedApiName: 'acknowledge-regulatory-change';
  osdkMetadata: typeof $osdkMetadata;
}

export const acknowledgeRegulatoryChange: acknowledgeRegulatoryChange = {
  apiName: 'acknowledgeRegulatoryChange',
  type: 'action',
  unsanitizedApiName: 'acknowledge-regulatory-change',
  osdkMetadata: $osdkMetadata,
};
