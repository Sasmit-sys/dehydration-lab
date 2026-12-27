# Universal Dehydration Science Engine

A modular, scientifically rigorous dehydration planning tool based on composite food matrix archetypes, mass balance, and psychrometrics.

## Structure
- `data/`: JSON configuration for food matrices.
- `js/`: Pure math engine and scoped UI controller.
- `css/`: Styles strictly scoped to `#dehydration-engine`.
- `tests/`: Node.js native tests for the math engine.

## Testing
Run `node --test tests/engine.test.mjs` to verify the core physics.
