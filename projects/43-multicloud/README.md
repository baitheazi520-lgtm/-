# MultiCloud Orchestrator — 多雲部署管理原型

此專案為 43-MultiCloud 的原型實作，實現跨 AWS、GCP、Azure 的統一部署管理。

## 主要功能

- 多雲統一配置管理
- 跨平台部署自動化
- 成本優化分析
- 資源調度策略

## 專案結構

```
43-multicloud/
├── src/
│   ├── providers/     # 各雲端平台適配器
│   ├── deployer.ts    # 統一部署器
│   └── cost-analyzer.ts
├── configs/           # 各平台配置
├── terraform/         # IaC 腳本
└── README.md
```

## 快速開始

```bash
npm install
npm run deploy -- --provider aws
```
