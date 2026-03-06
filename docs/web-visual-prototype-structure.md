# Web Visual Prototype Structure

Project: `砂冢方阵`
Version: `V0.1`
Purpose: define a single-page web prototype that sells the fantasy and is ready to evolve into the real game client.

## 1. Prototype Goal

The page should prove three things quickly:
- The desert ruins visual direction is strong and distinct
- The HUD and play area are readable in a 3D-inspired layout
- The page structure can be converted into a production game shell without redesign

This is not a full game yet. It is a visual + interface prototype with implementation-ready sections.

## 2. Single-Page Information Architecture

Recommended page sections from top to bottom:

1. `Hero Shell`
2. `Main Game Frame`
3. `Mechanics Callout Strip`
4. `Mode Cards`
5. `Art Direction Panel`
6. `Implementation Notes Footer`

## 3. Hero Shell

Purpose:
- Establish the world, mood, and game premise in the first screen

Content blocks:
- Title: `砂冢方阵`
- Subtitle: `在古代祭坛的沙井中，堆叠、风化、坍塌、吞沙。`
- Primary CTA: `开始试炼`
- Secondary CTA: `查看机制`
- Short pitch paragraph: 2-3 lines max
- Ambient visual: drifting sand, broken pillars, glowing runes

Layout:
- Left side text block
- Right side framed mockup of the game viewport
- Background built from layered gradients, dune silhouettes, dust particles, and ruin geometry

Visual notes:
- No flat white backgrounds
- Use warm sandstone tones with restrained turquoise highlights
- Typography should feel carved and ceremonial, not corporate

## 4. Main Game Frame

This is the most important section. It should look like a real playable shell.

### Required Regions

`A. Top Banner`
- Ruin layer label, e.g. `第 03 祭坛层`
- Session state, e.g. `试炼进行中`
- Pause glyph or settings icon

`B. Left HUD Column`
- Score block
- Chain block
- Stability status block
- Pressure meter block
- A short event log panel, e.g. `边缘砖块开始风化`

`C. Center Play Well`
- Large canvas or canvas placeholder
- Framed like a ritual sand chamber
- Transparent front wall or cutaway edge for visibility
- Ghost landing projection visible
- Background inside well should show dust haze and depth

`D. Right Utility Column`
- Next piece panel
- Hold panel
- Objective or challenge panel
- Optional legend for block states

`E. Bottom Control Rail`
- Key prompts for move, rotate, drop, hold, pause, fullscreen
- Written like engraved instructions rather than debug labels

### Spatial Proportion Recommendation

- Left HUD: 20%
- Center well: 55%
- Right utility: 25%

On smaller screens:
- Stack HUD above and below the play well
- Keep the play well dominant
- Do not push critical state below the fold if avoidable

## 5. Mechanics Callout Strip

Purpose:
- Explain the three-part gameplay loop visually and verbally

Three cards:
1. `落下成阵`
   Brief: classic tetromino placement and rotation
2. `石块风化`
   Brief: weak support turns stone into flowing sand
3. `祭坛吞沙`
   Brief: dense layers trigger ruin mechanisms and chain collapse

Each card should include:
- A small icon or mini diagram
- One-line heading
- 2-line explanation

## 6. Mode Cards

Three mode placeholders are enough for the prototype:
- `标准试炼`
- `遗迹层级`
- `仪式挑战`

Card contents:
- Title
- 1 sentence premise
- Difficulty marker
- Status tag such as `首发模式` or `后续开放`

Prototype behavior:
- Only `标准试炼` is active
- The other two can be shown as locked or coming soon

## 7. Art Direction Panel

Purpose:
- Make the visual system explicit so future implementation stays consistent

Subsections:
- Color chips
- Material chips: sandstone, cracked basalt, bronze, rune glass
- Motion keywords: dust drift, plate collapse, rune pulse
- Lighting notes: warm sunlight + cool rune fill light
- Audio keywords: dry sand, stone drag, hollow temple echo

This section can be part style guide, part internal handoff material.

## 8. Footer Notes

Recommended content:
- Short implementation intent text
- Current prototype scope
- Planned next milestone

Example lines:
- `当前原型目标：验证遗迹主题 UI 与沙井可读性。`
- `下一阶段：接入真实下落、风化与吞沙逻辑。`

## 9. Component List

Use these components in the first HTML prototype:
- `AppShell`
- `HeroPanel`
- `GameFrame`
- `HudStatCard`
- `PressureMeter`
- `PlayWellCanvas`
- `NextPiecePanel`
- `HoldPanel`
- `MechanicCard`
- `ModeCard`
- `StyleChip`
- `FooterNotes`

If building without a framework, these map directly to semantic sections and reusable CSS classes.

## 10. Copy Deck

### Hero Copy

Title:
`砂冢方阵`

Subtitle:
`在被黄沙掩埋的古代祭坛中，让石块下落成阵，再看它们风化、流动、塌陷。`

Pitch:
`这不是传统的整行闪烁消除。每一次落点都会改变结构稳定性，每一次清层都像触发一座远古机关。`

Primary CTA:
`开始试炼`

Secondary CTA:
`查看机制`

### HUD Labels

- `得分`
- `连锁`
- `稳定度`
- `压强`
- `下一块`
- `暂存`
- `祭坛目标`

### Mechanic Labels

- `落下成阵`
- `石块风化`
- `祭坛吞沙`

### Footer Copy

- `当前版本：视觉原型`
- `目标：服务真实 3D 流沙俄罗斯方块开发`

## 11. Interaction Notes

Prototype interactions should be minimal but intentional:
- Clicking `开始试炼` scrolls or transitions focus to the main game frame
- Hovering stat cards brightens rune edges
- Pressure meter can animate between safe, strained, and critical states
- Mode cards reveal short descriptions on hover
- The play well should have subtle ambient motion even before gameplay starts

## 12. Motion Direction

Meaningful motion only:
- Hero title emerges through drifting sand on load
- HUD panels fade in with slight upward offset
- Rune lines pulse slowly every 3-4 seconds
- Dust layers drift horizontally at different speeds
- Avoid excessive bouncing or generic UI micro-animations

## 13. Responsive Rules

Desktop:
- Hero split layout
- Three-column game frame
- Mechanics cards in a row

Tablet:
- Hero becomes top text, bottom viewport
- Game frame becomes center well first, side panels stacked

Mobile:
- Maintain the fantasy, but reduce nonessential ornament
- Show HUD in compact two-column cards above and below the well
- Control rail collapses into short icon + text chips

## 14. Accessibility and Readability

Must preserve readability under stylized visuals:
- Minimum contrast for core stats and CTA buttons
- Do not rely only on color for stability state
- Pressure should have label + shape or segmented fill
- Motion should be subtle enough not to obscure game information

## 15. Implementation Hand-off Notes

When this prototype is turned into the real client, the structure should support:
- `#start-btn` on the primary CTA
- A central `canvas` for real-time rendering
- `window.render_game_to_text()` for test automation
- `window.advanceTime(ms)` for deterministic stepping
- A state object that can populate all HUD fields from live gameplay

Suggested file split for the first coded prototype:
- `index.html`: semantic layout
- `styles.css`: theme, layout, and animation system
- `main.js`: state, canvas placeholder render, UI hooks

## 16. First Build Acceptance Criteria

The first coded page is good enough when:
- It immediately reads as `沙漠遗迹` rather than generic fantasy sci-fi
- The game frame looks production-oriented, not like a marketing mockup only
- A developer can wire gameplay into the central well without redoing the whole page
- A player can understand the three pillars: placement, erosion, consume
