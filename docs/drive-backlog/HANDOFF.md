# Drive backlog: installing the Drive lanes' paste blocks into GitHub

HoS 2026-12-09: "Leave the How-to boxes on the side for now as we are anyways redoing the format of the lessons. Push in the rest into GitHub. Don't burn all my credits."

## STOPPED (HoS 2026-12-09)
The HoS: "I don't care so much about these lessons. We're making new lesson plans anyway." This job is stopped: no more Drive blocks are installed (not the Kodesh or Taryag ones either). The list below stays only as a record, in case a block is ever wanted for the new format.

## Decisions
- Left out: the 1cc@ QA How-to box fixes (FIX55-72, B/C/D/E fixes) and the esti2@ lane A "08-HOW-TO-DO-IT-FIX" boxes (HoS: lessons are being reformatted).
- New lessons keep their own How-to block (TL_..DO): every question needs one, and it is part of the new lesson.
- Taryag W04-04 (Naarah Besulah) and W05-01A (items 17-20 have no wording) stay out: HOS QUESTION, a rebbe reads them first.
- Each changed pack is marked 'github-only' in TL_PACKS so the nightly Drive sync does not pull an older copy over it.
- Superseded blocks are skipped (a newer block replaces them).

## How (per block)
1. Read the block's CHANGE note in Drive (read_file_content): file ids, sha256, exact paste spot.
2. Download each file with download_file_content (it lands in a file on disk; nothing goes through the chat).
3. `node tools/drive-backlog/install.js <Pack> <file> <sha256> before "<marker line start>" "<note>"` or `... end "" "<note>"`. It checks the sha256, the syntax of the block and of the whole pack, inserts it, and updates the TL_PACKS row.
4. Tick the row below. Commit and push after every few blocks.

## Status (lane | block | Drive note id | status)

