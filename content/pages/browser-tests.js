window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["browser-tests"]={
  "title": "Browser Tests / Dusk",
  "kind": "Testing",
  "level": "Official Laravel 13",
  "summary": "Dusk/browser tests chạy trình duyệt thật để kiểm JavaScript, DOM, navigation và end-to-end integration mà HTTP tests không thấy.",
  "officialOutline": [
    "Introduction",
    "Installation",
    "ChromeDriver / Other Browsers",
    "Generating / Running Tests",
    "Database Reset / Environment",
    "Browser Basics",
    "Navigation / Window / Macros",
    "Auth / Cookies",
    "Interacting With Elements",
    "Selectors / Waits",
    "Assertions",
    "Pages / Components",
    "CI"
  ],
  "visuals": [
    {
      "title": "Browser Tests / Dusk — runtime mechanism",
      "nodes": [
        [
          "Test scenario",
          "Introduction"
        ],
        [
          "Application boot",
          "Installation"
        ],
        [
          "Framework boundary",
          "ChromeDriver / Other Browsers"
        ],
        [
          "Action / side effect",
          "Navigation / Window / Macros"
        ],
        [
          "Fake / persistence",
          "Pages / Components"
        ],
        [
          "Assertion",
          "CI"
        ]
      ]
    },
    {
      "title": "Browser Tests / Dusk — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "ChromeDriver / Other Browsers"
        ],
        [
          "Concept 03",
          "Database Reset / Environment"
        ],
        [
          "Concept 04",
          "Navigation / Window / Macros"
        ],
        [
          "Concept 05",
          "Interacting With Elements"
        ],
        [
          "Concept 06",
          "Assertions"
        ],
        [
          "Concept 07",
          "CI"
        ]
      ]
    },
    {
      "title": "Browser Tests / Dusk — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "Database Reset / Environment"
        ],
        [
          "Runtime state",
          "Browser Tests / Dusk"
        ],
        [
          "Advanced behavior",
          "Interacting With Elements"
        ],
        [
          "Failure boundary",
          "CI"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Browser Tests / Dusk — runtime mechanism",
    "nodes": [
      [
        "Test scenario",
        "Introduction"
      ],
      [
        "Application boot",
        "Installation"
      ],
      [
        "Framework boundary",
        "ChromeDriver / Other Browsers"
      ],
      [
        "Action / side effect",
        "Navigation / Window / Macros"
      ],
      [
        "Fake / persistence",
        "Pages / Components"
      ],
      [
        "Assertion",
        "CI"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Browser Tests / Dusk: Dusk/browser tests chạy trình duyệt thật để kiểm JavaScript, DOM, navigation và end-to-end integration mà HTTP tests không thấy. Memory: Mental model: test → browser driver → real app/browser → DOM assertions."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Browser Tests / Dusk mechanism: Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior; runtime: Dusk/browser tests chạy trình duyệt thật để kiểm JavaScript, DOM, navigation và end-to-end integration mà HTTP tests không thấy. Runtime checkpoints: Introduction → Installation…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Browser Tests / Dusk ownership: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được; seam: Dusk test shape: browse → Browser → visit → type → press → Log → assertPathIs. Browser test đắt/chậm nên dành cho…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Browser Tests / Dusk diagnostic: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing; failure: sleep cố định làm flaky; dùng condition-based waits và stable selectors."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Browser Tests / Dusk / Dusk test shape: Dusk test shape: browse → Browser → visit → type → press → Log → assertPathIs. Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Browser Tests / Dusk misconception: sleep cố định làm flaky; dùng condition-based waits và stable selectors; cost: Flaky timing, CSS selectors brittle, slow suite, shared browser state."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Browser Tests / Dusk interview: So sánh HTTP test và browser test về browser/JS/network/runtime surface; evidence: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Browser Tests / Dusk root cause: Browser Tests / Dusk: Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior. Root failure: sleep cố định làm flaky; dùng condition-based waits và stable selectors. Decision: Browser Tests / Dusk: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được. Integration decision: Dusk test shape: browse → Browser → visit → type → press → Log → assertPathIs."
    ]
  ],
  "codeSamples": [
    {
      "title": "Dusk test shape",
      "language": "php",
      "code": "$this->browse(function (Browser $browser) { $browser->visit('/login') ->type('email', 'user@example.com') ->press('Log in') ->assertPathIs('/dashboard'); });",
      "explanation": "Testing · Browser Tests / Dusk — Dusk test shape. $this, ->browse, $browser. Mechanism: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/dusk"
  ],
  "learningGoals": [
    "Browser Tests / Dusk: diễn giải mental model “Dusk/browser tests chạy trình duyệt thật để kiểm JavaScript, DOM, navigation và end-to-end integration mà HTTP tests không thấy.”.",
    "Browser Tests / Dusk: trace Introduction → Navigation / Window / Macros → CI; đánh dấu state/ownership handoff.",
    "Browser Tests / Dusk: debug bằng “Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing.”.",
    "Browser Tests / Dusk: phản biện “sleep cố định làm flaky; dùng condition-based waits và stable selectors.”."
  ],
  "checkpoints": [
    "Browser Tests / Dusk: Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior.",
    "Browser Tests / Dusk: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
    "Browser Tests / Dusk: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing.",
    "Browser Tests / Dusk: sleep cố định làm flaky; dùng condition-based waits và stable selectors."
  ],
  "readingPath": "Bắt đầu từ mental model của Browser Tests / Dusk; đi qua Introduction → Navigation / Window / Macros → CI; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong Testing · Browser Tests / Dusk: Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior; handoff kế tiếp là “Installation”.",
      "checkpoint": "Testing · Browser Tests / Dusk [chromedriver, browsers, journeys, viewport, waits, condition, basics] / “Introduction”: Boundary thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/dusk#introduction",
      "checkpointAnswer": "Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior. Liên hệ với toàn bài: browser action → UI/network → DOM assertion"
    },
    {
      "title": "Installation",
      "body": "Testing · Browser Tests / Dusk / “Installation”: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được; tiếp tục ở “ChromeDriver / Other Browsers” để xem responsibility đổi ra sao.",
      "checkpoint": "Testing · Browser Tests / Dusk [stability, journeys, viewport, duyet, wait, basics, sleep] / “Installation”: evidence nào kiểm chứng Trade-off?",
      "source": "https://laravel.com/docs/13.x/dusk#installation",
      "checkpointAnswer": "Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing. Riêng mục này, đối chiếu thêm: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được."
    },
    {
      "title": "ChromeDriver / Other Browsers",
      "body": "Heading “ChromeDriver / Other Browsers” của Testing · Browser Tests / Dusk: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing; mục sau là “Generating / Running Tests”.",
      "checkpoint": "Testing · Browser Tests / Dusk [elements, viewport, duyet, waits, javascript, sleep, full] / “ChromeDriver / Other Browsers”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/dusk#chromedriver-other-browsers",
      "checkpointAnswer": "Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được. Mental model áp dụng tại “ChromeDriver / Other Browsers”: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing."
    },
    {
      "title": "Generating / Running Tests",
      "body": "Testing · Browser Tests / Dusk — Generating / Running Tests: sleep cố định làm flaky; dùng condition-based waits và stable selectors; boundary tiếp theo nằm tại “Database Reset / Environment”.",
      "checkpoint": "Testing · Browser Tests / Dusk [selector, duyet, waits, wait, condition, full, selectors] / “Generating / Running Tests”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/dusk#generating-running-tests",
      "checkpointAnswer": "sleep cố định làm flaky; dùng condition-based waits và stable selectors. Vì vậy ở “Generating / Running Tests”, cần kiểm tra: sleep cố định làm flaky; dùng condition-based waits và stable selectors."
    },
    {
      "title": "Database Reset / Environment",
      "body": "“Database Reset / Environment” trong Testing · Browser Tests / Dusk: Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services; handoff kế tiếp là “Browser Basics”.",
      "checkpoint": "Testing · Browser Tests / Dusk [elements, viewport, duyet, waits, javascript, sleep, full] / “Database Reset / Environment”: Trade-off thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/dusk#database-reset-environment",
      "checkpointAnswer": "Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services. Liên hệ với toàn bài: browser action → UI/network → DOM assertion"
    },
    {
      "title": "Browser Basics",
      "body": "Testing · Browser Tests / Dusk / “Browser Basics”: Flaky timing, CSS selectors brittle, slow suite, shared browser state; tiếp tục ở “Navigation / Window / Macros” để xem responsibility đổi ra sao.",
      "checkpoint": "Testing · Browser Tests / Dusk [selector, duyet, waits, wait, condition, full, selectors] / “Browser Basics”: evidence nào kiểm chứng Test Double?",
      "source": "https://laravel.com/docs/13.x/dusk#browser-basics",
      "checkpointAnswer": "Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing. Riêng mục này, đối chiếu thêm: Flaky timing, CSS selectors brittle, slow suite, shared browser state."
    },
    {
      "title": "Navigation / Window / Macros",
      "body": "Heading “Navigation / Window / Macros” của Testing · Browser Tests / Dusk: browser action → UI/network → DOM assertion; mục sau là “Auth / Cookies”. Evidence cho Testing · Browser Tests / Dusk / Navigation / Window / Macros: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing.",
      "checkpoint": "Testing · Browser Tests / Dusk [based, waits, wait, javascript, basics, selectors, browsers] / “Navigation / Window / Macros”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/dusk#navigation-window-macros",
      "checkpointAnswer": "Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được. Mental model áp dụng tại “Navigation / Window / Macros”: browser action → UI/network → DOM assertion"
    },
    {
      "title": "Auth / Cookies",
      "body": "Testing · Browser Tests / Dusk — Auth / Cookies: Dusk/browser tests chạy trình duyệt thật để kiểm JavaScript, DOM, navigation và end-to-end integration mà HTTP tests không thấy; boundary tiếp theo nằm tại “Interacting With Elements”.",
      "checkpoint": "Testing · Browser Tests / Dusk [trinh, wait, javascript, condition, sleep, browsers, journeys] / “Auth / Cookies”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/dusk#auth-cookies",
      "checkpointAnswer": "sleep cố định làm flaky; dùng condition-based waits và stable selectors. Vì vậy ở “Auth / Cookies”, cần kiểm tra: Dusk/browser tests chạy trình duyệt thật để kiểm JavaScript, DOM, navigation và end-to-end integration mà HTTP tests không thấy."
    },
    {
      "title": "Interacting With Elements",
      "body": "“Interacting With Elements” trong Testing · Browser Tests / Dusk: Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior; handoff kế tiếp là “Selectors / Waits”.",
      "checkpoint": "Testing · Browser Tests / Dusk [based, waits, wait, javascript, basics, selectors, browsers] / “Interacting With Elements”: Test Double thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/dusk#interacting-with-elements",
      "checkpointAnswer": "Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior. Liên hệ với toàn bài: browser action → UI/network → DOM assertion"
    },
    {
      "title": "Selectors / Waits",
      "body": "Testing · Browser Tests / Dusk / “Selectors / Waits”: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được; tiếp tục ở “Assertions” để xem responsibility đổi ra sao.",
      "checkpoint": "Testing · Browser Tests / Dusk [trinh, wait, javascript, condition, sleep, browsers, journeys] / “Selectors / Waits”: evidence nào kiểm chứng Test Isolation?",
      "source": "https://laravel.com/docs/13.x/dusk#selectors-waits",
      "checkpointAnswer": "Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing. Riêng mục này, đối chiếu thêm: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được."
    },
    {
      "title": "Assertions",
      "body": "Heading “Assertions” của Testing · Browser Tests / Dusk: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing; mục sau là “Pages / Components”.",
      "checkpoint": "Testing · Browser Tests / Dusk [dusk, javascript, condition, basics, full, journeys, viewport] / “Assertions”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/dusk#assertions",
      "checkpointAnswer": "Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được. Mental model áp dụng tại “Assertions”: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing."
    },
    {
      "title": "Pages / Components",
      "body": "Testing · Browser Tests / Dusk — Pages / Components: sleep cố định làm flaky; dùng condition-based waits và stable selectors; boundary tiếp theo nằm tại “CI”. Evidence cho Testing · Browser Tests / Dusk / Pages / Components: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing.",
      "checkpoint": "Testing · Browser Tests / Dusk [automation, condition, basics, sleep, selectors, viewport, duyet] / “Pages / Components”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/dusk#pages-components",
      "checkpointAnswer": "sleep cố định làm flaky; dùng condition-based waits và stable selectors. Vì vậy ở “Pages / Components”, cần kiểm tra: sleep cố định làm flaky; dùng condition-based waits và stable selectors."
    },
    {
      "title": "CI",
      "body": "“CI” trong Testing · Browser Tests / Dusk: Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services; đây là checkpoint cuối của outline.",
      "checkpoint": "Testing · Browser Tests / Dusk [dusk, javascript, condition, basics, full, journeys, viewport] / “CI”: Test Isolation thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/dusk#ci",
      "checkpointAnswer": "Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services. Liên hệ với toàn bài: browser action → UI/network → DOM assertion"
    }
  ],
  "mastery": {
    "mechanism": "Browser testing/Dusk chạy real browser qua driver để verify JS, DOM, navigation và full-stack integration.",
    "usage": "Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services.",
    "pitfalls": "Flaky timing, CSS selectors brittle, slow suite, shared browser state.",
    "interview": "So sánh HTTP test và browser test về browser/JS/network/runtime surface.",
    "memory": "test → browser driver → real app/browser → DOM assertions"
  },
  "memoryAnchors": [
    "Mental model: test → browser driver → real app/browser → DOM assertions",
    "Dùng đúng: Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services.",
    "Cảnh báo: Flaky timing, CSS selectors brittle, slow suite, shared browser state.",
    "Browser Tests / Dusk: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "Testing · Browser Tests / Dusk · incident investigation",
      "scenario": "Incident Testing · Browser Tests / Dusk: sleep cố định làm flaky; dùng condition-based waits và stable selectors.",
      "symptoms": [
        "Testing · Browser Tests / Dusk: symptom cần đối chiếu với owner — Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
        "Testing · Browser Tests / Dusk: runtime evidence — Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior.",
        "Testing · Browser Tests / Dusk: failure hypothesis — sleep cố định làm flaky; dùng condition-based waits và stable selectors."
      ],
      "evidence": [
        "Testing · Browser Tests / Dusk: evidence ưu tiên — Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing.",
        "Testing · Browser Tests / Dusk: expected invariant — browser action → UI/network → DOM assertion",
        "Testing · Browser Tests / Dusk: usage contract liên quan — Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services."
      ],
      "tasks": [
        "Testing · Browser Tests / Dusk task owner: đối chiếu Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
        "Testing · Browser Tests / Dusk task timeline: trace Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior.",
        "Testing · Browser Tests / Dusk task reproduction: tái hiện sleep cố định làm flaky; dùng condition-based waits và stable selectors.",
        "Testing · Browser Tests / Dusk task regression: khóa evidence Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing."
      ],
      "rootCause": "Testing · Browser Tests / Dusk root-cause hypothesis: sleep cố định làm flaky; dùng condition-based waits và stable selectors. Evidence: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing.",
      "decision": "Correction nên phục hồi boundary của Testing · Browser Tests / Dusk: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
      "solution": [
        "Sửa đúng owner theo boundary: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
        "Giữ runtime contract được mô tả bởi: Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior.",
        "Thêm observability/regression dựa trên: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing."
      ],
      "verification": [
        "Testing · Browser Tests / Dusk verification trước sửa: chứng minh sleep cố định làm flaky; dùng condition-based waits và stable selectors.",
        "Testing · Browser Tests / Dusk verification boundary: assert Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
        "Testing · Browser Tests / Dusk verification sau sửa: quan sát Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing."
      ],
      "tradeoffs": [
        "Correctness: sleep cố định làm flaky; dùng condition-based waits và stable selectors.",
        "Boundary: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
        "Operational visibility: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing."
      ],
      "interview": "Testing · Browser Tests / Dusk incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Testing · Browser Tests / Dusk · design review",
      "scenario": "Design pressure Testing · Browser Tests / Dusk: Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services. Counter-signal: Flaky timing, CSS selectors brittle, slow suite, shared browser state.",
      "symptoms": [
        "Testing · Browser Tests / Dusk: change pressure chạm vào usage contract — Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services.",
        "Testing · Browser Tests / Dusk: complexity warning — Flaky timing, CSS selectors brittle, slow suite, shared browser state.",
        "Testing · Browser Tests / Dusk: invariant cần bảo toàn — browser action → UI/network → DOM assertion"
      ],
      "evidence": [
        "Testing · Browser Tests / Dusk: cơ chế hiện tại — Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior.",
        "Testing · Browser Tests / Dusk: ownership hiện tại — Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
        "Testing · Browser Tests / Dusk: design evidence — Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing."
      ],
      "tasks": [
        "Testing · Browser Tests / Dusk design task volatility: kiểm tra Flaky timing, CSS selectors brittle, slow suite, shared browser state.",
        "Testing · Browser Tests / Dusk design task direction: giữ Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
        "Testing · Browser Tests / Dusk design task alternative: so sánh với Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services.",
        "Testing · Browser Tests / Dusk design task revisit: theo dõi Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing."
      ],
      "rootCause": "Testing · Browser Tests / Dusk design diagnosis: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được. Failure pressure: Flaky timing, CSS selectors brittle, slow suite, shared browser state.",
      "decision": "Decision rule: Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services. Counter-signal cần cân nhắc: Flaky timing, CSS selectors brittle, slow suite, shared browser state.",
      "solution": [
        "Giữ invariant browser action → UI/network → DOM assertion khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
        "Không che mất evidence vận hành: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing."
      ],
      "verification": [
        "Testing · Browser Tests / Dusk design verification contract: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
        "Testing · Browser Tests / Dusk design verification integration: Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior.",
        "Testing · Browser Tests / Dusk design verification regression: sleep cố định làm flaky; dùng condition-based waits và stable selectors."
      ],
      "tradeoffs": [
        "Simplicity: Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services.",
        "Indirection/coupling: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
        "Failure/maintenance cost: Flaky timing, CSS selectors brittle, slow suite, shared browser state."
      ],
      "interview": "Testing · Browser Tests / Dusk design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior.",
    "Ownership — Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
    "Failure — sleep cố định làm flaky; dùng condition-based waits và stable selectors.",
    "Evidence — Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing.",
    "Usage decision — Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services.",
    "Memory cue — browser action → UI/network → DOM assertion"
  ],
  "glossaryFocus": [
    "Lifecycle",
    "Runtime",
    "Boundary",
    "Invariant",
    "Side Effect",
    "Failure Mode",
    "Trade-off",
    "Observability",
    "Regression Test",
    "Idempotency",
    "Test Double",
    "Fixture",
    "Flaky Test",
    "Contract Test",
    "Test Isolation",
    "Mock",
    "Spy",
    "Fake"
  ],
  "deepDive": {
    "mechanism": "Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior.",
    "boundary": "Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
    "diagnostic": "Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing.",
    "misconception": "sleep cố định làm flaky; dùng condition-based waits và stable selectors.",
    "memory": "browser action → UI/network → DOM assertion"
  },
  "advancedStudy": {
    "mechanismChain": "Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior.",
    "runtimeTrace": "Dusk/browser tests chạy trình duyệt thật để kiểm JavaScript, DOM, navigation và end-to-end integration mà HTTP tests không thấy. Runtime lens: browser action → UI/network → DOM assertion",
    "ownership": "Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
    "diagnosticPlaybook": "Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing.",
    "misconception": "sleep cố định làm flaky; dùng condition-based waits và stable selectors.",
    "apiBoundary": "Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services. Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
    "failureContract": "Flaky timing, CSS selectors brittle, slow suite, shared browser state. sleep cố định làm flaky; dùng condition-based waits và stable selectors.",
    "productionQA": [
      {
        "question": "Testing · Browser Tests / Dusk [chromedriver, browsers, journeys, viewport, waits, condition, basics] — Incident Browser Tests / Dusk: evidence đầu tiên cho Boundary là gì?",
        "answer": "Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing. Failure contract: sleep cố định làm flaky; dùng condition-based waits và stable selectors."
      },
      {
        "question": "Testing · Browser Tests / Dusk [selectors, elements, selector, based, dusk, isolate, pages]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Dusk/browser tests chạy trình duyệt thật để kiểm JavaScript, DOM, navigation và end-to-end integration mà HTTP tests không thấy. Owner/boundary: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được. Evidence: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing."
      },
      {
        "question": "Testing · Browser Tests / Dusk [stability, journeys, viewport, duyet, wait, basics, sleep]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "sleep cố định làm flaky; dùng condition-based waits và stable selectors. Boundary cần assert: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được."
      },
      {
        "question": "Testing · Browser Tests / Dusk [browsers, selector, based, trinh, automation, pages, suite]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services. Reconsider khi: Flaky timing, CSS selectors brittle, slow suite, shared browser state."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "Testing · Browser Tests / Dusk [trinh, wait, javascript, condition, sleep, browsers, journeys] — Cơ chế runtime của Browser Tests / Dusk xử lý Lifecycle ra sao?",
      "expectedAnswer": "Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior. Memory cue: browser action → UI/network → DOM assertion",
      "seniorSignal": "Testing · Browser Tests / Dusk · senior 1: Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior.",
      "followUp": "Testing · Browser Tests / Dusk · follow-up 1: nếu “sleep cố định làm flaky; dùng condition-based waits và stable selectors,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Browser Tests / Dusk [waits, automation, navigation, isolate, suite, elements, selector] — Boundary của Browser Tests / Dusk giữ Runtime ở đâu?",
      "expectedAnswer": "Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
      "seniorSignal": "Testing · Browser Tests / Dusk · senior 2: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
      "followUp": "Testing · Browser Tests / Dusk · follow-up 2: nếu “Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Browser Tests / Dusk [dusk, javascript, condition, basics, full, journeys, viewport] — Debug Browser Tests / Dusk: với Boundary, kiểm state hay config trước?",
      "expectedAnswer": "Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing.",
      "seniorSignal": "Testing · Browser Tests / Dusk · senior 3: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing.",
      "followUp": "Testing · Browser Tests / Dusk · follow-up 3: nếu “Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Browser Tests / Dusk [wait, navigation, isolate, pages, chromedriver, selector, based] — Browser Tests / Dusk: failure boundary nào cần regression test?",
      "expectedAnswer": "sleep cố định làm flaky; dùng condition-based waits và stable selectors. Mechanism liên quan: Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior.",
      "seniorSignal": "Testing · Browser Tests / Dusk · senior 4: sleep cố định làm flaky; dùng condition-based waits và stable selectors.",
      "followUp": "Testing · Browser Tests / Dusk · follow-up 4: nếu “Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Browser Tests / Dusk [automation, condition, basics, sleep, selectors, viewport, duyet] — Testing · Browser Tests / Dusk: sample “Dusk test shape” dùng $this, ->browse, $browser; boundary Idempotency ở đâu?",
      "expectedAnswer": "Testing · Browser Tests / Dusk — Dusk test shape. $this, ->browse, $browser. Mechanism: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
      "seniorSignal": "Testing · Browser Tests / Dusk · senior 5: Testing · Browser Tests / Dusk — Dusk test shape. $this, ->browse, $browser. Mechanism: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
      "followUp": "Testing · Browser Tests / Dusk · follow-up 5: nếu “Flaky timing, CSS selectors brittle, slow suite, shared browser state,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Browser Tests / Dusk [javascript, isolate, pages, suite, stability, based, trinh] — Testing · Browser Tests / Dusk: state nào đổi quanh Observability?",
      "expectedAnswer": "Dusk/browser tests chạy trình duyệt thật để kiểm JavaScript, DOM, navigation và end-to-end integration mà HTTP tests không thấy. Owner: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
      "seniorSignal": "Testing · Browser Tests / Dusk · senior 6: Dusk/browser tests chạy trình duyệt thật để kiểm JavaScript, DOM, navigation và end-to-end integration mà HTTP tests không thấy.",
      "followUp": "Testing · Browser Tests / Dusk · follow-up 6: nếu “browser action → UI/network → DOM assertion” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Browser Tests / Dusk [navigation, basics, sleep, full, browsers, duyet, waits] — Testing · Browser Tests / Dusk: direct API cho Invariant hay abstraction cho Trade-off?",
      "expectedAnswer": "Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services. Cost/failure: Flaky timing, CSS selectors brittle, slow suite, shared browser state.",
      "seniorSignal": "Testing · Browser Tests / Dusk · senior 7: Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services.",
      "followUp": "Testing · Browser Tests / Dusk · follow-up 7: nếu “Flaky timing, CSS selectors brittle, slow suite, shared browser state,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Browser Tests / Dusk [condition, pages, suite, chromedriver, elements, trinh, dusk] — Testing · Browser Tests / Dusk: hypothesis cho incident Test Double là gì?",
      "expectedAnswer": "Failure: sleep cố định làm flaky; dùng condition-based waits và stable selectors. Evidence: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing.",
      "seniorSignal": "Testing · Browser Tests / Dusk · senior 8: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing.",
      "followUp": "Testing · Browser Tests / Dusk · follow-up 8: nếu “Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Browser Tests / Dusk [isolate, sleep, full, selectors, journeys, waits, wait] — Testing · Browser Tests / Dusk: Regression Test đổi trong Testing · Browser Tests / Dusk, invariant Side Effect nào phải giữ?",
      "expectedAnswer": "Invariant: browser action → UI/network → DOM assertion Boundary: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
      "seniorSignal": "Testing · Browser Tests / Dusk · senior 9: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được.",
      "followUp": "Testing · Browser Tests / Dusk · follow-up 9: nếu “Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Browser Tests / Dusk [basics, suite, chromedriver, stability, selector, dusk, automation] — Giải thích Testing · Browser Tests / Dusk trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior. Failure: sleep cố định làm flaky; dùng condition-based waits và stable selectors. Evidence: Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing.",
      "seniorSignal": "Testing · Browser Tests / Dusk · senior 10: browser action → UI/network → DOM assertion",
      "followUp": "Testing · Browser Tests / Dusk · follow-up 10: nếu “Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "Testing · Browser Tests / Dusk [pages, full, selectors, browsers, viewport, wait, javascript]: cơ chế cốt lõi là gì?",
        "answer": "Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior."
      },
      {
        "question": "Testing · Browser Tests / Dusk [sleep, chromedriver, stability, elements, based, automation, navigation]: owner quan trọng nhất là ai?",
        "answer": "Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được."
      },
      {
        "question": "Testing · Browser Tests / Dusk [suite, selectors, browsers, journeys, duyet, javascript, condition]: failure nào cần nhớ?",
        "answer": "sleep cố định làm flaky; dùng condition-based waits và stable selectors."
      }
    ],
    "explain": [
      {
        "question": "Testing · Browser Tests / Dusk [full, stability, elements, selector, trinh, navigation, isolate]: trace runtime theo mental model nào?",
        "answer": "Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior. Memory cue: browser action → UI/network → DOM assertion"
      },
      {
        "question": "Testing · Browser Tests / Dusk [chromedriver, browsers, journeys, viewport, waits, condition, basics]: vì sao ownership đặt như vậy?",
        "answer": "Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được."
      },
      {
        "question": "Testing · Browser Tests / Dusk [selectors, elements, selector, based, dusk, isolate, pages]: vì sao debug bắt đầu từ evidence?",
        "answer": "Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing."
      }
    ],
    "apply": [
      {
        "question": "Testing · Browser Tests / Dusk [stability, journeys, viewport, duyet, wait, basics, sleep]: bước điều tra incident đầu tiên?",
        "answer": "Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing. Failure cần xác nhận: sleep cố định làm flaky; dùng condition-based waits và stable selectors."
      },
      {
        "question": "Testing · Browser Tests / Dusk [browsers, selector, based, trinh, automation, pages, suite]: pressure nào biện minh abstraction?",
        "answer": "Chỉ dành cho critical user journeys; stable selectors/data setup; isolate external services. Reconsider khi: Flaky timing, CSS selectors brittle, slow suite, shared browser state."
      },
      {
        "question": "Testing · Browser Tests / Dusk [elements, viewport, duyet, waits, javascript, sleep, full]: regression test sau fix khóa gì?",
        "answer": "Boundary: Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được. Failure: sleep cố định làm flaky; dùng condition-based waits và stable selectors."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Testing · Browser Tests / Dusk [journeys, based, trinh, dusk, navigation, suite, chromedriver]: causal mechanism cần nhớ?",
      "answer": "Browser/Dusk tests chạy real browser automation để kiểm JS, DOM, navigation và end-to-end user behavior. Memory cue: browser action → UI/network → DOM assertion"
    },
    {
      "question": "Testing · Browser Tests / Dusk [selector, duyet, waits, wait, condition, full, selectors]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Debug selector stability, wait conditions, browser console/network, viewport, test data and race/timing."
    },
    {
      "question": "Testing · Browser Tests / Dusk [viewport, trinh, dusk, automation, isolate, chromedriver, stability]: boundary nào tách framework và application?",
      "answer": "Browser test đắt/chậm nên dành cho journeys mà server-side feature tests không chứng minh được."
    }
  ],
  "interviewQuestions": [
    "Browser Tests / Dusk: mechanism nào quyết định behavior này?",
    "Browser Tests / Dusk: owner nào giữ state hoặc decision?",
    "Browser Tests / Dusk: failure nào cần tái hiện trước?",
    "Browser Tests / Dusk: trace nào bắt đầu tại API seam?",
    "Browser Tests / Dusk: evidence nào bác bỏ hypothesis đầu tiên?",
    "Browser Tests / Dusk: application code có thể xuyên boundary ở đâu?",
    "Browser Tests / Dusk: regression nào khóa failure quan trọng nhất?",
    "Browser Tests / Dusk: khi nào direct framework use tốt hơn abstraction?",
    "Browser Tests / Dusk: production signal nào khiến bạn đổi decision?",
    "Browser Tests / Dusk: dạy concept này bằng một memory cue?"
  ]
};
