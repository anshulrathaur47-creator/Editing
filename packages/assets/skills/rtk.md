# RTK — Rust Token Killer

CLI proxy jo AI coding agents (Claude Code, Codex, Cursor, Gemini CLI) ke shell command output ko compress karke LLM token consumption 60-90% tak kam karta hai. Single Rust binary, zero dependencies, 100+ commands supported.

- **Repo:** https://github.com/rtk-ai/rtk
- **Stars:** ~91,851 (30 Dec 2026 check)
- **Licence:** Apache-2.0

## Kaise kaam karta hai

Agent aur shell ke beech baithta hai. `git status` jaise commands ko `rtk git status` mein rewrite karke output filter/compact karta hai — sirf kaam ki information agent tak jaati hai, token bachte hain.

## Install

```bash
# macOS (Homebrew)
brew install rtk

# Linux/macOS quick install
curl -fsSL https://raw.githubusercontent.com/rtk-ai/rtk/refs/heads/master/install.sh | sh

# Cargo se
cargo install --git https://github.com/rtk-ai/rtk
```

## Setup

```bash
rtk init -g            # Claude Code / Copilot
rtk init -g --codex    # Codex
rtk init -g --gemini   # Gemini CLI
rtk init --agent cursor
```

Setup ke baad AI tool restart karo. Savings dekhne ke liye: `rtk gain`

Note: crates.io par ek aur "rtk" (Rust Type Kit) hai — galat package mat install karna, hamesha upar wale GitHub repo se lo.

Source: 30 Dec 2026 ko search karke add kiya gaya.
