# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: corrections.spec.ts >> 3-4: seal geometry, 64/240 ring sizes, scrub B only, overlay legend and blind mode
- Location: tests/corrections.spec.ts:42:1

# Error details

```
Error: expect(received).not.toBe(expected) // Object.is equality

Expected: not null
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - link "Skip to main content" [ref=e4] [cursor=pointer]:
    - /url: "#page"
  - banner [ref=e5]:
    - link "ORBIT | مَدَار" [ref=e7] [cursor=pointer]:
      - /url: ""
    - navigation "Primary navigation" [ref=e13]:
      - link "01 English Resources" [ref=e14] [cursor=pointer]:
        - /url: /en
        - generic [ref=e15]: "01"
        - generic [ref=e16]: English Resources
      - link "02 مراجع الحروف العربية" [ref=e17] [cursor=pointer]:
        - /url: /ar
        - generic [ref=e18]: "02"
        - generic [ref=e19]: مراجع الحروف العربية
      - link "03 English + العربية" [ref=e20] [cursor=pointer]:
        - /url: /mix
        - generic [ref=e21]: "03"
        - generic [ref=e22]: English + العربية
      - link "04 Practice Space | مساحة التدريب" [ref=e23] [cursor=pointer]:
        - /url: ""
        - generic [ref=e24]: "04"
        - generic [ref=e25]: Practice Space | مساحة التدريب
  - main [ref=e26]:
    - generic [ref=e27]:
      - generic [ref=e28]:
        - generic [ref=e29]:
          - group "Practice mode" [ref=e30]:
            - button "English" [ref=e31] [cursor=pointer]
            - button "العربية" [ref=e32] [cursor=pointer]
            - button "Mixed" [pressed] [ref=e33] [cursor=pointer]
          - generic [ref=e34]:
            - text: Active script
            - combobox "Active script" [ref=e35]:
              - option "English" [selected]
              - option "العربية"
          - button "Blank canvas" [ref=e36] [cursor=pointer]
          - button "Circular Wordmark" [ref=e37] [cursor=pointer]
        - generic [ref=e38]:
          - group "Comparison view" [ref=e39]:
            - button "B" [ref=e40] [cursor=pointer]
            - button "A" [ref=e41] [cursor=pointer]
            - button "Split" [pressed] [ref=e42] [cursor=pointer]
            - button "Overlay" [ref=e43] [cursor=pointer]
          - group "Zoom" [ref=e44]:
            - slider "Zoom" [ref=e46]: "1"
            - generic [ref=e47]: 100%
            - button "Fit 100%" [ref=e48] [cursor=pointer]
          - button "Hide inspector" [expanded] [ref=e49] [cursor=pointer]
      - generic [ref=e50]:
        - complementary "Controls" [ref=e51]:
          - tablist [ref=e53]:
            - tab "Edit" [selected] [ref=e54] [cursor=pointer]
            - tab "Treatments" [ref=e55] [cursor=pointer]
            - tab "Brief" [ref=e56] [cursor=pointer]
            - tab "Save & Export" [ref=e57] [cursor=pointer]
          - generic [ref=e59]:
            - generic [ref=e60]:
              - generic [ref=e61]:
                - generic [ref=e62]: English text
                - button "Reset" [ref=e63] [cursor=pointer]
              - textbox "English text" [ref=e64]: WAVE
              - generic [ref=e65]:
                - button "–" [ref=e66] [cursor=pointer]
                - button "—" [ref=e67] [cursor=pointer]
                - button "-" [ref=e68] [cursor=pointer]
                - button "×" [ref=e69] [cursor=pointer]
                - button "→" [ref=e70] [cursor=pointer]
            - generic [ref=e71]:
              - generic [ref=e72]:
                - generic [ref=e73]: Arabic text
                - button "Reset" [ref=e74] [cursor=pointer]
              - textbox "Arabic text" [ref=e75]: مَوْجَة
              - generic [ref=e76]:
                - button "،" [ref=e77] [cursor=pointer]
                - button "؟" [ref=e78] [cursor=pointer]
                - button "ـ" [ref=e79] [cursor=pointer]
                - button "َ" [ref=e80] [cursor=pointer]
                - button "ِ" [ref=e81] [cursor=pointer]
                - button "ُ" [ref=e82] [cursor=pointer]
                - button "ْ" [ref=e83] [cursor=pointer]
                - button "ّ" [ref=e84] [cursor=pointer]
            - generic [ref=e85]:
              - generic [ref=e86]:
                - generic [ref=e87]: Inline mixed-direction test
                - button "Reset gate line" [ref=e88] [cursor=pointer]
              - textbox "Inline mixed-direction test" [ref=e89]
              - generic [ref=e90]:
                - button "+ B-12" [ref=e91] [cursor=pointer]
                - button "+ →" [ref=e92] [cursor=pointer]
              - generic "Bidi isolated preview" [ref=e93]: "Bidi isolated preview:"
            - generic [ref=e95]:
              - generic [ref=e96]:
                - generic [ref=e97]: Bilingual layout
                - button "Reset" [ref=e98] [cursor=pointer]
              - generic [ref=e99]:
                - button "English first" [ref=e100] [cursor=pointer]
                - button "Arabic first" [ref=e101] [cursor=pointer]
                - button "Stacked" [pressed] [ref=e102] [cursor=pointer]
                - button "Side by side" [ref=e103] [cursor=pointer]
            - generic [ref=e104]:
              - generic [ref=e105]:
                - generic [ref=e106]: Font family
                - button "Reset" [ref=e107] [cursor=pointer]
              - combobox "Font family" [ref=e108]:
                - option "Bodoni Moda"
                - option "Inter"
                - option "Roboto Flex"
                - option "IBM Plex Sans" [selected]
              - generic [ref=e109]: Mike Abbink, Bold Monday · OFL-1.1
            - generic [ref=e110]:
              - generic [ref=e111]:
                - generic [ref=e112]: Size
                - button "Reset Size" [ref=e113] [cursor=pointer]: Reset
              - generic [ref=e114]:
                - slider "Size" [ref=e115]: "56"
                - generic [ref=e116]:
                  - spinbutton "Size" [ref=e117]: "56"
                  - generic [ref=e118]: px
            - generic [ref=e119]:
              - generic [ref=e120]:
                - generic [ref=e121]: Weight
                - button "Reset Weight" [ref=e122] [cursor=pointer]: Reset
              - generic [ref=e123]:
                - slider "Weight" [ref=e124]: "500"
                - spinbutton "Weight" [ref=e126]: "500"
            - generic [ref=e127]:
              - generic [ref=e128]:
                - generic [ref=e129]: Width
                - button "Reset Width" [ref=e130] [cursor=pointer]: Reset
              - generic [ref=e131]:
                - slider "Width" [ref=e132]: "100"
                - generic [ref=e133]:
                  - spinbutton "Width" [ref=e134]: "100"
                  - generic [ref=e135]: "%"
            - generic [ref=e136]:
              - generic [ref=e137]:
                - generic [ref=e138]: Line height
                - button "Reset Line height" [ref=e139] [cursor=pointer]: Reset
              - generic [ref=e140]:
                - slider "Line height" [ref=e141]: "1.25"
                - spinbutton "Line height" [ref=e143]: "1.25"
            - generic [ref=e144]:
              - generic [ref=e145]:
                - generic [ref=e146]: Baseline
                - button "Reset Baseline" [ref=e147] [cursor=pointer]: Reset
              - generic [ref=e148]:
                - slider "Baseline" [ref=e149]: "0"
                - generic [ref=e150]:
                  - spinbutton "Baseline" [ref=e151]: "0"
                  - generic [ref=e152]: px
            - generic [ref=e153]:
              - generic [ref=e154]:
                - generic [ref=e155]: Tracking
                - button "Reset Tracking" [ref=e156] [cursor=pointer]: Reset
              - generic [ref=e157]:
                - slider "Tracking" [ref=e158]: "0"
                - generic [ref=e159]:
                  - spinbutton "Tracking" [ref=e160]: "0"
                  - generic [ref=e161]: px
            - generic [ref=e162]:
              - generic [ref=e163]:
                - generic [ref=e164]: Alignment
                - button "Reset" [ref=e165] [cursor=pointer]
              - generic [ref=e166]:
                - button "Start" [ref=e167] [cursor=pointer]
                - button "Center" [pressed] [ref=e168] [cursor=pointer]
                - button "End" [ref=e169] [cursor=pointer]
            - generic [ref=e170]:
              - generic [ref=e171]:
                - generic [ref=e172]: Ink & paper
                - button "Reset" [ref=e173] [cursor=pointer]
              - generic [ref=e174]:
                - generic [ref=e175]:
                  - generic [ref=e176]: Ink
                  - 'textbox "Ink #101331" [ref=e177] [cursor=pointer]': "#101331"
                  - code [ref=e178]: "#101331"
                - generic [ref=e179]:
                  - generic [ref=e180]: Paper
                  - 'textbox "Paper #FAF9F4" [ref=e181] [cursor=pointer]': "#faf9f4"
                  - code [ref=e182]: "#FAF9F4"
              - generic [ref=e183]:
                - button "Ink / Ivory" [ref=e184] [cursor=pointer]
                - button "Ink / Wash" [ref=e185] [cursor=pointer]
                - button "Ivory / Ink" [ref=e186] [cursor=pointer]
                - button "Cobalt / Ivory" [ref=e187] [cursor=pointer]
            - generic [ref=e188]:
              - generic [ref=e189]:
                - generic [ref=e190]: Pair kerning
                - button "Reset" [ref=e191] [cursor=pointer]
              - generic [ref=e192]:
                - paragraph [ref=e193]: W and E anchored — nudge A or V to compare WA / AV / VE.
                - generic [ref=e194]:
                  - button "Nudge A -1" [ref=e195] [cursor=pointer]
                  - button "Nudge A +1" [ref=e196] [cursor=pointer]
                  - button "Nudge V -1" [ref=e197] [cursor=pointer]
                  - button "Nudge V +1" [ref=e198] [cursor=pointer]
              - generic [ref=e199]:
                - generic [ref=e200]:
                  - generic [ref=e201]: WA
                  - button "Reset WA" [ref=e202] [cursor=pointer]: Reset
                - generic [ref=e203]:
                  - slider "WA" [ref=e204]: "0"
                  - generic [ref=e205]:
                    - spinbutton "WA" [ref=e206]: "0"
                    - generic [ref=e207]: px
              - generic [ref=e208]:
                - generic [ref=e209]:
                  - generic [ref=e210]: AV
                  - button "Reset AV" [ref=e211] [cursor=pointer]: Reset
                - generic [ref=e212]:
                  - slider "AV" [ref=e213]: "0"
                  - generic [ref=e214]:
                    - spinbutton "AV" [ref=e215]: "0"
                    - generic [ref=e216]: px
              - generic [ref=e217]:
                - generic [ref=e218]:
                  - generic [ref=e219]: VE
                  - button "Reset VE" [ref=e220] [cursor=pointer]: Reset
                - generic [ref=e221]:
                  - slider "VE" [ref=e222]: "0"
                  - generic [ref=e223]:
                    - spinbutton "VE" [ref=e224]: "0"
                    - generic [ref=e225]: px
            - generic [ref=e226]:
              - generic [ref=e227]:
                - generic [ref=e228]: Variable axes
                - button "Reset" [ref=e229] [cursor=pointer]
              - paragraph [ref=e230]: This family exposes no extra variable axes beyond weight/width.
            - generic [ref=e231]:
              - generic [ref=e232]:
                - generic [ref=e233]: OpenType features
                - button "Reset" [ref=e234] [cursor=pointer]
              - paragraph [ref=e235]: No optional OpenType toggles detected in this font.
            - generic [ref=e237]:
              - generic [ref=e238]:
                - group "Square Kufi Grid" [ref=e239]:
                  - button "Draw" [pressed] [ref=e240] [cursor=pointer]
                  - button "Erase" [ref=e241] [cursor=pointer]
                  - button "Undo grid edit" [disabled] [ref=e242]
                  - button "Clear" [disabled] [ref=e243]
                  - button "Kufi sample" [ref=e244] [cursor=pointer]
                - generic [ref=e245]:
                  - generic [ref=e246]: Snap
                  - combobox "Snap" [ref=e247]:
                    - option "8px"
                    - option "10px" [selected]
                    - option "12px"
                    - option "16px"
              - grid "Square Kufi Grid" [ref=e248]:
                - gridcell "1,1" [ref=e249] [cursor=pointer]
                - gridcell "2,1" [ref=e250] [cursor=pointer]
                - gridcell "3,1" [ref=e251] [cursor=pointer]
                - gridcell "4,1" [ref=e252] [cursor=pointer]
                - gridcell "5,1" [ref=e253] [cursor=pointer]
                - gridcell "6,1" [ref=e254] [cursor=pointer]
                - gridcell "7,1" [ref=e255] [cursor=pointer]
                - gridcell "8,1" [ref=e256] [cursor=pointer]
                - gridcell "9,1" [ref=e257] [cursor=pointer]
                - gridcell "10,1" [ref=e258] [cursor=pointer]
                - gridcell "11,1" [ref=e259] [cursor=pointer]
                - gridcell "12,1" [ref=e260] [cursor=pointer]
                - gridcell "1,2" [ref=e261] [cursor=pointer]
                - gridcell "2,2" [ref=e262] [cursor=pointer]
                - gridcell "3,2" [ref=e263] [cursor=pointer]
                - gridcell "4,2" [ref=e264] [cursor=pointer]
                - gridcell "5,2" [ref=e265] [cursor=pointer]
                - gridcell "6,2" [ref=e266] [cursor=pointer]
                - gridcell "7,2" [ref=e267] [cursor=pointer]
                - gridcell "8,2" [ref=e268] [cursor=pointer]
                - gridcell "9,2" [ref=e269] [cursor=pointer]
                - gridcell "10,2" [ref=e270] [cursor=pointer]
                - gridcell "11,2" [ref=e271] [cursor=pointer]
                - gridcell "12,2" [ref=e272] [cursor=pointer]
                - gridcell "1,3" [ref=e273] [cursor=pointer]
                - gridcell "2,3" [ref=e274] [cursor=pointer]
                - gridcell "3,3" [ref=e275] [cursor=pointer]
                - gridcell "4,3" [ref=e276] [cursor=pointer]
                - gridcell "5,3" [ref=e277] [cursor=pointer]
                - gridcell "6,3" [ref=e278] [cursor=pointer]
                - gridcell "7,3" [ref=e279] [cursor=pointer]
                - gridcell "8,3" [ref=e280] [cursor=pointer]
                - gridcell "9,3" [ref=e281] [cursor=pointer]
                - gridcell "10,3" [ref=e282] [cursor=pointer]
                - gridcell "11,3" [ref=e283] [cursor=pointer]
                - gridcell "12,3" [ref=e284] [cursor=pointer]
                - gridcell "1,4" [ref=e285] [cursor=pointer]
                - gridcell "2,4" [ref=e286] [cursor=pointer]
                - gridcell "3,4" [ref=e287] [cursor=pointer]
                - gridcell "4,4" [ref=e288] [cursor=pointer]
                - gridcell "5,4" [ref=e289] [cursor=pointer]
                - gridcell "6,4" [ref=e290] [cursor=pointer]
                - gridcell "7,4" [ref=e291] [cursor=pointer]
                - gridcell "8,4" [ref=e292] [cursor=pointer]
                - gridcell "9,4" [ref=e293] [cursor=pointer]
                - gridcell "10,4" [ref=e294] [cursor=pointer]
                - gridcell "11,4" [ref=e295] [cursor=pointer]
                - gridcell "12,4" [ref=e296] [cursor=pointer]
                - gridcell "1,5" [ref=e297] [cursor=pointer]
                - gridcell "2,5" [ref=e298] [cursor=pointer]
                - gridcell "3,5" [ref=e299] [cursor=pointer]
                - gridcell "4,5" [ref=e300] [cursor=pointer]
                - gridcell "5,5" [ref=e301] [cursor=pointer]
                - gridcell "6,5" [ref=e302] [cursor=pointer]
                - gridcell "7,5" [ref=e303] [cursor=pointer]
                - gridcell "8,5" [ref=e304] [cursor=pointer]
                - gridcell "9,5" [ref=e305] [cursor=pointer]
                - gridcell "10,5" [ref=e306] [cursor=pointer]
                - gridcell "11,5" [ref=e307] [cursor=pointer]
                - gridcell "12,5" [ref=e308] [cursor=pointer]
                - gridcell "1,6" [ref=e309] [cursor=pointer]
                - gridcell "2,6" [ref=e310] [cursor=pointer]
                - gridcell "3,6" [ref=e311] [cursor=pointer]
                - gridcell "4,6" [ref=e312] [cursor=pointer]
                - gridcell "5,6" [ref=e313] [cursor=pointer]
                - gridcell "6,6" [ref=e314] [cursor=pointer]
                - gridcell "7,6" [ref=e315] [cursor=pointer]
                - gridcell "8,6" [ref=e316] [cursor=pointer]
                - gridcell "9,6" [ref=e317] [cursor=pointer]
                - gridcell "10,6" [ref=e318] [cursor=pointer]
                - gridcell "11,6" [ref=e319] [cursor=pointer]
                - gridcell "12,6" [ref=e320] [cursor=pointer]
                - gridcell "1,7" [ref=e321] [cursor=pointer]
                - gridcell "2,7" [ref=e322] [cursor=pointer]
                - gridcell "3,7" [ref=e323] [cursor=pointer]
                - gridcell "4,7" [ref=e324] [cursor=pointer]
                - gridcell "5,7" [ref=e325] [cursor=pointer]
                - gridcell "6,7" [ref=e326] [cursor=pointer]
                - gridcell "7,7" [ref=e327] [cursor=pointer]
                - gridcell "8,7" [ref=e328] [cursor=pointer]
                - gridcell "9,7" [ref=e329] [cursor=pointer]
                - gridcell "10,7" [ref=e330] [cursor=pointer]
                - gridcell "11,7" [ref=e331] [cursor=pointer]
                - gridcell "12,7" [ref=e332] [cursor=pointer]
                - gridcell "1,8" [ref=e333] [cursor=pointer]
                - gridcell "2,8" [ref=e334] [cursor=pointer]
                - gridcell "3,8" [ref=e335] [cursor=pointer]
                - gridcell "4,8" [ref=e336] [cursor=pointer]
                - gridcell "5,8" [ref=e337] [cursor=pointer]
                - gridcell "6,8" [ref=e338] [cursor=pointer]
                - gridcell "7,8" [ref=e339] [cursor=pointer]
                - gridcell "8,8" [ref=e340] [cursor=pointer]
                - gridcell "9,8" [ref=e341] [cursor=pointer]
                - gridcell "10,8" [ref=e342] [cursor=pointer]
                - gridcell "11,8" [ref=e343] [cursor=pointer]
                - gridcell "12,8" [ref=e344] [cursor=pointer]
                - gridcell "1,9" [ref=e345] [cursor=pointer]
                - gridcell "2,9" [ref=e346] [cursor=pointer]
                - gridcell "3,9" [ref=e347] [cursor=pointer]
                - gridcell "4,9" [ref=e348] [cursor=pointer]
                - gridcell "5,9" [ref=e349] [cursor=pointer]
                - gridcell "6,9" [ref=e350] [cursor=pointer]
                - gridcell "7,9" [ref=e351] [cursor=pointer]
                - gridcell "8,9" [ref=e352] [cursor=pointer]
                - gridcell "9,9" [ref=e353] [cursor=pointer]
                - gridcell "10,9" [ref=e354] [cursor=pointer]
                - gridcell "11,9" [ref=e355] [cursor=pointer]
                - gridcell "12,9" [ref=e356] [cursor=pointer]
                - gridcell "1,10" [ref=e357] [cursor=pointer]
                - gridcell "2,10" [ref=e358] [cursor=pointer]
                - gridcell "3,10" [ref=e359] [cursor=pointer]
                - gridcell "4,10" [ref=e360] [cursor=pointer]
                - gridcell "5,10" [ref=e361] [cursor=pointer]
                - gridcell "6,10" [ref=e362] [cursor=pointer]
                - gridcell "7,10" [ref=e363] [cursor=pointer]
                - gridcell "8,10" [ref=e364] [cursor=pointer]
                - gridcell "9,10" [ref=e365] [cursor=pointer]
                - gridcell "10,10" [ref=e366] [cursor=pointer]
                - gridcell "11,10" [ref=e367] [cursor=pointer]
                - gridcell "12,10" [ref=e368] [cursor=pointer]
                - gridcell "1,11" [ref=e369] [cursor=pointer]
                - gridcell "2,11" [ref=e370] [cursor=pointer]
                - gridcell "3,11" [ref=e371] [cursor=pointer]
                - gridcell "4,11" [ref=e372] [cursor=pointer]
                - gridcell "5,11" [ref=e373] [cursor=pointer]
                - gridcell "6,11" [ref=e374] [cursor=pointer]
                - gridcell "7,11" [ref=e375] [cursor=pointer]
                - gridcell "8,11" [ref=e376] [cursor=pointer]
                - gridcell "9,11" [ref=e377] [cursor=pointer]
                - gridcell "10,11" [ref=e378] [cursor=pointer]
                - gridcell "11,11" [ref=e379] [cursor=pointer]
                - gridcell "12,11" [ref=e380] [cursor=pointer]
                - gridcell "1,12" [ref=e381] [cursor=pointer]
                - gridcell "2,12" [ref=e382] [cursor=pointer]
                - gridcell "3,12" [ref=e383] [cursor=pointer]
                - gridcell "4,12" [ref=e384] [cursor=pointer]
                - gridcell "5,12" [ref=e385] [cursor=pointer]
                - gridcell "6,12" [ref=e386] [cursor=pointer]
                - gridcell "7,12" [ref=e387] [cursor=pointer]
                - gridcell "8,12" [ref=e388] [cursor=pointer]
                - gridcell "9,12" [ref=e389] [cursor=pointer]
                - gridcell "10,12" [ref=e390] [cursor=pointer]
                - gridcell "11,12" [ref=e391] [cursor=pointer]
                - gridcell "12,12" [ref=e392] [cursor=pointer]
              - generic [ref=e393]:
                - generic [ref=e394]: 0 cells
                - generic [ref=e395]: Drag to draw or erase. Arrow keys move, Space/Enter toggles, Ctrl+Z undoes.
        - region "Comparison view" [ref=e396]:
          - generic [ref=e397]:
            - generic [ref=e398]:
              - generic [ref=e399]: Radius
              - slider "Radius" [active] [ref=e400]: "55"
              - status [ref=e401]: "55"
              - paragraph [ref=e402]: Move B from 75 toward 55. Where do the marks or letters first become hard to distinguish?
            - group [ref=e403]:
              - generic "Guides & tools +" [ref=e404] [cursor=pointer]
          - generic [ref=e405]:
            - figure "A — Pinned proof" [ref=e406]:
              - region "Typography proof" [ref=e409]:
                - img "WAVE · مَوْجَة" [ref=e410]:
                  - generic "Missing glyph for \"W\" (U+0057) in IBM Plex Sans. Missing glyph for \"A\" (U+0041) in IBM Plex Sans. Missing glyph for \"V\" (U+0056) in IBM Plex Sans. Missing glyph for \"E\" (U+0045) in IBM Plex Sans." [ref=e425]: 4 coverage / clipping warnings
                - list [ref=e427]:
                  - listitem [ref=e428]: Missing glyph for "W" (U+0057) in IBM Plex Sans.
                  - listitem [ref=e429]: Missing glyph for "A" (U+0041) in IBM Plex Sans.
                  - listitem [ref=e430]: Missing glyph for "V" (U+0056) in IBM Plex Sans.
                  - listitem [ref=e431]: Missing glyph for "E" (U+0045) in IBM Plex Sans.
            - figure "B — Working proof" [ref=e432]:
              - region "Typography proof" [ref=e435]:
                - img "WAVE · مَوْجَة" [ref=e436]:
                  - generic "Missing glyph for \"W\" (U+0057) in IBM Plex Sans. Missing glyph for \"A\" (U+0041) in IBM Plex Sans. Missing glyph for \"V\" (U+0056) in IBM Plex Sans. Missing glyph for \"E\" (U+0045) in IBM Plex Sans." [ref=e451]: 4 coverage / clipping warnings
                - list [ref=e453]:
                  - listitem [ref=e454]: Missing glyph for "W" (U+0057) in IBM Plex Sans.
                  - listitem [ref=e455]: Missing glyph for "A" (U+0041) in IBM Plex Sans.
                  - listitem [ref=e456]: Missing glyph for "V" (U+0056) in IBM Plex Sans.
                  - listitem [ref=e457]: Missing glyph for "E" (U+0045) in IBM Plex Sans.
          - region "Featured exercise — The Circular Wordmark" [ref=e458]:
            - generic [ref=e459]:
              - generic [ref=e460]:
                - heading "Featured exercise — The Circular Wordmark" [level=3] [ref=e461]
                - paragraph [ref=e462]: Which version preserves the vowel marks, the opening of the A and comfortable space at the rim?
              - generic [ref=e463] [cursor=pointer]:
                - checkbox "Hide A / B labels (blind test)" [ref=e464]
                - generic [ref=e465]: Hide A / B labels (blind test)
            - generic [ref=e466]:
              - generic [ref=e467]:
                - generic [ref=e468]:
                  - generic [ref=e469]: A — Pinned proof · 64 px
                  - region "Typography proof" [ref=e471]:
                    - img "WAVE · مَوْجَة" [ref=e472]:
                      - generic "Missing glyph for \"W\" (U+0057) in IBM Plex Sans. Missing glyph for \"A\" (U+0041) in IBM Plex Sans. Missing glyph for \"V\" (U+0056) in IBM Plex Sans. Missing glyph for \"E\" (U+0045) in IBM Plex Sans." [ref=e487]: 4 coverage / clipping warnings
                    - list [ref=e489]:
                      - listitem [ref=e490]: Missing glyph for "W" (U+0057) in IBM Plex Sans.
                      - listitem [ref=e491]: Missing glyph for "A" (U+0041) in IBM Plex Sans.
                      - listitem [ref=e492]: Missing glyph for "V" (U+0056) in IBM Plex Sans.
                      - listitem [ref=e493]: Missing glyph for "E" (U+0045) in IBM Plex Sans.
                - generic [ref=e494]:
                  - generic [ref=e495]: B — Working proof · 64 px
                  - region "Typography proof" [ref=e497]:
                    - img "WAVE · مَوْجَة" [ref=e498]:
                      - generic "Missing glyph for \"W\" (U+0057) in IBM Plex Sans. Missing glyph for \"A\" (U+0041) in IBM Plex Sans. Missing glyph for \"V\" (U+0056) in IBM Plex Sans. Missing glyph for \"E\" (U+0045) in IBM Plex Sans." [ref=e513]: 4 coverage / clipping warnings
                    - list [ref=e515]:
                      - listitem [ref=e516]: Missing glyph for "W" (U+0057) in IBM Plex Sans.
                      - listitem [ref=e517]: Missing glyph for "A" (U+0041) in IBM Plex Sans.
                      - listitem [ref=e518]: Missing glyph for "V" (U+0056) in IBM Plex Sans.
                      - listitem [ref=e519]: Missing glyph for "E" (U+0045) in IBM Plex Sans.
              - generic [ref=e520]:
                - generic [ref=e521]:
                  - generic [ref=e522]: A — Pinned proof · 240 px
                  - region "Typography proof" [ref=e524]:
                    - img "WAVE · مَوْجَة" [ref=e525]:
                      - generic "Missing glyph for \"W\" (U+0057) in IBM Plex Sans. Missing glyph for \"A\" (U+0041) in IBM Plex Sans. Missing glyph for \"V\" (U+0056) in IBM Plex Sans. Missing glyph for \"E\" (U+0045) in IBM Plex Sans." [ref=e540]: 4 coverage / clipping warnings
                    - list [ref=e542]:
                      - listitem [ref=e543]: Missing glyph for "W" (U+0057) in IBM Plex Sans.
                      - listitem [ref=e544]: Missing glyph for "A" (U+0041) in IBM Plex Sans.
                      - listitem [ref=e545]: Missing glyph for "V" (U+0056) in IBM Plex Sans.
                      - listitem [ref=e546]: Missing glyph for "E" (U+0045) in IBM Plex Sans.
                - generic [ref=e547]:
                  - generic [ref=e548]: B — Working proof · 240 px
                  - region "Typography proof" [ref=e550]:
                    - img "WAVE · مَوْجَة" [ref=e551]:
                      - generic "Missing glyph for \"W\" (U+0057) in IBM Plex Sans. Missing glyph for \"A\" (U+0041) in IBM Plex Sans. Missing glyph for \"V\" (U+0056) in IBM Plex Sans. Missing glyph for \"E\" (U+0045) in IBM Plex Sans." [ref=e566]: 4 coverage / clipping warnings
                    - list [ref=e568]:
                      - listitem [ref=e569]: Missing glyph for "W" (U+0057) in IBM Plex Sans.
                      - listitem [ref=e570]: Missing glyph for "A" (U+0041) in IBM Plex Sans.
                      - listitem [ref=e571]: Missing glyph for "V" (U+0056) in IBM Plex Sans.
                      - listitem [ref=e572]: Missing glyph for "E" (U+0045) in IBM Plex Sans.
            - paragraph [ref=e573]: Example observation — I can distinguish the sukūn above و more easily in the second seal.
        - complementary "Glyphs & Fonts" [ref=e574]:
          - tablist [ref=e576]:
            - tab "Glyphs" [selected] [ref=e577] [cursor=pointer]
            - tab "Fonts" [ref=e578] [cursor=pointer]
          - complementary "Glyph & Symbol Inspector" [ref=e580]:
            - generic [ref=e581]:
              - heading "Glyphs, Signs & Symbols" [level=3] [ref=e582]
              - paragraph [ref=e583]: Search by character, name, or U+XXXX. Inspect real HarfBuzz glyph IDs, clusters and offsets.
            - generic [ref=e584]:
              - generic [ref=e585]: Unicode search (char / name / U+0645)
              - searchbox "Unicode search (char / name / U+0645)" [ref=e586]
            - list "Unicode results" [ref=e587]:
              - listitem [ref=e588]:
                - generic [ref=e589]: م
                - generic [ref=e590]:
                  - strong [ref=e591]: U+0645
                  - generic [ref=e592]: ARABIC LETTER MEEM
                - generic [ref=e593]:
                  - button "Inspect" [ref=e594] [cursor=pointer]
                  - button "Insert" [ref=e595] [cursor=pointer]
              - listitem [ref=e596]:
                - generic [ref=e597]: ل
                - generic [ref=e598]:
                  - strong [ref=e599]: U+0644
                  - generic [ref=e600]: ARABIC LETTER LAM
                - generic [ref=e601]:
                  - button "Inspect" [ref=e602] [cursor=pointer]
                  - button "Insert" [ref=e603] [cursor=pointer]
              - listitem [ref=e604]:
                - generic [ref=e605]: ا
                - generic [ref=e606]:
                  - strong [ref=e607]: U+0627
                  - generic [ref=e608]: ARABIC LETTER ALEF
                - generic [ref=e609]:
                  - button "Inspect" [ref=e610] [cursor=pointer]
                  - button "Insert" [ref=e611] [cursor=pointer]
              - listitem [ref=e612]:
                - generic [ref=e613]: أ
                - generic [ref=e614]:
                  - strong [ref=e615]: U+0623
                  - generic [ref=e616]: ARABIC LETTER ALEF WITH HAMZA ABOVE
                - generic [ref=e617]:
                  - button "Inspect" [ref=e618] [cursor=pointer]
                  - button "Insert" [ref=e619] [cursor=pointer]
              - listitem [ref=e620]:
                - generic [ref=e621]: إ
                - generic [ref=e622]:
                  - strong [ref=e623]: U+0625
                  - generic [ref=e624]: ARABIC LETTER ALEF WITH HAMZA BELOW
                - generic [ref=e625]:
                  - button "Inspect" [ref=e626] [cursor=pointer]
                  - button "Insert" [ref=e627] [cursor=pointer]
              - listitem [ref=e628]:
                - generic [ref=e629]: ب
                - generic [ref=e630]:
                  - strong [ref=e631]: U+0628
                  - generic [ref=e632]: ARABIC LETTER BEH
                - generic [ref=e633]:
                  - button "Inspect" [ref=e634] [cursor=pointer]
                  - button "Insert" [ref=e635] [cursor=pointer]
              - listitem [ref=e636]:
                - generic [ref=e637]: ت
                - generic [ref=e638]:
                  - strong [ref=e639]: U+062A
                  - generic [ref=e640]: ARABIC LETTER TEH
                - generic [ref=e641]:
                  - button "Inspect" [ref=e642] [cursor=pointer]
                  - button "Insert" [ref=e643] [cursor=pointer]
              - listitem [ref=e644]:
                - generic [ref=e645]: ة
                - generic [ref=e646]:
                  - strong [ref=e647]: U+0629
                  - generic [ref=e648]: ARABIC LETTER TEH MARBUTA
                - generic [ref=e649]:
                  - button "Inspect" [ref=e650] [cursor=pointer]
                  - button "Insert" [ref=e651] [cursor=pointer]
            - tablist "Five sample trays" [ref=e652]:
              - tab "Context" [selected] [ref=e653] [cursor=pointer]
              - tab "Ligatures & Marks" [ref=e654] [cursor=pointer]
              - tab "Punctuation" [ref=e655] [cursor=pointer]
              - tab "Numbers" [ref=e656] [cursor=pointer]
              - tab "Symbols" [ref=e657] [cursor=pointer]
            - region "Context" [ref=e658]:
              - paragraph [ref=e659]: See how U+0645 changes glyph form with its neighbours while keeping the word intact.
              - generic [ref=e660]:
                - generic [ref=e661]:
                  - button "م Isolated م (U+0645)" [ref=e662] [cursor=pointer]:
                    - generic [ref=e663]: م
                    - generic [ref=e664]: Isolated م (U+0645)
                  - generic [ref=e665]:
                    - button "+ Insert" [ref=e666] [cursor=pointer]
                    - button "Proof" [ref=e667] [cursor=pointer]
                - generic [ref=e668]:
                  - 'button "مِلْح Initial: مِلْح" [ref=e669] [cursor=pointer]':
                    - generic [ref=e670]: مِلْح
                    - generic [ref=e671]: "Initial: مِلْح"
                  - generic [ref=e672]:
                    - button "+ Insert" [ref=e673] [cursor=pointer]
                    - button "Proof" [ref=e674] [cursor=pointer]
                - generic [ref=e675]:
                  - 'button "قَمَر Medial: قَمَر" [ref=e676] [cursor=pointer]':
                    - generic [ref=e677]: قَمَر
                    - generic [ref=e678]: "Medial: قَمَر"
                  - generic [ref=e679]:
                    - button "+ Insert" [ref=e680] [cursor=pointer]
                    - button "Proof" [ref=e681] [cursor=pointer]
                - generic [ref=e682]:
                  - 'button "نَجْم Final: نَجْم" [ref=e683] [cursor=pointer]':
                    - generic [ref=e684]: نَجْم
                    - generic [ref=e685]: "Final: نَجْم"
                  - generic [ref=e686]:
                    - button "+ Insert" [ref=e687] [cursor=pointer]
                    - button "Proof" [ref=e688] [cursor=pointer]
            - region "Shaping readout" [ref=e689]:
              - generic [ref=e690]:
                - heading "Unicode Sequence vs. Shaped Glyphs" [level=4] [ref=e691]
                - generic [ref=e692]: IBM Plex Sans Arabic
              - img "مِلْح" [ref=e694]
              - generic [ref=e706]:
                - strong [ref=e707]: "Logical Unicode:"
                - generic [ref=e708]:
                  - generic [ref=e709]: م U+0645
                  - generic [ref=e710]: ِ U+0650
                  - generic [ref=e711]: ل U+0644
                  - generic [ref=e712]: ْ U+0652
                  - generic [ref=e713]: ح U+062D
              - generic [ref=e714]:
                - strong [ref=e715]: "Shaped Glyphs (HarfBuzz):"
                - list [ref=e716]:
                  - listitem [ref=e717]:
                    - generic [ref=e718]: "GID #588"
                    - generic [ref=e719]: cl 4
                    - generic [ref=e720]: adv 35.046px
                  - listitem [ref=e721]:
                    - generic [ref=e722]: "GID #1573"
                    - generic [ref=e723]: cl 2
                    - generic [ref=e724]: adv 0px
                    - generic [ref=e725]: Δ(2.106, -24.516)
                  - listitem [ref=e726]:
                    - generic [ref=e727]: "GID #381"
                    - generic [ref=e728]: cl 2
                    - generic [ref=e729]: adv 17.334px
                  - listitem [ref=e730]:
                    - generic [ref=e731]: "GID #1601"
                    - generic [ref=e732]: cl 0
                    - generic [ref=e733]: adv 0px
                    - generic [ref=e734]: Δ(7.074, 31.698)
                  - listitem [ref=e735]:
                    - generic [ref=e736]: "GID #920"
                    - generic [ref=e737]: cl 0
                    - generic [ref=e738]: adv 26.784px
            - region "OpenType Features & Alternates" [ref=e739]:
              - heading "Substitutions & Alternates" [level=4] [ref=e740]
              - paragraph [ref=e741]: "Required Arabic shaping locked: ccmp, locl, isol, init, medi, fina, rlig, mark, mkmk"
              - generic [ref=e742]:
                - button "Standard Ligatures (liga) OFF" [ref=e743] [cursor=pointer]:
                  - generic [ref=e744]: Standard Ligatures (liga)
                  - generic [ref=e745]: "OFF"
                - button "Discretionary Ligatures (dlig) OFF" [ref=e746] [cursor=pointer]:
                  - generic [ref=e747]: Discretionary Ligatures (dlig)
                  - generic [ref=e748]: "OFF"
                - button "Contextual Alternates (calt) OFF" [ref=e749] [cursor=pointer]:
                  - generic [ref=e750]: Contextual Alternates (calt)
                  - generic [ref=e751]: "OFF"
                - button "Tabular Figures (tnum) Unavailable" [disabled] [ref=e752]:
                  - generic [ref=e753]: Tabular Figures (tnum)
                  - generic [ref=e754]: Unavailable
                - button "Proportional Figures (pnum) Unavailable" [disabled] [ref=e755]:
                  - generic [ref=e756]: Proportional Figures (pnum)
                  - generic [ref=e757]: Unavailable
                - button "Oldstyle Figures (onum) Unavailable" [disabled] [ref=e758]:
                  - generic [ref=e759]: Oldstyle Figures (onum)
                  - generic [ref=e760]: Unavailable
                - button "Fractions (frac) OFF" [ref=e761] [cursor=pointer]:
                  - generic [ref=e762]: Fractions (frac)
                  - generic [ref=e763]: "OFF"
                - button "Small Caps (smcp) Unavailable" [disabled] [ref=e764]:
                  - generic [ref=e765]: Small Caps (smcp)
                  - generic [ref=e766]: Unavailable
                - button "Slashed Zero (zero) OFF" [ref=e767] [cursor=pointer]:
                  - generic [ref=e768]: Slashed Zero (zero)
                  - generic [ref=e769]: "OFF"
                - button "Stylistic Set 1 (ss01) OFF" [ref=e770] [cursor=pointer]:
                  - generic [ref=e771]: Stylistic Set 1 (ss01)
                  - generic [ref=e772]: "OFF"
            - region "Compare across families" [ref=e773]:
              - generic [ref=e774]:
                - heading "Compare Across Families" [level=4] [ref=e775]
                - combobox "Select family to compare" [ref=e776]:
                  - option "Amiri" [selected]
                  - option "Noto Naskh Arabic"
                  - option "Noto Kufi Arabic"
                  - option "IBM Plex Sans Arabic"
              - generic [ref=e777]:
                - generic [ref=e778]:
                  - generic [ref=e779]: IBM Plex Sans Arabic
                  - img "مِلْح" [ref=e780]
                  - generic [ref=e792]: 5 glyphs · 79.164px
                - generic [ref=e793]:
                  - generic [ref=e794]: Amiri
                  - img "مِلْح" [ref=e795]
                  - generic [ref=e807]: 5 glyphs · 66.15px
            - region "Applied test" [ref=e808]:
              - heading "Applied Test" [level=4] [ref=e809]
              - generic [ref=e810]:
                - generic [ref=e811]:
                  - generic [ref=e812]: م
                  - img "م" [ref=e813]
                  - generic [ref=e817]: "#906"
                - generic [ref=e818]:
                  - generic [ref=e819]: مِلْح
                  - img "مِلْح" [ref=e820]
                  - generic [ref=e832]: "#588 #1573 #381 #1601 #920"
                - generic [ref=e833]:
                  - generic [ref=e834]: قَمَر
                  - img "قَمَر" [ref=e835]
                  - generic [ref=e847]: "#455 #1600 #916 #1600 #813"
                - generic [ref=e848]:
                  - generic [ref=e849]: نَجْم
                  - img "نَجْم" [ref=e850]
                  - generic [ref=e862]: "#912 #1573 #607 #1600 #407"
            - generic [ref=e863]:
              - heading "Inspector & Unicode References" [level=4] [ref=e864]
              - generic [ref=e865]:
                - heading "Verified references" [level=4] [ref=e866]
                - list [ref=e867]:
                  - listitem [ref=e868]:
                    - link "Glyph" [ref=e869] [cursor=pointer]:
                      - /url: https://opentype.js.org/glyph-inspector.html
                    - generic "HEAD" [ref=e870]: Available (200) · 2026-12-30
                  - listitem [ref=e871]:
                    - link "Features" [ref=e872] [cursor=pointer]:
                      - /url: https://learn.microsoft.com/en-us/typography/opentype/spec/featurelist
                    - generic "HEAD" [ref=e873]: Available (200) · 2026-12-30
                  - listitem [ref=e874]:
                    - link "Unicode Arabic" [ref=e875] [cursor=pointer]:
                      - /url: https://www.unicode.org/Public/18.0.0/charts/nameslist/0600/
                    - generic "HEAD" [ref=e876]: Available (200) · 2026-12-30
                  - listitem [ref=e877]:
                    - link "Unicode Punctuation" [ref=e878] [cursor=pointer]:
                      - /url: https://www.unicode.org/Public/18.0.0/charts/nameslist/2000/
                    - generic "HEAD" [ref=e879]: Available (200) · 2026-12-30
```

