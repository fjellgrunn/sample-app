# Trace a widget from API to cache

Use the widget application to follow a request from Next.js 16 through Express to SQLite. It is a public example of a **Fjell 4.x consumer**. Its manifest sets `private: true` to prevent npm publication. Keep that setting.

For new Fjell 5 projects, use the [Node.js Lab](https://github.com/fjellgrunn/example-node/tree/v0.1.0) or [Matchday](https://getfjell.com/example-matchday.html). Reusing this example's dependency versions would start a new application on the older stack.

A widget type and a widget have independent keys. A component belongs to the widget that contains it. A cache may hold one widget, a list and several filtered results at once. Saving the row alone does not tell a user which of those reads is current.

| Question | Starting point |
| --- | --- |
| What API and cache are constructed? | [Run the client tests](usage.md) |
| What state should change after a save? | [Trace the write](integration.md) |
| What should an agent demonstrate? | [Run the playbook](playbooks.md) |
| Which copies need to change after an edit? | [Read the related chapters](https://getfjell.com/books.html#route-cache) |
