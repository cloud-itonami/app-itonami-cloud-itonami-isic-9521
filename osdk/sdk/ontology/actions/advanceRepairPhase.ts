import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceRepairPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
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
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    outcome: {
      displayName: 'Outcome';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    partsUsed: {
      displayName: 'PartsUsed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    technicianId: {
      displayName: 'TechnicianId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
  };

  /**
   * Transition a repair operation to the next phase in the pipeline, recording timing and outcome.
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly outcome?: ActionParam.PrimitiveType<'string'> | null;

    readonly partsUsed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly technicianId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ticketId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition a repair operation to the next phase in the pipeline, recording timing and outcome.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceRepairPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceRepairPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition a repair operation to the next phase in the pipeline, recording timing and outcome.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"string">} [outcome]
 * @param {ActionParam.PrimitiveType<"integer">} [partsUsed]
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"string">} [technicianId]
 * @param {ActionParam.PrimitiveType<"string">} [ticketId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceRepairPhase extends ActionDefinition<advanceRepairPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceRepairPhase';
    description: 'Transition a repair operation to the next phase in the pipeline, recording timing and outcome.';
    displayName: 'Advance Repair Phase';
    modifiedEntities: {
      RepairOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceRepairPhase.ParamsDefinition;
    rid: 'ri.action.advance-repair-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-repair-phase';

    signatures: advanceRepairPhase.Signatures;
  };
  apiName: 'advanceRepairPhase';
  type: 'action';
  unsanitizedApiName: 'advance-repair-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceRepairPhase: advanceRepairPhase = {
  apiName: 'advanceRepairPhase',
  type: 'action',
  unsanitizedApiName: 'advance-repair-phase',
  osdkMetadata: $osdkMetadata,
};
