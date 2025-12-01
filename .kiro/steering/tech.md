# Technology Stack

## Architecture

Markdown-based configuration system with JSON metadata, designed for Claude Code slash commands and AI agent workflows.

## Core Technologies

- **Platform**: Claude Code CLI (Anthropic)
- **Language**: Markdown for documentation, JSON for metadata
- **Runtime**: AI agent execution environment (Claude Sonnet 4+)

## Key Libraries

Not applicable—framework uses native file system operations and Claude Code tool ecosystem.

## Development Standards

### File Organization
- Slash commands: `.claude/commands/kiro/*.md` (YAML frontmatter + instructions)
- Configuration: `.kiro/settings/` (templates, rules, principles)
- Steering: `.kiro/steering/` (project memory, user-editable)
- Specifications: `.kiro/specs/[feature]/` (ephemeral, per-feature)

### Content Format
- **Slash Commands**: YAML frontmatter (`description`, `allowed-tools`, `argument-hint`) + structured Markdown (background, instructions, tool guidance, output description, safety)
- **Templates**: Markdown with placeholders (`{{FEATURE_NAME}}`, `{{TIMESTAMP}}`)
- **Metadata**: JSON for spec state tracking (`spec.json`)

### Code Quality
- Markdown follows CommonMark specification
- JSON validated for structure (status flags, timestamps, language config)
- No code linting—content validated through AI agent execution

## Development Environment

### Required Tools
- Claude Code CLI (latest)
- File system access for `.kiro/` and `.claude/` directories

### Common Commands
```bash
# Initialize spec: /kiro:spec-init "description"
# Requirements: /kiro:spec-requirements {feature}
# Design: /kiro:spec-design {feature} [-y]
# Tasks: /kiro:spec-tasks {feature} [-y]
# Implementation: /kiro:spec-impl {feature} [tasks]
# Steering: /kiro:steering
```

## Key Technical Decisions

- **Markdown over DSL**: Human-readable, version-control friendly, AI-native format
- **Slash Commands over CLI**: Integrated into Claude Code workflow, context-aware
- **File-based State**: No database—specs and steering persist as files for transparency
- **Phase Separation**: Explicit approval gates prevent premature implementation
- **Template-Driven**: Customizable via `.kiro/settings/templates/` without code changes

---
_created_at: 2025-12-02_
