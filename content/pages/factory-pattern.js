window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["factory-pattern"]={
  "title": "Factory Pattern",
  "kind": "Application Architecture",
  "level": "Pattern",
  "summary": "Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data.",
  "flow": {
    "title": "Factory Pattern — responsibility flow",
    "nodes": [
      [
        "Entry point",
        "Transport / caller"
      ],
      [
        "Boundary",
        "Factory Pattern"
      ],
      [
        "Core responsibility",
        "Factory tập trung construction khi object cần nhiều dependency, policy, variant …"
      ],
      [
        "Collaborator",
        "Framework / infrastructure"
      ],
      [
        "Observable outcome",
        "State / response / decision"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Factory Pattern: Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data. Memory: Factory cô lập “tạo thế nào”, không thay thế “dùng thế nào”."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Factory Pattern mechanism: Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng…; runtime: Factory Pattern runtime map: Entry point → Transport / caller → Boundary → Factory Pattern → Core responsibility → Factory tập trung construction khi…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Factory Pattern ownership: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic…; seam: Factory Pattern — illustrative shape: ExporterFactory → make → Format → Exporter → match → Csv → CsvExporter → Pdf → PdfExporter.…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Factory Pattern diagnostic: Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở…; failure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Factory Pattern / Factory Pattern — illustrative shape: Factory Pattern — illustrative shape: ExporterFactory → make → Format → Exporter → match → Csv → CsvExporter → Pdf → PdfExporter. Factory sở hữu creation decision; object…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Factory Pattern misconception: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency; cost: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Factory Pattern interview: Factory Pattern: giải thích mechanism “Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết.”, rồi defend…; evidence: Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision;…."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Factory Pattern root cause: Factory Pattern: Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Root failure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Decision: Factory Pattern: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Integration decision: Factory Pattern — illustrative shape: ExporterFactory → make → Format → Exporter → match → Csv → CsvExporter → Pdf → PdfExporter."
    ]
  ],
  "sources": [
    "https://refactoring.guru/design-patterns/factory-method",
    "https://laravel.com/docs/13.x/container"
  ],
  "learningGoals": [
    "Factory Pattern: diễn giải mental model “Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết.”.",
    "Factory Pattern: trace Factory Pattern → Factory Pattern → Factory Pattern; đánh dấu state/ownership handoff.",
    "Factory Pattern: debug bằng “Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích.”.",
    "Factory Pattern: phản biện “Factory chỉ `return new Foo()` không có variation/invariant thường vô ích.”."
  ],
  "checkpoints": [
    "Factory Pattern: Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết.",
    "Factory Pattern: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior.",
    "Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích.",
    "Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích."
  ],
  "readingPath": "Bắt đầu từ mental model của Factory Pattern; đi qua Factory Pattern → Factory Pattern → Factory Pattern; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "visuals": [
    {
      "title": "Factory Pattern — responsibility flow",
      "nodes": [
        [
          "Entry point",
          "Transport / caller"
        ],
        [
          "Boundary",
          "Factory Pattern"
        ],
        [
          "Core responsibility",
          "Factory tập trung construction khi object cần nhiều dependency, policy, variant …"
        ],
        [
          "Collaborator",
          "Framework / infrastructure"
        ],
        [
          "Observable outcome",
          "State / response / decision"
        ]
      ]
    },
    {
      "title": "Factory Pattern — boundary map",
      "nodes": [
        [
          "Outside concern",
          "HTTP / DB / vendor / UI"
        ],
        [
          "Adapter or caller",
          "Translate semantics"
        ],
        [
          "Owned boundary",
          "Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Con…"
        ],
        [
          "Inner policy",
          "Use case / domain rule"
        ],
        [
          "Back out",
          "Mapped result"
        ]
      ]
    },
    {
      "title": "Factory Pattern — failure & review checkpoints",
      "nodes": [
        [
          "Assumption",
          "Why add this abstraction?"
        ],
        [
          "Contract check",
          "Does boundary add meaning?"
        ],
        [
          "Runtime evidence",
          "Can we trace owner/state?"
        ],
        [
          "Misuse checkpoint",
          "Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng …"
        ],
        [
          "Decision",
          "Keep / simplify / evolve"
        ]
      ]
    }
  ],
  "deepDive": {
    "mechanism": "Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data.",
    "boundary": "Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
    "diagnostic": "Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior.",
    "misconception": "Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
    "memory": "Factory cô lập “tạo thế nào”, không thay thế “dùng thế nào”."
  },
  "mastery": {
    "mechanism": "Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data.",
    "usage": "Chọn Factory Pattern khi boundary này cần rõ ràng: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Dấu hiệu pressure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích.",
    "pitfalls": "Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
    "interview": "Factory Pattern: giải thích mechanism “Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết.”, rồi defend boundary “Factory sở hữu creation decision; object được tạo sở hữu runtime behavior.”.",
    "memory": "Factory cô lập “tạo thế nào”, không thay thế “dùng thế nào”."
  },
  "interviewQA": [
    {
      "question": "Application Architecture · Factory Pattern [construction, pattern, factory, container, method, locator, giau] — Factory Pattern: Object Creation giữ vai trò gì trong runtime?",
      "expectedAnswer": "Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data. Memory cue: Factory cô lập “tạo thế nào”, không thay thế “dùng thế nào”.",
      "seniorSignal": "Application Architecture · Factory Pattern · senior 1: Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data.",
      "followUp": "Application Architecture · Factory Pattern · follow-up 1: nếu “Factory chỉ `return new Foo()` không có variation/invariant thường vô ích, Cũng không nên dùng service locator trong factory để giấu dependency,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Factory Pattern [caller, named, logic, thuong, illustrative, trung, selection] — Factory Pattern: ai sở hữu Construction Policy và ai chỉ consume nó?",
      "expectedAnswer": "Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
      "seniorSignal": "Application Architecture · Factory Pattern · senior 2: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
      "followUp": "Application Architecture · Factory Pattern · follow-up 2: nếu “Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích, Evidence boundary: Factory sở hữu creation decision;…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Factory Pattern [concern, factory, container, nhieu, indirection, giau, creation] — Factory Pattern: signal nào chứng minh lỗi thuộc Object Creation?",
      "expectedAnswer": "Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior.",
      "seniorSignal": "Application Architecture · Factory Pattern · senior 3: Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior.",
      "followUp": "Application Architecture · Factory Pattern · follow-up 3: nếu “Factory sở hữu creation decision; object được tạo sở hữu runtime behavior, Container có thể tạo factory, nhưng factory vẫn giữ domain/application…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Factory Pattern [pattern, logic, thuong, service, variation, selection, constructor] — Misconception nguy hiểm nhất về Factory Pattern là gì?",
      "expectedAnswer": "Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency. Mechanism liên quan: Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data.",
      "seniorSignal": "Application Architecture · Factory Pattern · senior 4: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
      "followUp": "Application Architecture · Factory Pattern · follow-up 4: nếu “Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết, Nó khác Laravel model…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Factory Pattern [named, container, nhieu, method, variant, creation, return] — Application Architecture · Factory Pattern: sample “Factory Pattern — illustrative shape” dùng make, $format, Format::Csv; boundary Factory Method ở đâu?",
      "expectedAnswer": "Application Architecture · Factory Pattern — Factory Pattern — illustrative shape. make, $format, Format::Csv. Mechanism: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
      "seniorSignal": "Application Architecture · Factory Pattern · senior 5: Application Architecture · Factory Pattern — Factory Pattern — illustrative shape. make, $format, Format::Csv. Mechanism: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
      "followUp": "Application Architecture · Factory Pattern · follow-up 5: nếu “Factory chỉ `return new Foo()` không có variation/invariant thường vô ích, Cũng không nên dùng service locator trong factory để giấu dependency,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Factory Pattern [factory, thuong, service, illustrative, abstract, constructor, construction] — Application Architecture · Factory Pattern: state nào đổi quanh Construction Policy?",
      "expectedAnswer": "Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data. Owner: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
      "seniorSignal": "Application Architecture · Factory Pattern · senior 6: Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data.",
      "followUp": "Application Architecture · Factory Pattern · follow-up 6: nếu “Factory cô lập “tạo thế nào”, không thay thế “dùng thế nào”,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Factory Pattern [logic, nhieu, method, indirection, locator, return, caller] — Application Architecture · Factory Pattern: direct API cho contract hay abstraction cho Object Creation?",
      "expectedAnswer": "Chọn Factory Pattern khi boundary này cần rõ ràng: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Dấu hiệu pressure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cost/failure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
      "seniorSignal": "Application Architecture · Factory Pattern · senior 7: Chọn Factory Pattern khi boundary này cần rõ ràng: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Dấu hiệu pressure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích.",
      "followUp": "Application Architecture · Factory Pattern · follow-up 7: nếu “Factory chỉ `return new Foo()` không có variation/invariant thường vô ích, Cũng không nên dùng service locator trong factory để giấu dependency,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Factory Pattern [container, service, illustrative, variation, trung, construction, concern] — Application Architecture · Factory Pattern: hypothesis cho incident Abstract Factory là gì?",
      "expectedAnswer": "Failure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency. Evidence: Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior.",
      "seniorSignal": "Application Architecture · Factory Pattern · senior 8: Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior.",
      "followUp": "Application Architecture · Factory Pattern · follow-up 8: nếu “Factory sở hữu creation decision; object được tạo sở hữu runtime behavior, Container có thể tạo factory, nhưng factory vẫn giữ domain/application…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Factory Pattern [thuong, method, indirection, variant, giau, caller, pattern] — Application Architecture · Factory Pattern: Named Constructor đổi trong Application Architecture · Factory Pattern, invariant lifecycle nào phải giữ?",
      "expectedAnswer": "Invariant: Factory cô lập “tạo thế nào”, không thay thế “dùng thế nào”. Boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
      "seniorSignal": "Application Architecture · Factory Pattern · senior 9: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
      "followUp": "Application Architecture · Factory Pattern · follow-up 9: nếu “Chọn Factory Pattern khi boundary này cần rõ ràng: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior, Dấu hiệu pressure:…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Factory Pattern [nhieu, illustrative, variation, abstract, selection, concern, named] — Giải thích Application Architecture · Factory Pattern trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data. Failure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency. Evidence: Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior.",
      "seniorSignal": "Application Architecture · Factory Pattern · senior 10: Factory cô lập “tạo thế nào”, không thay thế “dùng thế nào”.",
      "followUp": "Application Architecture · Factory Pattern · follow-up 10: nếu “Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích, Evidence boundary: Factory sở hữu creation decision;…” đổi, retest điều gì?"
    }
  ],
  "caseStudies": [
    {
      "title": "Application Architecture · Factory Pattern · incident investigation",
      "scenario": "Incident Application Architecture · Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
      "symptoms": [
        "Application Architecture · Factory Pattern: symptom cần đối chiếu với owner — Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
        "Application Architecture · Factory Pattern: runtime evidence — Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data.",
        "Application Architecture · Factory Pattern: failure hypothesis — Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency."
      ],
      "evidence": [
        "Application Architecture · Factory Pattern: evidence ưu tiên — Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior.",
        "Application Architecture · Factory Pattern: expected invariant — Factory cô lập “tạo thế nào”, không thay thế “dùng thế nào”.",
        "Application Architecture · Factory Pattern: usage contract liên quan — Chọn Factory Pattern khi boundary này cần rõ ràng: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Dấu hiệu pressure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích."
      ],
      "tasks": [
        "Application Architecture · Factory Pattern task owner: đối chiếu Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
        "Application Architecture · Factory Pattern task timeline: trace Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data.",
        "Application Architecture · Factory Pattern task reproduction: tái hiện Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
        "Application Architecture · Factory Pattern task regression: khóa evidence Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior."
      ],
      "rootCause": "Application Architecture · Factory Pattern root-cause hypothesis: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency. Evidence: Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior.",
      "decision": "Correction nên phục hồi boundary của Application Architecture · Factory Pattern: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
      "solution": [
        "Sửa đúng owner theo boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
        "Giữ runtime contract được mô tả bởi: Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data.",
        "Thêm observability/regression dựa trên: Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior."
      ],
      "verification": [
        "Application Architecture · Factory Pattern verification trước sửa: chứng minh Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
        "Application Architecture · Factory Pattern verification boundary: assert Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
        "Application Architecture · Factory Pattern verification sau sửa: quan sát Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior."
      ],
      "tradeoffs": [
        "Correctness: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
        "Boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
        "Operational visibility: Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior."
      ],
      "interview": "Application Architecture · Factory Pattern incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Application Architecture · Factory Pattern · design review",
      "scenario": "Design pressure Application Architecture · Factory Pattern: Chọn Factory Pattern khi boundary này cần rõ ràng: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Dấu hiệu pressure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Counter-signal: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
      "symptoms": [
        "Application Architecture · Factory Pattern: change pressure chạm vào usage contract — Chọn Factory Pattern khi boundary này cần rõ ràng: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Dấu hiệu pressure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích.",
        "Application Architecture · Factory Pattern: complexity warning — Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
        "Application Architecture · Factory Pattern: invariant cần bảo toàn — Factory cô lập “tạo thế nào”, không thay thế “dùng thế nào”."
      ],
      "evidence": [
        "Application Architecture · Factory Pattern: cơ chế hiện tại — Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data.",
        "Application Architecture · Factory Pattern: ownership hiện tại — Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
        "Application Architecture · Factory Pattern: design evidence — Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior."
      ],
      "tasks": [
        "Application Architecture · Factory Pattern design task volatility: kiểm tra Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
        "Application Architecture · Factory Pattern design task direction: giữ Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
        "Application Architecture · Factory Pattern design task alternative: so sánh với Chọn Factory Pattern khi boundary này cần rõ ràng: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Dấu hiệu pressure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích.",
        "Application Architecture · Factory Pattern design task revisit: theo dõi Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior."
      ],
      "rootCause": "Application Architecture · Factory Pattern design diagnosis: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern. Failure pressure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
      "decision": "Decision rule: Chọn Factory Pattern khi boundary này cần rõ ràng: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Dấu hiệu pressure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Counter-signal cần cân nhắc: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
      "solution": [
        "Giữ invariant Factory cô lập “tạo thế nào”, không thay thế “dùng thế nào”. khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
        "Không che mất evidence vận hành: Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior."
      ],
      "verification": [
        "Application Architecture · Factory Pattern design verification contract: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
        "Application Architecture · Factory Pattern design verification integration: Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data.",
        "Application Architecture · Factory Pattern design verification regression: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency."
      ],
      "tradeoffs": [
        "Simplicity: Chọn Factory Pattern khi boundary này cần rõ ràng: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Dấu hiệu pressure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích.",
        "Indirection/coupling: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
        "Failure/maintenance cost: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency."
      ],
      "interview": "Application Architecture · Factory Pattern design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data.",
    "Ownership — Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
    "Failure — Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
    "Evidence — Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior.",
    "Usage decision — Chọn Factory Pattern khi boundary này cần rõ ràng: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Dấu hiệu pressure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích.",
    "Memory cue — Factory cô lập “tạo thế nào”, không thay thế “dùng thế nào”."
  ],
  "glossaryFocus": [
    "Object Creation",
    "Construction Policy",
    "Named Constructor",
    "Factory Method",
    "Abstract Factory",
    "Boundary",
    "Abstraction",
    "Coupling",
    "Cohesion",
    "Dependency Direction",
    "Composition Root",
    "Invariant",
    "Trade-off",
    "Indirection Cost",
    "Observability",
    "Regression Test",
    "Contract Test"
  ],
  "codeSamples": [
    {
      "title": "Factory Pattern — illustrative shape",
      "language": "php",
      "code": "final class ExporterFactory { public function make(Format $format): Exporter { return match ($format) { Format::Csv => new CsvExporter(), Format::Pdf => new PdfExporter() }; } }",
      "explanation": "Application Architecture · Factory Pattern — Factory Pattern — illustrative shape. make, $format, Format::Csv. Mechanism: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency."
    }
  ],
  "advancedStudy": {
    "mechanismChain": "Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data.",
    "runtimeTrace": "Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data. Runtime lens: Factory cô lập “tạo thế nào”, không thay thế “dùng thế nào”.",
    "ownership": "Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
    "diagnosticPlaybook": "Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior.",
    "misconception": "Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
    "apiBoundary": "Chọn Factory Pattern khi boundary này cần rõ ràng: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Dấu hiệu pressure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern.",
    "failureContract": "Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency. Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency.",
    "productionQA": [
      {
        "question": "Application Architecture · Factory Pattern [variation, locator, giau, creation, caller, container, nhieu] — Factory Pattern: observable evidence nào đáng tin trước khi sửa code?",
        "answer": "Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Failure contract: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency."
      },
      {
        "question": "Application Architecture · Factory Pattern [variant, trung, selection, constructor, concern, thuong, service]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data. Owner/boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern. Evidence: Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior."
      },
      {
        "question": "Application Architecture · Factory Pattern [abstract, giau, creation, return, pattern, nhieu, method]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency. Boundary cần assert: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern."
      },
      {
        "question": "Application Architecture · Factory Pattern [locator, selection, constructor, construction, named, service, illustrative]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Chọn Factory Pattern khi boundary này cần rõ ràng: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Dấu hiệu pressure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Reconsider khi: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency."
      }
    ]
  },
  "revisionQA": {
    "recall": [
      {
        "question": "Application Architecture · Factory Pattern [service, indirection, variant, locator, creation, pattern, factory]: cơ chế cốt lõi là gì?",
        "answer": "Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data."
      },
      {
        "question": "Application Architecture · Factory Pattern [method, variation, abstract, trung, constructor, named, logic]: owner quan trọng nhất là ai?",
        "answer": "Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern."
      },
      {
        "question": "Application Architecture · Factory Pattern [illustrative, variant, locator, giau, return, factory, container]: failure nào cần nhớ?",
        "answer": "Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency."
      }
    ],
    "explain": [
      {
        "question": "Application Architecture · Factory Pattern [indirection, abstract, trung, selection, construction, logic, thuong]: trace runtime theo mental model nào?",
        "answer": "Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data. Memory cue: Factory cô lập “tạo thế nào”, không thay thế “dùng thế nào”."
      },
      {
        "question": "Application Architecture · Factory Pattern [variation, locator, giau, creation, caller, container, nhieu]: vì sao ownership đặt như vậy?",
        "answer": "Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern."
      },
      {
        "question": "Application Architecture · Factory Pattern [variant, trung, selection, constructor, concern, thuong, service]: vì sao debug bắt đầu từ evidence?",
        "answer": "Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior."
      }
    ],
    "apply": [
      {
        "question": "Application Architecture · Factory Pattern [abstract, giau, creation, return, pattern, nhieu, method]: bước điều tra incident đầu tiên?",
        "answer": "Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Failure cần xác nhận: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency."
      },
      {
        "question": "Application Architecture · Factory Pattern [locator, selection, constructor, construction, named, service, illustrative]: pressure nào biện minh abstraction?",
        "answer": "Chọn Factory Pattern khi boundary này cần rõ ràng: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Dấu hiệu pressure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Reconsider khi: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency."
      },
      {
        "question": "Application Architecture · Factory Pattern [trung, creation, return, caller, factory, method, indirection]: regression test sau fix khóa gì?",
        "answer": "Boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern. Failure: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Cũng không nên dùng service locator trong factory để giấu dependency."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Application Architecture · Factory Pattern [giau, constructor, construction, concern, logic, illustrative, variation]: causal mechanism cần nhớ?",
      "answer": "Factory tập trung construction khi object cần nhiều dependency, policy, variant hoặc invariant mà caller không nên biết. Nó khác Laravel model factory dùng cho test data. Memory cue: Factory cô lập “tạo thế nào”, không thay thế “dùng thế nào”."
    },
    {
      "question": "Application Architecture · Factory Pattern [selection, return, caller, pattern, container, indirection, variant]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Factory Pattern: Factory chỉ `return new Foo()` không có variation/invariant thường vô ích. Evidence boundary: Factory sở hữu creation decision; object được tạo sở hữu runtime behavior."
    },
    {
      "question": "Application Architecture · Factory Pattern [creation, construction, concern, named, thuong, variation, abstract]: boundary nào tách framework và application?",
      "answer": "Factory sở hữu creation decision; object được tạo sở hữu runtime behavior. Container có thể tạo factory, nhưng factory vẫn giữ domain/application selection logic nếu selection không phải DI concern."
    }
  ],
  "topicDetails": [],
  "interviewQuestions": [
    "Factory Pattern: mechanism nào quyết định behavior này?",
    "Factory Pattern: owner nào giữ state hoặc decision?",
    "Factory Pattern: failure nào cần tái hiện trước?",
    "Factory Pattern: trace nào bắt đầu tại API seam?",
    "Factory Pattern: evidence nào bác bỏ hypothesis đầu tiên?",
    "Factory Pattern: application code có thể xuyên boundary ở đâu?",
    "Factory Pattern: regression nào khóa failure quan trọng nhất?",
    "Factory Pattern: khi nào direct framework use tốt hơn abstraction?",
    "Factory Pattern: production signal nào khiến bạn đổi decision?",
    "Factory Pattern: dạy concept này bằng một memory cue?"
  ]
};
