window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["migrations"]={
  "title": "Database: Migrations",
  "kind": "Database",
  "level": "Official Laravel 13",
  "summary": "Migration là versioned schema change với up/down. Schema Builder tạo portable DDL nhưng production deploy vẫn cần compatibility/locking strategy.",
  "officialOutline": [
    "Introduction",
    "Generating / Squashing",
    "Migration Structure",
    "Running / Rolling Back",
    "Tables",
    "Columns / Types / Modifiers",
    "Indexes",
    "Foreign Keys",
    "Migration Events"
  ],
  "visuals": [
    {
      "title": "Database: Migrations — runtime mechanism",
      "nodes": [
        [
          "Data intent",
          "Introduction"
        ],
        [
          "Builder / connection",
          "Generating / Squashing"
        ],
        [
          "SQL / driver",
          "Migration Structure"
        ],
        [
          "Database engine",
          "Tables"
        ],
        [
          "Rows / state",
          "Foreign Keys"
        ],
        [
          "Mapped result",
          "Migration Events"
        ]
      ]
    },
    {
      "title": "Database: Migrations — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "Generating / Squashing"
        ],
        [
          "Concept 03",
          "Running / Rolling Back"
        ],
        [
          "Concept 04",
          "Tables"
        ],
        [
          "Concept 05",
          "Columns / Types / Modifiers"
        ],
        [
          "Concept 06",
          "Foreign Keys"
        ],
        [
          "Concept 07",
          "Migration Events"
        ]
      ]
    },
    {
      "title": "Database: Migrations — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "Running / Rolling Back"
        ],
        [
          "Runtime state",
          "Database: Migrations"
        ],
        [
          "Advanced behavior",
          "Indexes"
        ],
        [
          "Failure boundary",
          "Migration Events"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Database: Migrations — runtime mechanism",
    "nodes": [
      [
        "Data intent",
        "Introduction"
      ],
      [
        "Builder / connection",
        "Generating / Squashing"
      ],
      [
        "SQL / driver",
        "Migration Structure"
      ],
      [
        "Database engine",
        "Tables"
      ],
      [
        "Rows / state",
        "Foreign Keys"
      ],
      [
        "Mapped result",
        "Migration Events"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Database: Migrations: Migration là versioned schema change với up/down. Schema Builder tạo portable DDL nhưng production deploy vẫn cần compatibility/locking strategy. Memory: Mental model: migration files → migrator → schema grammar → DDL → migrations table."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Database: Migrations mechanism: Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar; runtime: Migration là versioned schema change với up/down. Schema Builder tạo portable DDL nhưng production deploy vẫn cần compatibility/locking strategy. Runtime checkpoints: Introduction → Generating…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Database: Migrations ownership: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”; seam: Schema migration: Schema → table → Blueprint → string → nullable → index. Migration là deploy compatibility mechanism, không chỉ “version control…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Database: Migrations diagnostic: Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility; failure: Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Database: Migrations / Schema migration: Schema migration: Schema → table → Blueprint → string → nullable → index. Migration là deploy compatibility mechanism, không chỉ “version control cho schema”."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Database: Migrations misconception: Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần; cost: Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Database: Migrations interview: Giải thích migration history table và vì sao schema changes là deployment concern; evidence: Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Database: Migrations root cause: Database: Migrations: Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar. Root failure: Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần. Decision: Database: Migrations: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”. Integration decision: Schema migration: Schema → table → Blueprint → string → nullable → index."
    ]
  ],
  "codeSamples": [
    {
      "title": "Schema migration",
      "language": "php",
      "code": "Schema::table('orders', function (Blueprint $table) { $table->string('external_id')->nullable()->index(); });",
      "explanation": "Database · Database: Migrations — Schema migration. Schema::table, $table, ->string. Mechanism: Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/migrations"
  ],
  "learningGoals": [
    "Database: Migrations: diễn giải mental model “Migration là versioned schema change với up/down.”.",
    "Database: Migrations: trace Introduction → Tables → Migration Events; đánh dấu state/ownership handoff.",
    "Database: Migrations: debug bằng “Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility.”.",
    "Database: Migrations: phản biện “Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần.”."
  ],
  "checkpoints": [
    "Database: Migrations: Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar.",
    "Database: Migrations: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
    "Database: Migrations: Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility.",
    "Database: Migrations: Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần."
  ],
  "readingPath": "Bắt đầu từ mental model của Database: Migrations; đi qua Introduction → Tables → Migration Events; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong Database · Database: Migrations: Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar; handoff kế tiếp là “Generating / Squashing”.",
      "checkpoint": "Database · Database: Migrations [compatibility, modifiers, downtime, portable, safety, destructive, versioned] / “Introduction”: boundary thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/migrations#introduction",
      "checkpointAnswer": "Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar. Liên hệ với toàn bài: migration plan → DDL → schema state"
    },
    {
      "title": "Generating / Squashing",
      "body": "Database · Database: Migrations / “Generating / Squashing”: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”; tiếp tục ở “Migration Structure” để xem responsibility đổi ra sao.",
      "checkpoint": "Database · Database: Migrations [reversible, downtime, portable, rolling, small, versioned, rollback] / “Generating / Squashing”: evidence nào kiểm chứng contract?",
      "source": "https://laravel.com/docs/13.x/migrations#generating-squashing",
      "checkpointAnswer": "Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility. Riêng mục này, đối chiếu thêm: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”."
    },
    {
      "title": "Migration Structure",
      "body": "Heading “Migration Structure” của Database · Database: Migrations: Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility; mục sau là “Running / Rolling Back”.",
      "checkpoint": "Database · Database: Migrations [squashing, portable, rolling, safety, down, rollback, compile] / “Migration Structure”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/migrations#migration-structure",
      "checkpointAnswer": "Migration là deploy compatibility mechanism, không chỉ “version control cho schema”. Mental model áp dụng tại “Migration Structure”: Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility."
    },
    {
      "title": "Running / Rolling Back",
      "body": "Database · Database: Migrations — Running / Rolling Back: Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần; boundary tiếp theo nằm tại “Tables”.",
      "checkpoint": "Database · Database: Migrations [migrator, rolling, safety, small, destructive, compile, differences] / “Running / Rolling Back”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/migrations#running-rolling-back",
      "checkpointAnswer": "Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần. Vì vậy ở “Running / Rolling Back”, cần kiểm tra: Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần."
    },
    {
      "title": "Tables",
      "body": "“Tables” trong Database · Database: Migrations: Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime; handoff kế tiếp là “Columns / Types / Modifiers”.",
      "checkpoint": "Database · Database: Migrations [squashing, portable, rolling, safety, down, rollback, compile] / “Tables”: contract thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/migrations#tables",
      "checkpointAnswer": "Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime. Liên hệ với toàn bài: migration plan → DDL → schema state"
    },
    {
      "title": "Columns / Types / Modifiers",
      "body": "Database · Database: Migrations / “Columns / Types / Modifiers”: Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences; tiếp tục ở “Indexes” để xem responsibility đổi ra sao.",
      "checkpoint": "Database · Database: Migrations [migrator, rolling, safety, small, destructive, compile, differences] / “Columns / Types / Modifiers”: evidence nào kiểm chứng Runtime?",
      "source": "https://laravel.com/docs/13.x/migrations#columns-types-modifiers",
      "checkpointAnswer": "Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility. Riêng mục này, đối chiếu thêm: Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences."
    },
    {
      "title": "Indexes",
      "body": "Heading “Indexes” của Database · Database: Migrations: migration plan → DDL → schema state; mục sau là “Foreign Keys”. Evidence cho Database · Database: Migrations / Indexes: Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility.",
      "checkpoint": "Database · Database: Migrations [history, safety, small, down, versioned, differences, modifiers] / “Indexes”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/migrations#indexes",
      "checkpointAnswer": "Migration là deploy compatibility mechanism, không chỉ “version control cho schema”. Mental model áp dụng tại “Indexes”: migration plan → DDL → schema state"
    },
    {
      "title": "Foreign Keys",
      "body": "Database · Database: Migrations — Foreign Keys: Migration là versioned schema change với up/down, Schema Builder tạo portable DDL nhưng production deploy vẫn cần compatibility/locking strategy; boundary tiếp theo nằm tại “Migration Events”.",
      "checkpoint": "Database · Database: Migrations [expand, small, down, destructive, rollback, modifiers, downtime] / “Foreign Keys”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/migrations#foreign-keys",
      "checkpointAnswer": "Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần. Vì vậy ở “Foreign Keys”, cần kiểm tra: Migration là versioned schema change với up/down. Schema Builder tạo portable DDL nhưng production deploy vẫn cần compatibility/locking strategy."
    },
    {
      "title": "Migration Events",
      "body": "“Migration Events” trong Database · Database: Migrations: Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar; đây là checkpoint cuối của outline.",
      "checkpoint": "Database · Database: Migrations [history, safety, small, down, versioned, differences, modifiers] / “Migration Events”: Runtime thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/migrations#migration-events",
      "checkpointAnswer": "Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar. Liên hệ với toàn bài: migration plan → DDL → schema state"
    }
  ],
  "mastery": {
    "mechanism": "Migration là versioned schema operations với up/down; schema builder compile abstraction thành database-specific DDL.",
    "usage": "Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime.",
    "pitfalls": "Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences.",
    "interview": "Giải thích migration history table và vì sao schema changes là deployment concern.",
    "memory": "migration files → migrator → schema grammar → DDL → migrations table"
  },
  "memoryAnchors": [
    "Mental model: migration files → migrator → schema grammar → DDL → migrations table",
    "Dùng đúng: Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime.",
    "Cảnh báo: Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences.",
    "Database: Migrations: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "Database · Database: Migrations · incident investigation",
      "scenario": "Incident Database · Database: Migrations: Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần.",
      "symptoms": [
        "Database · Database: Migrations: symptom cần đối chiếu với owner — Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
        "Database · Database: Migrations: runtime evidence — Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar.",
        "Database · Database: Migrations: failure hypothesis — Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần."
      ],
      "evidence": [
        "Database · Database: Migrations: evidence ưu tiên — Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility.",
        "Database · Database: Migrations: expected invariant — migration plan → DDL → schema state",
        "Database · Database: Migrations: usage contract liên quan — Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime."
      ],
      "tasks": [
        "Database · Database: Migrations task owner: đối chiếu Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
        "Database · Database: Migrations task timeline: trace Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar.",
        "Database · Database: Migrations task reproduction: tái hiện Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần.",
        "Database · Database: Migrations task regression: khóa evidence Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility."
      ],
      "rootCause": "Database · Database: Migrations root-cause hypothesis: Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần. Evidence: Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility.",
      "decision": "Correction nên phục hồi boundary của Database · Database: Migrations: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
      "solution": [
        "Sửa đúng owner theo boundary: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
        "Giữ runtime contract được mô tả bởi: Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar.",
        "Thêm observability/regression dựa trên: Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility."
      ],
      "verification": [
        "Database · Database: Migrations verification trước sửa: chứng minh Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần.",
        "Database · Database: Migrations verification boundary: assert Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
        "Database · Database: Migrations verification sau sửa: quan sát Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility."
      ],
      "tradeoffs": [
        "Correctness: Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần.",
        "Boundary: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
        "Operational visibility: Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility."
      ],
      "interview": "Database · Database: Migrations incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Database · Database: Migrations · design review",
      "scenario": "Design pressure Database · Database: Migrations: Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime. Counter-signal: Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences.",
      "symptoms": [
        "Database · Database: Migrations: change pressure chạm vào usage contract — Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime.",
        "Database · Database: Migrations: complexity warning — Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences.",
        "Database · Database: Migrations: invariant cần bảo toàn — migration plan → DDL → schema state"
      ],
      "evidence": [
        "Database · Database: Migrations: cơ chế hiện tại — Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar.",
        "Database · Database: Migrations: ownership hiện tại — Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
        "Database · Database: Migrations: design evidence — Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility."
      ],
      "tasks": [
        "Database · Database: Migrations design task volatility: kiểm tra Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences.",
        "Database · Database: Migrations design task direction: giữ Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
        "Database · Database: Migrations design task alternative: so sánh với Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime.",
        "Database · Database: Migrations design task revisit: theo dõi Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility."
      ],
      "rootCause": "Database · Database: Migrations design diagnosis: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”. Failure pressure: Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences.",
      "decision": "Decision rule: Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime. Counter-signal cần cân nhắc: Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences.",
      "solution": [
        "Giữ invariant migration plan → DDL → schema state khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
        "Không che mất evidence vận hành: Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility."
      ],
      "verification": [
        "Database · Database: Migrations design verification contract: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
        "Database · Database: Migrations design verification integration: Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar.",
        "Database · Database: Migrations design verification regression: Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần."
      ],
      "tradeoffs": [
        "Simplicity: Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime.",
        "Indirection/coupling: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
        "Failure/maintenance cost: Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences."
      ],
      "interview": "Database · Database: Migrations design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar.",
    "Ownership — Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
    "Failure — Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần.",
    "Evidence — Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility.",
    "Usage decision — Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime.",
    "Memory cue — migration plan → DDL → schema state"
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
    "Transaction Isolation",
    "Deadlock",
    "N+1 Query",
    "Hydration",
    "Dirty Tracking",
    "Connection Pool",
    "SQLSTATE",
    "Execution Plan"
  ],
  "deepDive": {
    "mechanism": "Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar.",
    "boundary": "Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
    "diagnostic": "Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility.",
    "misconception": "Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần.",
    "memory": "migration plan → DDL → schema state"
  },
  "advancedStudy": {
    "mechanismChain": "Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar.",
    "runtimeTrace": "Migration là versioned schema change với up/down. Schema Builder tạo portable DDL nhưng production deploy vẫn cần compatibility/locking strategy. Runtime lens: migration plan → DDL → schema state",
    "ownership": "Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
    "diagnosticPlaybook": "Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility.",
    "misconception": "Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần.",
    "apiBoundary": "Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime. Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
    "failureContract": "Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences. Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần.",
    "productionQA": [
      {
        "question": "Database · Database: Migrations [compatibility, modifiers, downtime, portable, safety, destructive, versioned] — Database: Migrations: signal nào chứng minh lỗi thuộc Lifecycle?",
        "answer": "Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility. Failure contract: Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần."
      },
      {
        "question": "Database · Database: Migrations [differences, squashing, migrator, history, batch, migration, existing]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Migration là versioned schema change với up/down. Schema Builder tạo portable DDL nhưng production deploy vẫn cần compatibility/locking strategy. Owner/boundary: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”. Evidence: Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility."
      },
      {
        "question": "Database · Database: Migrations [reversible, downtime, portable, rolling, small, versioned, rollback]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần. Boundary cần assert: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”."
      },
      {
        "question": "Database · Database: Migrations [modifiers, migrator, history, expand, back, existing, specific]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime. Reconsider khi: Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "Database · Database: Migrations [expand, small, down, destructive, rollback, modifiers, downtime] — Trace bên trong Database: Migrations: Lifecycle đi qua những checkpoint nào?",
      "expectedAnswer": "Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar. Memory cue: migration plan → DDL → schema state",
      "seniorSignal": "Database · Database: Migrations · senior 1: Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar.",
      "followUp": "Database · Database: Migrations · follow-up 1: nếu “Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần,” đổi, retest điều gì?"
    },
    {
      "question": "Database · Database: Migrations [safety, back, drop, migration, specific, squashing, migrator] — Review Database: Migrations: ownership của Lifecycle nên đặt tại đâu?",
      "expectedAnswer": "Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
      "seniorSignal": "Database · Database: Migrations · senior 2: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
      "followUp": "Database · Database: Migrations · follow-up 2: nếu “Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility,” đổi, retest điều gì?"
    },
    {
      "question": "Database · Database: Migrations [batch, down, destructive, versioned, compile, downtime, portable] — Database: Migrations: observable evidence nào đáng tin trước khi sửa code?",
      "expectedAnswer": "Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility.",
      "seniorSignal": "Database · Database: Migrations · senior 3: Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility.",
      "followUp": "Database · Database: Migrations · follow-up 3: nếu “Migration là deploy compatibility mechanism, không chỉ “version control cho schema”,” đổi, retest điều gì?"
    },
    {
      "question": "Database · Database: Migrations [small, drop, migration, existing, compatibility, migrator, history] — Failure quan trọng của Database: Migrations hình thành như thế nào?",
      "expectedAnswer": "Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần. Mechanism liên quan: Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar.",
      "seniorSignal": "Database · Database: Migrations · senior 4: Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần.",
      "followUp": "Database · Database: Migrations · follow-up 4: nếu “Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar,” đổi, retest điều gì?"
    },
    {
      "question": "Database · Database: Migrations [back, destructive, versioned, rollback, differences, portable, rolling] — Database · Database: Migrations: sample “Schema migration” dùng Schema::table, $table, ->string; boundary Lifecycle ở đâu?",
      "expectedAnswer": "Database · Database: Migrations — Schema migration. Schema::table, $table, ->string. Mechanism: Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar.",
      "seniorSignal": "Database · Database: Migrations · senior 5: Database · Database: Migrations — Schema migration. Schema::table, $table, ->string. Mechanism: Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar.",
      "followUp": "Database · Database: Migrations · follow-up 5: nếu “Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences,” đổi, retest điều gì?"
    },
    {
      "question": "Database · Database: Migrations [down, migration, existing, specific, reversible, history, expand] — Database · Database: Migrations: state nào đổi quanh lifecycle?",
      "expectedAnswer": "Migration là versioned schema change với up/down. Schema Builder tạo portable DDL nhưng production deploy vẫn cần compatibility/locking strategy. Owner: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
      "seniorSignal": "Database · Database: Migrations · senior 6: Migration là versioned schema change với up/down. Schema Builder tạo portable DDL nhưng production deploy vẫn cần compatibility/locking strategy.",
      "followUp": "Database · Database: Migrations · follow-up 6: nếu “migration plan → DDL → schema state” đổi, retest điều gì?"
    },
    {
      "question": "Database · Database: Migrations [drop, versioned, rollback, compile, modifiers, rolling, safety] — Database · Database: Migrations: direct API cho state hay abstraction cho contract?",
      "expectedAnswer": "Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime. Cost/failure: Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences.",
      "seniorSignal": "Database · Database: Migrations · senior 7: Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime.",
      "followUp": "Database · Database: Migrations · follow-up 7: nếu “Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences,” đổi, retest điều gì?"
    },
    {
      "question": "Database · Database: Migrations [destructive, existing, specific, compatibility, squashing, expand, batch] — Database · Database: Migrations: hypothesis cho incident Runtime là gì?",
      "expectedAnswer": "Failure: Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần. Evidence: Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility.",
      "seniorSignal": "Database · Database: Migrations · senior 8: Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility.",
      "followUp": "Database · Database: Migrations · follow-up 8: nếu “Migration là deploy compatibility mechanism, không chỉ “version control cho schema”,” đổi, retest điều gì?"
    },
    {
      "question": "Database · Database: Migrations [migration, rollback, compile, differences, downtime, safety, small] — Database · Database: Migrations: integration đổi trong Database · Database: Migrations, invariant failure mode nào phải giữ?",
      "expectedAnswer": "Invariant: migration plan → DDL → schema state Boundary: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
      "seniorSignal": "Database · Database: Migrations · senior 9: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”.",
      "followUp": "Database · Database: Migrations · follow-up 9: nếu “Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime,” đổi, retest điều gì?"
    },
    {
      "question": "Database · Database: Migrations [versioned, specific, compatibility, reversible, migrator, batch, back] — Giải thích Database · Database: Migrations trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar. Failure: Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần. Evidence: Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility.",
      "seniorSignal": "Database · Database: Migrations · senior 10: migration plan → DDL → schema state",
      "followUp": "Database · Database: Migrations · follow-up 10: nếu “Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "Database · Database: Migrations [existing, compile, differences, modifiers, portable, small, down]: cơ chế cốt lõi là gì?",
        "answer": "Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar."
      },
      {
        "question": "Database · Database: Migrations [rollback, compatibility, reversible, squashing, history, back, drop]: owner quan trọng nhất là ai?",
        "answer": "Migration là deploy compatibility mechanism, không chỉ “version control cho schema”."
      },
      {
        "question": "Database · Database: Migrations [specific, differences, modifiers, downtime, rolling, down, destructive]: failure nào cần nhớ?",
        "answer": "Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần."
      }
    ],
    "explain": [
      {
        "question": "Database · Database: Migrations [compile, reversible, squashing, migrator, expand, drop, migration]: trace runtime theo mental model nào?",
        "answer": "Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar. Memory cue: migration plan → DDL → schema state"
      },
      {
        "question": "Database · Database: Migrations [compatibility, modifiers, downtime, portable, safety, destructive, versioned]: vì sao ownership đặt như vậy?",
        "answer": "Migration là deploy compatibility mechanism, không chỉ “version control cho schema”."
      },
      {
        "question": "Database · Database: Migrations [differences, squashing, migrator, history, batch, migration, existing]: vì sao debug bắt đầu từ evidence?",
        "answer": "Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility."
      }
    ],
    "apply": [
      {
        "question": "Database · Database: Migrations [reversible, downtime, portable, rolling, small, versioned, rollback]: bước điều tra incident đầu tiên?",
        "answer": "Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility. Failure cần xác nhận: Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần."
      },
      {
        "question": "Database · Database: Migrations [modifiers, migrator, history, expand, back, existing, specific]: pressure nào biện minh abstraction?",
        "answer": "Small reversible changes, explicit indexes/FKs; deploy-expand-contract cho zero-downtime. Reconsider khi: Destructive migration on huge table, rollback không thật sự reversible, DB-specific DDL differences."
      },
      {
        "question": "Database · Database: Migrations [squashing, portable, rolling, safety, down, rollback, compile]: regression test sau fix khóa gì?",
        "answer": "Boundary: Migration là deploy compatibility mechanism, không chỉ “version control cho schema”. Failure: Rename/drop ngay trong zero-downtime deploy có thể phá code instance cũ; dùng expand-contract khi cần."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Database · Database: Migrations [downtime, history, expand, batch, drop, specific, compatibility]: causal mechanism cần nhớ?",
      "answer": "Migrator theo dõi migration repository, chạy up/down theo batch; Schema Builder tạo DDL theo database grammar. Memory cue: migration plan → DDL → schema state"
    },
    {
      "question": "Database · Database: Migrations [migrator, rolling, safety, small, destructive, compile, differences]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Debug migration table/batch, DB engine lock/DDL semantics, existing data, rollback safety và multi-version app compatibility."
    },
    {
      "question": "Database · Database: Migrations [portable, expand, batch, back, migration, compatibility, reversible]: boundary nào tách framework và application?",
      "answer": "Migration là deploy compatibility mechanism, không chỉ “version control cho schema”."
    }
  ],
  "interviewQuestions": [
    "Database: Migrations: mechanism nào quyết định behavior này?",
    "Database: Migrations: owner nào giữ state hoặc decision?",
    "Database: Migrations: failure nào cần tái hiện trước?",
    "Database: Migrations: trace nào bắt đầu tại API seam?",
    "Database: Migrations: evidence nào bác bỏ hypothesis đầu tiên?",
    "Database: Migrations: application code có thể xuyên boundary ở đâu?",
    "Database: Migrations: regression nào khóa failure quan trọng nhất?",
    "Database: Migrations: khi nào direct framework use tốt hơn abstraction?",
    "Database: Migrations: production signal nào khiến bạn đổi decision?",
    "Database: Migrations: dạy concept này bằng một memory cue?"
  ]
};
