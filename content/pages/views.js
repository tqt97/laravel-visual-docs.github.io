window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["views"]={
  "title": "Views",
  "kind": "The Basics",
  "level": "Official Laravel 13",
  "summary": "View tách template rendering khỏi controller. View factory resolve template, data và composer rồi render thành HTML response.",
  "officialOutline": [
    "Creating and Rendering Views",
    "Nested View Directories",
    "Passing Data",
    "Sharing Data With All Views",
    "View Composers",
    "Optimizing Views"
  ],
  "visuals": [
    {
      "title": "Views — runtime mechanism",
      "nodes": [
        [
          "HTTP input",
          "Creating and Rendering Views"
        ],
        [
          "Route / boundary",
          "Nested View Directories"
        ],
        [
          "Framework step",
          "Passing Data"
        ],
        [
          "Application handoff",
          "Sharing Data With All Views"
        ],
        [
          "Response shaping",
          "View Composers"
        ],
        [
          "Client result",
          "Optimizing Views"
        ]
      ]
    },
    {
      "title": "Views — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Creating and Rendering Views"
        ],
        [
          "Concept 02",
          "Nested View Directories"
        ],
        [
          "Concept 03",
          "Passing Data"
        ],
        [
          "Concept 04",
          "Sharing Data With All Views"
        ],
        [
          "Concept 05",
          "View Composers"
        ],
        [
          "Concept 06",
          "Optimizing Views"
        ]
      ]
    },
    {
      "title": "Views — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Creating and Rendering Views"
        ],
        [
          "Configuration",
          "Passing Data"
        ],
        [
          "Runtime state",
          "Views"
        ],
        [
          "Advanced behavior",
          "View Composers"
        ],
        [
          "Failure boundary",
          "Optimizing Views"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Views — runtime mechanism",
    "nodes": [
      [
        "HTTP input",
        "Creating and Rendering Views"
      ],
      [
        "Route / boundary",
        "Nested View Directories"
      ],
      [
        "Framework step",
        "Passing Data"
      ],
      [
        "Application handoff",
        "Sharing Data With All Views"
      ],
      [
        "Response shaping",
        "View Composers"
      ],
      [
        "Client result",
        "Optimizing Views"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Views: View tách template rendering khỏi controller. View factory resolve template, data và composer rồi render thành HTML response. Memory: Mental model: View name + data → finder → template → render → HTML → kiểm…."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Views mechanism: View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm; runtime: View tách template rendering khỏi controller. View factory resolve template, data và composer rồi render thành HTML response. Runtime checkpoints: Creating and Rendering Views…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Views ownership: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát; seam: Render view với data: view. View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Views diagnostic: Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone; failure: “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Views / Render view với data: Render view với data: view. View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Views misconception: “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency; cost: N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Views interview: Giải thích controller → view name → finder → Blade/compiler → rendered response; evidence: Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Views root cause: Views: View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm. Root failure: “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency. Decision: Views: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát. Integration decision: Render view với data: view."
    ]
  ],
  "codeSamples": [
    {
      "title": "Render view với data",
      "language": "php",
      "code": "return view('orders.show', [ 'order' => $order, ]);",
      "explanation": "The Basics · Views — Render view với data. view, $order. Mechanism: N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/views"
  ],
  "learningGoals": [
    "Views: diễn giải mental model “View tách template rendering khỏi controller.”.",
    "Views: trace Creating and Rendering Views → Sharing Data With All Views → Optimizing Views; đánh dấu state/ownership handoff.",
    "Views: debug bằng “Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone.”.",
    "Views: phản biện ““View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency.”."
  ],
  "checkpoints": [
    "Views: View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm.",
    "Views: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
    "Views: Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone.",
    "Views: “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency."
  ],
  "readingPath": "Bắt đầu từ mental model của Views; đi qua Creating and Rendering Views → Sharing Data With All Views → Optimizing Views; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Creating and Rendering Views",
      "body": "“Creating and Rendering Views” trong The Basics · Views: View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm; handoff kế tiếp là “Nested View Directories”.",
      "checkpoint": "The Basics · Views [optimizing, passing, finder, ngam, compiler, template, truyen] / “Creating and Rendering Views”: Route Model Binding thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/views#creating-and-rendering-views",
      "checkpointAnswer": "View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm. Liên hệ với toàn bài: template + data → rendered output"
    },
    {
      "title": "Nested View Directories",
      "body": "The Basics · Views / “Nested View Directories”: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát; tiếp tục ở “Passing Data” để xem responsibility đổi ra sao.",
      "checkpoint": "The Basics · Views [creators, finder, ngam, performance, resolved, truyen, reuse] / “Nested View Directories”: evidence nào kiểm chứng Content Negotiation?",
      "source": "https://laravel.com/docs/13.x/views#nested-view-directories",
      "checkpointAnswer": "Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone. Riêng mục này, đối chiếu thêm: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát."
    },
    {
      "title": "Passing Data",
      "body": "Heading “Passing Data” của The Basics · Views: Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone; mục sau là “Sharing Data With All Views”.",
      "checkpoint": "The Basics · Views [sharing, ngam, performance, compiler, trach, reuse, html] / “Passing Data”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/views#passing-data",
      "checkpointAnswer": "View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát. Mental model áp dụng tại “Passing Data”: Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone."
    },
    {
      "title": "Sharing Data With All Views",
      "body": "The Basics · Views — Sharing Data With All Views: “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency; boundary tiếp theo nằm tại “View Composers”.",
      "checkpoint": "The Basics · Views [share, performance, compiler, resolved, template, html, composers] / “Sharing Data With All Views”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/views#sharing-data-with-all-views",
      "checkpointAnswer": "“View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency. Vì vậy ở “Sharing Data With All Views”, cần kiểm tra: “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency."
    },
    {
      "title": "View Composers",
      "body": "“View Composers” trong The Basics · Views: Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view; handoff kế tiếp là “Optimizing Views”.",
      "checkpoint": "The Basics · Views [sharing, ngam, performance, compiler, trach, reuse, html] / “View Composers”: Content Negotiation thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/views#view-composers",
      "checkpointAnswer": "Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view. Liên hệ với toàn bài: template + data → rendered output"
    },
    {
      "title": "Optimizing Views",
      "body": "The Basics · Views / “Optimizing Views”: N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace; đối chiếu output với template + data → rendered output.",
      "checkpoint": "The Basics · Views [share, performance, compiler, resolved, template, html, composers] / “Optimizing Views”: evidence nào kiểm chứng state?",
      "source": "https://laravel.com/docs/13.x/views#optimizing-views",
      "checkpointAnswer": "Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone. Riêng mục này, đối chiếu thêm: N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace."
    }
  ],
  "mastery": {
    "mechanism": "View tách presentation khỏi controller và được resolve qua view finder; data được truyền vào template rồi render thành HTML.",
    "usage": "Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view.",
    "pitfalls": "N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace.",
    "interview": "Giải thích controller → view name → finder → Blade/compiler → rendered response.",
    "memory": "View name + data → finder → template → render → HTML → kiểm tra output/side effect của Views"
  },
  "memoryAnchors": [
    "Mental model: View name + data → finder → template → render → HTML → kiểm tra output/side effect của Views",
    "Dùng đúng: Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view.",
    "Cảnh báo: N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace.",
    "Views: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "The Basics · Views · incident investigation",
      "scenario": "Incident The Basics · Views: “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency.",
      "symptoms": [
        "The Basics · Views: symptom cần đối chiếu với owner — View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
        "The Basics · Views: runtime evidence — View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm.",
        "The Basics · Views: failure hypothesis — “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency."
      ],
      "evidence": [
        "The Basics · Views: evidence ưu tiên — Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone.",
        "The Basics · Views: expected invariant — template + data → rendered output",
        "The Basics · Views: usage contract liên quan — Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view."
      ],
      "tasks": [
        "The Basics · Views task owner: đối chiếu View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
        "The Basics · Views task timeline: trace View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm.",
        "The Basics · Views task reproduction: tái hiện “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency.",
        "The Basics · Views task regression: khóa evidence Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone."
      ],
      "rootCause": "The Basics · Views root-cause hypothesis: “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency. Evidence: Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone.",
      "decision": "Correction nên phục hồi boundary của The Basics · Views: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
      "solution": [
        "Sửa đúng owner theo boundary: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
        "Giữ runtime contract được mô tả bởi: View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm.",
        "Thêm observability/regression dựa trên: Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone."
      ],
      "verification": [
        "The Basics · Views verification trước sửa: chứng minh “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency.",
        "The Basics · Views verification boundary: assert View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
        "The Basics · Views verification sau sửa: quan sát Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone."
      ],
      "tradeoffs": [
        "Correctness: “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency.",
        "Boundary: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
        "Operational visibility: Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone."
      ],
      "interview": "The Basics · Views incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "The Basics · Views · design review",
      "scenario": "Design pressure The Basics · Views: Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view. Counter-signal: N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace.",
      "symptoms": [
        "The Basics · Views: change pressure chạm vào usage contract — Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view.",
        "The Basics · Views: complexity warning — N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace.",
        "The Basics · Views: invariant cần bảo toàn — template + data → rendered output"
      ],
      "evidence": [
        "The Basics · Views: cơ chế hiện tại — View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm.",
        "The Basics · Views: ownership hiện tại — View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
        "The Basics · Views: design evidence — Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone."
      ],
      "tasks": [
        "The Basics · Views design task volatility: kiểm tra N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace.",
        "The Basics · Views design task direction: giữ View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
        "The Basics · Views design task alternative: so sánh với Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view.",
        "The Basics · Views design task revisit: theo dõi Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone."
      ],
      "rootCause": "The Basics · Views design diagnosis: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát. Failure pressure: N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace.",
      "decision": "Decision rule: Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view. Counter-signal cần cân nhắc: N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace.",
      "solution": [
        "Giữ invariant template + data → rendered output khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
        "Không che mất evidence vận hành: Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone."
      ],
      "verification": [
        "The Basics · Views design verification contract: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
        "The Basics · Views design verification integration: View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm.",
        "The Basics · Views design verification regression: “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency."
      ],
      "tradeoffs": [
        "Simplicity: Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view.",
        "Indirection/coupling: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
        "Failure/maintenance cost: N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace."
      ],
      "interview": "The Basics · Views design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm.",
    "Ownership — View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
    "Failure — “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency.",
    "Evidence — Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone.",
    "Usage decision — Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view.",
    "Memory cue — template + data → rendered output"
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
    "HTTP Request",
    "HTTP Response",
    "Route Model Binding",
    "Middleware Pipeline",
    "Validation Boundary",
    "Authorization Boundary",
    "Content Negotiation",
    "Escaping"
  ],
  "deepDive": {
    "mechanism": "View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm.",
    "boundary": "View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
    "diagnostic": "Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone.",
    "misconception": "“View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency.",
    "memory": "template + data → rendered output"
  },
  "advancedStudy": {
    "mechanismChain": "View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm.",
    "runtimeTrace": "View tách template rendering khỏi controller. View factory resolve template, data và composer rồi render thành HTML response. Runtime lens: template + data → rendered output",
    "ownership": "View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
    "diagnosticPlaybook": "Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone.",
    "misconception": "“View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency.",
    "apiBoundary": "Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view. View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
    "failureContract": "N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace. “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency.",
    "productionQA": [
      {
        "question": "The Basics · Views [optimizing, passing, finder, ngam, compiler, template, truyen] — Debug Views: với Boundary, kiểm state hay config trước?",
        "answer": "Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone. Failure contract: “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency."
      },
      {
        "question": "The Basics · Views [composers, sharing, share, directories, rendered, nested, nhiem]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "View tách template rendering khỏi controller. View factory resolve template, data và composer rồi render thành HTML response. Owner/boundary: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát. Evidence: Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone."
      },
      {
        "question": "The Basics · Views [creators, finder, ngam, performance, resolved, truyen, reuse]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "“View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency. Boundary cần assert: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát."
      },
      {
        "question": "The Basics · Views [passing, share, directories, variables, alone, nhiem, chiu]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view. Reconsider khi: N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "The Basics · Views [variables, resolved, trach, template, reuse, passing, finder] — Views: Runtime quyết định behavior ở bước nào?",
      "expectedAnswer": "View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm. Memory cue: template + data → rendered output",
      "seniorSignal": "The Basics · Views · senior 1: View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm.",
      "followUp": "The Basics · Views · follow-up 1: nếu ““View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Views [compiler, alone, composer, nested, chiu, sharing, share] — Views chia framework responsibility và application responsibility thế nào?",
      "expectedAnswer": "View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
      "seniorSignal": "The Basics · Views · senior 2: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
      "followUp": "The Basics · Views · follow-up 2: nếu “Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Views [rendered, trach, template, truyen, html, finder, ngam] — Incident Views: evidence đầu tiên cho Boundary là gì?",
      "expectedAnswer": "Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone.",
      "seniorSignal": "The Basics · Views · senior 3: Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone.",
      "followUp": "The Basics · Views · follow-up 3: nếu “View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Views [resolved, composer, nested, nhiem, optimizing, share, directories] — Views: happy path nào có thể vỡ khi Invariant đổi?",
      "expectedAnswer": "“View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency. Mechanism liên quan: View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm.",
      "seniorSignal": "The Basics · Views · senior 4: “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency.",
      "followUp": "The Basics · Views · follow-up 4: nếu “View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Views [alone, template, truyen, reuse, composers, ngam, performance] — The Basics · Views: sample “Render view với data” dùng view, $order; boundary boundary ở đâu?",
      "expectedAnswer": "The Basics · Views — Render view với data. view, $order. Mechanism: N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace.",
      "seniorSignal": "The Basics · Views · senior 5: The Basics · Views — Render view với data. view, $order. Mechanism: N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace.",
      "followUp": "The Basics · Views · follow-up 5: nếu “N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Views [trach, nested, nhiem, chiu, creators, directories, variables] — The Basics · Views: state nào đổi quanh Escaping?",
      "expectedAnswer": "View tách template rendering khỏi controller. View factory resolve template, data và composer rồi render thành HTML response. Owner: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
      "seniorSignal": "The Basics · Views · senior 6: View tách template rendering khỏi controller. View factory resolve template, data và composer rồi render thành HTML response.",
      "followUp": "The Basics · Views · follow-up 6: nếu “template + data → rendered output” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Views [composer, truyen, reuse, html, passing, performance, compiler] — The Basics · Views: direct API cho Middleware Pipeline hay abstraction cho Content Negotiation?",
      "expectedAnswer": "Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view. Cost/failure: N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace.",
      "seniorSignal": "The Basics · Views · senior 7: Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view.",
      "followUp": "The Basics · Views · follow-up 7: nếu “N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Views [template, nhiem, chiu, optimizing, sharing, variables, rendered] — The Basics · Views: hypothesis cho incident state là gì?",
      "expectedAnswer": "Failure: “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency. Evidence: Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone.",
      "seniorSignal": "The Basics · Views · senior 8: Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone.",
      "followUp": "The Basics · Views · follow-up 8: nếu “View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Views [nested, reuse, html, composers, finder, compiler, resolved] — The Basics · Views: runtime đổi trong The Basics · Views, invariant Validation Boundary nào phải giữ?",
      "expectedAnswer": "Invariant: template + data → rendered output Boundary: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
      "seniorSignal": "The Basics · Views · senior 9: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát.",
      "followUp": "The Basics · Views · follow-up 9: nếu “Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Views [truyen, chiu, optimizing, creators, share, rendered, alone] — Giải thích The Basics · Views trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm. Failure: “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency. Evidence: Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone.",
      "seniorSignal": "The Basics · Views · senior 10: template + data → rendered output",
      "followUp": "The Basics · Views · follow-up 10: nếu “Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "The Basics · Views [nhiem, html, composers, passing, ngam, resolved, trach]: cơ chế cốt lõi là gì?",
        "answer": "View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm."
      },
      {
        "question": "The Basics · Views [reuse, optimizing, creators, sharing, directories, alone, composer]: owner quan trọng nhất là ai?",
        "answer": "View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát."
      },
      {
        "question": "The Basics · Views [chiu, composers, passing, finder, performance, trach, template]: failure nào cần nhớ?",
        "answer": "“View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency."
      }
    ],
    "explain": [
      {
        "question": "The Basics · Views [html, creators, sharing, share, variables, composer, nested]: trace runtime theo mental model nào?",
        "answer": "View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm. Memory cue: template + data → rendered output"
      },
      {
        "question": "The Basics · Views [optimizing, passing, finder, ngam, compiler, template, truyen]: vì sao ownership đặt như vậy?",
        "answer": "View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát."
      },
      {
        "question": "The Basics · Views [composers, sharing, share, directories, rendered, nested, nhiem]: vì sao debug bắt đầu từ evidence?",
        "answer": "Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone."
      }
    ],
    "apply": [
      {
        "question": "The Basics · Views [creators, finder, ngam, performance, resolved, truyen, reuse]: bước điều tra incident đầu tiên?",
        "answer": "Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone. Failure cần xác nhận: “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency."
      },
      {
        "question": "The Basics · Views [passing, share, directories, variables, alone, nhiem, chiu]: pressure nào biện minh abstraction?",
        "answer": "Dùng view composers/shared data có kiểm soát; components cho presentation reuse; không query DB trực tiếp trong view. Reconsider khi: N+1 do access lazy relationship trong Blade; business logic trong template; shared global data khó trace."
      },
      {
        "question": "The Basics · Views [sharing, ngam, performance, compiler, trach, reuse, html]: regression test sau fix khóa gì?",
        "answer": "Boundary: View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát. Failure: “View có data” không chứng minh data được tạo đúng nơi; composer/global share có thể tạo hidden dependency."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "The Basics · Views [finder, directories, variables, rendered, composer, chiu, optimizing]: causal mechanism cần nhớ?",
      "answer": "View factory resolve template, data và rendering engine để tạo HTML string/response; shared composers/creators có thể thêm data ngầm. Memory cue: template + data → rendered output"
    },
    {
      "question": "The Basics · Views [share, performance, compiler, resolved, template, html, composers]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Debug bằng view name, resolved path, shared data/composer và rendered variables; tránh đoán từ controller alone."
    },
    {
      "question": "The Basics · Views [ngam, variables, rendered, alone, nested, optimizing, creators]: boundary nào tách framework và application?",
      "answer": "View chịu trách nhiệm presentation; query/business logic trong template làm dependency và performance khó quan sát."
    }
  ],
  "interviewQuestions": [
    "Views: mechanism nào quyết định behavior này?",
    "Views: owner nào giữ state hoặc decision?",
    "Views: failure nào cần tái hiện trước?",
    "Views: trace nào bắt đầu tại API seam?",
    "Views: evidence nào bác bỏ hypothesis đầu tiên?",
    "Views: application code có thể xuyên boundary ở đâu?",
    "Views: regression nào khóa failure quan trọng nhất?",
    "Views: khi nào direct framework use tốt hơn abstraction?",
    "Views: production signal nào khiến bạn đổi decision?",
    "Views: dạy concept này bằng một memory cue?"
  ]
};
