import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reportSafetyIncident {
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
    entityId: {
      displayName: 'EntityId';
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
    incidentTimestamp: {
      displayName: 'IncidentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    incidentType: {
      displayName: 'IncidentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resolutionNotes: {
      displayName: 'ResolutionNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Logs a new safety incident against a crew and initiates the governor's hazard-mitigation workflow.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly incidentType: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resolutionNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a new safety incident against a crew and initiates the governor's hazard-mitigation workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reportSafetyIncident.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reportSafetyIncident.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a new safety incident against a crew and initiates the governor's hazard-mitigation workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} incidentTimestamp
 * @param {ActionParam.PrimitiveType<"string">} incidentType
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"string">} [resolutionNotes]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reportSafetyIncident extends ActionDefinition<reportSafetyIncident.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reportSafetyIncident';
    description: "Logs a new safety incident against a crew and initiates the governor's hazard-mitigation workflow.";
    displayName: 'Report Safety Incident';
    modifiedEntities: {
      SafetyIncident: {
        created: true;
        modified: false;
      };
    };
    parameters: reportSafetyIncident.ParamsDefinition;
    rid: 'ri.action.report-safety-incident';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'report-safety-incident';

    signatures: reportSafetyIncident.Signatures;
  };
  apiName: 'reportSafetyIncident';
  type: 'action';
  unsanitizedApiName: 'report-safety-incident';
  osdkMetadata: typeof $osdkMetadata;
}

export const reportSafetyIncident: reportSafetyIncident = {
  apiName: 'reportSafetyIncident',
  type: 'action',
  unsanitizedApiName: 'report-safety-incident',
  osdkMetadata: $osdkMetadata,
};
