# Project Structure

## Organization Philosophy

**Domain-separated configuration**: Slash commands (`.claude/`), framework settings (`.kiro/settings/`), project memory (`.kiro/steering/`), and ephemeral specs (`.kiro/specs/`) are isolated to support independent evolution and clear ownership boundaries.

## Directory Patterns

### Slash Commands
**Location**: `.claude/commands/kiro/`
**Purpose**: AI agent entrypoints for spec lifecycle operations
**Example**: `spec-init.md`, `spec-requirements.md`, `steering.md`

**Structure**:
```markdown
---
description: Brief description
allowed-tools: Bash, Read, Write, Glob
argument-hint: <feature-name>
---
# Title
<background_information>...</background_information>
<instructions>...</instructions>
```

### Framework Settings
**Location**: `.kiro/settings/`
**Purpose**: Templates, rules, and principles (not project-specific)
**Example**: `templates/steering/product.md`, `rules/steering-principles.md`

**Sub-patterns**:
- `templates/steering/`: Core steering templates (product, tech, structure)
- `templates/steering-custom/`: Optional steering templates (api-standards, testing)
- `templates/specs/`: Spec file templates (init.json, requirements.md, design.md)
- `rules/`: Behavioral guidelines for agents (design-principles.md, gap-analysis.md)

### Project Memory (Steering)
**Location**: `.kiro/steering/`
**Purpose**: Persistent project knowledge guiding AI across sessions
**Example**: `product.md`, `tech.md`, `structure.md`, custom files

**Principles**:
- Document patterns, not catalogs
- User-editable and version-controlled
- All files loaded as context for specs

### Specifications
**Location**: `.kiro/specs/[feature-name]/`
**Purpose**: Feature-specific development artifacts
**Example**: `simple-chat-app/spec.json`, `simple-chat-app/requirements.md`

**Lifecycle Files**:
```
spec.json           # Metadata (status, timestamps, language)
requirements.md     # EARS-formatted requirements
research.md         # Discovery notes (optional)
design.md           # Technical design
tasks.md            # Implementation tasks
```

## Naming Conventions

- **Directories**: `kebab-case` (e.g., `simple-chat-app`, `steering-custom`)
- **Slash Commands**: `kebab-case.md` (e.g., `spec-init.md`, `validate-design.md`)
- **Steering Files**: `lowercase.md` (e.g., `product.md`, `api-standards.md`)
- **Spec Directories**: Auto-generated from description, numbered if conflicts (e.g., `feature-name-2`)

## Import Organization

Not applicable—framework uses file system paths for references.

**Path Conventions**:
```bash
# Absolute references in slash commands
.kiro/settings/templates/specs/init.json
.kiro/steering/product.md

# Relative references in documentation
templates/steering/product.md (from .kiro/settings/)
```

## Code Organization Principles

- **Separation of Concerns**: Commands (execution) vs templates (structure) vs steering (knowledge)
- **User Sovereignty**: `.kiro/steering/` is user territory; agents add but don't replace
- **Phase Isolation**: Each spec phase has dedicated files; no premature generation
- **Template Customization**: Framework adapts via `.kiro/settings/` without code changes

---
_created_at: 2025-12-02_
