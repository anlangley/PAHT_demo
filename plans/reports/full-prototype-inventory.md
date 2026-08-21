# Full Prototype Inventory

## Scope

- Target features: 39.
- Source model features: 35 plus `models/system-admin` root as console reference.
- Current module target: `modules/`.
- Runtime source of truth: `modules/shared/menu-config.js`, `modules/shared/menu.js`, `modules/shared/style.css`.

## Migration Rule

- `models` provides UI and interaction evidence only.
- `docs` provides business rules and field contracts.
- `modules` is the only runnable prototype target.
- Color design follows existing `modules` tokens and shared style.

## Batches

1. Citizen portal.
2. Officer portal.
3. System admin CRUD.
4. System admin operations.
5. Full verification.
