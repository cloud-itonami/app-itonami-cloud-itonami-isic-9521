import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runJurisdictionCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assessmentTimestamp: {
      displayName: 'AssessmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regulatoryNotes: {
      displayName: 'RegulatoryNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    safetyClearance: {
      displayName: 'SafetyClearance';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ticketId: {
      displayName: 'TicketId';
      multiplicity: false;
      nullable: true;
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
    warrantyStatus: {
      displayName: 'WarrantyStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Evaluate a device against applicable jurisdiction rules and warranty status to determine repair eligibility.
   */
  export interface Params {
    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly assessmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly regulatoryNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly safetyClearance: ActionParam.PrimitiveType<'boolean'>;

    readonly ticketId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly warrantyStatus: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate a device against applicable jurisdiction rules and warranty status to determine repair eligibility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runJurisdictionCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runJurisdictionCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluate a device against applicable jurisdiction rules and warranty status to determine repair eligibility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} [regulatoryNotes]
 * @param {ActionParam.PrimitiveType<"boolean">} safetyClearance
 * @param {ActionParam.PrimitiveType<"string">} [ticketId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} warrantyStatus
 */
export interface runJurisdictionCheck extends ActionDefinition<runJurisdictionCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runJurisdictionCheck';
    description: 'Evaluate a device against applicable jurisdiction rules and warranty status to determine repair eligibility.';
    displayName: 'Run Jurisdiction Check';
    modifiedEntities: {
      JurisdictionAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: runJurisdictionCheck.ParamsDefinition;
    rid: 'ri.action.run-jurisdiction-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-jurisdiction-check';

    signatures: runJurisdictionCheck.Signatures;
  };
  apiName: 'runJurisdictionCheck';
  type: 'action';
  unsanitizedApiName: 'run-jurisdiction-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const runJurisdictionCheck: runJurisdictionCheck = {
  apiName: 'runJurisdictionCheck',
  type: 'action',
  unsanitizedApiName: 'run-jurisdiction-check',
  osdkMetadata: $osdkMetadata,
};
