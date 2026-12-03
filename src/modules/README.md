# Feature modules

The website uses feature modules with explicit public boundaries.

```text
src/
├── app/                 Application composition and providers
├── modules/
│   ├── home/            Page composer, hero and care story
│   ├── prescription/    Prescription actions and desk
│   ├── services/        Service data and index
│   ├── reviews/         Review data, rail and behavior
│   └── contact/         Business information, hours and closing actions
├── shared/              Feature-agnostic UI, layout, hooks and utilities
└── assets/              Source and optimized media
```

## Boundaries

1. Each module exposes its public API only from its `index.js`.
2. Feature modules do not import other feature modules. Only `home/pages/HomePage.jsx` composes module public APIs.
3. `shared` never imports from `modules`; business information is passed through props.
4. Repeated content belongs in `data/*.js`; components map over data.
5. Every media import goes through `shared/lib/media.js` and components resolve a `mediaId`.
6. Design literals live in `shared/styles/tokens.css`. Tailwind owns composition; StyleX is limited to shared stateful variants.
7. Components use named exports and one component per `.jsx` file. Data, hooks and helpers use `.js`.
8. Files inside a module use relative imports for their own module. A module never imports its own `index.js`.
