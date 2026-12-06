# Backend Engineering: TECHNOLOGY SPECIFIC GUIDANCE

## Technology-Specific Guidance

- Follow the project's existing layout first. Map each layer in the table above to the framework's own facility, such as its request validation, policy or guard, serializer or response DTO, and queue workers. Don't carry names over from another framework.
- Where the framework leaves structure open, give each feature its own directory or package for its handlers, validation, service, response shapes, jobs and tests.
- Give each feature one service with one public method per workflow. Controllers, jobs and commands call it; a method that only forwards to the ORM doesn't belong in it.
- Validate input with a dedicated request or DTO type that rejects unknown fields, and pass only validated data to services.
- Build responses from explicit fields; never return raw ORM entities.
- Queue jobs after the transaction commits, pass IDs and give each job a stable identity so duplicate delivery is safe.
- When a hosted backend such as Supabase or Firebase is the server, its database carries the layers: row-level security policies or security rules are the authorization layer, constraints and checks validate, and database functions or edge functions run workflows. Every table or collection clients can reach has policies. Privileged keys, such as Supabase's `service_role` key, stay in server-side code and never reach the client.
- Treat the framework's migrate, reset, wipe, push and seed commands as running migrations, seeders or destructive statements under the authorization rule in Persistence and Migrations.
