pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}
// The Android application module is added in the first Android sprint.
// Kotlin, Compose BOM, AGP and the HTTP/DI choices are pinned there, not here.
rootProject.name = "techdir-android"
