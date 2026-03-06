# Gameplay Rules Table

Project: `砂冢方阵`
Version: `V0.1`
Scope: `MVP to first playable prototype`

## 1. Core Board Parameters

| Parameter | Recommended Value | Notes |
| --- | --- | --- |
| Board width | 10 cells | Matches classic readability |
| Board depth | 6 cells | Adds 3D layering without overwhelming visibility |
| Board height | 20 cells | Enough headroom for sand collapse behavior |
| Spawn zone | Top 3 layers, center aligned | Must stay unobstructed or player loses |
| Camera | Fixed 3/4 view | No free camera in MVP |
| Tick rate | 60 fps render, 10-20 logic checks/sec | Logic can be stepped independently from visuals |

## 2. Piece Rules

| Rule | Value | Design Intent |
| --- | --- | --- |
| Piece set | 7 classic tetrominoes | Familiar baseline |
| Move left/right | 1 cell per input repeat | Preserves Tetris feel |
| Soft drop | 3x gravity | Lets player shape stacks carefully |
| Hard drop | Instant to contact point | Risk-reward scoring hook |
| Hold | 1 swap per active piece | Standard modern expectation |
| Rotation | 90 degree step | Keep rules simple in MVP |
| Ghost projection | Enabled | Critical for 3D readability |

## 3. State Model

Each occupied cell uses one of these states:

| State | Meaning | Can Move? | Can Support? | Can Be Cleared? |
| --- | --- | --- | --- | --- |
| `solid_active` | Cell in current falling piece | Yes | No | No |
| `solid_settling` | Just landed; waiting for lock | No | Yes | No |
| `solid_stable` | Locked stone block | No | Yes | Yes |
| `eroding` | Cracking and about to become sand | No | Weakly | Yes |
| `sand` | Free-flowing sand voxel | Yes | Limited | Yes |
| `packed_sand` | Sand that stopped moving | No | Yes | Yes |
| `consumed` | Marked for ruin mechanism removal | No | No | Yes |

## 4. Timing Parameters

| Parameter | Recommended Value | Notes |
| --- | --- | --- |
| Initial gravity | 1 layer / 0.9 sec | Start readable |
| Gravity ramp | +8% every 45 sec | Simple progression |
| Lock delay | 550 ms | Brief correction window |
| Erosion delay | 700 ms after lock | Gives player visual understanding |
| Erosion propagation | 1 neighbor check every 120 ms | Avoids instant full collapse |
| Sand step interval | 80 ms | Feels active without chaos |
| Layer scan interval | 150 ms | Frequent enough to reward chains |
| Ruin consume animation | 450 ms | Time for visual payoff |

## 5. Support and Erosion Rules

A stable stone cell enters erosion if any of the following become true:

| Condition | Threshold | Reason |
| --- | --- | --- |
| Unsupported base | Fewer than 50% of footprint cells supported below | Punishes bridges and overhangs |
| Edge exposure | At least 3 exposed faces and no support below | Encourages compact stacking |
| Pressure overload | Pressure score above 4 on a weakly supported cell | Creates late-game instability |
| Chain disturbance | Supporting cell below is consumed | Enables collapse chains |

Pressure score suggestion:
- `+1` per solid cell directly above
- `+0.5` per packed sand cell above
- `+1` if adjacent eroding cell exists
- `-1` if cell is fully supported underneath

Erosion stages:
1. `stable -> eroding`: crack decal, dust leaks, rune dimming
2. `eroding -> sand`: voxel breaks into sand after erosion delay
3. `sand -> packed_sand`: if no movement path exists for 3 sand updates

## 6. Sand Flow Rules

Sand movement is discrete and deterministic.

Priority order per sand cell each update:
1. Move down if empty
2. Move down-left if empty
3. Move down-right if empty
4. Move side-left if both below-left blocked and local slope favors left
5. Move side-right if both below-right blocked and local slope favors right
6. Stop and increment packed timer

Recommended constraints:
- Max lateral drift before packing: 2 cells from original drop column in MVP
- Sand cannot swap through solid cells
- Sand can fall through cells marked `consumed`
- Packed sand behaves as support, but counts weaker than stone for erosion checks

## 7. Layer Clear Rules

This game uses density-based ruin clearing instead of strict full rows.

### Layer Qualification

A horizontal layer qualifies for ruin consumption when all are true:

| Check | Threshold |
| --- | --- |
| Occupancy | At least 90% of layer cells filled |
| Stable support ratio | At least 60% of filled cells are `solid_stable` or `packed_sand` |
| Active piece contamination | 0 `solid_active` cells |
| Animation cooldown | No active consume animation |

### Consume Resolution

1. Qualified layer is marked with rune glow.
2. Cells in that layer become `consumed`.
3. Consume animation plays for 450 ms.
4. Consumed cells are removed.
5. Above cells fall vertically.
6. Newly unsupported cells re-enter erosion checks.
7. Chain counter increments if a new qualified layer appears within 1.2 sec.

## 8. Scoring Model

| Event | Score |
| --- | --- |
| Soft drop cell | 1 |
| Hard drop cell | 2 |
| Single ruin consume | 100 |
| Chain x2 | 250 total |
| Chain x3 | 450 total |
| Chain x4+ | +250 per extra chain |
| Recover from top 3 danger layers | +75 bonus |

Optional later bonuses:
- Sand rescue bonus when unstable cells settle into a clear
- Overhang bonus for clearing after induced collapse

## 9. Lose Conditions

Player loses if any are true:
- A new piece cannot spawn because spawn cells are occupied
- The board remains above danger line for more than 3 seconds
- Tutorial challenge objective fails in a scripted mode

Danger line recommendation:
- Top 3 layers flash with a sandstorm warning effect

## 10. Difficulty Curve

| Phase | Time Range | Behavior |
| --- | --- | --- |
| Intro | 0:00-2:00 | Slow gravity, mild erosion |
| Pressure | 2:00-5:00 | Faster erosion and more chain potential |
| Collapse | 5:00-8:00 | Higher pressure impact, harder recovery |
| Burial | 8:00+ | Aggressive pace, intended endgame chaos |

Scaling recommendations:
- Increase gravity first
- Increase erosion speed second
- Increase occupancy threshold only in hard modes, not standard mode

## 11. UI Telemetry Rules

The HUD should always expose these values:
- `Score`
- `Chain`
- `Ruin Level`
- `Stability`: safe / strained / critical
- `Pressure`: numeric or segmented meter
- `Next`
- `Hold`

Optional debug text for prototype:
- Current gravity interval
- Current erosion candidates count
- Occupancy percent of lowest 3 relevant layers

## 12. MVP Validation Goals

The rules are acceptable if playtests show:
- Players understand why blocks collapse within the first 2 minutes
- Clears feel earned, not random
- Sand adds recoverability instead of just punishment
- Players can intentionally create at least occasional chain reactions

## 13. Tuning Priorities

Adjust in this order during prototype testing:
1. Lock delay
2. Erosion delay
3. Occupancy threshold for clears
4. Sand step interval
5. Pressure threshold

Do not tune all five at once or balancing will become opaque.
