import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRepairShop {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    certificationLevel: {
      displayName: 'CertificationLevel';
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
    governorProfile: {
      displayName: 'GovernorProfile';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    maxConcurrentTickets: {
      displayName: 'MaxConcurrentTickets';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shopId: {
      displayName: 'ShopId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shopName: {
      displayName: 'ShopName';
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
   * Onboard a new repair shop operator with certification and governance profile.
   */
  export interface Params {
    readonly active?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorProfile?: ActionParam.PrimitiveType<'string'> | null;

    readonly maxConcurrentTickets: ActionParam.PrimitiveType<'integer'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shopId: ActionParam.PrimitiveType<'string'>;

    readonly shopName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Onboard a new repair shop operator with certification and governance profile.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRepairShop.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRepairShop.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Onboard a new repair shop operator with certification and governance profile.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [active]
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorProfile]
 * @param {ActionParam.PrimitiveType<"integer">} maxConcurrentTickets
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} shopId
 * @param {ActionParam.PrimitiveType<"string">} shopName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerRepairShop extends ActionDefinition<registerRepairShop.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRepairShop';
    description: 'Onboard a new repair shop operator with certification and governance profile.';
    displayName: 'Register Repair Shop';
    modifiedEntities: {
      RepairShopRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRepairShop.ParamsDefinition;
    rid: 'ri.action.register-repair-shop';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-repair-shop';

    signatures: registerRepairShop.Signatures;
  };
  apiName: 'registerRepairShop';
  type: 'action';
  unsanitizedApiName: 'register-repair-shop';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRepairShop: registerRepairShop = {
  apiName: 'registerRepairShop',
  type: 'action',
  unsanitizedApiName: 'register-repair-shop',
  osdkMetadata: $osdkMetadata,
};
