# Android agent guidance

Status: planned folder; no Android code has been implemented yet.

Planned stack: Kotlin + Jetpack Compose + Material 3, ViewModel/StateFlow, Coroutines/Flow, Navigation Compose, Room only for meaningful local structure, DataStore for preferences, WorkManager for deferred sync, Kotlinx Serialization, and one chosen HTTP stack (Ktor Client or Retrofit/OkHttp). DI (Koin or Hilt) is chosen when the app size justifies it.

Rules:

- The same backend and business rules as Web; never implement a rule only on Android.
- Shareable domain logic lives in Rust and reaches Kotlin through UniFFI bindings; Android APIs (lifecycle, permissions, notifications, Keystore) stay in Kotlin.
- Credentials use Android Keystore; no server secret in the app.
- Room is the Android storage driver; the storage contract may be shared, the driver need not be.
- Verify on emulator and, where needed, a real device; an emulator-only pass does not prove device behavior.
