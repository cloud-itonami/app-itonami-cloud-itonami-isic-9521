import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { JurisdictionAssessment } from './JurisdictionAssessment.js';
import type { RepairOperation } from './RepairOperation.js';
import type { RepairShopRegistry } from './RepairShopRegistry.js';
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

export namespace RepairTicket {
  export type PropertyKeys =
    | 'createdAt'
    | 'deviceModel'
    | 'deviceSerial'
    | 'egressPermitted'
    | 'estimatedCost'
    | 'executionMode'
    | 'faultDescription'
    | 'governanceStatus'
    | 'intakeTimestamp'
    | 'shopId'
    | 'status'
    | 'ticketId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assessments: JurisdictionAssessment.ObjectSet;
    readonly operations: RepairOperation.ObjectSet;
    readonly shop: $SingleLinkAccessor<RepairShopRegistry>;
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
     *   display name: 'DeviceModel'
     */
    readonly deviceModel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeviceSerial'
     */
    readonly deviceSerial: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedCost'
     */
    readonly estimatedCost: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FaultDescription'
     */
    readonly faultDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeTimestamp'
     */
    readonly intakeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShopId'
     */
    readonly shopId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TicketId'
     */
    readonly ticketId: $PropType['string'];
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RepairTicket, RepairTicket.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RepairTicket.Props = keyof RepairTicket.Props,
  > = $Osdk.Instance<RepairTicket, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RepairTicket.Props = keyof RepairTicket.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RepairTicket extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RepairTicket';
  primaryKeyApiName: 'ticketId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RepairTicket.ObjectSet;
    props: RepairTicket.Props;
    linksType: RepairTicket.Links;
    strictProps: RepairTicket.StrictProps;
    requiredProps: 'ticketId';
    apiName: 'RepairTicket';
    description: 'A customer-initiated repair request for a consumer electronic device, tracking the full lifecycle from intake to return.';
    displayName: 'Repair Ticket';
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
      assessments: $ObjectMetadata.Link<JurisdictionAssessment, true>;
      operations: $ObjectMetadata.Link<RepairOperation, true>;
      shop: $ObjectMetadata.Link<RepairShopRegistry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'ticketId';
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
       *   display name: 'DeviceModel'
       */
      deviceModel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeviceSerial'
       */
      deviceSerial: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedCost'
       */
      estimatedCost: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FaultDescription'
       */
      faultDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeTimestamp'
       */
      intakeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShopId'
       */
      shopId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TicketId'
       */
      ticketId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    };
    rid: 'ri.RepairTicket';
    status: 'ACTIVE';
    titleProperty: 'ticketId';
    type: 'object';
    visibility: undefined;
  };
}

export const RepairTicket = {
  type: 'object',
  apiName: 'RepairTicket',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'ticketId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RepairTicket',
  },
} satisfies RepairTicket & { internalDoNotUseMetadata: { rid: string } } as RepairTicket;
