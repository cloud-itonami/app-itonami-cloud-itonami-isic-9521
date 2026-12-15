import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductSafetyScreening {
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
    electricalTestResult: {
      displayName: 'ElectricalTestResult';
      multiplicity: false;
      nullable: false;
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
    mechanicalTestResult: {
      displayName: 'MechanicalTestResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    overallPass: {
      displayName: 'OverallPass';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screeningId: {
      displayName: 'ScreeningId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningScore: {
      displayName: 'ScreeningScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    thermalTestResult: {
      displayName: 'ThermalTestResult';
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
   * Execute post-repair electrical, mechanical, and thermal safety tests on a repaired device.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly electricalTestResult: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mechanicalTestResult: ActionParam.PrimitiveType<'string'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly overallPass?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screeningId: ActionParam.PrimitiveType<'string'>;

    readonly screeningScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly screeningTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly thermalTestResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute post-repair electrical, mechanical, and thermal safety tests on a repaired device.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductSafetyScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductSafetyScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute post-repair electrical, mechanical, and thermal safety tests on a repaired device.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} electricalTestResult
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} mechanicalTestResult
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"boolean">} [overallPass]
 * @param {ActionParam.PrimitiveType<"string">} screeningId
 * @param {ActionParam.PrimitiveType<"double">} [screeningScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [thermalTestResult]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductSafetyScreening extends ActionDefinition<conductSafetyScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductSafetyScreening';
    description: 'Execute post-repair electrical, mechanical, and thermal safety tests on a repaired device.';
    displayName: 'Conduct Safety Screening';
    modifiedEntities: {
      SafetyScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: conductSafetyScreening.ParamsDefinition;
    rid: 'ri.action.conduct-safety-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-safety-screening';

    signatures: conductSafetyScreening.Signatures;
  };
  apiName: 'conductSafetyScreening';
  type: 'action';
  unsanitizedApiName: 'conduct-safety-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductSafetyScreening: conductSafetyScreening = {
  apiName: 'conductSafetyScreening',
  type: 'action',
  unsanitizedApiName: 'conduct-safety-screening',
  osdkMetadata: $osdkMetadata,
};
