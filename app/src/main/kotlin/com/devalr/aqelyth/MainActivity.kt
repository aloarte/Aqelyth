package com.devalr.aqelyth

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import com.devalr.aqelyth.greeting.GreetingScreen
import com.devalr.aqelyth.theme.AqelythTheme

class MainActivity : ComponentActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            AqelythTheme {
                GreetingScreen()
            }
        }
    }
}
