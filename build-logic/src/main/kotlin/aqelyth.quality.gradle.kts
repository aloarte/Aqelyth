plugins {
    id("dev.detekt")
    id("org.jetbrains.kotlinx.kover")
}

val libs = versionCatalogs.named("libs")

dependencies {
    detektPlugins(libs.findLibrary("detekt-rules-ktlint").get())
}

detekt {
    buildUponDefaultConfig = true
    config.setFrom(rootProject.file("config/detekt/detekt.yml"))
}

kover {
    reports {
        filters {
            excludes {
                annotatedBy("androidx.compose.ui.tooling.preview.Preview")
            }
        }
        verify {
            rule {
                minBound(90)
            }
        }
    }
}
