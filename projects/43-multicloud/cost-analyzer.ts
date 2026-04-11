// Cost Analyzer - 多雲成本分析器
export interface CostMetrics {
  provider: string;
  service: string;
  monthlyCost: number;
  currency: string;
  unit: string;
}

export interface CostReport {
  totalMonthlyCost: number;
  breakdown: CostMetrics[];
  recommendations: string[];
}

export class CostAnalyzer {
  private metrics: CostMetrics[] = [];

  addMetrics(metrics: CostMetrics): void {
    this.metrics.push(metrics);
  }

  generateReport(): CostReport {
    const total = this.metrics.reduce((sum, m) => sum + m.monthlyCost, 0);
    
    return {
      totalMonthlyCost: total,
      breakdown: this.metrics,
      recommendations: this.analyze().map(a => a.suggestion),
    };
  }

  private analyze(): { category: string; suggestion: string }[] {
    const suggestions: { category: string; suggestion: string }[] = [];
    
    const awsCosts = this.metrics.filter(m => m.provider === 'aws');
    const gcpCosts = this.metrics.filter(m => m.provider === 'gcp');
    const azureCosts = this.metrics.filter(m => m.provider === 'azure');

    if (awsCosts.length > 0 && gcpCosts.length > 0) {
      suggestions.push({
        category: 'multi-cloud',
        suggestion: '考慮使用.spot/ preemptible 實例以節省 60-80% 成本',
      });
    }

    return suggestions;
  }
}