- [ ] 5cc@ | TARYAG-W04-02 / World-4-Hilchos-Geirushin-2-mitzvos-LK.TRY.A222-L356 / NEW-TaryagW0402.html-934f99b6-after-Tar | 1RhqAQC5rOgcogy-1Yw4J_K4miIy6oD8u | todo
- [ ] 5cc@ | TARYAG-W04-03 / World-4-Hilchos-Yibum-v-Chalitzah-3-mitzvos-LK.TRY.A216-A217-L357 / NEW-TaryagW0403.html-d6715 | 1meBJOKpvqPuyI2xHaXsR1DNhUV8UftpJ | todo
- [ ] 5cc@ | TARYAG-W04-04 / World-4-Hilchos-Naarah-Besulah-5-mitzvos-LK.TRY.A220-A218-L358-A219-L359 / NEW-TaryagW0404.htm | 1kCkh0PoFRieoe20vXp7sDSjfwPum6bla | OUT: HOS QUESTION (rebbe reads first)
- [ ] 5cc@ | TARYAG-W04-05 / World-4-Hilchos-Sotah-3-mitzvos-LK.TRY.A223-L104-L105 / NEW-TaryagW0405.html-b560778b-after-Ta | 1yy9QPiofHDdxRthLgCeTwVgdm7dWmqY1 | todo
- [ ] 5cc@ | TARYAG-W05-01A / World-5-FIRST-row-Hilchos-Issurei-Biah-part-1-10-mitzvos-LK.TRY.L330-L331-L332-L333-L334-L336 | 1FwcD2KROZAppNWHQwZG8buE6uPcjFSFg | OUT: HOS QUESTION (rebbe reads first)
- [ ] esti3@ | KODESH-E3-FT / NEW-art_lk_tyt-v1-THE-TOSFOS-YOM-TOV-WORKSHOP-LK.MSH.L07.02+L07.02.a / 15-TYT-comments-M4v3+M5- | 1eyNpD7NYL6YdDSxb5QtowPRGaVpydFW3 | todo
- [ ] esti3@ | KODESH-E3-FU / art_lk_bart-v2-File-the-Bartenura-LK.MSH.L06.01-.04 / 17-cards-now-EXACTLY-the-Bartenuras-laneD | 17mJBOUHYtQkj_6d8g10pvoqRTJDemCjw | todo
- [ ] esti3@ | KODESH-E3-FV / NEW-art_lk_rdaf-v1-RASHI-ON-THE-DAF-LK.GEM-L08-L09 / 32-Rashis-G3v3-G4v3-G5-G5b-already-show-wh | 1E2_3W2jPjNj6bdrh9kRMKA_NSMMsOlNT | skip (superseded)
- [ ] esti3@ | KODESH-E3-FW / art_lk_rdaf-v2-RASHI-ON-THE-DAF-LK.GEM-L08-L09 / 37-Rashis-+5-on-BM-2a-lines-1-6-7-that-G1-G2-a | 1CGFZmMNAnXfr2Qb7VnglOUJUUNbrK05F | todo
- [ ] esti3@ | KODESH-E3-FX / NEW-art_lk_bartbm-v1-FILE-THE-BARTENURA-BAVA-METZIA-PEREK-7 / 16-Bartenuras-my-perek7-shomrim-t | 1xqzUJHgEJu6HewiLKzv1XkVRHAndyj4r | skip (superseded)
- [ ] esti3@ | KODESH-E3-FY / art_lk_bartbm-v2-FILE-THE-BARTENURA-BAVA-METZIA-PERAKIM-7-9 / 39-Bartenuras-10-mishnayos-+8-1-8 | 1n_zxgnZHVVmyPnmStFwVuD8-tJBiQWCn | skip (superseded)
- [ ] esti3@ | KODESH-E3-FZ / art_lk_bartbm-v3-FILE-THE-BARTENURA-BAVA-METZIA-perakim-2-5+7-10 / 137-Bartenuras-33-mishnayos- | 19HI2AOZhUjaXwrsNRneBNmXDjN5w0E6A | todo
- [ ] esti3@ | KODESH-E3-GA / R3-v2-ISLAND-LESSON-LK.RAS.L05.01-.05-What-Bothered-Rashi+Rashi-Words+Two-Explanations+Word-or- | 1nP_9PAWalingFTo16bQBX5Ro0LSNJAMC | todo
- [ ] esti3@ | KODESH-E3-GB / R4-v2-ISLAND-LESSON-LK.RAS.L06.01-.05-Rashi-Brings-Chazal+Abbreviations+Pshat-or-Midrash+Proof+ | 1xmXVnCDEfoy5-su9QEgg6aZLvZzBPl53 | todo
- [ ] esti3@ | KODESH-E3-GC / R5-v3-ISLAND-LESSON-LK.RAS.L07.01-.04-Rashi-and-Onkelos+Rashi-Quotes-the-Targum+Sifsei-Chachami | 1ej6-5GwkmSKqpuoRwdsulXUNaYt-MNw8 | todo
- [ ] esti3@ | KODESH-E3-GD / R6-v2-ISLAND-LESSON-LK.RAS.L08.01-.03-Read-a-Ramban+Where-Ramban-Argues+Each-Sides-Reason / REP | 1_6W0FJPv7yqxNet4LJWf1phG7XdHw2hJ | todo
- [ ] esti3@ | KODESH-E3-GE / R7-v2-ISLAND-LESSON-LK.RAS.L09.01-.03-Any-Rashi-Alone+Question-Answer-Proof+Rashi-Bechina / REP | 1WZpNEHq6CxGgzJ_vPnW6GkIU9sxn6zNY | todo
- [ ] esti3@ | KODESH-E3-GF / M4-v4-ISLAND-LESSON-LK.MSH.L07.01-.04-Nezikin-Mishnayos+Tosfos-Yom-Tov+Mishna-by-Heart+Chazarah | 1c-r2prrljS1yuYuERzvOyjnfYDCriM9p | todo
- [ ] esti3@ | KODESH-E3-GG / M5-v2-ISLAND-LESSON-LK.MSH.L07.02.a+L08.01+L08.02-More-Tosfos-Yom-Tov+Prepare-a-Mishna-Alone+A- | 1BSxzmwDfnpcrG1H5A_jEtvvOWn880ZGO | todo
- [ ] esti3@ | KODESH-E3-GH / M6-v2-ISLAND-LESSON-LK.MSH.L08.03+L09.01+L09.03-Make-a-Siyum+A-Masechta-on-His-Own+Mishnayos-Be | 1dr_CnFDGwyX1znYlA96xFNwi5rpKrBIs | todo
- [ ] esti3@ | KODESH-E3-GI / M7-v2-ISLAND-LESSON-LK.MSH.L09.02.a-d-The-Mishna-on-the-Daf+Where-a-Perek-Starts-and-Ends+The-G | 13ugzNZXKsNzxN1esd8-iDInJG0zOcmFf | todo
- [ ] esti3@ | KODESH-E3-GJ / M5b-v2-ISLAND-LESSON-LK.MSH.L07.02.b-Long-Tosfos-Yom-Tov / REPLACES-M5b-object+M5bRT / 4-whole- | 1x-lbFBah0J4v_hP-8QhaTaK-66ZJ7sC1 | todo
- [ ] esti3@ | KODESH-E3-HA / NEW-add-on-art_lk_bmmap.js-v1-THE-BAVA-METZIA-ELEVATOR-LK.MSH.L09.02.d+L09.02.b / 10-floors-siz | 13__0Y6f_9g-zHuW2tVUovViF3Bo9FXU9 | todo
- [ ] esti3@ | KODESH-E3-HB / NEW-add-on-art_lk_tytrain.js-v1-THE-TRAIN-YARD-LK.MSH.L07.02.b / Unhook+Signs+Read-on / 4-whole | 1Ry88IevZtPVQysPoNlc6FN5rRhPoc_FC | todo
- [ ] esti3@ | KODESH-E3-HC / G1-v2-ISLAND-LESSON-LK.GEM.L06.01-.04-Find-the-Daf+Mishna-Then-Gemara+First-Gemara-Words+A-Shor | 11FC7D5yigGTnKk9r596ozqrCZ5l9sxMK | todo
- [ ] esti3@ | KODESH-E3-HD / G2-v2-ISLAND-LESSON-LK.GEM.L07.01-.05-Rashi-on-the-Daf+Who-Is-Speaking+Steps-of-the-Sugya+More- | 1ybeU2CJKomckmLwlZRJ09AoZszZlYyjs | todo
- [ ] esti3@ | KODESH-E3-HE / G3-v2-ISLAND-LESSON-LK.GEM.L08.01-.03+L08.04.a-.b-Prepared-Piece+Question-First+Chart-the-Sugya | 1OEQgXS0S7TPfoTs7a6ePrkV5ute7HO45 | todo
- [ ] esti3@ | KODESH-E3-HF / G4-v2-ISLAND-LESSON-LK.GEM.L09.01-.03+L08.04.c-Chavrusa+Say-the-Sugya+Blatt-Bechina+Words-C / R | 1gXw9nqYpbOFMbd7AE7LKEJ8ZTV3S5RmL | todo
- [ ] esti3@ | KODESH-E3-HG / G5-v2-ISLAND-LESSON-LK.GEM.L09.01.a-.03.a+L08.04.d-Rami-bar-Chama+Where-Did-He-Learn-It+Second- | 1vmXm6m2Meu71YF81Wj1yf8X0tVjvH4fJ | todo
- [ ] esti3@ | KODESH-E3-HH / G5b-v2-ISLAND-LESSON-LK.GEM.L09.02.b+L09.03.b+L08.04.e-Tada-Know-It+Cheresh-and-Pikeiach+Words- | 1Y_pn0cFn5EyQHaaNd-W4uNK0XDLhCq7T | todo
- [ ] esti3@ | KODESH-E3-HI / G9-v2-ISLAND-LESSON-LK.GEM.L09.01.b+L09.02.c+L09.03.c-How-Much-Is-Scattered+Rabbi-Yirmeyas-Ques | 14WjXxHQEBX7ls2CLiF3Pybur6hZlDwaJ | todo
- [ ] esti3@ | KODESH-E3-HJ / Words-F-G-H-v2-ISLAND-LESSON-LK.GEM.L08.04.f+.g+.h / REPLACES-3-objects+TLG6RT+TLG7RT+TLG8RT-on | 1q00Id39nZYwMbzMqs7k_EFaMw5CKWLk6 | todo
- [ ] esti3@ | KODESH-E3-HK / GEM-LR-FIX-E3-HE-G3-v2-1-to-8-of-30+E3-HG-G5-v2-3-to-6-of-23 / 10-taps-14-English-wrong-cards-s | 1MUB4W3bhL1JPboaGBuY0ZUeNSh1UfyAN | todo
- [ ] esti3@ | KODESH-E3-HL / RAS-LR-FIX-E3-GA-RAS-L05-3-to-6-of-20+E3-GB-RAS-L06-3-to-7-of-25 / 7-taps-9-English-wrong-cards | 1F3bO_xbqnHmC0GCnpxtNxMwQ2ULHyk4n | todo
- [ ] esti2@ | KODESH-laneC-NEW-TOL-L07 / C27-ISLAND-LESSON-How-the-Gemara-Was-Written+The-Geonim+Tannaim-to-Geonim-on-One-Ti | 1HyTLa-Ocy6-xSe92YOgOxFx0aDX9rwe9 | todo
- [ ] esti2@ | KODESH-laneD-UPGRADE-RAS-L04 / R2-v2-ISLAND-LESSON-LK.RAS.L04.01-.05-Rashi-fluency+dibbur-hamaschil+where-a-Ra | 134Tiig65mDi5IpzubmIRiHpW1QF6daU3 | todo
- [ ] esti2@ | KODESH-laneD-UPGRADE-RAS-L03-r1 / R1-v2-r1-TL_DO-only-QA-08-FIX-1130-#5-Rashi-Alef-check-box+S3-Word-Hunt-box- | 1HDtL8EZ8jrn0IxRHvzkfWM6TrQFl3EQ4 | todo
- [ ] esti2@ | KODESH-YT-L04-L06 / 08-HOW-TO-DO-IT-FIX-laneA-YT-BOX-A-C12-C16-TL_DO-9-boxes-no-longer-place-the-answer / qa_c | 1TyOzXABKXCAdIzRMbSdi9_puhYLqzNvJ | OUT: How-to boxes (HoS)
- [ ] esti2@ | KODESH-YT-L07-L09+TOL-L03 / 08-HOW-TO-DO-IT-FIX-laneA-YT-BOX-B-C17-C21-TL_DO-8-boxes-no-longer-place-the-answe | 1gZD37Wr-Z8G27GriWBahpOHQCUe-e4cZ | OUT: How-to boxes (HoS)
- [ ] esti2@ | KODESH-laneB-TL_TEACH-RASHI-L03-L04-v2-QUALITY-PASS / TL_KODESH_TEACH_RAS34_V3FIX-v1-9-re-read-6-re-issued-L03 | 1NIF9VroSpcDFvneYfq3vWQQ3OWSHBlab | todo
- [ ] esti2@ | KODESH-laneB-TL_TEACH-RASHI-L05-L06-v2-QUALITY-PASS / TL_KODESH_TEACH_RAS56_V3FIX-v1-10-re-read-5-re-issued-L0 | 1-cu3BtpH_K97XR-H74SQ1iaTod32lXzs | todo
- [ ] esti2@ | KODESH-laneC-NEW-TOL-L08 / C28-ISLAND-LESSON-Who-the-Rishonim-Are+Rashis-Life+The-Baalei-Tosafos-51-items-6-ki | 1MUHkvP8wif7hvCm1MlFn0L92YWpaTGdb | todo
- [ ] esti2@ | KODESH-CHU-L10-L12 / 08-HOW-TO-DO-IT-FIX-laneA-CHU-BOX-C-C9-C11-TL_DO-11-boxes-no-longer-place-the-answer+C10- | 1DVeeqgNmLITpgxs_ruovYV-NS8rT6WV1 | OUT: How-to boxes (HoS)
- [ ] esti2@ | KODESH-laneB-TL_TEACH-RASHI-L07-L09-v2-QUALITY-PASS / TL_KODESH_TEACH_RAS79_V3FIX-v1-10-re-read-9-re-issued-On | 1RZtRApl4eoj7yIl-W63tUFyKeAS_3uIC | todo
- [ ] esti2@ | KODESH-laneB-TL_TEACH-MISHNAYOS-L04-L05-v2-QUALITY-PASS / TL_KODESH_TEACH_MSH45_V3FIX-v1-9-re-read-9-re-issued | 1BLdJzBuQoc94dmtCAhP2YC-dwBWzSv-G | todo
- [ ] esti2@ | KODESH-laneC-NEW-TOL-L09 / C30-ISLAND-LESSON-Rishonim-to-Acharonim+The-Vilna-Gaon+The-Yeshivos-of-Europe-51-it | 1KiSj-lyRQxbznPlPsBcJLSZCSYQ2pjEk | todo
- [ ] esti2@ | KODESH-laneD-UPGRADE-MSH-L06 / M3-v2-ISLAND-LESSON-LK.MSH.L06.01-.04-Read-the-Bartenura+Reason-for-Each-Opinio | 10PkacX8xYOAr0EwPuv0UWtXEe3TNkAHo | todo
- [ ] esti2@ | KODESH-CHU-L10 / 08-FIX-laneA-C9-LR-6-taps-12-wrong-cards-shortened-English-only / qa_check-v2.11-LONGEST-RATE | 1LYN1ki-YSSV5FtmAuFEJF_SuOfb83VwO | todo
- [ ] esti2@ | KODESH-TOL-L08+L09 / 08-FIX-laneA-C28-LR+C30-LR-10-taps-16-wrong-cards-shortened-English-only / right-answer-l | 1V790BZBO8u7I0tO8cGBxt7yZwVpO2wwV | todo
- [ ] esti2@ | KODESH-laneB-TL_TEACH-MISHNAYOS-L06-L07-v2-QUALITY-PASS / TL_KODESH_TEACH_MSH67_V3FIX-v1-10-re-read-10-re-issu | 14BGBPUuSxqpBQ6XmNmUvDPum_2jTCSph | todo
- [ ] esti2@ | KODESH-laneB-TL_TEACH-MISHNAYOS-L08-L09-v2-QUALITY-PASS / TL_KODESH_TEACH_MSH89_V3FIX-v1-9-re-read-8-re-issued | 1ybaAB7es8O0jF7HBGiHQpqpXRpnjobDo | todo
- [ ] esti2@ | KODESH-laneC-NEW-KES-L02 / C31-ISLAND-LESSON-Writing-the-Final-Letters+Look-Alike-Letters-Written-Clearly+Writ | 1ljqTAI82KSgUvydD9cndZWQxmy_DbjBw | todo
- [ ] esti2@ | KODESH-YT-L04-L06 / 08-FIX-laneA-YT-LR-A-C12-C13-C14-C15-20-taps-34-wrong-cards-shortened-English-only / right | 1nqF9eMIRwC9s6sgzhWqzrw_PQfaaDEyd | todo
- [ ] esti2@ | KODESH-YT-L06-L08 / 08-FIX-laneA-YT-LR-B-C16-C17-C18-C19-20-taps-35-wrong-cards-shortened-English-only / right | 1FISbH6JUr4gwhQ6XvSiA_BhqnWRsjoyY | todo
- [ ] esti2@ | KODESH-laneB-TL_TEACH-HALACHA-L03-v2-QUALITY-PASS / TL_KODESH_TEACH_HAL3_V3FIX-v1-4-re-read-2-re-issued-6-stri | 1kqyrAY5naMDxgBfjbBTDWcwC_S2ovldw | todo
- [ ] esti2@ | KODESH-laneB-TL_TEACH-HALACHA-L01-L02-v2-QUALITY-PASS / TL_KODESH_TEACH_HAL12_V3FIX-v1-9-re-read-7-re-issued-2 | 1W2s5ajGgQNDRxXx1B1QqibPzX4yWZ0E7 | todo
- [ ] esti2@ | KODESH-laneC-NEW-KES-L02 / C32-ISLAND-LESSON-Copying-Words+Copying-a-Short-Pasuk-34-items-6-kinds-each-2-TL_TE | 1ZhswfcY7vb2Kb3rm8hBVnNbY4nAgN_JX | todo
- [ ] esti2@ | KODESH-laneD-UPGRADE-MSH-L05 / M2-v2-ISLAND-LESSON-LK.MSH.L05.01-.05-Mishna-Words+The-Case+The-Dispute+The-Rul | 1vPLnXy_xt8Bjf9xnOoOftslsWlk_2DTh | todo
- [ ] esti2@ | KODESH-KES-L02-C31 / 08-FIX-laneA-KES-LR-C31-2-taps-3-English-wrong-cards-shortened / right-answer-longest-0-o | 1yQU3oj2Mz1IvQhAjP9yBf7xQojvzYrMe | todo
- [ ] esti2@ | KODESH-laneB-TL_TEACH-TEFILLAH-L03-v2-QUALITY-PASS / TL_KODESH_TEACH_TEF3_V3FIX-v1-4-re-read-4-re-issued-9-str | 13BJYXRYp4FZmJWmdAbPJNE5tN5UZXE4Z | todo
- [ ] esti2@ | KODESH-laneB-TL_TEACH-TEFILLAH-L01-L02-v2-QUALITY-PASS / TL_KODESH_TEACH_TEF12_V3FIX-v1-9-re-read-8-re-issued- | 1P77hHf0f2sKqxIpV2nNr2d6fHoWNpdeV | todo
- [ ] esti2@ | KODESH-laneC-NEW-TOL-L08 / C29-ISLAND-LESSON-The-Rambams-Life+The-Rambans-Life+The-Rishonim-on-a-Map-and-a-Tim | 1LDw1IMKt2r6H6ogBlZX2CNy7EfifQWHn | todo
- [ ] esti2@ | KODESH-TOL-L08-C29 / 08-FIX-laneA-C29-LR-5-taps-8-English-wrong-cards-shortened / right-answer-longest-0-of-15 | 1fNb7OCbV0IKwDluO5susTIsW-qXLfGdk | todo
- [ ] esti2@ | KODESH-MSH-E3-GG-GI-GJ / 08-FIX-laneA-E3-MSH-LR-7-taps-8-English-wrong-cards-shortened / GG-2-to-4-of-15+GI-2- | 1yslmPcx2u9W2_9Bv5x23tOsdsI-V2a9z | todo
- [ ] esti2@ | KODESH-RAS-E3-GD-GE / 08-FIX-laneA-E3-RAS-LR-7-taps-8-English-wrong-cards-shortened / GD-1-to-4-of-15+GE-1-to- | 16clqM2FaHpNlKr1gDFbboZ3v_0Rql5dh | todo
- [ ] esti2@ | KODESH-GEM-E3-HC-HD / 08-FIX-laneA-E3-GEM-LR-12-taps-16-English-wrong-cards-shortened / HC-0-to-5-of-22+HD-1-t | 1WpOp0G1VMtll5vFF4ww4D0RAmsEdNPpk | todo
- [ ] esti2@ | KODESH-laneB-TL_TEACH-YOMTOV-L02b-L03-v2-QUALITY-PASS / TL_KODESH_TEACH_YT3_V3FIX-v1-10-re-read-10-re-issued-5 | 11EutTYQQHczktH4cFNEDW_rpLIA48Xpn | todo
- [ ] esti2@ | KODESH-laneB-TL_TEACH-YOMTOV-L01-L02a-v2-QUALITY-PASS / TL_KODESH_TEACH_YT12_V3FIX-v1-12-re-read-11-re-issued- | 1I72Eq3Warq7EgGgKjpRcCAyODAmhL_7H | todo
- [ ] esti2@ | KODESH-laneC-NEW-KES-L04 / C33-ISLAND-LESSON-Spelling-Chumash-Words+Spelling-With-Prefixes-and-Endings-34-item | 1Hl2iniwU5wn2ixtw7M3wlPF1yNBhMwpf | todo
- [ ] esti2@ | KODESH-laneC-NEW-KES-L04 / C34-ISLAND-LESSON-Chumash-Answers-in-Hebrew-Words-17-items-6-kinds-1-TL_TEACH+TL_ME | 147ak5cSF_-vi0eEIljL2Zw0LJ4bA_KKf | todo
- [ ] esti2@ | KODESH-laneD-UPGRADE-MSH-L04 / M1-v2-ISLAND-LESSON-LK.MSH.L04.01-.04-Torah-Shebaal-Peh+Six-Sedarim+Find-a-Mish | 1F1pOxQhzVjlnMgxoE0nphrHqjGAjYwSG | todo
- [ ] esti2@ | KODESH-MSH-L04-M1v2 / 08-FIX-laneA-M1v2-LR-2-taps-2-English-wrong-cards-shortened-fourth-perek-to-third-perek  | 1q_NqONegfIqhuZBc-jb3aotTIYEDUSfV | todo
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-10-BANKS-AND-PRICES-4-skills-SS.ECON.L10.01-.04-Banks-Link-Savers-and-Borr | 1WvLyLjgG4MROA7Xd51ASeL3DIlJNF764 | DONE (TL_SS_E10 + E10DO)
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-11-ENTREPRENEURS-AND-COMPETITION-4-skills-SS.ECON.L11.01-.04-The-Entrepren | 1dBo6ntdylP3rKXUzuV6bhHnjnGYt4A0V | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-1-KINDERGARTEN-MY-LITTLE-MARKET-4-skills-SS.ECON.L01.01-.04-Where-Things-C | 1HoWNqh2Fd0S32Q1k_t-MvHcOWo5415hd | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-13-THE-HISTORIANS-TOOLBOX-4-skills-SS.HIST.L13.01-.04-Many-Causes-One-Even | 12nFcKw8PHNepv5RwMYVWI_ipvxzjzAZJ | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-10-POWER-WITH-LIMITS-4-skills-SS.CIV.L10.02-.05-No-One-Above-the-Law+Major | 1Gd0T9yAR3mtCzeUYtwV3A7D1-8roDy-h | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-3-GRADE-2-LITTLE-CITIZENS-4-skills-SS.CIV.L03.02-.05-Shared-Things-Shared- | 1nfPQWkU8eatIc7y3ynYytrZaybx7esZv | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-4-GRADE-3-GOOD-CITIZENS-OF-OUR-TOWN-4-skills-SS.CIV.L04.02-.05-Good-Citize | 1R3z4-02SZywwt2cVsXq5I2iHq9Tukai5 | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-2-GRADE-1-PROUD-TO-BELONG-4-skills-SS.CIV.L02.02-.05-Americas-Symbols+Ever | 1ywhlwd9TdcTArSNTrcfJzniAs2idXrUP | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-7-GRADE-6-THE-LAND-IN-LAYERS-4-skills-SS.GEO.L07.02-.05-Four-Strips-of-the | 144l3viYJQiYpb9WTi39udiwN-CByJSXX | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-5-GRADE-4-AMERICA-COAST-TO-COAST-4-skills-SS.GEO.L05.03-.06-Fifty-States-O | 1eZbCHghbrJnzoTd-3J9Ib85hM7q_UfwS | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-4-GRADE-3-OUR-TOWN-ON-THE-MAP-4-skills-SS.GEO.L04.03-.06-Grid-Map-Treasure | 1AVkj6jB63-hfaH8bSSVDzV5rhJyenEAw | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-10-CLIMATE-AT-WORK-4-skills-SS.GEO.L10.03-.06-Reading-a-Climate-Graph+What | 1lWHWpDilFjNwnUJo4qFfmHq6rw85KktY | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-4-GRADE-3-ROOTS-AND-BRANCHES-4-skills-SS.COMM.L04.01-.04-Reading-a-Family- | 1TmRjs2k43YH-ZAJBVJ9K0n-isAFh7vxM | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-9-GRADE-7-8-THE-CONSTITUTIONS-MACHINERY-4-skills-SS.CIV.L09.03-.06-Checks- | 1rIPST6FayhMDOOsvQle-rjOsYduVEESf | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-1-KINDERGARTEN-WHERE-AM-I-4-skills-SS.GEO.L01.02-.05-Over-Under-Between+Le | 12FZhvVxQdixo7LLQe_hwauoeOIPIrm16 | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-5-GRADE-4-HOW-A-KEHILLAH-RUNS-4-skills-SS.COMM.L05.01-.04-What-a-Kehillah- | 1AIvztmfzzNb_ENPdhJBhGjBNGF6PycZ8 | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-2-GRADE-1-OUR-WIDE-WORLD-4-skills-SS.GEO.L02.03-.06-Found-in-Nature-Made-b | 1PBwmNtZ41gzQNu4shAijlbJa-GwkuCjF | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-6-GRADE-5-KEHILLAH-IN-ACTION-4-skills-SS.COMM.L06.01-.04-Welcoming-a-New-F | 1v0XgGXbLHZsgol-s4VTZbNWm0-gkvLZd | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-7-GRADE-6-KEHILLAH-BUILDERS-4-skills-SS.COMM.L07.01-.04-Ask-the-Kehillah+R | 1OXqET6BLTzg5XbQPV4Vs-fkUj4OCGmCZ | DONE
- [ ] esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-8-GRADE-7-KEHILLAH-AT-WORK-4-skills-SS.COMM.L08.01-.04-Running-a-Good-Meet | 1-7t1UlqZq3XMBdkwychCLxBRQe3uHU4u | skip (superseded)
- [ ] SENT BACK 12-09: esti1@ | v2-SUPERSEDES-1956 / SS.COMM.L08.01-.04-Kehillah-at-Work-TL_SS_M8-v2-835f76627ec7+DO-v2-4266f907c060 / AUDIT-1 | 1S_8sm9vsY2WPvSL4_wSmXIpSSBddbWzw | DONE
- [ ] SENT BACK 12-09: esti1@ | SOCIAL-STUDIES-AUDIT-1950-FOLD / TL_SS_FOLD1201-358c6ec50c6e+DO-84b452bca52e / 20-question-edits+21-box-edits+ | 1RskFe4wF3cYYptgk4o3ifuajVbceS4Jx | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-9-GRADE-8-KEHILLAH-PROBLEM-SOLVERS-4-skills-SS.COMM.L09.01-.04-Find-the-Re | 1hahCjBkZ9iCIPWWfyjmtBevUNKSID2Uo | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-LEVEL-3-GRADE-2-AROUND-THE-WORLD-4-skills-SS.GEO.L03.04-.07-Find-It-on-the-World | 1QMPUOem4wqroQoXkrVoeGr3bsJ8gsb98 | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-JEWISH-HISTORY-LEVEL-5-GRADE-4-FIRST-KEHILLOS-IN-AMERICA-4-skills-SS.JHIST.L05.0 | 1OspecxoeDbkUmsKE7tPCMbqwfYUNi2uB | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-JEWISH-HISTORY-LEVEL-4-GRADE-3-COMING-TO-AMERICA-4-skills-SS.JHIST.L04.02-.05-Th | 1IWl-OY7isuNctiOZC8Rgvo_qxCJvNrKx | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-JEWISH-HISTORY-LEVEL-10-THE-OTTOMAN-HAVEN-4-skills-SS.JHIST.L10.02-.05-The-Open- | 1196P3LF3rzYWeKNBssu0lTUzVW8r8GX3 | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-JEWISH-HISTORY-LEVEL-6-GRADE-5-ROADS-WEST-4-skills-SS.JHIST.L06.03-.06-The-Peddl | 131JZ4FF_aWU7vtWM2v3Ei01Ol-hVDzjt | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-SOCIAL-STUDIES-JEWISH-HISTORY-LEVEL-7-GRADE-6-TWO-LANDS-TWO-EMPIRES-4-skills-SS.JHIST.L07.02-.0 | 1-4ZDcr4u1C1yNiofF8eQ5bAFjkq-9Mko | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-ELECTIVES-MUSIC-LEVEL-6-GRADE-5-READING-THE-STAFF-4-skills-ELEC.MUS.L06.02-.05-Step-Skip-or-Lea | 12wSlFDtm7ttU8aBG7ewaMUHQbiVjLxEv | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-ELECTIVES-MUSIC-LEVEL-5-GRADE-4-READ-A-RHYTHM-4-skills-ELEC.MUS.L05.02-.05-Rests+Measures-and-T | 1k3J-GGmx8gYWtNqLbFKn1HXVeudl-lp4 | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-ELECTIVES-SPEAKING-LEVEL-6-GRADE-5-PERSUADE-POLITELY-4-skills-ELEC.SPEAK.L06.02-.05-Reasons-Tha | 1NqBhUNuixMocM5cG53bH08qLnU97iMDw | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-ELECTIVES-SPEAKING-LEVEL-5-GRADE-4-LISTEN-AND-ASK-4-skills-ELEC.SPEAK.L05.02-.05-Follow-Spoken- | 17bnmLw7jHht1l8C49uj0y70Bq7v82QHI | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-ELECTIVES-ART-LEVEL-5-GRADE-4-DESIGN-A-POSTER-4-skills-ELEC.ART.L05.02-.05-Group-It-Space-It+Co | 1VlSUGAvMOeROkbw9dtVK1uwAepC_JUWu | DONE
- [ ] SENT BACK 12-09: esti1@ | NEW-CURRICULUM-ELECTIVES-ART-LEVEL-6-GRADE-5-DEPTH-ON-PAPER-4-skills-ELEC.ART.L06.02-.05-In-Front-or-Behind+Fa | 1x4wG8RHiIpzQI2n70MLPRacl1kM2SMCe | DONE
- [ ] esti1@ | Electives Art Level 7 (ELEC.ART.L07.02-.05), claimed and being drafted | 1nRCG3SIGUO67gGc8KBnb3xxLw73jEXEa | skip (being drafted)

