import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernorDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionTimestamp: {
      displayName: 'DecisionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    decisionType: {
      displayName: 'DecisionType';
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
    isHumanReviewed: {
      displayName: 'IsHumanReviewed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    rationale: {
      displayName: 'Rationale';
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
   * Human-in-the-loop approval of a governor decision that was flagged for escalation.
   */
  export interface Params {
    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decisionType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHumanReviewed: ActionParam.PrimitiveType<'boolean'>;

    readonly rationale?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Human-in-the-loop approval of a governor decision that was flagged for escalation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernorDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernorDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Human-in-the-loop approval of a governor decision that was flagged for escalation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} decisionType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isHumanReviewed
 * @param {ActionParam.PrimitiveType<"string">} [rationale]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernorDecision extends ActionDefinition<approveGovernorDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernorDecision';
    description: 'Human-in-the-loop approval of a governor decision that was flagged for escalation.';
    displayName: 'Approve Governor Decision';
    modifiedEntities: {
      GovernorDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernorDecision.ParamsDefinition;
    rid: 'ri.action.approve-governor-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governor-decision';

    signatures: approveGovernorDecision.Signatures;
  };
  apiName: 'approveGovernorDecision';
  type: 'action';
  unsanitizedApiName: 'approve-governor-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernorDecision: approveGovernorDecision = {
  apiName: 'approveGovernorDecision',
  type: 'action',
  unsanitizedApiName: 'approve-governor-decision',
  osdkMetadata: $osdkMetadata,
};
