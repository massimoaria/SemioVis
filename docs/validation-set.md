# SemioVis: the annotated validation set

24 images used to measure how often SemioVis's automatic labels match a reference coding (`tests/annotated_eval.py`). All come from Wikimedia Commons and are in the public domain or CC0 (CC0: 4, Public domain: 20).

**Who coded the reference labels.** A single coder, Claude (Anthropic's AI model), working from Kress & van Leeuwen's definitions, as recorded in `annotations.json`. A field lists every value judged acceptable, and a field left out means the case was judged ambiguous and is not scored. No human coder has checked these labels yet: a second, independent coding is needed before the figures below can be cited.

**Current agreement:** 58 of 72 scored fields (81%), with the default settings (3rd edition, spectral-residual saliency).

| Field | Matches |
|---|---|
| Structure | 7 / 9 |
| Narrative process | 2 / 5 |
| Conceptual process | 1 / 1 |
| Gaze (image act) | 9 / 11 |
| Size of frame | 5 / 5 |
| Social distance | 4 / 4 |
| Vertical angle | 2 / 4 |
| Horizontal angle | 5 / 6 |
| Composition | 8 / 10 |
| Polarization axis | 2 / 3 |
| Triptych | 1 / 1 |
| Triptych orientation | 1 / 1 |
| Text: framing | 3 / 3 |
| Text: Ideal–Real | 5 / 5 |
| Text: salience | 3 / 4 |

Legend: ✓ the app's label is among the acceptable ones; ✗ it is not.

## 1. Child Reading Book with One Eye Covered (48997124487)

<img src="../tests/fixtures/annotated/child_reading.jpg" alt="Child Reading Book with One Eye Covered (48997124487)" height="220">

- **File:** `child_reading.jpg`
- **Author:** NIH / National Eye Institute
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:Child_Reading_Book_with_One_Eye_Covered_(48997124487).jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Gaze (image act) | offer | offer | ✓ |
| Structure | narrative | narrative | ✓ |
| Narrative process | reactional, non transactional | reactional | ✓ |
| Composition | polarized | centred | ✗ |
| Polarization axis | given new | none | ✗ |

## 2. Group portrait of 1996 astronaut candidates

<img src="../tests/fixtures/annotated/group_astronauts.jpg" alt="Group portrait of 1996 astronaut candidates" height="220">

- **File:** `group_astronauts.jpg`
- **Author:** NASA
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:Group_portrait_of_1996_astronaut_candidates.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Gaze (image act) | demand | demand | ✓ |
| Social distance | public, very public | very public | ✓ |
| Vertical angle | eye level | eye level | ✓ |
| Structure | conceptual | conceptual | ✓ |
| Conceptual process | classificational | classificational | ✓ |

## 3. Barthelemy Lambony shaking hands with Haim Lior. D656-078

<img src="../tests/fixtures/annotated/handshake.jpg" alt="Barthelemy Lambony shaking hands with Haim Lior. D656-078" height="220">

- **File:** `handshake.jpg`
- **Author:** Israel GPO
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:Barthelemy_Lambony_shaking_hands_with_Haim_Lior._D656-078.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Gaze (image act) | offer | demand | ✗ |
| Structure | narrative | narrative | ✓ |
| Narrative process | bidirectional, transactional, reactional | non transactional | ✗ |

## 4. Dama z gronostajem

<img src="../tests/fixtures/annotated/lady_ermine.jpg" alt="Dama z gronostajem" height="220">

- **File:** `lady_ermine.jpg`
- **Author:** Leonardo da Vinci
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:Dama_z_gronostajem.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Gaze (image act) | offer | demand | ✗ |
| Size of frame | medium close | medium close | ✓ |
| Social distance | personal | personal | ✓ |
| Horizontal angle | oblique | frontal | ✗ |
| Structure | narrative | conceptual | ✗ |
| Narrative process | non transactional, reactional | — | ✗ |
| Composition | centred | centred | ✓ |

## 5. Man-fishing

<img src="../tests/fixtures/annotated/man_fishing.jpg" alt="Man-fishing" height="220">

- **File:** `man_fishing.jpg`
- **Author:** Wikimedia Commons contributor
- **Licence:** CC0
- **Source:** <https://commons.wikimedia.org/wiki/File:Man-fishing.JPG>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Social distance | public, very public | public | ✓ |
| Size of frame | long, very long | long | ✓ |
| Composition | polarized | polarized | ✓ |
| Polarization axis | given new | given new, ideal real | ✓ |

## 6. Mother reading to child 1850

<img src="../tests/fixtures/annotated/mother_reading.jpg" alt="Mother reading to child 1850" height="220">

- **File:** `mother_reading.jpg`
- **Author:** anonymous, 1850
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:Mother_reading_to_child_1850.png>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Gaze (image act) | offer | offer | ✓ |
| Structure | narrative | narrative | ✓ |
| Narrative process | reactional | non transactional | ✗ |
| Composition | centred | centred | ✓ |

## 7. Lucretius pointing to the casus

<img src="../tests/fixtures/annotated/pointing_lucretius.jpg" alt="Lucretius pointing to the casus" height="220">

- **File:** `pointing_lucretius.jpg`
- **Author:** engraving, 17th century
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:Lucretius_pointing_to_the_casus.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Structure | narrative | conceptual | ✗ |

## 8. Alan Bean NASA portrait (S69-38859)

<img src="../tests/fixtures/annotated/portrait_bean.jpg" alt="Alan Bean NASA portrait (S69-38859)" height="220">

- **File:** `portrait_bean.jpg`
- **Author:** NASA / Johnson Space Center
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:Alan_Bean_NASA_portrait_(S69-38859).jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Gaze (image act) | demand | demand | ✓ |
| Horizontal angle | frontal | frontal | ✓ |
| Composition | centred, polarized | polarized | ✓ |

## 9. Jessica Watkins Astronaut portrait (cropped)

<img src="../tests/fixtures/annotated/portrait_watkins.jpg" alt="Jessica Watkins Astronaut portrait (cropped)" height="220">

- **File:** `portrait_watkins.jpg`
- **Author:** NASA
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:Jessica_Watkins_Astronaut_portrait_(cropped).jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Gaze (image act) | demand | demand | ✓ |
| Size of frame | close up | close up | ✓ |
| Social distance | personal | personal | ✓ |
| Horizontal angle | frontal | frontal | ✓ |
| Vertical angle | eye level | eye level | ✓ |
| Structure | conceptual | conceptual | ✓ |
| Composition | centred | polarized | ✗ |

## 10. Grand Canyon National Park, a free government service LCCN2007676131

<img src="../tests/fixtures/annotated/poster_grand_canyon.jpg" alt="Grand Canyon National Park, a free government service LCCN2007676131" height="220">

- **File:** `poster_grand_canyon.jpg`
- **Author:** Federal Art Project WPA
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:Grand_Canyon_National_Park,_a_free_government_service_LCCN2007676131.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Text: Ideal–Real | image ideal text real | image ideal text real | ✓ |
| Text: framing | separated, segregated | separated | ✓ |
| Text: salience | image | image | ✓ |

## 11. Keep-calm-and-carry-on-scan

<img src="../tests/fixtures/annotated/poster_keep_calm.jpg" alt="Keep-calm-and-carry-on-scan" height="220">

- **File:** `poster_keep_calm.jpg`
- **Author:** UK Government (Ministry of Information)
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:Keep-calm-and-carry-on-scan.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Text: framing | separated | separated | ✓ |
| Text: salience | text | text | ✓ |

## 12. Florida WPA prenatal healthcare poster

<img src="../tests/fixtures/annotated/poster_prenatal.jpg" alt="Florida WPA prenatal healthcare poster" height="220">

- **File:** `poster_prenatal.jpg`
- **Author:** Florida Art Project WPA
- **Licence:** CC0
- **Source:** <https://commons.wikimedia.org/wiki/File:Florida_WPA_prenatal_healthcare_poster.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Polarization axis | ideal real | ideal real | ✓ |

## 13. Discover Puerto Rico U.S.A., WPA poster - park

<img src="../tests/fixtures/annotated/poster_puerto_rico.jpg" alt="Discover Puerto Rico U.S.A., WPA poster - park" height="220">

- **File:** `poster_puerto_rico.jpg`
- **Author:** NYC Art Project WPA
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:Discover_Puerto_Rico_U.S.A.,_WPA_poster_-_park.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Text: Ideal–Real | image ideal text real | image ideal text real | ✓ |
| Text: framing | integrated | integrated | ✓ |

## 14. See America, WPA poster, ca. 1937

<img src="../tests/fixtures/annotated/poster_see_america.jpg" alt="See America, WPA poster, ca. 1937" height="220">

- **File:** `poster_see_america.jpg`
- **Author:** Federal Art Project WPA
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:See_America,_WPA_poster,_ca._1937.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Text: Ideal–Real | image ideal text real | image ideal text real | ✓ |

## 15. J. M. Flagg, I Want You for U.S. Army poster (1917)

<img src="../tests/fixtures/annotated/poster_uncle_sam.jpg" alt="J. M. Flagg, I Want You for U.S. Army poster (1917)" height="220">

- **File:** `poster_uncle_sam.jpg`
- **Author:** James Montgomery Flagg
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:J._M._Flagg,_I_Want_You_for_U.S._Army_poster_(1917).jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Text: Ideal–Real | image ideal text real | image ideal text real | ✓ |
| Text: salience | image | text | ✗ |

## 16. We Can Do It!

<img src="../tests/fixtures/annotated/poster_we_can_do_it.jpg" alt="We Can Do It!" height="220">

- **File:** `poster_we_can_do_it.jpg`
- **Author:** J. Howard Miller
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:We_Can_Do_It!.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Text: Ideal–Real | text ideal image real | text ideal image real | ✓ |
| Text: salience | image | image | ✓ |

## 17. Hortense Haudebourt-Lescot - Portrait of a Man in Profile with a Bonnet

<img src="../tests/fixtures/annotated/profile_man.jpg" alt="Hortense Haudebourt-Lescot - Portrait of a Man in Profile with a Bonnet" height="220">

- **File:** `profile_man.jpg`
- **Author:** Hortense Haudebourt-Lescot
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:Hortense_Haudebourt-Lescot_-_Portrait_of_a_Man_in_Profile_with_a_Bonnet.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Gaze (image act) | offer | offer | ✓ |
| Horizontal angle | oblique | oblique | ✓ |
| Composition | centred | centred | ✓ |

## 18. CELEBRATION OF ONE GIANT STEP . . . - ASTRONAUT JUDITH A RESNICK - NARA - 17474485

<img src="../tests/fixtures/annotated/resnik_celebration.jpg" alt="CELEBRATION OF ONE GIANT STEP . . . - ASTRONAUT JUDITH A RESNICK - NARA - 17474485" height="220">

- **File:** `resnik_celebration.jpg`
- **Author:** NARA
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:CELEBRATION_OF_ONE_GIANT_STEP_._._._-_ASTRONAUT_JUDITH_A_RESNICK_-_NARA_-_17474485.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Gaze (image act) | offer | offer | ✓ |
| Vertical angle | high | eye level | ✗ |

## 19. Looking up at the skyscrapers in San Francisco DSF3562

<img src="../tests/fixtures/annotated/skyscrapers_up.jpg" alt="Looking up at the skyscrapers in San Francisco DSF3562" height="220">

- **File:** `skyscrapers_up.jpg`
- **Author:** Leviclancy
- **Licence:** CC0
- **Source:** <https://commons.wikimedia.org/wiki/File:Looking_up_at_the_skyscrapers_in_San_Francisco_DSF3562.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Vertical angle | low | eye level | ✗ |

## 20. Camille Pissarro Still Life with Apples and Pitcher The Metropolitan Museum of Art

<img src="../tests/fixtures/annotated/still_life_pissarro.jpg" alt="Camille Pissarro Still Life with Apples and Pitcher The Metropolitan Museum of Art" height="220">

- **File:** `still_life_pissarro.jpg`
- **Author:** Camille Pissarro
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:Camille_Pissarro_Still_Life_with_Apples_and_Pitcher_The_Metropolitan_Museum_of_Art.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Structure | conceptual | conceptual | ✓ |
| Composition | centred | centred | ✓ |

## 21. Juneteenth celebration - Ambassador Burns talking to two people

<img src="../tests/fixtures/annotated/talking_three.jpg" alt="Juneteenth celebration - Ambassador Burns talking to two people" height="220">

- **File:** `talking_three.jpg`
- **Author:** U.S. Embassy (Ambassador Nicholas Burns)
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:Juneteenth_celebration_-_Ambassador_Burns_talking_to_two_people.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Gaze (image act) | offer | offer | ✓ |
| Structure | narrative | narrative | ✓ |
| Narrative process | reactional, bidirectional | reactional | ✓ |
| Size of frame | medium close, close up | close up | ✓ |

## 22. Annunciation Triptych (Merode Altarpiece) MET DP273206

<img src="../tests/fixtures/annotated/triptych_merode.jpg" alt="Annunciation Triptych (Merode Altarpiece) MET DP273206" height="220">

- **File:** `triptych_merode.jpg`
- **Author:** Robert Campin workshop; photo The Metropolitan Museum of Art
- **Licence:** CC0
- **Source:** <https://commons.wikimedia.org/wiki/File:Annunciation_Triptych_(Merode_Altarpiece)_MET_DP273206.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Triptych | yes | yes | ✓ |
| Triptych orientation | horizontal | horizontal | ✓ |
| Composition | centred | centred | ✓ |

## 23. Group of Women Airforce Service Pilots and B-17 Flying Fortress

<img src="../tests/fixtures/annotated/wasp_pilots.jpg" alt="Group of Women Airforce Service Pilots and B-17 Flying Fortress" height="220">

- **File:** `wasp_pilots.jpg`
- **Author:** U.S. Air Force
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:Group_of_Women_Airforce_Service_Pilots_and_B-17_Flying_Fortress.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Horizontal angle | frontal | frontal | ✓ |
| Size of frame | medium long, long | medium long | ✓ |

## 24. A woman walking to the right, full-length portrait, facing left, wearing kimono and geta LCCN2009631921

<img src="../tests/fixtures/annotated/woman_walking.jpg" alt="A woman walking to the right, full-length portrait, facing left, wearing kimono and geta LCCN2009631921" height="220">

- **File:** `woman_walking.jpg`
- **Author:** Library of Congress
- **Licence:** Public domain
- **Source:** <https://commons.wikimedia.org/wiki/File:A_woman_walking_to_the_right,_full-length_portrait,_facing_left,_wearing_kimono_and_geta_LCCN2009631921.jpg>
- **Reference coding:** Claude (single coder), not yet reviewed by a human coder

| Field | Reference (acceptable values) | SemioVis | |
|---|---|---|---|
| Gaze (image act) | offer | offer | ✓ |
| Horizontal angle | oblique | oblique | ✓ |
| Composition | centred | centred | ✓ |

---

Generated by `tests/validation_sheet.py` from `tests/fixtures/annotated/annotations.json`.
