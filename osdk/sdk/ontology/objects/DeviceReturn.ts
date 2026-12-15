import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SafetyScreening } from './SafetyScreening.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DeviceReturn {
  export type PropertyKeys =
    | 'createdAt'
    | 'customerSignature'
    | 'egressPermitted'
    | 'executionMode'
    | 'finalCost'
    | 'governanceStatus'
    | 'returnCondition'
    | 'returnId'
    | 'returnTimestamp'
    | 'screeningId'
    | 'updatedAt'
    | 'validationDigest'
    | 'warrantyExtended';

  export interface Links {
    readonly screening: $SingleLinkAccessor<SafetyScreening>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CustomerSignature'
     */
    readonly customerSignature: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FinalCost'
     */
    readonly finalCost: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReturnCondition'
     */
    readonly returnCondition: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReturnId'
     */
    readonly returnId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReturnTimestamp'
     */
    readonly returnTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScreeningId'
     */
    readonly screeningId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WarrantyExtended'
     */
    readonly warrantyExtended: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DeviceReturn, DeviceReturn.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeviceReturn.Props = keyof DeviceReturn.Props,
  > = $Osdk.Instance<DeviceReturn, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeviceReturn.Props = keyof DeviceReturn.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DeviceReturn extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DeviceReturn';
  primaryKeyApiName: 'returnId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DeviceReturn.ObjectSet;
    props: DeviceReturn.Props;
    linksType: DeviceReturn.Links;
    strictProps: DeviceReturn.StrictProps;
    requiredProps: 'returnId';
    apiName: 'DeviceReturn';
    description: 'Record of the repaired device being returned to the customer, including handoff verification and final billing.';
    displayName: 'Device Return';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      screening: $ObjectMetadata.Link<SafetyScreening, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'returnId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CustomerSignature'
       */
      customerSignature: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FinalCost'
       */
      finalCost: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReturnCondition'
       */
      returnCondition: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReturnId'
       */
      returnId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReturnTimestamp'
       */
      returnTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreeningId'
       */
      screeningId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WarrantyExtended'
       */
      warrantyExtended: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.DeviceReturn';
    status: 'ACTIVE';
    titleProperty: 'returnId';
    type: 'object';
    visibility: undefined;
  };
}

export const DeviceReturn = {
  type: 'object',
  apiName: 'DeviceReturn',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'returnId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DeviceReturn',
  },
} satisfies DeviceReturn & { internalDoNotUseMetadata: { rid: string } } as DeviceReturn;
