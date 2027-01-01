package com.devalr.aqelyth

import org.junit.Assert.assertEquals
import org.junit.Test

class TemporaryFailureTest {

    @Test
    fun `GIVEN a temporary failure WHEN the checks run THEN this test fails`() {
        // GIVEN
        val expected = "passed"

        // WHEN
        val result = "failed"

        // THEN
        assertEquals(expected, result)
    }
}