# Test source

```ts
  1   | import { expect, test } from '@playwright/test';
  2   | import { mkdirSync } from 'node:fs';
  3   | import { join } from 'node:path';
  4   | 
  5   | const evidenceDir = join(process.cwd(), 'test-results', 'evidence');
  6   | 
  7   | test.beforeAll(() => {
  8   |   mkdirSync(evidenceDir, { recursive: true });
  9   | });
  10  | 
  11  | test('1-2: banned strings absent and Arabic copy table restored', async ({ page }) => {
  12  |   await page.goto('/en');
  13  |   const enText = await page.evaluate(() => document.body.innerText);
  14  |   expect(enText).not.toContain('HTTP 200');
  15  |   expect(enText).not.toContain('HEAD');
  16  |   const enStudyText = await page.locator('.lesson-study').innerText();
  17  |   expect(enStudyText).not.toContain('WAVE · Doors 7–9 pm');
  18  | 
  19  |   await page.goto('/mix');
  20  |   const mixText = await page.evaluate(() => document.body.innerText);
  21  |   expect(mixText).not.toContain('HTTP 200');
  22  |   expect(mixText).not.toContain('HEAD');
  23  | 
  24  |   await page.goto('/ar');
  25  |   const arText = await page.evaluate(() => document.body.innerText);
  26  |   for (const banned of ['HTTP 200', 'HEAD', 'FIELD NOTES', 'FONT STRIP', 'دراسة رسمية']) {
  27  |     expect(arText).not.toContain(banned);
  28  |   }
  29  |   for (const required of [
  30  |     'ملاحظات الدرس',
  31  |     'الدرس الثاني من ثلاثة',
  32  |     'أربعة مراجع',
  33  |     'خطوط للتجربة',
  34  |     'دراسة تحليلية',
  35  |     'كم تحتاج الحركات من مساحة فوق السطر وتحته؟',
  36  |     'تتبّعي مواضع دخول الخط إلى الميم وخروجه منها',
  37  |   ]) {
  38  |     expect(arText).toContain(required);
  39  |   }
  40  | });
  41  | 
  42  | test('3-4: seal geometry, 64/240 ring sizes, scrub B only, overlay legend and blind mode', async ({ page, isMobile }) => {
  43  |   await page.goto('/lab');
  44  |   await expect(page.locator('.proof-card svg[data-ready="true"]')).toHaveCount(2, { timeout: 15_000 });
  45  | 
  46  |   // Radius prompt text exact
  47  |   await expect(page.locator('.stage-radius-prompt')).toContainText(
  48  |     'Move B from 75 toward 55. Where do the marks or letters first become hard to distinguish?'
  49  |   );
  50  | 
  51  |   // Measure 64 and 240 ring diameters within +-1 CSS px
  52  |   const ringSizes = await page.evaluate(() => {
  53  |     const measure = (selector: string) => {
  54  |       const el = document.querySelector(`${selector} .proof-ring`);
  55  |       if (!el) return null;
  56  |       const rect = el.getBoundingClientRect();
  57  |       return { w: rect.width, h: rect.height };
  58  |     };
  59  |     return {
  60  |       s64a: measure('.seal-stamp[data-size="64"]:nth-child(1)'),
  61  |       s64b: measure('.seal-stamp[data-size="64"]:nth-child(2)'),
  62  |       s240a: measure('.seal-stamp[data-size="240"]:nth-child(1)'),
  63  |       s240b: measure('.seal-stamp[data-size="240"]:nth-child(2)'),
  64  |     };
  65  |   });
  66  |   expect(ringSizes.s64a).not.toBeNull();
  67  |   expect(ringSizes.s64b).not.toBeNull();
  68  |   expect(ringSizes.s240a).not.toBeNull();
  69  |   expect(ringSizes.s240b).not.toBeNull();
  70  |   expect(Math.abs(ringSizes.s64a!.w - 64)).toBeLessThanOrEqual(1);
  71  |   expect(Math.abs(ringSizes.s64b!.w - 64)).toBeLessThanOrEqual(1);
  72  |   expect(Math.abs(ringSizes.s64a!.w - ringSizes.s64b!.w)).toBeLessThanOrEqual(1);
  73  |   expect(Math.abs(ringSizes.s240a!.w - 240)).toBeLessThanOrEqual(1);
  74  |   expect(Math.abs(ringSizes.s240b!.w - 240)).toBeLessThanOrEqual(1);
  75  |   expect(Math.abs(ringSizes.s240a!.w - ringSizes.s240b!.w)).toBeLessThanOrEqual(1);
  76  | 
  77  |   // Scrubbing B 75 -> 55 moves only B
  78  |   const beforeA = await page.locator('#proof-a svg .proof-outline').first().getAttribute('d');
  79  |   const beforeB = await page.locator('#proof-b svg .proof-outline').first().getAttribute('d');
  80  |   await page.locator('#seal-radius').fill('55');
  81  |   await expect(page.locator('.stage-radius-val')).toHaveText('55');
  82  |   const afterA = await page.locator('#proof-a svg .proof-outline').first().getAttribute('d');
  83  |   const afterB = await page.locator('#proof-b svg .proof-outline').first().getAttribute('d');
  84  |   expect(afterA).toBe(beforeA);
> 85  |   expect(afterB).not.toBe(beforeB);
      |                      ^ Error: expect(received).not.toBe(expected) // Object.is equality
  86  | 
  87  |   // Overlay: artwork only + one A/B legend, no duplicate captions
  88  |   await page.getByRole('button', { name: 'Overlay' }).click();
  89  |   await expect(page.locator('.stage-legend')).toHaveCount(1);
  90  |   await expect(page.locator('.stage-comparison .proof-caption')).toHaveCount(0);
  91  | 
  92  |   // Example critique exact + blind mode hides values and critique until reveal
  93  |   const exampleNote = page.locator('.seal-example-note');
  94  |   await expect(exampleNote).toHaveText(
  95  |     'Example observation — I can distinguish the sukūn above و more easily in the second seal.'
  96  |   );
  97  |   await page.getByLabel('Hide A / B labels (blind test)').check();
  98  |   await expect(page.locator('.studio-workspace')).toHaveAttribute('data-blind', 'true');
  99  |   await expect(exampleNote).toHaveCount(0);
  100 |   await page.getByLabel('Hide A / B labels (blind test)').uncheck();
  101 |   await expect(exampleNote).toBeVisible();
  102 |   if (isMobile) {
  103 |     await page.getByRole('button', { name: 'B', exact: true }).click();
  104 |   }
  105 | });
  106 | 
  107 | test('5: /mix gate sign keeps B-12 -> under cover/swap and 320px narrow tests stay intact', async ({ page }) => {
  108 |   await page.goto('/mix');
  109 |   const gateSvg = page.locator('.mix-sign-study svg[data-ready="true"]').first();
  110 |   await expect(gateSvg).toBeVisible({ timeout: 15_000 });
  111 | 
  112 |   const coverBtn = page.getByRole('button', { name: 'Cover one script' });
  113 |   for (let i = 0; i < 3; i++) {
  114 |     await coverBtn.click();
  115 |     await expect(gateSvg).toHaveAttribute('aria-label', /B-12 →/);
  116 |     await expect(gateSvg.locator('text', { hasText: 'B-12 →' })).toBeVisible();
  117 |   }
  118 |   await page.getByRole('button', { name: /Swap language order/ }).click();
  119 |   await expect(gateSvg).toHaveAttribute('aria-label', /B-12 →/);
  120 |   await expect(gateSvg.locator('text', { hasText: 'B-12 →' })).toBeVisible();
  121 | 
  122 |   // Narrow tests at 320px
  123 |   await page.setViewportSize({ width: 320, height: 812 });
  124 |   const narrow = page.locator('.lesson-narrow-tests');
  125 |   const text = await narrow.innerText();
  126 |   expect(text).toContain('Where is gate (B-12)?');
  127 |   expect(text).toContain('أين البوابة (B-12)؟');
  128 |   const lineHeights = await narrow.locator('> div').evaluateAll((els) =>
  129 |     els.map((el) => {
  130 |       const style = getComputedStyle(el);
  131 |       return { display: style.display, lines: el.getClientRects().length };
  132 |     })
  133 |   );
  134 |   for (const item of lineHeights) {
  135 |     expect(item.display).not.toBe('grid');
  136 |   }
  137 | });
  138 | 
  139 | test('6: /en WAVE alone, same scale, straight and crest, movable crest, WA/AV/VE prompt', async ({ page }) => {
  140 |   await page.goto('/en');
  141 |   const study = page.locator('.lesson-study');
  142 |   await expect(study).toContainText('Move the crest across the V. Compare WA, AV and VE before choosing a saved version.');
  143 |   const svgs = study.locator('svg[data-ready="true"]');
  144 |   await expect(svgs).toHaveCount(2, { timeout: 15_000 });
  145 |   await expect(svgs.nth(0)).toHaveAttribute('aria-label', 'WAVE');
  146 |   await expect(svgs.nth(1)).toHaveAttribute('aria-label', 'WAVE');
  147 | 
  148 |   const beforeCrest = await svgs.nth(1).locator('.proof-outline').first().getAttribute('d');
  149 |   const slider = study.locator('input[type="range"]');
  150 |   await slider.fill('75');
  151 |   const afterCrest = await svgs.nth(1).locator('.proof-outline').first().getAttribute('d');
  152 |   expect(afterCrest).not.toBe(beforeCrest);
  153 | });
  154 | 
  155 | test('7: /ar 4 enlarged cards with single highlight, two vocalised lines, Noto Naskh Arabic arc brief', async ({ page }) => {
  156 |   await page.goto('/ar');
  157 |   const cards = page.locator('.lesson-contexts svg[data-ready="true"]');
  158 |   await expect(cards).toHaveCount(4, { timeout: 15_000 });
  159 |   for (let i = 0; i < 4; i++) {
  160 |     await expect(cards.nth(i).locator('.proof-highlight')).toHaveCount(1);
  161 |   }
  162 | 
  163 |   // Line-spacing preset loads two vocalised lines
  164 |   await page.locator('[data-lesson="ar-digital-type"] [data-launch="ar-digital-type"]').click();
  165 |   await expect(page).toHaveURL(/\/lab$/);
  166 |   await expect(page.locator('#proof-b svg[data-ready="true"]')).toBeVisible({ timeout: 15_000 });
  167 |   const leadingVal = await page.locator('#proof-b svg').getAttribute('aria-label');
  168 |   expect(leadingVal).toContain('نَسِيمُ البَحْرِ');
  169 |   expect(leadingVal).toContain('مَوْجَةٌ هَادِئَةٌ');
  170 | 
  171 |   // Noto Naskh Arabic loaded for the نسخ arc brief
  172 |   await page.goto('/ar');
  173 |   await page.locator('[data-launch="brief-ar"]').click();
  174 |   await expect(page).toHaveURL(/\/lab$/);
  175 |   await expect(page.locator('#proof-b svg[data-ready="true"]')).toBeVisible({ timeout: 15_000 });
  176 |   await expect(page.locator('.app-shell')).toContainText(/Noto Naskh Arabic|قوس|Arc/i);
  177 | });
  178 | 
  179 | test('8 & 12: phone 375x812 & desktop 1280x720 workspace layout + evidence screenshots', async ({ page, isMobile }) => {
  180 |   await page.goto('/lab');
  181 |   await expect(page.locator('#proof-b svg[data-ready="true"]')).toBeVisible({ timeout: 15_000 });
  182 | 
  183 |   if (isMobile) {
  184 |     await expect(page.locator('.studio-workspace')).toHaveAttribute('data-view', 'single');
  185 |     await expect(page.locator('.studio-workspace')).toHaveAttribute('data-side', 'b');
```