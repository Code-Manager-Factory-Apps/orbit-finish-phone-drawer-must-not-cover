# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: studio.spec.ts >> studio comparison, treatment controls, history, seal and local exports work
- Location: tests/studio.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#ctl-text')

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
            - tab "Edit" [active] [selected] [ref=e54] [cursor=pointer]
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
              - slider "Radius" [ref=e400]: "75"
              - status [ref=e401]: "75"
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
                  - generic "Missing glyph for \"W\" (U+0057) in IBM Plex Sans. Missing glyph for \"A\" (U+0041) in IBM Plex Sans. Missing glyph for \"V\" (U+0056) in IBM Plex Sans. Missing glyph for \"E\" (U+0045) in IBM Plex Sans." [ref=e449]: 4 coverage / clipping warnings
                - list [ref=e451]:
                  - listitem [ref=e452]: Missing glyph for "W" (U+0057) in IBM Plex Sans.
                  - listitem [ref=e453]: Missing glyph for "A" (U+0041) in IBM Plex Sans.
                  - listitem [ref=e454]: Missing glyph for "V" (U+0056) in IBM Plex Sans.
                  - listitem [ref=e455]: Missing glyph for "E" (U+0045) in IBM Plex Sans.
          - generic [ref=e456]:
            - generic [ref=e457]: Small-size preview (64 px)
            - region "Typography proof" [ref=e459]:
              - img "WAVE · مَوْجَة" [ref=e460]:
                - generic "Missing glyph for \"W\" (U+0057) in IBM Plex Sans. Missing glyph for \"A\" (U+0041) in IBM Plex Sans. Missing glyph for \"V\" (U+0056) in IBM Plex Sans. Missing glyph for \"E\" (U+0045) in IBM Plex Sans." [ref=e473]: 4 coverage / clipping warnings
              - list [ref=e475]:
                - listitem [ref=e476]: Missing glyph for "W" (U+0057) in IBM Plex Sans.
                - listitem [ref=e477]: Missing glyph for "A" (U+0041) in IBM Plex Sans.
                - listitem [ref=e478]: Missing glyph for "V" (U+0056) in IBM Plex Sans.
                - listitem [ref=e479]: Missing glyph for "E" (U+0045) in IBM Plex Sans.
        - complementary "Glyphs & Fonts" [ref=e480]:
          - tablist [ref=e482]:
            - tab "Glyphs" [selected] [ref=e483] [cursor=pointer]
            - tab "Fonts" [ref=e484] [cursor=pointer]
          - complementary "Glyph & Symbol Inspector" [ref=e486]:
            - generic [ref=e487]:
              - heading "Glyphs, Signs & Symbols" [level=3] [ref=e488]
              - paragraph [ref=e489]: Search by character, name, or U+XXXX. Inspect real HarfBuzz glyph IDs, clusters and offsets.
            - generic [ref=e490]:
              - generic [ref=e491]: Unicode search (char / name / U+0645)
              - searchbox "Unicode search (char / name / U+0645)" [ref=e492]
            - list "Unicode results" [ref=e493]:
              - listitem [ref=e494]:
                - generic [ref=e495]: م
                - generic [ref=e496]:
                  - strong [ref=e497]: U+0645
                  - generic [ref=e498]: ARABIC LETTER MEEM
                - generic [ref=e499]:
                  - button "Inspect" [ref=e500] [cursor=pointer]
                  - button "Insert" [ref=e501] [cursor=pointer]
              - listitem [ref=e502]:
                - generic [ref=e503]: ل
                - generic [ref=e504]:
                  - strong [ref=e505]: U+0644
                  - generic [ref=e506]: ARABIC LETTER LAM
                - generic [ref=e507]:
                  - button "Inspect" [ref=e508] [cursor=pointer]
                  - button "Insert" [ref=e509] [cursor=pointer]
              - listitem [ref=e510]:
                - generic [ref=e511]: ا
                - generic [ref=e512]:
                  - strong [ref=e513]: U+0627
                  - generic [ref=e514]: ARABIC LETTER ALEF
                - generic [ref=e515]:
                  - button "Inspect" [ref=e516] [cursor=pointer]
                  - button "Insert" [ref=e517] [cursor=pointer]
              - listitem [ref=e518]:
                - generic [ref=e519]: أ
                - generic [ref=e520]:
                  - strong [ref=e521]: U+0623
                  - generic [ref=e522]: ARABIC LETTER ALEF WITH HAMZA ABOVE
                - generic [ref=e523]:
                  - button "Inspect" [ref=e524] [cursor=pointer]
                  - button "Insert" [ref=e525] [cursor=pointer]
              - listitem [ref=e526]:
                - generic [ref=e527]: إ
                - generic [ref=e528]:
                  - strong [ref=e529]: U+0625
                  - generic [ref=e530]: ARABIC LETTER ALEF WITH HAMZA BELOW
                - generic [ref=e531]:
                  - button "Inspect" [ref=e532] [cursor=pointer]
                  - button "Insert" [ref=e533] [cursor=pointer]
              - listitem [ref=e534]:
                - generic [ref=e535]: ب
                - generic [ref=e536]:
                  - strong [ref=e537]: U+0628
                  - generic [ref=e538]: ARABIC LETTER BEH
                - generic [ref=e539]:
                  - button "Inspect" [ref=e540] [cursor=pointer]
                  - button "Insert" [ref=e541] [cursor=pointer]
              - listitem [ref=e542]:
                - generic [ref=e543]: ت
                - generic [ref=e544]:
                  - strong [ref=e545]: U+062A
                  - generic [ref=e546]: ARABIC LETTER TEH
                - generic [ref=e547]:
                  - button "Inspect" [ref=e548] [cursor=pointer]
                  - button "Insert" [ref=e549] [cursor=pointer]
              - listitem [ref=e550]:
                - generic [ref=e551]: ة
                - generic [ref=e552]:
                  - strong [ref=e553]: U+0629
                  - generic [ref=e554]: ARABIC LETTER TEH MARBUTA
                - generic [ref=e555]:
                  - button "Inspect" [ref=e556] [cursor=pointer]
                  - button "Insert" [ref=e557] [cursor=pointer]
            - tablist "Five sample trays" [ref=e558]:
              - tab "Context" [selected] [ref=e559] [cursor=pointer]
              - tab "Ligatures & Marks" [ref=e560] [cursor=pointer]
              - tab "Punctuation" [ref=e561] [cursor=pointer]
              - tab "Numbers" [ref=e562] [cursor=pointer]
              - tab "Symbols" [ref=e563] [cursor=pointer]
            - region "Context" [ref=e564]:
              - paragraph [ref=e565]: See how U+0645 changes glyph form with its neighbours while keeping the word intact.
              - generic [ref=e566]:
                - generic [ref=e567]:
                  - button "م Isolated م (U+0645)" [ref=e568] [cursor=pointer]:
                    - generic [ref=e569]: م
                    - generic [ref=e570]: Isolated م (U+0645)
                  - generic [ref=e571]:
                    - button "+ Insert" [ref=e572] [cursor=pointer]
                    - button "Proof" [ref=e573] [cursor=pointer]
                - generic [ref=e574]:
                  - 'button "مِلْح Initial: مِلْح" [ref=e575] [cursor=pointer]':
                    - generic [ref=e576]: مِلْح
                    - generic [ref=e577]: "Initial: مِلْح"
                  - generic [ref=e578]:
                    - button "+ Insert" [ref=e579] [cursor=pointer]
                    - button "Proof" [ref=e580] [cursor=pointer]
                - generic [ref=e581]:
                  - 'button "قَمَر Medial: قَمَر" [ref=e582] [cursor=pointer]':
                    - generic [ref=e583]: قَمَر
                    - generic [ref=e584]: "Medial: قَمَر"
                  - generic [ref=e585]:
                    - button "+ Insert" [ref=e586] [cursor=pointer]
                    - button "Proof" [ref=e587] [cursor=pointer]
                - generic [ref=e588]:
                  - 'button "نَجْم Final: نَجْم" [ref=e589] [cursor=pointer]':
                    - generic [ref=e590]: نَجْم
                    - generic [ref=e591]: "Final: نَجْم"
                  - generic [ref=e592]:
                    - button "+ Insert" [ref=e593] [cursor=pointer]
                    - button "Proof" [ref=e594] [cursor=pointer]
            - region "Shaping readout" [ref=e595]:
              - generic [ref=e596]:
                - heading "Unicode Sequence vs. Shaped Glyphs" [level=4] [ref=e597]
                - generic [ref=e598]: IBM Plex Sans Arabic
              - img "مِلْح" [ref=e600]
              - generic [ref=e612]:
                - strong [ref=e613]: "Logical Unicode:"
                - generic [ref=e614]:
                  - generic [ref=e615]: م U+0645
                  - generic [ref=e616]: ِ U+0650
                  - generic [ref=e617]: ل U+0644
                  - generic [ref=e618]: ْ U+0652
                  - generic [ref=e619]: ح U+062D
              - generic [ref=e620]:
                - strong [ref=e621]: "Shaped Glyphs (HarfBuzz):"
                - list [ref=e622]:
                  - listitem [ref=e623]:
                    - generic [ref=e624]: "GID #588"
                    - generic [ref=e625]: cl 4
                    - generic [ref=e626]: adv 35.046px
                  - listitem [ref=e627]:
                    - generic [ref=e628]: "GID #1573"
                    - generic [ref=e629]: cl 2
                    - generic [ref=e630]: adv 0px
                    - generic [ref=e631]: Δ(2.106, -24.516)
                  - listitem [ref=e632]:
                    - generic [ref=e633]: "GID #381"
                    - generic [ref=e634]: cl 2
                    - generic [ref=e635]: adv 17.334px
                  - listitem [ref=e636]:
                    - generic [ref=e637]: "GID #1601"
                    - generic [ref=e638]: cl 0
                    - generic [ref=e639]: adv 0px
                    - generic [ref=e640]: Δ(7.074, 31.698)
                  - listitem [ref=e641]:
                    - generic [ref=e642]: "GID #920"
                    - generic [ref=e643]: cl 0
                    - generic [ref=e644]: adv 26.784px
            - region "OpenType Features & Alternates" [ref=e645]:
              - heading "Substitutions & Alternates" [level=4] [ref=e646]
              - paragraph [ref=e647]: "Required Arabic shaping locked: ccmp, locl, isol, init, medi, fina, rlig, mark, mkmk"
              - generic [ref=e648]:
                - button "Standard Ligatures (liga) OFF" [ref=e649] [cursor=pointer]:
                  - generic [ref=e650]: Standard Ligatures (liga)
                  - generic [ref=e651]: "OFF"
                - button "Discretionary Ligatures (dlig) OFF" [ref=e652] [cursor=pointer]:
                  - generic [ref=e653]: Discretionary Ligatures (dlig)
                  - generic [ref=e654]: "OFF"
                - button "Contextual Alternates (calt) OFF" [ref=e655] [cursor=pointer]:
                  - generic [ref=e656]: Contextual Alternates (calt)
                  - generic [ref=e657]: "OFF"
                - button "Tabular Figures (tnum) Unavailable" [disabled] [ref=e658]:
                  - generic [ref=e659]: Tabular Figures (tnum)
                  - generic [ref=e660]: Unavailable
                - button "Proportional Figures (pnum) Unavailable" [disabled] [ref=e661]:
                  - generic [ref=e662]: Proportional Figures (pnum)
                  - generic [ref=e663]: Unavailable
                - button "Oldstyle Figures (onum) Unavailable" [disabled] [ref=e664]:
                  - generic [ref=e665]: Oldstyle Figures (onum)
                  - generic [ref=e666]: Unavailable
                - button "Fractions (frac) OFF" [ref=e667] [cursor=pointer]:
                  - generic [ref=e668]: Fractions (frac)
                  - generic [ref=e669]: "OFF"
                - button "Small Caps (smcp) Unavailable" [disabled] [ref=e670]:
                  - generic [ref=e671]: Small Caps (smcp)
                  - generic [ref=e672]: Unavailable
                - button "Slashed Zero (zero) OFF" [ref=e673] [cursor=pointer]:
                  - generic [ref=e674]: Slashed Zero (zero)
                  - generic [ref=e675]: "OFF"
                - button "Stylistic Set 1 (ss01) OFF" [ref=e676] [cursor=pointer]:
                  - generic [ref=e677]: Stylistic Set 1 (ss01)
                  - generic [ref=e678]: "OFF"
            - region "Compare across families" [ref=e679]:
              - generic [ref=e680]:
                - heading "Compare Across Families" [level=4] [ref=e681]
                - combobox "Select family to compare" [ref=e682]:
                  - option "Amiri" [selected]
                  - option "Noto Naskh Arabic"
                  - option "Noto Kufi Arabic"
                  - option "IBM Plex Sans Arabic"
              - generic [ref=e683]:
                - generic [ref=e684]:
                  - generic [ref=e685]: IBM Plex Sans Arabic
                  - img "مِلْح" [ref=e686]
                  - generic [ref=e698]: 5 glyphs · 79.164px
                - generic [ref=e699]:
                  - generic [ref=e700]: Amiri
                  - img "مِلْح" [ref=e701]
                  - generic [ref=e713]: 5 glyphs · 66.15px
            - region "Applied test" [ref=e714]:
              - heading "Applied Test" [level=4] [ref=e715]
              - generic [ref=e716]:
                - generic [ref=e717]:
                  - generic [ref=e718]: م
                  - img "م" [ref=e719]
                  - generic [ref=e723]: "#906"
                - generic [ref=e724]:
                  - generic [ref=e725]: مِلْح
                  - img "مِلْح" [ref=e726]
                  - generic [ref=e738]: "#588 #1573 #381 #1601 #920"
                - generic [ref=e739]:
                  - generic [ref=e740]: قَمَر
                  - img "قَمَر" [ref=e741]
                  - generic [ref=e753]: "#455 #1600 #916 #1600 #813"
                - generic [ref=e754]:
                  - generic [ref=e755]: نَجْم
                  - img "نَجْم" [ref=e756]
                  - generic [ref=e768]: "#912 #1573 #607 #1600 #407"
            - generic [ref=e769]:
              - heading "Inspector & Unicode References" [level=4] [ref=e770]
              - generic [ref=e771]:
                - heading "Verified references" [level=4] [ref=e772]
                - list [ref=e773]:
                  - listitem [ref=e774]:
                    - link "Glyph" [ref=e775] [cursor=pointer]:
                      - /url: https://opentype.js.org/glyph-inspector.html
                    - generic "HEAD" [ref=e776]: Available (200) · 2026-12-30
                  - listitem [ref=e777]:
                    - link "Features" [ref=e778] [cursor=pointer]:
                      - /url: https://learn.microsoft.com/en-us/typography/opentype/spec/featurelist
                    - generic "HEAD" [ref=e779]: Available (200) · 2026-12-30
                  - listitem [ref=e780]:
                    - link "Unicode Arabic" [ref=e781] [cursor=pointer]:
                      - /url: https://www.unicode.org/Public/18.0.0/charts/nameslist/0600/
                    - generic "HEAD" [ref=e782]: Available (200) · 2026-12-30
                  - listitem [ref=e783]:
                    - link "Unicode Punctuation" [ref=e784] [cursor=pointer]:
                      - /url: https://www.unicode.org/Public/18.0.0/charts/nameslist/2000/
                    - generic "HEAD" [ref=e785]: Available (200) · 2026-12-30
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | 
  3  | test('studio comparison, treatment controls, history, seal and local exports work', async ({ page, isMobile }) => {
  4  |   await page.goto('/lab');
  5  |   const proofB = page.locator('#proof-b');
  6  |   await expect(proofB.locator('svg[data-ready="true"]')).toBeVisible({ timeout: 15_000 });
  7  |   if (isMobile) {
  8  |     await page.getByRole('button', { name: 'Controls' }).click();
  9  |   }
  10 |   await page.getByRole('tab', { name: 'Treatments' }).click();
  11 |   for (const fx of ['straight', 'diagonal', 'vertical', 'arc', 'seal', 'wave', 'ribbon', 'perspective', 'cylinder', 'extrusion', 'overlap', 'motion']) {
  12 |     const item = page.locator(`aside.rail button[data-fx="${fx}"]`);
  13 |     await item.click();
  14 |     await expect(item).toHaveAttribute('aria-pressed', 'true');
  15 |     await expect(proofB.locator('svg[data-ready="true"]')).toBeVisible();
  16 |   }
  17 | 
  18 |   await page.getByRole('tab', { name: 'Edit', exact: true }).click();
  19 |   const text = page.locator('#ctl-text');
> 20 |   await text.fill('WAVE altered');
     |              ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  21 |   await expect(proofB.locator('svg')).toHaveAttribute('aria-label', /WAVE altered/);
  22 |   if (isMobile) {
  23 |     await page.keyboard.press('Escape');
  24 |   }
  25 |   await page.locator('details.stage-tools summary').click();
  26 |   await page.getByRole('button', { name: 'Undo' }).click();
  27 |   await page.getByRole('button', { name: 'Pin as A' }).click();
  28 |   if (isMobile) {
  29 |     await page.getByRole('button', { name: 'Split', exact: true }).click();
  30 |   }
  31 |   await expect(page.locator('#proof-a svg')).toHaveAttribute('aria-label', /WAVE/);
  32 |   await page.getByRole('button', { name: 'Mark first failure' }).click();
  33 |   await expect(page.getByRole('status').first()).toContainText(/First failure|failure/i);
  34 | 
  35 |   if (isMobile) {
  36 |     await page.getByRole('button', { name: 'Controls' }).click();
  37 |   }
  38 |   await page.getByRole('tab', { name: 'Save & Export' }).click();
  39 |   await page.getByPlaceholder(/Version name/).fill('qualification run');
  40 |   await page.getByRole('button', { name: 'Save version' }).click();
  41 |   await expect(page.getByRole('status').first()).toContainText('Saved');
  42 |   await expect(page.getByRole('button', { name: 'Reopen' })).toBeVisible();
  43 |   for (const label of ['Export PNG sheet', 'Export TXT transcript', 'Export JSON project']) {
  44 |     const downloadPromise = page.waitForEvent('download');
  45 |     await page.getByRole('button', { name: label }).click();
  46 |     const download = await downloadPromise;
  47 |     expect(download.suggestedFilename()).toMatch(/\.(png|txt|json)$/);
  48 |   }
  49 | });
  50 | 
  51 | test('five glyph trays expose applied studies and shaping readout', async ({ page, isMobile }) => {
  52 |   await page.goto('/lab');
  53 |   if (isMobile) {
  54 |     await page.getByRole('button', { name: 'Glyphs & Fonts', exact: true }).click();
  55 |   }
  56 |   const inspector = page.locator('aside.inspector');
  57 |   await expect(inspector).toBeVisible();
  58 |   for (const tray of ['context', 'ligatures', 'punctuation', 'numbers', 'symbols']) {
  59 |     const tab = inspector.locator(`[data-tray="${tray}"]`);
  60 |     await tab.click();
  61 |     await expect(tab).toHaveAttribute('aria-selected', 'true');
  62 |     await expect(inspector.locator('.inspect-tray-panel')).toBeVisible();
  63 |     await expect(inspector.locator('.inspect-applied')).toBeVisible();
  64 |   }
  65 |   await expect(inspector.getByRole('region', { name: 'Shaping readout' })).toBeVisible();
  66 | });
  67 | 
```