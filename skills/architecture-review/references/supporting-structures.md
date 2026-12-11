# Supporting structures

## 7. Shared infrastructure

- Require shared modules to provide coherent, genuinely shared responsibilities.
- Identify feature-specific behavior placed in foundational or shared modules.
- Identify shared utilities that duplicate established framework or project capabilities.
- Identify central services, stores and registries accumulating unrelated responsibilities.
- Identify shared abstractions that couple otherwise independent features.
- Assess whether shared infrastructure can evolve without requiring unrelated feature changes.

## 14. Test architecture

- Assess whether architectural boundaries support appropriate isolated testing.
- Identify test infrastructure that unnecessarily couples unrelated features.
- Identify global fixtures and setup that obscure feature dependencies.
- Identify excessive reliance on internal implementation details across module boundaries.
- Assess whether existing integration evidence exercises actual cross-module contracts. Test implementation and functional verification are outside this assessment.
- Identify duplicated testing infrastructure without distinct responsibilities.
- Preserve meaningful coverage and necessary integration boundaries.

## 15. Configuration architecture

- Require clear ownership of application, environment and feature configuration.
- Identify conflicting configuration sources and duplicated authoritative values.
- Identify environment-specific behavior scattered across unrelated modules.
- Identify configuration dependencies that obscure initialization requirements.
- Identify unnecessary configuration layers and speculative options.
- Preserve deployment, security and framework-required configuration boundaries.
