import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeDeviceReturn {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    customerSignature: {
      displayName: 'CustomerSignature';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    finalCost: {
      displayName: 'FinalCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    returnCondition: {
      displayName: 'ReturnCondition';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    returnId: {
      displayName: 'ReturnId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    returnTimestamp: {
      displayName: 'ReturnTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    screeningId: {
      displayName: 'ScreeningId';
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
    warrantyExtended: {
      displayName: 'WarrantyExtended';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Finalize the return of a repaired device to the customer, recording handoff and billing.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly customerSignature: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalCost: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly returnCondition?: ActionParam.PrimitiveType<'string'> | null;

    readonly returnId: ActionParam.PrimitiveType<'string'>;

    readonly returnTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly screeningId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly warrantyExtended?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize the return of a repaired device to the customer, recording handoff and billing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeDeviceReturn.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeDeviceReturn.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize the return of a repaired device to the customer, recording handoff and billing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} customerSignature
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} finalCost
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [returnCondition]
 * @param {ActionParam.PrimitiveType<"string">} returnId
 * @param {ActionParam.PrimitiveType<"timestamp">} returnTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [screeningId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [warrantyExtended]
 */
export interface completeDeviceReturn extends ActionDefinition<completeDeviceReturn.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeDeviceReturn';
    description: 'Finalize the return of a repaired device to the customer, recording handoff and billing.';
    displayName: 'Complete Device Return';
    modifiedEntities: {
      DeviceReturn: {
        created: true;
        modified: false;
      };
    };
    parameters: completeDeviceReturn.ParamsDefinition;
    rid: 'ri.action.complete-device-return';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-device-return';

    signatures: completeDeviceReturn.Signatures;
  };
  apiName: 'completeDeviceReturn';
  type: 'action';
  unsanitizedApiName: 'complete-device-return';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeDeviceReturn: completeDeviceReturn = {
  apiName: 'completeDeviceReturn',
  type: 'action',
  unsanitizedApiName: 'complete-device-return',
  osdkMetadata: $osdkMetadata,
};
