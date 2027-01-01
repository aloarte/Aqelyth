package com.devalr.aqelyth.greeting

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.tooling.preview.Preview
import com.devalr.aqelyth.R
import com.devalr.aqelyth.theme.AqelythTheme

@Composable
fun GreetingScreen() {
    Scaffold { padding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding),
            contentAlignment = Alignment.Center,
        ) {
            Text(
                text = stringResource(R.string.greeting),
                textAlign = TextAlign.Center,
            )
        }
    }
}

@Preview
@Composable
private fun GreetingScreenPreview() {
    AqelythTheme {
        GreetingScreen()
    }
}
