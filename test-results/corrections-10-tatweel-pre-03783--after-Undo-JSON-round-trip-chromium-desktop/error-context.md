# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: corrections.spec.ts >> 10: tatweel preservation, live guides, PNG export (3 modes), failure after Undo, JSON round-trip
- Location: tests/corrections.spec.ts:223:1

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: /خط الأساس|Baseline/ }) resolved to 2 elements:
    1) <button type="button" class="ctl-reset" aria-label="إعادة ضبط خط الأساس">إعادة ضبط</button> aka getByRole('button', { name: 'إعادة ضبط خط الأساس' })
    2) <button type="button" class="studio-chip " aria-pressed="false">خط الأساس</button> aka getByRole('button', { name: 'خط الأساس', exact: true })

Call log:
  - waiting for getByRole('button', { name: /خط الأساس|Baseline/ })

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - link "انتقلي إلى المحتوى الرئيسي" [ref=e4] [cursor=pointer]:
    - /url: "#page"
  - banner [ref=e5]:
    - link "ORBIT | مَدَار" [ref=e7] [cursor=pointer]:
      - /url: ""
    - navigation "التنقل الرئيسي" [ref=e13]:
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
      - link "04 مساحة التدريب" [ref=e23] [cursor=pointer]:
        - /url: ""
        - generic [ref=e24]: "04"
        - generic [ref=e25]: مساحة التدريب
  - main [ref=e26]:
    - generic [ref=e27]:
      - generic [ref=e28]:
        - generic [ref=e29]:
          - group "وضع التدريب" [ref=e30]:
            - button "English" [ref=e31] [cursor=pointer]
            - button "العربية" [pressed] [ref=e32] [cursor=pointer]
            - button "ثنائي اللغة" [ref=e33] [cursor=pointer]
          - generic [ref=e34]:
            - text: الخط النشط
            - combobox "الخط النشط" [ref=e35]:
              - option "اللاتيني"
              - option "العربية" [selected]
          - button "لوحة فارغة" [ref=e36] [cursor=pointer]
          - button "الختم الدائري" [ref=e37] [cursor=pointer]
        - generic [ref=e38]:
          - group "عرض المقارنة" [ref=e39]:
            - button "B" [ref=e40] [cursor=pointer]
            - button "A" [ref=e41] [cursor=pointer]
            - button "Split" [pressed] [ref=e42] [cursor=pointer]
            - button "تراكب" [ref=e43] [cursor=pointer]
          - group "التكبير" [ref=e44]:
            - slider "التكبير" [ref=e46]: "1"
            - generic [ref=e47]: 100%
            - button "ملاءمة ١٠٠٪" [ref=e48] [cursor=pointer]
          - button "إخفاء الفاحص" [expanded] [ref=e49] [cursor=pointer]
      - generic [ref=e50]:
        - complementary "أدوات التحرير" [ref=e51]:
          - tablist [ref=e53]:
            - tab "التحرير" [selected] [ref=e54] [cursor=pointer]
            - tab "المعالجات" [ref=e55] [cursor=pointer]
            - tab "التطبيق" [ref=e56] [cursor=pointer]
            - tab "الحفظ والتصدير" [ref=e57] [cursor=pointer]
          - generic [ref=e59]:
            - generic [ref=e60]:
              - generic [ref=e61]:
                - generic [ref=e62]: نص العيّنة
                - button "إعادة ضبط" [ref=e63] [cursor=pointer]
              - textbox "نص العيّنة" [ref=e64]: مـرحبا
              - generic [ref=e65]:
                - button "،" [ref=e66] [cursor=pointer]
                - button "؟" [ref=e67] [cursor=pointer]
                - button "ـ" [ref=e68] [cursor=pointer]
                - button "َ" [ref=e69] [cursor=pointer]
                - button "ِ" [ref=e70] [cursor=pointer]
                - button "ُ" [ref=e71] [cursor=pointer]
                - button "ْ" [ref=e72] [cursor=pointer]
                - button "ّ" [ref=e73] [cursor=pointer]
            - generic [ref=e74]:
              - generic [ref=e75]:
                - generic [ref=e76]: الخط
                - button "إعادة ضبط" [ref=e77] [cursor=pointer]
              - combobox "الخط" [ref=e78]:
                - option "Amiri"
                - option "Noto Naskh Arabic"
                - option "Noto Kufi Arabic"
                - option "IBM Plex Sans Arabic" [selected]
              - generic [ref=e79]: Mike Abbink, Bold Monday, Khajag Apelian, Wael Morcos · OFL-1.1
            - generic [ref=e80]:
              - generic [ref=e81]:
                - generic [ref=e82]: الحجم
                - button "إعادة ضبط الحجم" [ref=e83] [cursor=pointer]: إعادة ضبط
              - generic [ref=e84]:
                - slider "الحجم" [ref=e85]: "62"
                - generic [ref=e86]:
                  - spinbutton "الحجم" [ref=e87]: "62"
                  - generic [ref=e88]: px
            - generic [ref=e89]:
              - generic [ref=e90]:
                - generic [ref=e91]: الوزن
                - button "إعادة ضبط الوزن" [ref=e92] [cursor=pointer]: إعادة ضبط
              - generic [ref=e93]:
                - slider "الوزن" [ref=e94]: "500"
                - spinbutton "الوزن" [ref=e96]: "500"
            - generic [ref=e97]:
              - generic [ref=e98]:
                - generic [ref=e99]: العرض
                - button "إعادة ضبط العرض" [ref=e100] [cursor=pointer]: إعادة ضبط
              - generic [ref=e101]:
                - slider "العرض" [ref=e102]: "100"
                - generic [ref=e103]:
                  - spinbutton "العرض" [ref=e104]: "100"
                  - generic [ref=e105]: "%"
            - generic [ref=e106]:
              - generic [ref=e107]:
                - generic [ref=e108]: تباعد السطور
                - button "إعادة ضبط تباعد السطور" [ref=e109] [cursor=pointer]: إعادة ضبط
              - generic [ref=e110]:
                - slider "تباعد السطور" [ref=e111]: "1.25"
                - spinbutton "تباعد السطور" [ref=e113]: "1.25"
            - generic [ref=e114]:
              - generic [ref=e115]:
                - generic [ref=e116]: خط الأساس
                - button "إعادة ضبط خط الأساس" [ref=e117] [cursor=pointer]: إعادة ضبط
              - generic [ref=e118]:
                - slider "خط الأساس" [ref=e119]: "0"
                - generic [ref=e120]:
                  - spinbutton "خط الأساس" [ref=e121]: "0"
                  - generic [ref=e122]: px
            - generic [ref=e123]:
              - generic [ref=e124]:
                - generic [ref=e125]: المحاذاة
                - button "إعادة ضبط" [ref=e126] [cursor=pointer]
              - generic [ref=e127]:
                - button "البداية" [ref=e128] [cursor=pointer]
                - button "الوسط" [pressed] [ref=e129] [cursor=pointer]
                - button "النهاية" [ref=e130] [cursor=pointer]
            - generic [ref=e131]:
              - generic [ref=e132]:
                - generic [ref=e133]: الحبر والورق
                - button "إعادة ضبط" [ref=e134] [cursor=pointer]
              - generic [ref=e135]:
                - generic [ref=e136]:
                  - generic [ref=e137]: الحبر
                  - 'textbox "الحبر #101331" [ref=e138] [cursor=pointer]': "#101331"
                  - code [ref=e139]: "#101331"
                - generic [ref=e140]:
                  - generic [ref=e141]: الورق
                  - 'textbox "الورق #FAF9F4" [ref=e142] [cursor=pointer]': "#faf9f4"
                  - code [ref=e143]: "#FAF9F4"
              - generic [ref=e144]:
                - button "Ink / Ivory" [ref=e145] [cursor=pointer]
                - button "Ink / Wash" [ref=e146] [cursor=pointer]
                - button "Ivory / Ink" [ref=e147] [cursor=pointer]
                - button "Cobalt / Ivory" [ref=e148] [cursor=pointer]
            - generic [ref=e149]:
              - generic [ref=e150]:
                - generic [ref=e151]: التطويل المدروس (الكشيدة)
                - button "استعادة النص الأصلي" [ref=e152] [cursor=pointer]
              - paragraph [ref=e153]: يُضاف التطويل عند الوصلات الصحيحة فقط مع حفظ النص الأصلي، ودون تباعد منتظم.
              - generic [ref=e154]:
                - generic [ref=e155]:
                  - generic [ref=e156]: التطويل المدروس (الكشيدة)
                  - button "إعادة ضبط التطويل المدروس (الكشيدة)" [ref=e157] [cursor=pointer]: إعادة ضبط
                - generic [ref=e158]:
                  - slider "التطويل المدروس (الكشيدة)" [ref=e159]: "0"
                  - spinbutton "التطويل المدروس (الكشيدة)" [ref=e161]: "0"
            - generic [ref=e162]:
              - generic [ref=e163]:
                - generic [ref=e164]: المحاور المتغيرة
                - button "إعادة ضبط" [ref=e165] [cursor=pointer]
              - paragraph [ref=e166]: هذا الخط لا يحتوي على محاور متغيرة إضافية.
            - generic [ref=e167]:
              - generic [ref=e168]:
                - generic [ref=e169]: ميزات أوبن تايب
                - button "إعادة ضبط" [ref=e170] [cursor=pointer]
              - generic [ref=e171]:
                - generic [ref=e172]:
                  - checkbox "ccmp إلزامي" [checked] [disabled] [ref=e173]
                  - generic [ref=e174]: ccmp
                  - generic [ref=e175]: إلزامي
                - generic [ref=e176]:
                  - checkbox "locl إلزامي" [checked] [disabled] [ref=e177]
                  - generic [ref=e178]: locl
                  - generic [ref=e179]: إلزامي
                - generic [ref=e180]:
                  - checkbox "init إلزامي" [checked] [disabled] [ref=e181]
                  - generic [ref=e182]: init
                  - generic [ref=e183]: إلزامي
                - generic [ref=e184]:
                  - checkbox "medi إلزامي" [checked] [disabled] [ref=e185]
                  - generic [ref=e186]: medi
                  - generic [ref=e187]: إلزامي
                - generic [ref=e188]:
                  - checkbox "fina إلزامي" [checked] [disabled] [ref=e189]
                  - generic [ref=e190]: fina
                  - generic [ref=e191]: إلزامي
                - generic [ref=e192]:
                  - checkbox "rlig إلزامي" [checked] [disabled] [ref=e193]
                  - generic [ref=e194]: rlig
                  - generic [ref=e195]: إلزامي
                - generic [ref=e196]:
                  - checkbox "mark إلزامي" [checked] [disabled] [ref=e197]
                  - generic [ref=e198]: mark
                  - generic [ref=e199]: إلزامي
                - generic [ref=e200]:
                  - checkbox "mkmk إلزامي" [checked] [disabled] [ref=e201]
                  - generic [ref=e202]: mkmk
                  - generic [ref=e203]: إلزامي
                - generic [ref=e204]:
                  - checkbox "calt إلزامي" [checked] [disabled] [ref=e205]
                  - generic [ref=e206]: calt
                  - generic [ref=e207]: إلزامي
              - generic [ref=e208]:
                - generic [ref=e209] [cursor=pointer]:
                  - checkbox "الوصلات القياسية (liga)" [ref=e210]
                  - generic [ref=e211]: الوصلات القياسية (liga)
                - generic [ref=e212] [cursor=pointer]:
                  - checkbox "الوصلات الاختيارية (dlig)" [ref=e213]
                  - generic [ref=e214]: الوصلات الاختيارية (dlig)
                - generic [ref=e215] [cursor=pointer]:
                  - checkbox "مجموعة أسلوبية ١ (ss01)" [ref=e216]
                  - generic [ref=e217]: مجموعة أسلوبية ١ (ss01)
            - generic [ref=e219]:
              - generic [ref=e220]:
                - group "شبكة الكوفي التربيعي" [ref=e221]:
                  - button "رسم" [pressed] [ref=e222] [cursor=pointer]
                  - button "مسح" [ref=e223] [cursor=pointer]
                  - button "تراجع" [disabled] [ref=e224]
                  - button "تفريغ" [disabled] [ref=e225]
                  - button "نموذج نسيم" [ref=e226] [cursor=pointer]
                - generic [ref=e227]:
                  - generic [ref=e228]: الالتقاط
                  - combobox "الالتقاط" [ref=e229]:
                    - option "8px"
                    - option "10px" [selected]
                    - option "12px"
                    - option "16px"
              - grid "شبكة الكوفي التربيعي" [ref=e230]:
                - gridcell "1,1" [ref=e231] [cursor=pointer]
                - gridcell "2,1" [ref=e232] [cursor=pointer]
                - gridcell "3,1" [ref=e233] [cursor=pointer]
                - gridcell "4,1" [ref=e234] [cursor=pointer]
                - gridcell "5,1" [ref=e235] [cursor=pointer]
                - gridcell "6,1" [ref=e236] [cursor=pointer]
                - gridcell "7,1" [ref=e237] [cursor=pointer]
                - gridcell "8,1" [ref=e238] [cursor=pointer]
                - gridcell "9,1" [ref=e239] [cursor=pointer]
                - gridcell "10,1" [ref=e240] [cursor=pointer]
                - gridcell "11,1" [ref=e241] [cursor=pointer]
                - gridcell "12,1" [ref=e242] [cursor=pointer]
                - gridcell "1,2" [ref=e243] [cursor=pointer]
                - gridcell "2,2" [ref=e244] [cursor=pointer]
                - gridcell "3,2" [ref=e245] [cursor=pointer]
                - gridcell "4,2" [ref=e246] [cursor=pointer]
                - gridcell "5,2" [ref=e247] [cursor=pointer]
                - gridcell "6,2" [ref=e248] [cursor=pointer]
                - gridcell "7,2" [ref=e249] [cursor=pointer]
                - gridcell "8,2" [ref=e250] [cursor=pointer]
                - gridcell "9,2" [ref=e251] [cursor=pointer]
                - gridcell "10,2" [ref=e252] [cursor=pointer]
                - gridcell "11,2" [ref=e253] [cursor=pointer]
                - gridcell "12,2" [ref=e254] [cursor=pointer]
                - gridcell "1,3" [ref=e255] [cursor=pointer]
                - gridcell "2,3" [ref=e256] [cursor=pointer]
                - gridcell "3,3" [ref=e257] [cursor=pointer]
                - gridcell "4,3" [ref=e258] [cursor=pointer]
                - gridcell "5,3" [ref=e259] [cursor=pointer]
                - gridcell "6,3" [ref=e260] [cursor=pointer]
                - gridcell "7,3" [ref=e261] [cursor=pointer]
                - gridcell "8,3" [ref=e262] [cursor=pointer]
                - gridcell "9,3" [ref=e263] [cursor=pointer]
                - gridcell "10,3" [ref=e264] [cursor=pointer]
                - gridcell "11,3" [ref=e265] [cursor=pointer]
                - gridcell "12,3" [ref=e266] [cursor=pointer]
                - gridcell "1,4" [ref=e267] [cursor=pointer]
                - gridcell "2,4" [ref=e268] [cursor=pointer]
                - gridcell "3,4" [ref=e269] [cursor=pointer]
                - gridcell "4,4" [ref=e270] [cursor=pointer]
                - gridcell "5,4" [ref=e271] [cursor=pointer]
                - gridcell "6,4" [ref=e272] [cursor=pointer]
                - gridcell "7,4" [ref=e273] [cursor=pointer]
                - gridcell "8,4" [ref=e274] [cursor=pointer]
                - gridcell "9,4" [ref=e275] [cursor=pointer]
                - gridcell "10,4" [ref=e276] [cursor=pointer]
                - gridcell "11,4" [ref=e277] [cursor=pointer]
                - gridcell "12,4" [ref=e278] [cursor=pointer]
                - gridcell "1,5" [ref=e279] [cursor=pointer]
                - gridcell "2,5" [ref=e280] [cursor=pointer]
                - gridcell "3,5" [ref=e281] [cursor=pointer]
                - gridcell "4,5" [ref=e282] [cursor=pointer]
                - gridcell "5,5" [ref=e283] [cursor=pointer]
                - gridcell "6,5" [ref=e284] [cursor=pointer]
                - gridcell "7,5" [ref=e285] [cursor=pointer]
                - gridcell "8,5" [ref=e286] [cursor=pointer]
                - gridcell "9,5" [ref=e287] [cursor=pointer]
                - gridcell "10,5" [ref=e288] [cursor=pointer]
                - gridcell "11,5" [ref=e289] [cursor=pointer]
                - gridcell "12,5" [ref=e290] [cursor=pointer]
                - gridcell "1,6" [ref=e291] [cursor=pointer]
                - gridcell "2,6" [ref=e292] [cursor=pointer]
                - gridcell "3,6" [ref=e293] [cursor=pointer]
                - gridcell "4,6" [ref=e294] [cursor=pointer]
                - gridcell "5,6" [ref=e295] [cursor=pointer]
                - gridcell "6,6" [ref=e296] [cursor=pointer]
                - gridcell "7,6" [ref=e297] [cursor=pointer]
                - gridcell "8,6" [ref=e298] [cursor=pointer]
                - gridcell "9,6" [ref=e299] [cursor=pointer]
                - gridcell "10,6" [ref=e300] [cursor=pointer]
                - gridcell "11,6" [ref=e301] [cursor=pointer]
                - gridcell "12,6" [ref=e302] [cursor=pointer]
                - gridcell "1,7" [ref=e303] [cursor=pointer]
                - gridcell "2,7" [ref=e304] [cursor=pointer]
                - gridcell "3,7" [ref=e305] [cursor=pointer]
                - gridcell "4,7" [ref=e306] [cursor=pointer]
                - gridcell "5,7" [ref=e307] [cursor=pointer]
                - gridcell "6,7" [ref=e308] [cursor=pointer]
                - gridcell "7,7" [ref=e309] [cursor=pointer]
                - gridcell "8,7" [ref=e310] [cursor=pointer]
                - gridcell "9,7" [ref=e311] [cursor=pointer]
                - gridcell "10,7" [ref=e312] [cursor=pointer]
                - gridcell "11,7" [ref=e313] [cursor=pointer]
                - gridcell "12,7" [ref=e314] [cursor=pointer]
                - gridcell "1,8" [ref=e315] [cursor=pointer]
                - gridcell "2,8" [ref=e316] [cursor=pointer]
                - gridcell "3,8" [ref=e317] [cursor=pointer]
                - gridcell "4,8" [ref=e318] [cursor=pointer]
                - gridcell "5,8" [ref=e319] [cursor=pointer]
                - gridcell "6,8" [ref=e320] [cursor=pointer]
                - gridcell "7,8" [ref=e321] [cursor=pointer]
                - gridcell "8,8" [ref=e322] [cursor=pointer]
                - gridcell "9,8" [ref=e323] [cursor=pointer]
                - gridcell "10,8" [ref=e324] [cursor=pointer]
                - gridcell "11,8" [ref=e325] [cursor=pointer]
                - gridcell "12,8" [ref=e326] [cursor=pointer]
                - gridcell "1,9" [ref=e327] [cursor=pointer]
                - gridcell "2,9" [ref=e328] [cursor=pointer]
                - gridcell "3,9" [ref=e329] [cursor=pointer]
                - gridcell "4,9" [ref=e330] [cursor=pointer]
                - gridcell "5,9" [ref=e331] [cursor=pointer]
                - gridcell "6,9" [ref=e332] [cursor=pointer]
                - gridcell "7,9" [ref=e333] [cursor=pointer]
                - gridcell "8,9" [ref=e334] [cursor=pointer]
                - gridcell "9,9" [ref=e335] [cursor=pointer]
                - gridcell "10,9" [ref=e336] [cursor=pointer]
                - gridcell "11,9" [ref=e337] [cursor=pointer]
                - gridcell "12,9" [ref=e338] [cursor=pointer]
                - gridcell "1,10" [ref=e339] [cursor=pointer]
                - gridcell "2,10" [ref=e340] [cursor=pointer]
                - gridcell "3,10" [ref=e341] [cursor=pointer]
                - gridcell "4,10" [ref=e342] [cursor=pointer]
                - gridcell "5,10" [ref=e343] [cursor=pointer]
                - gridcell "6,10" [ref=e344] [cursor=pointer]
                - gridcell "7,10" [ref=e345] [cursor=pointer]
                - gridcell "8,10" [ref=e346] [cursor=pointer]
                - gridcell "9,10" [ref=e347] [cursor=pointer]
                - gridcell "10,10" [ref=e348] [cursor=pointer]
                - gridcell "11,10" [ref=e349] [cursor=pointer]
                - gridcell "12,10" [ref=e350] [cursor=pointer]
                - gridcell "1,11" [ref=e351] [cursor=pointer]
                - gridcell "2,11" [ref=e352] [cursor=pointer]
                - gridcell "3,11" [ref=e353] [cursor=pointer]
                - gridcell "4,11" [ref=e354] [cursor=pointer]
                - gridcell "5,11" [ref=e355] [cursor=pointer]
                - gridcell "6,11" [ref=e356] [cursor=pointer]
                - gridcell "7,11" [ref=e357] [cursor=pointer]
                - gridcell "8,11" [ref=e358] [cursor=pointer]
                - gridcell "9,11" [ref=e359] [cursor=pointer]
                - gridcell "10,11" [ref=e360] [cursor=pointer]
                - gridcell "11,11" [ref=e361] [cursor=pointer]
                - gridcell "12,11" [ref=e362] [cursor=pointer]
                - gridcell "1,12" [ref=e363] [cursor=pointer]
                - gridcell "2,12" [ref=e364] [cursor=pointer]
                - gridcell "3,12" [ref=e365] [cursor=pointer]
                - gridcell "4,12" [ref=e366] [cursor=pointer]
                - gridcell "5,12" [ref=e367] [cursor=pointer]
                - gridcell "6,12" [ref=e368] [cursor=pointer]
                - gridcell "7,12" [ref=e369] [cursor=pointer]
                - gridcell "8,12" [ref=e370] [cursor=pointer]
                - gridcell "9,12" [ref=e371] [cursor=pointer]
                - gridcell "10,12" [ref=e372] [cursor=pointer]
                - gridcell "11,12" [ref=e373] [cursor=pointer]
                - gridcell "12,12" [ref=e374] [cursor=pointer]
              - generic [ref=e375]:
                - generic [ref=e376]: 0 مربعًا
                - generic [ref=e377]: اسحبي للرسم أو المسح. الأسهم للتنقل، مسافة/إدخال للتبديل، وCtrl+Z للتراجع.
        - region "عرض المقارنة" [ref=e378]:
          - generic [ref=e379]:
            - generic [ref=e380]:
              - generic [ref=e381]: Radius
              - slider "Radius" [ref=e382]: "75"
              - status [ref=e383]: "75"
              - paragraph [ref=e384]: Move B from 75 toward 55. Where do the marks or letters first become hard to distinguish?
            - group [ref=e385]:
              - generic "Guides & tools −" [active] [ref=e386] [cursor=pointer]
              - generic [ref=e387]:
                - group "الأدلة" [ref=e388]:
                  - button "خط الأساس" [ref=e389] [cursor=pointer]
                  - button "الحدود" [ref=e390] [cursor=pointer]
                  - button "الوصلات" [ref=e391] [cursor=pointer]
                  - button "المسار" [ref=e392] [cursor=pointer]
                  - button "الشبكة" [ref=e393] [cursor=pointer]
                  - button "الدائرة (إنشائية ثابتة)" [ref=e394] [cursor=pointer]
                - group "أدوات المقارنة" [ref=e395]:
                  - button "تثبيت كنسخة أ" [ref=e396] [cursor=pointer]
                  - button "تبديل أ / ب" [ref=e397] [cursor=pointer]
                  - button "تحديد أول إخفاق" [ref=e398] [cursor=pointer]
                  - button "تراجع" [ref=e399] [cursor=pointer]
                  - button "إعادة" [disabled] [ref=e400]
                  - button "إعادة ضبط" [ref=e401] [cursor=pointer]
          - generic [ref=e402]:
            - figure "أ — النسخة المثبتة" [ref=e403]:
              - region "Typography proof" [ref=e406]:
                - img "مَوْجَة" [ref=e407]
            - figure "ب — نسخة العمل" [ref=e422]:
              - region "Typography proof" [ref=e425]:
                - img "مـرحبا" [ref=e426]
          - region "التمرين الرئيسي — الختم الدائري" [ref=e440]:
            - generic [ref=e441]:
              - generic [ref=e442]:
                - heading "التمرين الرئيسي — الختم الدائري" [level=3] [ref=e443]
                - paragraph [ref=e444]: أيّ نسخة تحافظ على الحركات، وفتحة حرف A، ومساحة مريحة عند الحافة؟
              - generic [ref=e445] [cursor=pointer]:
                - checkbox "إخفاء تسميات أ / ب (اختبار أعمى)" [ref=e446]
                - generic [ref=e447]: إخفاء تسميات أ / ب (اختبار أعمى)
            - generic [ref=e448]:
              - generic [ref=e449]:
                - generic [ref=e450]:
                  - generic [ref=e451]: أ — النسخة المثبتة · ٦٤ بكسل
                  - region "Typography proof" [ref=e453]:
                    - img "مَوْجَة" [ref=e454]
                - generic [ref=e469]:
                  - generic [ref=e470]: ب — نسخة العمل · ٦٤ بكسل
                  - region "Typography proof" [ref=e472]:
                    - img "مـرحبا" [ref=e473]
              - generic [ref=e487]:
                - generic [ref=e488]:
                  - generic [ref=e489]: أ — النسخة المثبتة · ٢٤٠ بكسل
                  - region "Typography proof" [ref=e491]:
                    - img "مَوْجَة" [ref=e492]
                - generic [ref=e507]:
                  - generic [ref=e508]: ب — نسخة العمل · ٢٤٠ بكسل
                  - region "Typography proof" [ref=e510]:
                    - img "مـرحبا" [ref=e511]
        - complementary "المحارف والخطوط" [ref=e525]:
          - tablist [ref=e527]:
            - tab "المحارف" [selected] [ref=e528] [cursor=pointer]
            - tab "الخطوط" [ref=e529] [cursor=pointer]
          - complementary "فاحص الحروف والرموز" [ref=e531]:
            - generic [ref=e532]:
              - heading "فاحص الحروف والرموز" [level=3] [ref=e533]
              - paragraph [ref=e534]: ابحثي بالحرف أو الاسم أو رمز يونيكود، وافحصي التشكيل الفعلي من HarfBuzz.
            - generic [ref=e535]:
              - generic [ref=e536]: بحث يونيكود (حرف / اسم / U+0645)
              - searchbox "بحث يونيكود (حرف / اسم / U+0645)" [ref=e537]
            - list "نتائج يونيكود" [ref=e538]:
              - listitem [ref=e539]:
                - generic [ref=e540]: م
                - generic [ref=e541]:
                  - strong [ref=e542]: U+0645
                  - generic [ref=e543]: ميم
                - generic [ref=e544]:
                  - button "فحص" [ref=e545] [cursor=pointer]
                  - button "إدراج" [ref=e546] [cursor=pointer]
              - listitem [ref=e547]:
                - generic [ref=e548]: ل
                - generic [ref=e549]:
                  - strong [ref=e550]: U+0644
                  - generic [ref=e551]: لام
                - generic [ref=e552]:
                  - button "فحص" [ref=e553] [cursor=pointer]
                  - button "إدراج" [ref=e554] [cursor=pointer]
              - listitem [ref=e555]:
                - generic [ref=e556]: ا
                - generic [ref=e557]:
                  - strong [ref=e558]: U+0627
                  - generic [ref=e559]: ألف
                - generic [ref=e560]:
                  - button "فحص" [ref=e561] [cursor=pointer]
                  - button "إدراج" [ref=e562] [cursor=pointer]
              - listitem [ref=e563]:
                - generic [ref=e564]: أ
                - generic [ref=e565]:
                  - strong [ref=e566]: U+0623
                  - generic [ref=e567]: ألف مهموزة فوق
                - generic [ref=e568]:
                  - button "فحص" [ref=e569] [cursor=pointer]
                  - button "إدراج" [ref=e570] [cursor=pointer]
              - listitem [ref=e571]:
                - generic [ref=e572]: إ
                - generic [ref=e573]:
                  - strong [ref=e574]: U+0625
                  - generic [ref=e575]: ألف مهموزة تحت
                - generic [ref=e576]:
                  - button "فحص" [ref=e577] [cursor=pointer]
                  - button "إدراج" [ref=e578] [cursor=pointer]
              - listitem [ref=e579]:
                - generic [ref=e580]: ب
                - generic [ref=e581]:
                  - strong [ref=e582]: U+0628
                  - generic [ref=e583]: باء
                - generic [ref=e584]:
                  - button "فحص" [ref=e585] [cursor=pointer]
                  - button "إدراج" [ref=e586] [cursor=pointer]
              - listitem [ref=e587]:
                - generic [ref=e588]: ت
                - generic [ref=e589]:
                  - strong [ref=e590]: U+062A
                  - generic [ref=e591]: تاء
                - generic [ref=e592]:
                  - button "فحص" [ref=e593] [cursor=pointer]
                  - button "إدراج" [ref=e594] [cursor=pointer]
              - listitem [ref=e595]:
                - generic [ref=e596]: ة
                - generic [ref=e597]:
                  - strong [ref=e598]: U+0629
                  - generic [ref=e599]: تاء مربوطة
                - generic [ref=e600]:
                  - button "فحص" [ref=e601] [cursor=pointer]
                  - button "إدراج" [ref=e602] [cursor=pointer]
            - tablist "مجموعات العينات الخمس" [ref=e603]:
              - tab "السياق" [selected] [ref=e604] [cursor=pointer]
              - tab "الليغاتور والحركات" [ref=e605] [cursor=pointer]
              - tab "علامات الترقيم" [ref=e606] [cursor=pointer]
              - tab "الأرقام" [ref=e607] [cursor=pointer]
              - tab "الرموز" [ref=e608] [cursor=pointer]
            - region "السياق" [ref=e609]:
              - paragraph [ref=e610]: راقبي كيف يتغيّر شكل الميم (U+0645) مع جيرانها من دون تفكيك الكلمة.
              - generic [ref=e611]:
                - generic [ref=e612]:
                  - 'button "م منفردة: م (U+0645)" [ref=e613] [cursor=pointer]':
                    - generic [ref=e614]: م
                    - generic [ref=e615]: "منفردة: م (U+0645)"
                  - generic [ref=e616]:
                    - button "+ إدراج" [ref=e617] [cursor=pointer]
                    - button "نموذج" [ref=e618] [cursor=pointer]
                - generic [ref=e619]:
                  - 'button "مِلْح أول الكلمة: مِلْح" [ref=e620] [cursor=pointer]':
                    - generic [ref=e621]: مِلْح
                    - generic [ref=e622]: "أول الكلمة: مِلْح"
                  - generic [ref=e623]:
                    - button "+ إدراج" [ref=e624] [cursor=pointer]
                    - button "نموذج" [ref=e625] [cursor=pointer]
                - generic [ref=e626]:
                  - 'button "قَمَر وسط الكلمة: قَمَر" [ref=e627] [cursor=pointer]':
                    - generic [ref=e628]: قَمَر
                    - generic [ref=e629]: "وسط الكلمة: قَمَر"
                  - generic [ref=e630]:
                    - button "+ إدراج" [ref=e631] [cursor=pointer]
                    - button "نموذج" [ref=e632] [cursor=pointer]
                - generic [ref=e633]:
                  - 'button "نَجْم آخر الكلمة: نَجْم" [ref=e634] [cursor=pointer]':
                    - generic [ref=e635]: نَجْم
                    - generic [ref=e636]: "آخر الكلمة: نَجْم"
                  - generic [ref=e637]:
                    - button "+ إدراج" [ref=e638] [cursor=pointer]
                    - button "نموذج" [ref=e639] [cursor=pointer]
            - region "قراءة التشكيل الفعلي" [ref=e640]:
              - generic [ref=e641]:
                - heading "اليونيكود مقابل الرموز المشكّلة" [level=4] [ref=e642]
                - generic [ref=e643]: IBM Plex Sans Arabic
              - img "مِلْح" [ref=e645]
              - generic [ref=e657]:
                - strong [ref=e658]: "سلسلة يونيكود الأصلية:"
                - generic [ref=e659]:
                  - generic [ref=e660]: م U+0645
                  - generic [ref=e661]: ِ U+0650
                  - generic [ref=e662]: ل U+0644
                  - generic [ref=e663]: ْ U+0652
                  - generic [ref=e664]: ح U+062D
              - generic [ref=e665]:
                - strong [ref=e666]: "الرموز المختارة من الخط (HarfBuzz):"
                - list [ref=e667]:
                  - listitem [ref=e668]:
                    - generic [ref=e669]: "GID #588"
                    - generic [ref=e670]: عنقود 4
                    - generic [ref=e671]: adv 40.238px
                  - listitem [ref=e672]:
                    - generic [ref=e673]: "GID #1573"
                    - generic [ref=e674]: عنقود 2
                    - generic [ref=e675]: adv 0px
                    - generic [ref=e676]: Δ(2.418, -28.148)
                  - listitem [ref=e677]:
                    - generic [ref=e678]: "GID #381"
                    - generic [ref=e679]: عنقود 2
                    - generic [ref=e680]: adv 19.902px
                  - listitem [ref=e681]:
                    - generic [ref=e682]: "GID #1601"
                    - generic [ref=e683]: عنقود 0
                    - generic [ref=e684]: adv 0px
                    - generic [ref=e685]: Δ(8.122, 36.394)
                  - listitem [ref=e686]:
                    - generic [ref=e687]: "GID #920"
                    - generic [ref=e688]: عنقود 0
                    - generic [ref=e689]: adv 30.752px
            - region "خصائص OpenType والبدائل" [ref=e690]:
              - heading "البدائل وخصائص OpenType" [level=4] [ref=e691]
              - paragraph [ref=e692]: "الربط العربي الإلزامي محمي: ccmp, locl, isol, init, medi, fina, rlig, mark, mkmk"
              - generic [ref=e693]:
                - button "الوصلات القياسية (liga) OFF" [ref=e694] [cursor=pointer]:
                  - generic [ref=e695]: الوصلات القياسية (liga)
                  - generic [ref=e696]: "OFF"
                - button "الوصلات الاختيارية (dlig) OFF" [ref=e697] [cursor=pointer]:
                  - generic [ref=e698]: الوصلات الاختيارية (dlig)
                  - generic [ref=e699]: "OFF"
                - button "البدائل السياقية (calt) OFF" [ref=e700] [cursor=pointer]:
                  - generic [ref=e701]: البدائل السياقية (calt)
                  - generic [ref=e702]: "OFF"
                - button "أرقام جدولية (tnum) غير متاح" [disabled] [ref=e703]:
                  - generic [ref=e704]: أرقام جدولية (tnum)
                  - generic [ref=e705]: غير متاح
                - button "أرقام نسبية (pnum) غير متاح" [disabled] [ref=e706]:
                  - generic [ref=e707]: أرقام نسبية (pnum)
                  - generic [ref=e708]: غير متاح
                - button "أرقام نصية (onum) غير متاح" [disabled] [ref=e709]:
                  - generic [ref=e710]: أرقام نصية (onum)
                  - generic [ref=e711]: غير متاح
                - button "كسور (frac) OFF" [ref=e712] [cursor=pointer]:
                  - generic [ref=e713]: كسور (frac)
                  - generic [ref=e714]: "OFF"
                - button "حروف استهلالية صغيرة (smcp) غير متاح" [disabled] [ref=e715]:
                  - generic [ref=e716]: حروف استهلالية صغيرة (smcp)
                  - generic [ref=e717]: غير متاح
                - button "صفر مشطوب (zero) OFF" [ref=e718] [cursor=pointer]:
                  - generic [ref=e719]: صفر مشطوب (zero)
                  - generic [ref=e720]: "OFF"
                - button "مجموعة أسلوبية ١ (ss01) OFF" [ref=e721] [cursor=pointer]:
                  - generic [ref=e722]: مجموعة أسلوبية ١ (ss01)
                  - generic [ref=e723]: "OFF"
            - region "مقارنة بين الخطوط" [ref=e724]:
              - generic [ref=e725]:
                - heading "مقارنة بين خطّين" [level=4] [ref=e726]
                - combobox "اختاري خطًا للمقارنة" [ref=e727]:
                  - option "Amiri" [selected]
                  - option "Noto Naskh Arabic"
                  - option "Noto Kufi Arabic"
                  - option "IBM Plex Sans Arabic"
              - generic [ref=e728]:
                - generic [ref=e729]:
                  - generic [ref=e730]: IBM Plex Sans Arabic
                  - img "مِلْح" [ref=e731]
                  - generic [ref=e743]: 5 glyphs · 90.892px
                - generic [ref=e744]:
                  - generic [ref=e745]: Amiri
                  - img "مِلْح" [ref=e746]
                  - generic [ref=e758]: 5 glyphs · 75.95px
            - region "الاختبار التطبيقي" [ref=e759]:
              - heading "الاختبار التطبيقي" [level=4] [ref=e760]
              - generic [ref=e761]:
                - generic [ref=e762]:
                  - generic [ref=e763]: م
                  - img "م" [ref=e764]
                  - generic [ref=e768]: "#906"
                - generic [ref=e769]:
                  - generic [ref=e770]: مِلْح
                  - img "مِلْح" [ref=e771]
                  - generic [ref=e783]: "#588 #1573 #381 #1601 #920"
                - generic [ref=e784]:
                  - generic [ref=e785]: قَمَر
                  - img "قَمَر" [ref=e786]
                  - generic [ref=e798]: "#455 #1600 #916 #1600 #813"
                - generic [ref=e799]:
                  - generic [ref=e800]: نَجْم
                  - img "نَجْم" [ref=e801]
                  - generic [ref=e813]: "#912 #1573 #607 #1600 #407"
            - generic [ref=e814]:
              - heading "مراجع الفحص ويونيكود" [level=4] [ref=e815]
              - generic [ref=e816]:
                - heading "مراجع موثّقة" [level=4] [ref=e817]
                - list [ref=e818]:
                  - listitem [ref=e819]:
                    - link "Glyph" [ref=e820] [cursor=pointer]:
                      - /url: https://opentype.js.org/glyph-inspector.html
                    - generic "HEAD" [ref=e821]: متاح (200) · 2026-12-30
                  - listitem [ref=e822]:
                    - link "Features" [ref=e823] [cursor=pointer]:
                      - /url: https://learn.microsoft.com/en-us/typography/opentype/spec/featurelist
                    - generic "HEAD" [ref=e824]: متاح (200) · 2026-12-30
                  - listitem [ref=e825]:
                    - link "Unicode Arabic" [ref=e826] [cursor=pointer]:
                      - /url: https://www.unicode.org/Public/18.0.0/charts/nameslist/0600/
                    - generic "HEAD" [ref=e827]: متاح (200) · 2026-12-30
                  - listitem [ref=e828]:
                    - link "Unicode Punctuation" [ref=e829] [cursor=pointer]:
                      - /url: https://www.unicode.org/Public/18.0.0/charts/nameslist/2000/
                    - generic "HEAD" [ref=e830]: متاح (200) · 2026-12-30
