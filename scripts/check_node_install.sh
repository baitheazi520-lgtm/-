#!/usr/bin/env bash
set -euo pipefail

echo "=== Node.js 安裝檢查腳本 ==="
echo

echo "1) 尋找 Node 路徑與版本"
node_path="$(command -v node || true)"
if [[ -z "$node_path" ]]; then
  echo "Node 未在 PATH 中。請確認已安裝並正確設定 PATH。"
  exit 0
fi
real_path="$(command -v realpath >/dev/null 2>&1 && realpath "$node_path" 2>/dev/null || (command -v readlink >/dev/null 2>&1 && readlink -f "$node_path" 2>/dev/null) || echo "$node_path")"
node_ver="$(node -v 2>/dev/null || true)"
npm_ver="$(command -v npm >/dev/null 2>&1 && npm -v 2>/dev/null || echo "未安裝")"
echo "- Node 路徑 (實際路徑): ${real_path:-$node_path}"
echo "- Node 版本: ${node_ver:-未取得版本}"
echo "- npm 版本: ${npm_ver}"
echo "- PATH 中的 Node: $node_path"
echo

echo "2) 進階檢查項"
echo "a) 是否為 NVM 安裝來源？"
if [[ "$real_path" == *".nvm"* ]] || [[ "${NVM_DIR:-}" != "" ]]; then
  echo "   可能透過 NVM 安裝：$real_path"
else
  echo "   可能非 NVM 安裝"
fi
echo "b) 是否為 Homebrew 安裝來源？"
if command -v brew >/dev/null 2>&1; then
  brew_prefix="$(brew --prefix 2>/dev/null || true)"
  if [[ -x "${brew_prefix}/bin/node" ]]; then
    echo "   是透過 Homebrew 安裝：${brew_prefix}/bin/node"
  else
    echo "   未在 Homebrew 前綴找到 node，但可能存在非 brew 路徑的 Node：$real_path"
  fi
else
  echo "   系統未安裝 brew，無法判定。"
fi
echo "c) 其他常見路徑檢查"
if [ -L "$real_path" ]; then
  echo "   路徑為符號連結，實際指向：$(readlink -f "$real_path" 2>/dev/null || echo "$real_path")"
fi
echo "d) 額外檔案資訊"
ls -la "$real_path" 2>/dev/null || true
echo

echo "3) 總結"
echo "Node 安裝來源與路徑判定已顯示。若需，我可以再幫你把結果寫入到日誌檔或整合成 CI 檢查步驟。"
