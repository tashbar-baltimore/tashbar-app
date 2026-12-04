# 3D models: the exact profile (what we need, how we make them, how we use them)

> **Status (HoS 2026-12-01): parked; revisit in about a week (around 2026-12-08).** "Let's keep on identifying 3D benefits to this app." Until then nothing is bought or made. Any session that sees a place where 3D would help adds it to "3D benefits found" at the end of this file.

HoS 2026-12-01: "build an exact profile of what you need, 3D wise ... 3D images throughout the app, maybe a personal guide, a 3D Rebbe that's on the screen ... I'm happy to record ... we would buy a month or two, and you would just get them perfect."

## How it works
- **Tool:** Meshy Pro, about $20 a month, 1,000 credits a month (a model from a picture is about 20 credits, so about 50 tries a month). Buy one month when this list is ready; a second month if needed.
- **What we keep:** models made on a paid plan stay ours and private after cancelling (Meshy help centre, "Do my models revert to CC BY 4.0 if I cancel?"). The free plan is NOT for us (its models are public, CC BY 4.0).
- **Who makes them:** the HoS buys Pro and makes an API key in Meshy (Settings → API). Claude asks for the key with the secure credential form (it is never typed in chat or written anywhere), then sends each order straight to Meshy, checks every result, and only keeps a model that is right.
- **Consistency:** characters are made **from our own painted pictures** (image-to-3D), so the 3D boys, Zeidy and the camel look like the ones already in the game.
- **Every model** goes into the shared art library like a picture: original in `art/originals/`, app-ready `art/models/<name>.glb` (at most 10 MB), a catalog row, and the picture rules (`docs/HANDOFF-PICS.md`): boys and men only, modest, kippah and tzitzis, no text, no religious symbols of other religions, nothing that looks like an idol.

## Technical spec (so it runs smoothly on a school Chromebook)
- Format **GLB** (binary glTF 2.0), Y-up, metres, feet on the ground at 0, facing +Z.
- Characters: **at most 20,000 triangles**, one 1024×1024 texture (base colour; normal map only if it really helps), **humanoid rig** (Meshy auto-rig) with the animations listed.
- Props: **at most 3,000 triangles**, 512×512 texture; doors and chests with the **moving part as a separate piece** (door leaf, chest lid) so the game can swing it.
- Style for every prompt: *warm, glossy, stylised 3D game character/prop, soft rounded shapes, bright friendly colours, like a top family video game; clean simple topology.*
- After download: Claude shrinks each file (mesh compression, texture to WebP/KTX2) and checks it on a Chromebook-size screen.

## The models (first month, about 40)

### People (rigged)
| # | Name | From | Animations |
|---|---|---|---|
| 1 | `rebbe-guide` | A warm, smiling rebbe: grey-and-black beard, black hat and kippah, glasses, white shirt, dark long coat (a generic rebbe, not a portrait unless the HoS asks) | idle (breathing, small smile), talk (hands explaining, for any recorded line), wave hello, clap, thumbs up, point at the screen, nod "yes", thinking (hand on chin), celebrate (arms up) |
| 2–5 | `boy-yehuda`, `boy-ari`, `boy-mendel`, `boy-tzvi` | the order-2 painted boys | run, sprint, jump, slide, swerve left/right, stumble and fall back, get up, cheer, idle, sit (riding) |
| 6 | `zeidy-shlomo` | the order-2 painted Zeidy | idle, wave, clap, hug-open-arms, talk |

### Animals
| 7 | `camel` | the order-6 painted camel | walk, gallop, kneel (Meshy's auto-rig is for people; a camel's run may need its legs animated in code or by a 3D animator: we test one first) |
| 8–10 | `gazelle`, `hawk`, `fennec-fox` | order 7 pictures | idle pose only (moved in code) |

### Midbar Dash world
| 11–13 | `wall-stone`, `wall-red`, `wall-wood` | wall segment, 4 m wide, tiles side by side |
| 14–16 | `door-stone`, `door-wood`, `door-gold` | door leaf on its own (hinge on the left edge), blank face (the game writes the letter) |
| 17–19 | `gate-frame-1/2/3` | the frame the doors stand in (sign board blank), one per look |
| 20–23 | `palm-tall`, `palm-short`, `tent`, `bush` | |
| 24–26 | `rock-large`, `rock-pile`, `boulder-red` | |
| 27–29 | `chest` (lid separate), `lantern`, `water-skin` | |
| 30–31 | `scroll` (blank), `golden-key` | |
| 32–33 | `bridge-plank-section`, `rope-post` | |
| 34 | `tumbleweed` | |
| 35–37 | `great-gate-1/2/3` | the Great Gates (big, three doors, blank sign) |

### For the whole app (1.0)
| 38 | `trophy-star` | a gold star trophy for badges |
| 39 | `treasure-chest-small` | rewards screen |
| 40 | `sefer-closed` | a closed book with a plain leather cover (no letters or writing on it) |

Hebrew letters are never put inside a model; the app always writes them in code.

## The 3D Rebbe guide (the HoS's idea)
- A friendly rebbe in the corner of the screen who greets the boy, explains "How to do it", cheers a right answer and encourages after a miss.
- **His voice is the HoS's own recordings**: short, enthusiastic lines (a list will be sent the same way as the Kriah recording list). While a line plays, the rebbe plays his "talk" animation (hands, nods). Real lip movement needs face shapes that Meshy does not make; the first version talks with his hands and head, and lip movement can come later if a 3D artist adds it.
- Where he appears: the app's home, the start of every lesson, the "How to do it" boxes, the end of a lesson, Midbar Dash's story screens. Never on staff or admin screens.
- He uses the button system's rules: he never replaces a button, and he can be turned off.

## Order of work
1. The HoS buys one month of Meshy Pro and makes an API key; Claude asks for it with the secure form.
2. Claude makes one test of each kind first (`rebbe-guide`, `boy-ari`, `camel`, `door-stone`, `palm-tall`), shows them to the HoS in a look link, and only then makes the rest.
3. The models go into the art library and the 3D test run (Midbar Dash "B"); the rebbe guide becomes its own pull request for the whole app.

## 3D benefits found (keep adding, one line each, with the screen)
- The rebbe guide on every lesson start and end, and in "How to do it" (1.0, all grades).
- Midbar Dash "B": a second Kriah game in a real 3D world, a different plot, the same skills.
- The boys and camel in Midbar Dash moving smoothly in every direction (today: a few painted poses).
- 3D trophies and treasure chests on reward screens (no T$ on staff screens).
- Science and social studies units: objects he can turn around (a globe, a model of the Mishkan's vessels only if a rebbe approves, simple machines, the solar system).
