import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MineralProductLine } from './MineralProductLine.js';
import type { QuarryOperationPhase } from './QuarryOperationPhase.js';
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

export namespace QuarrySite {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'extractionCapacityTonsPerDay'
    | 'governanceStatus'
    | 'lastInspectionDate'
    | 'operationalStatus'
    | 'regionCode'
    | 'siteId'
    | 'siteName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operationPhases: QuarryOperationPhase.ObjectSet;
    readonly productLines: MineralProductLine.ObjectSet;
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
     *   display name: 'ExtractionCapacityTonsPerDay'
     */
    readonly extractionCapacityTonsPerDay: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectionDate'
     */
    readonly lastInspectionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationalStatus'
     */
    readonly operationalStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionCode'
     */
    readonly regionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SiteName'
     */
    readonly siteName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<QuarrySite, QuarrySite.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QuarrySite.Props = keyof QuarrySite.Props,
  > = $Osdk.Instance<QuarrySite, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QuarrySite.Props = keyof QuarrySite.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface QuarrySite extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'QuarrySite';
  primaryKeyApiName: 'siteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: QuarrySite.ObjectSet;
    props: QuarrySite.Props;
    linksType: QuarrySite.Links;
    strictProps: QuarrySite.StrictProps;
    requiredProps: 'siteId';
    apiName: 'QuarrySite';
    description: 'A physical quarry-extraction site operating under ISIC 0899 n.e.c. classification, producing industrial abrasives such as quartz and feldspar.';
    displayName: 'Quarry Site';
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
      operationPhases: $ObjectMetadata.Link<QuarryOperationPhase, true>;
      productLines: $ObjectMetadata.Link<MineralProductLine, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'siteId';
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
       *   display name: 'ExtractionCapacityTonsPerDay'
       */
      extractionCapacityTonsPerDay: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectionDate'
       */
      lastInspectionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationalStatus'
       */
      operationalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionCode'
       */
      regionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteName'
       */
      siteName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.QuarrySite';
    status: 'ACTIVE';
    titleProperty: 'siteId';
    type: 'object';
    visibility: undefined;
  };
}

export const QuarrySite = {
  type: 'object',
  apiName: 'QuarrySite',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'siteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.QuarrySite',
  },
} satisfies QuarrySite & { internalDoNotUseMetadata: { rid: string } } as QuarrySite;