## Social Studies esti1@ blocks: sent back (2026-12-09)
PR #1392's tests failed on them. In the end the Electives failed too (see 4 and 5), so PR #1392 ships only this tool and list. The Social Studies blocks (and the TL_SS_FOLD1201 fold and the Level 10 economics pilot) go back to the esti1@ lane to fix in Drive, then get installed again with `tools/drive-backlog/install.js`:
1. **Units (tests/lib/ssunits.js):** S.U06–S.U10 (Grades 4–8) must hold EVERY Level 5–9 trail lesson. Each new SS.GEO/COMM/JHIST/CIV L05–L09 lesson needs its own unit-check question (3+ choices and a "how" line) in its unit (src/CoreDataS6.html, src/CoreDataS11.html, src/U_G4_SS_*.html).
2. **Do not finish (lesson never reaches mastered):** SS.HIST.L13.03, SS.GEO.L01.05, SS.COMM.L05.04.
3. **Check answer never taught (16; the teaching must say it):** SS.CIV.L02.04 "thankful", SS.CIV.L02.05 "all of us", SS.CIV.L03.02 "in the trash", SS.CIV.L03.05 "leads the line", SS.CIV.L04.03 "taking an oath", SS.CIV.L04.04 "the river is for everyone", SS.CIV.L04.05 "talk it over calmly", SS.CIV.L09.03 "letting the President close the courts", SS.COMM.L06.03 "call the people on her list", SS.COMM.L09.01 "the clash with the bus", SS.ECON.L01.02 "a pear", SS.ECON.L01.04 "shoppers", SS.GEO.L01.02 "over the house", SS.GEO.L01.03 "the left hand", SS.GEO.L02.04 "with bees", SS.HIST.L13.02 "what stayed the same".
4. **Electives Music Level 5 (ELEC.MUS.L05.02-.05):** ELEC.MUS.L05.05 "Count 1 and 2 and" never reaches mastered (all answers right, 14 questions). Its lesson block and its How-to block were taken out of PR #1392.
5. **All Electives levels (Music L06, Speaking L05/L06, Art L05/L06): check questions do not count.** src/Activities.html turns a check of a hands-on kind (spotall, sort, pairs, order, type) into practice unless it is marked `chk:true` (one per skill). These lessons' checks are all such kinds, so 14 of the 20 lessons have no check left and can never be mastered (ELEC.SPEAK.L06.05 failed in CI this way). Fix: each skill's `check` needs 3 tap (mc) questions with 3 choices and a how line ("h"); a hands-on check may stay only as the one `chk:true` item.
6. **Picture of boys' life:** SS.COMM.L09.01 is set in a "Bais Yaakov chesed club" (a girls' school) in the boys' app; make it a boys' setting.

## Not in this job
- 1cc@ QA fixes (How-to boxes): left out by the HoS.
- Code Aleph Book 1 pictures: needs the HoS's yes. Shabbos Island: Drive only, not for the app yet.
