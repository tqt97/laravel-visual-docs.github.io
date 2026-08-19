window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["database-testing"]={
  "title": "Database Testing",
  "kind": "Testing",
  "level": "Official Laravel 13",
  "summary": "Database testing helpers reset/refresh state, build fixtures bằng factory và assert persisted records/soft deletes.",
  "officialOutline": [
    "Introduction",
    "Resetting Database",
    "Model Factories",
    "Running Seeders",
    "Database Assertions"
  ],
  "visuals": [
    {
      "title": "Database Testing — runtime mechanism",
      "nodes": [
        [
          "Test scenario",
          "Introduction"
        ],
        [
          "Application boot",
          "Resetting Database"
        ],
        [
          "Framework boundary",
          "Model Factories"
        ],
        [
          "Action / side effect",
          "Running Seeders"
        ],
        [
          "Fake / persistence",
          "Database Assertions"
        ],
        [
          "Assertion",
          "Database Testing"
        ]
      ]
    },
    {
      "title": "Database Testing — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "Resetting Database"
        ],
        [
          "Concept 03",
          "Model Factories"
        ],
        [
          "Concept 04",
          "Running Seeders"
        ],
        [
          "Concept 05",
          "Database Assertions"
        ]
      ]
    },
    {
      "title": "Database Testing — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "Resetting Database"
        ],
        [
          "Runtime state",
          "Database Testing"
        ],
        [
          "Advanced behavior",
          "Running Seeders"
        ],
        [
          "Failure boundary",
          "Database Assertions"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Database Testing — runtime mechanism",
    "nodes": [
      [
        "Test scenario",
        "Introduction"
      ],
      [
        "Application boot",
        "Resetting Database"
      ],
      [
        "Framework boundary",
        "Model Factories"
      ],
      [
        "Action / side effect",
        "Running Seeders"
      ],
      [
        "Fake / persistence",
        "Database Assertions"
      ],
      [
        "Assertion",
        "Database Testing"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Database Testing: Database testing helpers reset/refresh state, build fixtures bằng factory và assert persisted records/soft deletes. Memory: Mental model: test setup → migrations/transaction → action → DB assertions → rollback/reset."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Database Testing mechanism: Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state; runtime: Database testing helpers reset/refresh state, build fixtures bằng factory và assert persisted records/soft deletes. Runtime checkpoints: Introduction → Resetting Database → Model Factories →…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Database Testing ownership: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước; seam: Refresh DB + assertion: RefreshDatabase → assertDatabaseHas. DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Database Testing diagnostic: Debug transaction boundaries, migration state, connections, factories, events and parallel test databases; failure: RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Database Testing / Refresh DB + assertion: Refresh DB + assertion: RefreshDatabase → assertDatabaseHas. DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Database Testing misconception: RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau; cost: Test order dependency, production data assumptions, SQLite khác production engine."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Database Testing interview: Khi nào SQLite test DB che lỗi PostgreSQL/MySQL semantics; evidence: Debug transaction boundaries, migration state, connections, factories, events and parallel test databases."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Database Testing root cause: Database Testing: Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state. Root failure: RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau. Decision: Database Testing: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước. Integration decision: Refresh DB + assertion: RefreshDatabase → assertDatabaseHas."
    ]
  ],
  "codeSamples": [
    {
      "title": "Refresh DB + assertion",
      "language": "php",
      "code": "use RefreshDatabase; $this->assertDatabaseHas('orders', [ 'id' => $order->id, 'status' => 'paid', ]);",
      "explanation": "Testing · Database Testing — Refresh DB + assertion. $this, ->assertDatabaseHas, $order. Mechanism: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/database-testing"
  ],
  "learningGoals": [
    "Database Testing: diễn giải mental model “Database testing helpers reset/refresh state, build fixtures bằng factory và assert persisted records/soft deletes.”.",
    "Database Testing: trace Introduction → Model Factories → Database Assertions; đánh dấu state/ownership handoff.",
    "Database Testing: debug bằng “Debug transaction boundaries, migration state, connections, factories, events and parallel test databases.”.",
    "Database Testing: phản biện “RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau.”."
  ],
  "checkpoints": [
    "Database Testing: Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state.",
    "Database Testing: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
    "Database Testing: Debug transaction boundaries, migration state, connections, factories, events and parallel test databases.",
    "Database Testing: RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau."
  ],
  "readingPath": "Bắt đầu từ mental model của Database Testing; đi qua Introduction → Model Factories → Database Assertions; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong Testing · Database Testing: Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state; handoff kế tiếp là “Resetting Database”.",
      "checkpoint": "Testing · Database Testing [assertdatabasehas, refresh, mysql, postgresql, parallel, suite, migrations] / “Introduction”: state thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/database-testing#introduction",
      "checkpointAnswer": "Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state. Liên hệ với toàn bài: fixture → DB operation → state assertion"
    },
    {
      "title": "Resetting Database",
      "body": "Testing · Database Testing / “Resetting Database”: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước; tiếp tục ở “Model Factories” để xem responsibility đổi ra sao.",
      "checkpoint": "Testing · Database Testing [fixtures, mysql, postgresql, migration, deletes, migrations, states] / “Resetting Database”: evidence nào kiểm chứng lifecycle?",
      "source": "https://laravel.com/docs/13.x/database-testing#resetting-database",
      "checkpointAnswer": "Debug transaction boundaries, migration state, connections, factories, events and parallel test databases. Riêng mục này, đối chiếu thêm: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước."
    },
    {
      "title": "Model Factories",
      "body": "Heading “Model Factories” của Testing · Database Testing: Debug transaction boundaries, migration state, connections, factories, events and parallel test databases; mục sau là “Running Seeders”.",
      "checkpoint": "Testing · Database Testing [sqlite, postgresql, migration, parallel, seeders, states, seed] / “Model Factories”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/database-testing#model-factories",
      "checkpointAnswer": "DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước. Mental model áp dụng tại “Model Factories”: Debug transaction boundaries, migration state, connections, factories, events and parallel test databases."
    },
    {
      "title": "Running Seeders",
      "body": "Testing · Database Testing — Running Seeders: RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau; boundary tiếp theo nằm tại “Database Assertions”.",
      "checkpoint": "Testing · Database Testing [refreshdatabase, migration, parallel, deletes, suite, seed, persisted] / “Running Seeders”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/database-testing#running-seeders",
      "checkpointAnswer": "RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau. Vì vậy ở “Running Seeders”, cần kiểm tra: RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau."
    },
    {
      "title": "Database Assertions",
      "body": "“Database Assertions” trong Testing · Database Testing: RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count; đây là checkpoint cuối của outline.",
      "checkpoint": "Testing · Database Testing [sqlite, postgresql, migration, parallel, seeders, states, seed] / “Database Assertions”: lifecycle thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/database-testing#database-assertions",
      "checkpointAnswer": "RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count. Liên hệ với toàn bài: fixture → DB operation → state assertion"
    }
  ],
  "mastery": {
    "mechanism": "Database testing helpers tạo/refresh DB state, factories, assertions và seed support để verify persistence behavior.",
    "usage": "RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count.",
    "pitfalls": "Test order dependency, production data assumptions, SQLite khác production engine.",
    "interview": "Khi nào SQLite test DB che lỗi PostgreSQL/MySQL semantics?",
    "memory": "test setup → migrations/transaction → action → DB assertions → rollback/reset"
  },
  "memoryAnchors": [
    "Mental model: test setup → migrations/transaction → action → DB assertions → rollback/reset",
    "Dùng đúng: RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count.",
    "Cảnh báo: Test order dependency, production data assumptions, SQLite khác production engine.",
    "Database Testing: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "Testing · Database Testing · incident investigation",
      "scenario": "Incident Testing · Database Testing: RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau.",
      "symptoms": [
        "Testing · Database Testing: symptom cần đối chiếu với owner — DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
        "Testing · Database Testing: runtime evidence — Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state.",
        "Testing · Database Testing: failure hypothesis — RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau."
      ],
      "evidence": [
        "Testing · Database Testing: evidence ưu tiên — Debug transaction boundaries, migration state, connections, factories, events and parallel test databases.",
        "Testing · Database Testing: expected invariant — fixture → DB operation → state assertion",
        "Testing · Database Testing: usage contract liên quan — RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count."
      ],
      "tasks": [
        "Testing · Database Testing task owner: đối chiếu DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
        "Testing · Database Testing task timeline: trace Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state.",
        "Testing · Database Testing task reproduction: tái hiện RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau.",
        "Testing · Database Testing task regression: khóa evidence Debug transaction boundaries, migration state, connections, factories, events and parallel test databases."
      ],
      "rootCause": "Testing · Database Testing root-cause hypothesis: RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau. Evidence: Debug transaction boundaries, migration state, connections, factories, events and parallel test databases.",
      "decision": "Correction nên phục hồi boundary của Testing · Database Testing: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
      "solution": [
        "Sửa đúng owner theo boundary: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
        "Giữ runtime contract được mô tả bởi: Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state.",
        "Thêm observability/regression dựa trên: Debug transaction boundaries, migration state, connections, factories, events and parallel test databases."
      ],
      "verification": [
        "Testing · Database Testing verification trước sửa: chứng minh RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau.",
        "Testing · Database Testing verification boundary: assert DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
        "Testing · Database Testing verification sau sửa: quan sát Debug transaction boundaries, migration state, connections, factories, events and parallel test databases."
      ],
      "tradeoffs": [
        "Correctness: RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau.",
        "Boundary: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
        "Operational visibility: Debug transaction boundaries, migration state, connections, factories, events and parallel test databases."
      ],
      "interview": "Testing · Database Testing incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Testing · Database Testing · design review",
      "scenario": "Design pressure Testing · Database Testing: RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count. Counter-signal: Test order dependency, production data assumptions, SQLite khác production engine.",
      "symptoms": [
        "Testing · Database Testing: change pressure chạm vào usage contract — RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count.",
        "Testing · Database Testing: complexity warning — Test order dependency, production data assumptions, SQLite khác production engine.",
        "Testing · Database Testing: invariant cần bảo toàn — fixture → DB operation → state assertion"
      ],
      "evidence": [
        "Testing · Database Testing: cơ chế hiện tại — Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state.",
        "Testing · Database Testing: ownership hiện tại — DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
        "Testing · Database Testing: design evidence — Debug transaction boundaries, migration state, connections, factories, events and parallel test databases."
      ],
      "tasks": [
        "Testing · Database Testing design task volatility: kiểm tra Test order dependency, production data assumptions, SQLite khác production engine.",
        "Testing · Database Testing design task direction: giữ DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
        "Testing · Database Testing design task alternative: so sánh với RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count.",
        "Testing · Database Testing design task revisit: theo dõi Debug transaction boundaries, migration state, connections, factories, events and parallel test databases."
      ],
      "rootCause": "Testing · Database Testing design diagnosis: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước. Failure pressure: Test order dependency, production data assumptions, SQLite khác production engine.",
      "decision": "Decision rule: RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count. Counter-signal cần cân nhắc: Test order dependency, production data assumptions, SQLite khác production engine.",
      "solution": [
        "Giữ invariant fixture → DB operation → state assertion khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
        "Không che mất evidence vận hành: Debug transaction boundaries, migration state, connections, factories, events and parallel test databases."
      ],
      "verification": [
        "Testing · Database Testing design verification contract: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
        "Testing · Database Testing design verification integration: Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state.",
        "Testing · Database Testing design verification regression: RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau."
      ],
      "tradeoffs": [
        "Simplicity: RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count.",
        "Indirection/coupling: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
        "Failure/maintenance cost: Test order dependency, production data assumptions, SQLite khác production engine."
      ],
      "interview": "Testing · Database Testing design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state.",
    "Ownership — DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
    "Failure — RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau.",
    "Evidence — Debug transaction boundaries, migration state, connections, factories, events and parallel test databases.",
    "Usage decision — RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count.",
    "Memory cue — fixture → DB operation → state assertion"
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
    "mechanism": "Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state.",
    "boundary": "DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
    "diagnostic": "Debug transaction boundaries, migration state, connections, factories, events and parallel test databases.",
    "misconception": "RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau.",
    "memory": "fixture → DB operation → state assertion"
  },
  "advancedStudy": {
    "mechanismChain": "Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state.",
    "runtimeTrace": "Database testing helpers reset/refresh state, build fixtures bằng factory và assert persisted records/soft deletes. Runtime lens: fixture → DB operation → state assertion",
    "ownership": "DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
    "diagnosticPlaybook": "Debug transaction boundaries, migration state, connections, factories, events and parallel test databases.",
    "misconception": "RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau.",
    "apiBoundary": "RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count. DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
    "failureContract": "Test order dependency, production data assumptions, SQLite khác production engine. RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau.",
    "productionQA": [
      {
        "question": "Testing · Database Testing [assertdatabasehas, refresh, mysql, postgresql, parallel, suite, migrations] — Incident Database Testing: evidence đầu tiên cho Boundary là gì?",
        "answer": "Debug transaction boundaries, migration state, connections, factories, events and parallel test databases. Failure contract: RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau."
      },
      {
        "question": "Testing · Database Testing [persisted, sqlite, refreshdatabase, databases, rollback, soft, factories]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Database testing helpers reset/refresh state, build fixtures bằng factory và assert persisted records/soft deletes. Owner/boundary: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước. Evidence: Debug transaction boundaries, migration state, connections, factories, events and parallel test databases."
      },
      {
        "question": "Testing · Database Testing [fixtures, mysql, postgresql, migration, deletes, migrations, states]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau. Boundary cần assert: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước."
      },
      {
        "question": "Testing · Database Testing [refresh, refreshdatabase, databases, resetting, records, factories, setup]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count. Reconsider khi: Test order dependency, production data assumptions, SQLite khác production engine."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "Testing · Database Testing [resetting, deletes, seeders, suite, states, refresh, mysql] — Cơ chế runtime của Database Testing xử lý Lifecycle ra sao?",
      "expectedAnswer": "Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state. Memory cue: fixture → DB operation → state assertion",
      "seniorSignal": "Testing · Database Testing · senior 1: Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state.",
      "followUp": "Testing · Database Testing · follow-up 1: nếu “RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Database Testing [parallel, records, giong, soft, setup, sqlite, refreshdatabase] — Boundary của Database Testing giữ Runtime ở đâu?",
      "expectedAnswer": "DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
      "seniorSignal": "Testing · Database Testing · senior 2: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
      "followUp": "Testing · Database Testing · follow-up 2: nếu “Debug transaction boundaries, migration state, connections, factories, events and parallel test databases,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Database Testing [rollback, seeders, suite, migrations, seed, mysql, postgresql] — Debug Database Testing: với Boundary, kiểm state hay config trước?",
      "expectedAnswer": "Debug transaction boundaries, migration state, connections, factories, events and parallel test databases.",
      "seniorSignal": "Testing · Database Testing · senior 3: Debug transaction boundaries, migration state, connections, factories, events and parallel test databases.",
      "followUp": "Testing · Database Testing · follow-up 3: nếu “DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Database Testing [deletes, giong, soft, factories, assertdatabasehas, refreshdatabase, databases] — Database Testing: failure boundary nào cần regression test?",
      "expectedAnswer": "RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau. Mechanism liên quan: Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state.",
      "seniorSignal": "Testing · Database Testing · senior 4: RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau.",
      "followUp": "Testing · Database Testing · follow-up 4: nếu “Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Database Testing [records, suite, migrations, states, persisted, postgresql, migration] — Testing · Database Testing: sample “Refresh DB + assertion” dùng $this, ->assertDatabaseHas, $order; boundary Runtime ở đâu?",
      "expectedAnswer": "Testing · Database Testing — Refresh DB + assertion. $this, ->assertDatabaseHas, $order. Mechanism: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
      "seniorSignal": "Testing · Database Testing · senior 5: Testing · Database Testing — Refresh DB + assertion. $this, ->assertDatabaseHas, $order. Mechanism: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
      "followUp": "Testing · Database Testing · follow-up 5: nếu “Test order dependency, production data assumptions, SQLite khác production engine,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Database Testing [seeders, soft, factories, setup, fixtures, databases, resetting] — Testing · Database Testing: state nào đổi quanh integration?",
      "expectedAnswer": "Database testing helpers reset/refresh state, build fixtures bằng factory và assert persisted records/soft deletes. Owner: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
      "seniorSignal": "Testing · Database Testing · senior 6: Database testing helpers reset/refresh state, build fixtures bằng factory và assert persisted records/soft deletes.",
      "followUp": "Testing · Database Testing · follow-up 6: nếu “fixture → DB operation → state assertion” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Database Testing [giong, migrations, states, seed, refresh, migration, parallel] — Testing · Database Testing: direct API cho failure mode hay abstraction cho lifecycle?",
      "expectedAnswer": "RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count. Cost/failure: Test order dependency, production data assumptions, SQLite khác production engine.",
      "seniorSignal": "Testing · Database Testing · senior 7: RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count.",
      "followUp": "Testing · Database Testing · follow-up 7: nếu “Test order dependency, production data assumptions, SQLite khác production engine,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Database Testing [suite, factories, setup, assertdatabasehas, sqlite, resetting, rollback] — Testing · Database Testing: hypothesis cho incident Boundary là gì?",
      "expectedAnswer": "Failure: RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau. Evidence: Debug transaction boundaries, migration state, connections, factories, events and parallel test databases.",
      "seniorSignal": "Testing · Database Testing · senior 8: Debug transaction boundaries, migration state, connections, factories, events and parallel test databases.",
      "followUp": "Testing · Database Testing · follow-up 8: nếu “DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Database Testing [soft, states, seed, persisted, mysql, parallel, deletes] — Testing · Database Testing: Lifecycle đổi trong Testing · Database Testing, invariant evidence nào phải giữ?",
      "expectedAnswer": "Invariant: fixture → DB operation → state assertion Boundary: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
      "seniorSignal": "Testing · Database Testing · senior 9: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước.",
      "followUp": "Testing · Database Testing · follow-up 9: nếu “RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Database Testing [migrations, setup, assertdatabasehas, fixtures, refreshdatabase, rollback, records] — Giải thích Testing · Database Testing trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state. Failure: RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau. Evidence: Debug transaction boundaries, migration state, connections, factories, events and parallel test databases.",
      "seniorSignal": "Testing · Database Testing · senior 10: fixture → DB operation → state assertion",
      "followUp": "Testing · Database Testing · follow-up 10: nếu “Debug transaction boundaries, migration state, connections, factories, events and parallel test databases,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "Testing · Database Testing [factories, seed, persisted, refresh, postgresql, deletes, seeders]: cơ chế cốt lõi là gì?",
        "answer": "Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state."
      },
      {
        "question": "Testing · Database Testing [states, assertdatabasehas, fixtures, sqlite, databases, records, giong]: owner quan trọng nhất là ai?",
        "answer": "DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước."
      },
      {
        "question": "Testing · Database Testing [setup, persisted, refresh, mysql, migration, seeders, suite]: failure nào cần nhớ?",
        "answer": "RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau."
      }
    ],
    "explain": [
      {
        "question": "Testing · Database Testing [seed, fixtures, sqlite, refreshdatabase, resetting, giong, soft]: trace runtime theo mental model nào?",
        "answer": "Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state. Memory cue: fixture → DB operation → state assertion"
      },
      {
        "question": "Testing · Database Testing [assertdatabasehas, refresh, mysql, postgresql, parallel, suite, migrations]: vì sao ownership đặt như vậy?",
        "answer": "DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước."
      },
      {
        "question": "Testing · Database Testing [persisted, sqlite, refreshdatabase, databases, rollback, soft, factories]: vì sao debug bắt đầu từ evidence?",
        "answer": "Debug transaction boundaries, migration state, connections, factories, events and parallel test databases."
      }
    ],
    "apply": [
      {
        "question": "Testing · Database Testing [fixtures, mysql, postgresql, migration, deletes, migrations, states]: bước điều tra incident đầu tiên?",
        "answer": "Debug transaction boundaries, migration state, connections, factories, events and parallel test databases. Failure cần xác nhận: RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau."
      },
      {
        "question": "Testing · Database Testing [refresh, refreshdatabase, databases, resetting, records, factories, setup]: pressure nào biện minh abstraction?",
        "answer": "RefreshDatabase/transactions theo suite; factory states; assertDatabaseHas/Missing/Count. Reconsider khi: Test order dependency, production data assumptions, SQLite khác production engine."
      },
      {
        "question": "Testing · Database Testing [sqlite, postgresql, migration, parallel, seeders, states, seed]: regression test sau fix khóa gì?",
        "answer": "Boundary: DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước. Failure: RefreshDatabase semantics phụ thuộc context; không nên giả định mọi connection/external DB đều rollback giống nhau."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Testing · Database Testing [mysql, databases, resetting, rollback, giong, setup, assertdatabasehas]: causal mechanism cần nhớ?",
      "answer": "Database test helpers/factories/RefreshDatabase quản lý test data/schema/transactions và cung cấp assertions trên persisted state. Memory cue: fixture → DB operation → state assertion"
    },
    {
      "question": "Testing · Database Testing [refreshdatabase, migration, parallel, deletes, suite, seed, persisted]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Debug transaction boundaries, migration state, connections, factories, events and parallel test databases."
    },
    {
      "question": "Testing · Database Testing [postgresql, resetting, rollback, records, soft, assertdatabasehas, fixtures]: boundary nào tách framework và application?",
      "answer": "DB isolation là nền tảng; test không nên phụ thuộc order hoặc data từ test trước."
    }
  ],
  "interviewQuestions": [
    "Database Testing: mechanism nào quyết định behavior này?",
    "Database Testing: owner nào giữ state hoặc decision?",
    "Database Testing: failure nào cần tái hiện trước?",
    "Database Testing: trace nào bắt đầu tại API seam?",
    "Database Testing: evidence nào bác bỏ hypothesis đầu tiên?",
    "Database Testing: application code có thể xuyên boundary ở đâu?",
    "Database Testing: regression nào khóa failure quan trọng nhất?",
    "Database Testing: khi nào direct framework use tốt hơn abstraction?",
    "Database Testing: production signal nào khiến bạn đổi decision?",
    "Database Testing: dạy concept này bằng một memory cue?"
  ]
};
