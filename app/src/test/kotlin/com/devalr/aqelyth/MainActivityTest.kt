package com.devalr.aqelyth

import android.content.Intent
import android.content.pm.PackageManager.ResolveInfoFlags
import android.view.WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS
import android.view.WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.graphics.toPixelMap
import androidx.compose.ui.semantics.SemanticsActions.GetTextLayoutResult
import androidx.compose.ui.test.SemanticsNodeInteraction
import androidx.compose.ui.test.captureToImage
import androidx.compose.ui.test.junit4.v2.createEmptyComposeRule
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performSemanticsAction
import androidx.compose.ui.text.TextLayoutResult
import androidx.compose.ui.unit.toSize
import androidx.test.core.app.ActivityScenario
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.annotation.GraphicsMode
import org.robolectric.annotation.GraphicsMode.Mode.NATIVE

private const val ENGLISH_GREETING = "Hello, Aqelyth!"
private const val SPANISH_GREETING = "¡Hola, Aqelyth!"
private const val LARGEST_FONT_SCALE = 2f
private const val MAXIMUM_DARK_LUMINANCE = 0.05f
private const val MINIMUM_CONTRAST = 4.5f

@RunWith(RobolectricTestRunner::class)
@GraphicsMode(NATIVE)
class MainActivityTest {

    @get:Rule
    val composeRule = createEmptyComposeRule()

    @Test
    fun `GIVEN the installed app WHEN the launcher lists it THEN it shows its name and icon`() {
        // GIVEN
        val app = RuntimeEnvironment.getApplication()
        val launcherIntent = Intent(Intent.ACTION_MAIN)
            .addCategory(Intent.CATEGORY_LAUNCHER)
            .setPackage(app.packageName)

        // WHEN
        val entry = app.packageManager
            .queryIntentActivities(launcherIntent, ResolveInfoFlags.of(0))
            .single()

        // THEN
        assertEquals("Aqelyth", entry.loadLabel(app.packageManager).toString())
        assertEquals(R.mipmap.ic_launcher, entry.iconResource)
    }

    @Test
    fun `GIVEN a device in Spanish WHEN the app opens THEN the greeting is in Spanish`() {
        // GIVEN
        RuntimeEnvironment.setQualifiers("+es")

        // WHEN
        ActivityScenario.launch(MainActivity::class.java)

        // THEN
        assertWholeGreetingIsShown(SPANISH_GREETING)
    }

    @Test
    fun `GIVEN a device in English WHEN the app opens THEN the greeting is in English`() {
        // GIVEN
        RuntimeEnvironment.setQualifiers("+en")

        // WHEN
        ActivityScenario.launch(MainActivity::class.java)

        // THEN
        assertWholeGreetingIsShown(ENGLISH_GREETING)
    }

    @Test
    fun `GIVEN the light system theme WHEN the app opens THEN the screen is dark and readable`() {
        // GIVEN
        RuntimeEnvironment.setQualifiers("+notnight")

        // WHEN
        ActivityScenario.launch(MainActivity::class.java)

        // THEN
        val pixels = composeRule.onRoot().captureToImage().toPixelMap()
        val background = pixels[0, 0]
        val text = (0 until pixels.height)
            .flatMap { y -> (0 until pixels.width).map { x -> pixels[x, y] } }
            .maxBy { it.luminance() }
        assertTrue(background.luminance() < MAXIMUM_DARK_LUMINANCE)
        assertTrue(contrast(text, background) >= MINIMUM_CONTRAST)
    }

    @Test
    fun `GIVEN the light system theme WHEN the app opens THEN the system bar icons are light`() {
        // GIVEN
        RuntimeEnvironment.setQualifiers("+notnight")

        // WHEN
        val scenario = ActivityScenario.launch(MainActivity::class.java)

        // THEN
        scenario.onActivity { activity ->
            val darkIcons = APPEARANCE_LIGHT_STATUS_BARS or APPEARANCE_LIGHT_NAVIGATION_BARS
            val appearance = activity.window.insetsController!!.systemBarsAppearance
            assertEquals(0, appearance and darkIcons)
        }
    }

    @Test
    fun `GIVEN the open app WHEN the device rotates THEN the whole greeting is shown`() {
        // GIVEN
        RuntimeEnvironment.setQualifiers("+en-port")
        val scenario = ActivityScenario.launch(MainActivity::class.java)

        // WHEN
        RuntimeEnvironment.setQualifiers("+land")
        scenario.recreate()

        // THEN
        assertWholeGreetingIsShown(ENGLISH_GREETING)
    }

    @Test
    fun `GIVEN the largest font size WHEN the app opens THEN the whole greeting is shown`() {
        // GIVEN
        RuntimeEnvironment.setQualifiers("+es")
        RuntimeEnvironment.setFontScale(LARGEST_FONT_SCALE)

        // WHEN
        ActivityScenario.launch(MainActivity::class.java)

        // THEN
        assertWholeGreetingIsShown(SPANISH_GREETING)
    }

    private fun assertWholeGreetingIsShown(greeting: String) {
        val node = composeRule.onNodeWithText(greeting)
        val layout = textLayoutOf(node)
        val visibleSize = node.fetchSemanticsNode().boundsInRoot.size
        val widestLine = (0 until layout.lineCount).maxOf { line ->
            layout.getLineRight(line) - layout.getLineLeft(line)
        }

        assertFalse(layout.didOverflowHeight)
        assertTrue(widestLine <= layout.size.width)
        assertEquals(layout.size.toSize(), visibleSize)
    }

    private fun textLayoutOf(node: SemanticsNodeInteraction): TextLayoutResult {
        val layouts = mutableListOf<TextLayoutResult>()
        node.performSemanticsAction(GetTextLayoutResult) { readLayout ->
            assertTrue(readLayout(layouts))
        }
        return layouts.single()
    }

    private fun contrast(lighter: Color, darker: Color): Float =
        (lighter.luminance() + 0.05f) / (darker.luminance() + 0.05f)
}
