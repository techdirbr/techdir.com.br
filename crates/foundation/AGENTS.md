# Foundation agents

Rules: identity/account/profile/organization are the shared foundations. Final authorization decisions always run in the backend (`authorization-core`); clients only pre-validate. Keep public/private profile separation and consent/audit as first-class concerns. No domain crate may depend on UI frameworks, SQLite or platform adapters.
