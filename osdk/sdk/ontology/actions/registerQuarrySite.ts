import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerQuarrySite {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    extractionCapacityTonsPerDay: {
      displayName: 'ExtractionCapacityTonsPerDay';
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
    lastInspectionDate: {
      displayName: 'LastInspectionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    regionCode: {
      displayName: 'RegionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteName: {
      displayName: 'SiteName';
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
   * Registers a new quarry-extraction site under ISIC 0899 n.e.c. classification with initial operational parameters.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractionCapacityTonsPerDay: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastInspectionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operationalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly siteId: ActionParam.PrimitiveType<'string'>;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new quarry-extraction site under ISIC 0899 n.e.c. classification with initial operational parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerQuarrySite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerQuarrySite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new quarry-extraction site under ISIC 0899 n.e.c. classification with initial operational parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} extractionCapacityTonsPerDay
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectionDate]
 * @param {ActionParam.PrimitiveType<"string">} [operationalStatus]
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"string">} siteId
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerQuarrySite extends ActionDefinition<registerQuarrySite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerQuarrySite';
    description: 'Registers a new quarry-extraction site under ISIC 0899 n.e.c. classification with initial operational parameters.';
    displayName: 'Register Quarry Site';
    modifiedEntities: {
      QuarrySite: {
        created: true;
        modified: false;
      };
    };
    parameters: registerQuarrySite.ParamsDefinition;
    rid: 'ri.action.register-quarry-site';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-quarry-site';

    signatures: registerQuarrySite.Signatures;
  };
  apiName: 'registerQuarrySite';
  type: 'action';
  unsanitizedApiName: 'register-quarry-site';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerQuarrySite: registerQuarrySite = {
  apiName: 'registerQuarrySite',
  type: 'action',
  unsanitizedApiName: 'register-quarry-site',
  osdkMetadata: $osdkMetadata,
};