```

# Test source

```ts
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
  186 |     await expect(page.locator('#proof-b')).toBeVisible();
  187 |     await expect(page.locator('#proof-a')).toBeHidden();
  188 |     const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  189 |     expect(overflow).toBe(false);
  190 |     await page.screenshot({ path: join(evidenceDir, 'mobile-375x812-lab.png'), fullPage: false });
  191 | 
  192 |     // Working proof stays visible while controls drawer is open
  193 |     await page.getByRole('button', { name: 'Controls' }).click();
  194 |     await expect(page.getByRole('dialog')).toBeVisible();
  195 |     await expect(page.locator('#proof-b')).toBeVisible();
  196 |     await page.screenshot({ path: join(evidenceDir, 'mobile-375x812-controls.png'), fullPage: false });
  197 |     await page.keyboard.press('Escape');
  198 |   } else {
  199 |     await expect(page.locator('.studio-active-script')).toHaveCount(1);
  200 |     await expect(page.locator('.studio-workspace')).toHaveAttribute('data-view', 'split');
  201 |     await page.screenshot({ path: join(evidenceDir, 'desktop-1280x720-lab.png'), fullPage: false });
  202 | 
  203 |     await page.getByRole('button', { name: 'Hide inspector' }).click();
  204 |     await expect(page.locator('.studio-workspace')).toHaveAttribute('data-inspector-collapsed', 'true');
  205 |     await expect(page.locator('aside.inspector')).toHaveCount(0);
  206 |     await page.getByRole('button', { name: 'Show inspector' }).click();
  207 |     await expect(page.locator('aside.inspector')).toBeVisible();
  208 |   }
  209 | });
  210 | 
  211 | test('9: lesson open and back focus handoff', async ({ page, isMobile }) => {
  212 |   test.skip(isMobile, 'Focus target inside rail is closed on mobile initial load');
  213 |   await page.goto('/en');
  214 |   const launch = page.locator('[data-launch="en-kern"]');
  215 |   await launch.click();
  216 |   await expect(page).toHaveURL(/\/lab$/);
  217 |   await expect(page.locator('#ctl-pairs [data-focus-target], #ctl-pairs input, #ctl-pairs button').first()).toBeFocused();
  218 |   await page.getByRole('button', { name: 'Back to resource' }).click();
  219 |   await expect(page).toHaveURL(/\/en$/);
  220 |   await expect(page.locator('[data-launch="en-kern"]')).toBeFocused();
  221 | });
  222 | 
  223 | test('10: tatweel preservation, live guides, PNG export (3 modes), failure after Undo, JSON round-trip', async ({ page, isMobile }) => {
  224 |   test.skip(isMobile, 'Desktop covers full studio export and round-trip');
  225 |   await page.goto('/lab');
  226 |   await expect(page.locator('#proof-b svg[data-ready="true"]')).toBeVisible({ timeout: 15_000 });
  227 | 
  228 |   // Tatweel preservation + reset
  229 |   await page.getByRole('button', { name: 'العربية', exact: true }).click();
  230 |   await page.getByRole('tab', { name: /تحرير|Edit/ }).click();
  231 |   const textInput = page.locator('#ctl-text');
  232 |   await textInput.fill('مـرحبا');
  233 |   const elongInput = page.locator('#ctl-elongation input[type="number"]');
  234 |   await elongInput.fill('2');
  235 |   await elongInput.press('Enter');
  236 |   await expect(textInput).not.toHaveValue('مـرحبا');
  237 |   await page.locator('#ctl-elongation .ctl-reset').first().click();
  238 |   await expect(textInput).toHaveValue('مـرحبا');
  239 | 
  240 |   // Guides test
  241 |   await page.locator('details.stage-tools summary').click();
> 242 |   await page.getByRole('button', { name: /خط الأساس|Baseline/ }).click();
      |                                                                  ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: /خط الأساس|Baseline/ }) resolved to 2 elements:
  243 |   const guideBefore = await page.locator('#proof-b svg [data-guide="baseline"]').first().getAttribute('d');
  244 |   await page.locator('#ctl-size input[type="number"]').fill('80');
  245 |   await page.locator('#ctl-size input[type="number"]').press('Enter');
  246 |   const guideAfter = await page.locator('#proof-b svg [data-guide="baseline"]').first().getAttribute('d');
  247 |   expect(guideAfter).not.toBe(guideBefore);
  248 | 
  249 |   // Marked failure survives Undo and shows changed value
  250 |   await page.getByRole('tab', { name: /المعالجات|Treatments/ }).click();
  251 |   await page.locator('[data-fx="wave"]').click();
  252 |   await page.locator('#ctl-amplitude input[type="number"]').fill('30');
  253 |   await page.locator('#ctl-amplitude input[type="number"]').press('Enter');
  254 |   await page.getByRole('button', { name: /تحديد أول خلل|Mark first failure/ }).click();
  255 |   await expect(page.locator('.stage-failure-bar')).toBeVisible();
  256 |   await page.getByRole('button', { name: /تراجع|Undo/ }).click();
  257 |   await expect(page.locator('.stage-failure-bar')).toBeVisible();
  258 | 
  259 |   // PNG export across Split, Single, Overlay
  260 |   await page.getByRole('tab', { name: /الحفظ والتصدير|Save & Export/ }).click();
  261 |   for (const viewBtn of ['Split', 'B', 'Overlay']) {
  262 |     if (viewBtn === 'Split') await page.getByRole('button', { name: 'Split', exact: true }).click();
  263 |     else if (viewBtn === 'B') await page.getByRole('button', { name: 'B', exact: true }).click();
  264 |     else await page.getByRole('button', { name: /Overlay|تراكب/ }).click();
  265 |     const dlPromise = page.waitForEvent('download');
  266 |     await page.getByRole('button', { name: /Export PNG|تصدير PNG/ }).click();
  267 |     const dl = await dlPromise;
  268 |     expect(dl.suggestedFilename()).toMatch(/\.png$/);
  269 |   }
  270 | });
  271 | 
```