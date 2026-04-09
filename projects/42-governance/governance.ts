export interface DataGovernancePolicy {
  data_classification: Record<string, boolean>
  retention_policy: { data_type: string; retention_days: number }
}

export class Governance {
  constructor(private policy: DataGovernancePolicy) {}
  validate(): boolean {
    return !!this.policy?.data_classification
  }
}
