---
name: compose-screen
description: Contract for building a Compose screen in Aqelyth, with its files, names and responsibilities. Use when planning, creating, changing or reviewing a screen.
---

# Compose screen

Every screen has the same files, inside the `ui` module of its feature. `Trackers` stands for the feature name. If a feature has several screens, use the name of each screen.

This skill is what keeps screens consistent. Never create base classes or interfaces for the ViewModel, State, Event, Action or Navigation.

```
trackers/
├── TrackersScreen.kt
├── TrackersViewModel.kt
├── components/
│   └── TrackersContent.kt
└── interaction/
    ├── TrackersState.kt
    ├── TrackersEvent.kt
    ├── TrackersAction.kt
    └── TrackersNavigation.kt
```

## Screen

- Holds the scaffold and everything needed to show toasts, snackbars and bottom sheets. Its Content goes inside.
- Is the only composable that receives the ViewModel. It only reads its state, collects its events and calls `onAction`.
- Collects events with `ObserveEvents` (see Event). For each one, it shows a message or calls `onNavigate`.
- Exposes navigation through a single `onNavigate` callback. It does not know the destinations.

```kotlin
@Composable
fun TrackersScreen(
    onNavigate: (TrackersNavigation) -> Unit,
    viewModel: TrackersViewModel = hiltViewModel(),
) {
    val state by viewModel.state.collectAsStateWithLifecycle()

    ObserveEvents(viewModel.events) { event ->
        when (event) {
            is TrackerCreated -> onNavigate(TrackerDetail(event.id))
        }
    }

    Scaffold { padding ->
        TrackersContent(
            state = state,
            onAction = viewModel::onAction,
            onNavigate = onNavigate,
            modifier = Modifier.padding(padding),
        )
    }
}
```

## Content

- Contains only the composables of the screen. Receives the state and callbacks, never the ViewModel.
- Lives in `components/`, together with the small composables it is split into. Split it as much as possible.
- Its `@Preview` is the preview of the screen. Add one for each relevant state.

```kotlin
@Composable
fun TrackersContent(
    state: TrackersState,
    onAction: (TrackersAction) -> Unit,
    onNavigate: (TrackersNavigation) -> Unit,
    modifier: Modifier = Modifier,
) {
    TrackerList(
        trackers = state.trackers,
        onToggle = { id -> onAction(ToggleTracker(id)) },
        onOpen = { id -> onNavigate(TrackerDetail(id)) },
        modifier = modifier,
    )
}
```

## ViewModel

- Exposes one `StateFlow`, created with `stateIn`. When its collection starts, it always sends the `LoadScreen` action.
- Has a single public function, `onAction`. State changes only here, with `_state.update` and in response to an action.
- Sends one-off events through a `Channel`, exposed as the `events` flow. Never use a `StateFlow` for them, because it would repeat the last event.
- Collection can start again when the user returns to the app, so `LoadScreen` must be safe to repeat.

```kotlin
@HiltViewModel
class TrackersViewModel @Inject constructor(
    private val getTrackers: GetTrackersUseCase,
    private val toggleTracker: ToggleTrackerUseCase,
) : ViewModel() {

    private val _state = MutableStateFlow(TrackersState())
    val state: StateFlow<TrackersState> = _state
        .onStart { onAction(LoadScreen) }
        .stateIn(viewModelScope, WhileSubscribed(5_000), TrackersState())

    private val _events = Channel<TrackersEvent>(BUFFERED)
    val events: Flow<TrackersEvent> = _events.receiveAsFlow()

    fun onAction(action: TrackersAction) {
        when (action) {
            LoadScreen -> loadScreen()
            is ToggleTracker -> toggle(action.id)
        }
    }

    private fun toggle(id: TrackerId) {
        viewModelScope.launch {
            toggleTracker(id).onSuccess { updated ->
                _state.update { state ->
                    state.copy(trackers = state.trackers.map { if (it.id == updated.id) updated else it })
                }
            }
        }
    }
}
```

## State

- One immutable data class with everything that Content needs to draw. Its default values are the initial state.

```kotlin
data class TrackersState(
    val isLoading: Boolean = true,
    val trackers: List<Tracker> = emptyList(),
)
```

## Event

- Lists everything the ViewModel tells the Screen once, such as navigating after saving.

```kotlin
sealed interface TrackersEvent {
    data class TrackerCreated(val id: TrackerId) : TrackersEvent
}
```

`ObserveEvents` lives in `core/ui` and collects only while the screen is started. Create it the first time a screen needs it, then always reuse it:

```kotlin
@Composable
fun <T> ObserveEvents(events: Flow<T>, onEvent: (T) -> Unit) {
    val currentOnEvent by rememberUpdatedState(onEvent)
    val lifecycleOwner = LocalLifecycleOwner.current

    LaunchedEffect(events, lifecycleOwner) {
        lifecycleOwner.repeatOnLifecycle(STARTED) {
            events.collect { event -> currentOnEvent(event) }
        }
    }
}
```

## Action

- Lists everything the view can send that involves the ViewModel.

```kotlin
sealed interface TrackersAction {
    data object LoadScreen : TrackersAction
    data class ToggleTracker(val id: TrackerId) : TrackersAction
}
```

## Navigation

- Lists every navigation that can start from the screen.
- The parent navigation graph consumes it and decides the destination of each one.

```kotlin
sealed interface TrackersNavigation {
    data object Back : TrackersNavigation
    data class TrackerDetail(val id: TrackerId) : TrackersNavigation
}
```

## Errors

How a screen handles and shows errors is not defined yet. It will be decided when `ErrorView` is designed in the Design System. The examples leave it out on purpose. If a screen needs it, stop and ask before writing it.
