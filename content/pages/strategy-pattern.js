window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["strategy-pattern"]={
  "title": "Strategy Pattern",
  "kind": "Application Architecture",
  "level": "Pattern",
  "summary": "Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.",
  "flow": {
    "title": "Strategy Pattern — responsibility flow",
    "nodes": [
      [
        "Entry point",
        "Transport / caller"
      ],
      [
        "Boundary",
        "Strategy Pattern"
      ],
      [
        "Core responsibility",
        "Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọ…"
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
      "Strategy Pattern: Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow. Memory: Strategy = cùng mục tiêu, nhiều cách thực hiện, caller không cần biết chi tiết."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Strategy Pattern mechanism: Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow; runtime: Strategy Pattern runtime map: Entry point → Transport / caller → Boundary → Strategy Pattern → Core responsibility → Strategy tách một family of…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Strategy Pattern ownership: Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes; seam: Strategy Pattern — illustrative shape: PaymentGateway → charge → Money → Receipt → Checkout. Strategy contract nên ổn định ở capability level.…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Strategy Pattern diagnostic: Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở…; failure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc…."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Strategy Pattern / Strategy Pattern — illustrative shape: Strategy Pattern — illustrative shape: PaymentGateway → charge → Money → Receipt → Checkout. Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Strategy Pattern misconception: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và…; cost: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc…."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Strategy Pattern interview: Strategy Pattern: giải thích mechanism “Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào…; evidence: Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract…."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Strategy Pattern root cause: Strategy Pattern: Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow. Root failure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Decision: Strategy Pattern: Strategy contract nên ổn định ở capability level. Integration decision: Strategy Pattern — illustrative shape: PaymentGateway → charge → Money → Receipt → Checkout."
    ]
  ],
  "sources": [
    "https://refactoring.guru/design-patterns/strategy",
    "https://laravel.com/docs/13.x/container"
  ],
  "learningGoals": [
    "Strategy Pattern: diễn giải mental model “Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.”.",
    "Strategy Pattern: trace Strategy Pattern → Strategy Pattern → Strategy Pattern; đánh dấu state/ownership handoff.",
    "Strategy Pattern: debug bằng “Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering.”.",
    "Strategy Pattern: phản biện “Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering.”."
  ],
  "checkpoints": [
    "Strategy Pattern: Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.",
    "Strategy Pattern: Strategy contract nên ổn định ở capability level.",
    "Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering.",
    "Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering."
  ],
  "readingPath": "Bắt đầu từ mental model của Strategy Pattern; đi qua Strategy Pattern → Strategy Pattern → Strategy Pattern; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "visuals": [
    {
      "title": "Strategy Pattern — responsibility flow",
      "nodes": [
        [
          "Entry point",
          "Transport / caller"
        ],
        [
          "Boundary",
          "Strategy Pattern"
        ],
        [
          "Core responsibility",
          "Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọ…"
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
      "title": "Strategy Pattern — boundary map",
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
          "Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằ…"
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
      "title": "Strategy Pattern — failure & review checkpoints",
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
          "Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. S…"
        ],
        [
          "Decision",
          "Keep / simplify / evolve"
        ]
      ]
    }
  ],
  "deepDive": {
    "mechanism": "Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.",
    "boundary": "Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
    "diagnostic": "Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level.",
    "misconception": "Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa.",
    "memory": "Strategy = cùng mục tiêu, nhiều cách thực hiện, caller không cần biết chi tiết."
  },
  "mastery": {
    "mechanism": "Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.",
    "usage": "Chọn Strategy Pattern khi boundary này cần rõ ràng: Strategy contract nên ổn định ở capability level. Dấu hiệu pressure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering.",
    "pitfalls": "Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa.",
    "interview": "Strategy Pattern: giải thích mechanism “Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.”, rồi defend boundary “Strategy contract nên ổn định ở capability level.”.",
    "memory": "Strategy = cùng mục tiêu, nhiều cách thực hiện, caller không cần biết chi tiết."
  },
  "interviewQA": [
    {
      "question": "Application Architecture · Strategy Pattern [tiet, gian, caller, nhanh, cach, behaviors, thien] — Strategy Pattern: Algorithm Family quyết định behavior ở bước nào?",
      "expectedAnswer": "Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow. Memory cue: Strategy = cùng mục tiêu, nhiều cách thực hiện, caller không cần biết chi tiết.",
      "seniorSignal": "Application Architecture · Strategy Pattern · senior 1: Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.",
      "followUp": "Application Architecture · Strategy Pattern · follow-up 1: nếu “Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering, Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Strategy Pattern [selection, over, implementation, viec, flow, family, else] — Strategy Pattern chia framework responsibility và application responsibility thế nào?",
      "expectedAnswer": "Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
      "seniorSignal": "Application Architecture · Strategy Pattern · senior 2: Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
      "followUp": "Application Architecture · Strategy Pattern · follow-up 2: nếu “Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering, Evidence boundary: Strategy contract nên ổn định ở…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Strategy Pattern [infrastructure, caller, nhanh, capability, interface, thien, algorithm] — Incident Strategy Pattern: evidence đầu tiên cho Runtime Selection là gì?",
      "expectedAnswer": "Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level.",
      "seniorSignal": "Application Architecture · Strategy Pattern · senior 3: Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level.",
      "followUp": "Application Architecture · Strategy Pattern · follow-up 3: nếu “Strategy contract nên ổn định ở capability level, Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Strategy Pattern [gian, implementation, viec, level, polymorphism, else, classes] — Strategy Pattern: happy path nào có thể vỡ khi Composition Root đổi?",
      "expectedAnswer": "Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa. Mechanism liên quan: Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.",
      "seniorSignal": "Application Architecture · Strategy Pattern · senior 4: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa.",
      "followUp": "Application Architecture · Strategy Pattern · follow-up 4: nếu “Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Strategy Pattern [over, nhanh, capability, cach, engineering, algorithm, hiem] — Application Architecture · Strategy Pattern: sample “Strategy Pattern — illustrative shape” dùng charge, $amount, __construct; boundary contract ở đâu?",
      "expectedAnswer": "Application Architecture · Strategy Pattern — Strategy Pattern — illustrative shape. charge, $amount, __construct. Mechanism: Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.",
      "seniorSignal": "Application Architecture · Strategy Pattern · senior 5: Application Architecture · Strategy Pattern — Strategy Pattern — illustrative shape. charge, $amount, __construct. Mechanism: Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.",
      "followUp": "Application Architecture · Strategy Pattern · follow-up 5: nếu “Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering, Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Strategy Pattern [caller, viec, level, flow, algorithms, classes, tiet] — Application Architecture · Strategy Pattern: state nào đổi quanh failure mode?",
      "expectedAnswer": "Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow. Owner: Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
      "seniorSignal": "Application Architecture · Strategy Pattern · senior 6: Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.",
      "followUp": "Application Architecture · Strategy Pattern · follow-up 6: nếu “Strategy = cùng mục tiêu, nhiều cách thực hiện, caller không cần biết chi tiết,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Strategy Pattern [implementation, capability, cach, interface, behaviors, hiem, selection] — Application Architecture · Strategy Pattern: direct API cho Contract Test hay abstraction cho state?",
      "expectedAnswer": "Chọn Strategy Pattern khi boundary này cần rõ ràng: Strategy contract nên ổn định ở capability level. Dấu hiệu pressure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Cost/failure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa.",
      "seniorSignal": "Application Architecture · Strategy Pattern · senior 7: Chọn Strategy Pattern khi boundary này cần rõ ràng: Strategy contract nên ổn định ở capability level. Dấu hiệu pressure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering.",
      "followUp": "Application Architecture · Strategy Pattern · follow-up 7: nếu “Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering, Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Strategy Pattern [nhanh, level, flow, polymorphism, family, tiet, infrastructure] — Application Architecture · Strategy Pattern: hypothesis cho incident lifecycle là gì?",
      "expectedAnswer": "Failure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa. Evidence: Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level.",
      "seniorSignal": "Application Architecture · Strategy Pattern · senior 8: Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level.",
      "followUp": "Application Architecture · Strategy Pattern · follow-up 8: nếu “Strategy contract nên ổn định ở capability level, Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Strategy Pattern [viec, cach, interface, engineering, thien, selection, gian] — Application Architecture · Strategy Pattern: evidence đổi trong Application Architecture · Strategy Pattern, invariant runtime nào phải giữ?",
      "expectedAnswer": "Invariant: Strategy = cùng mục tiêu, nhiều cách thực hiện, caller không cần biết chi tiết. Boundary: Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
      "seniorSignal": "Application Architecture · Strategy Pattern · senior 9: Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
      "followUp": "Application Architecture · Strategy Pattern · follow-up 9: nếu “Chọn Strategy Pattern khi boundary này cần rõ ràng: Strategy contract nên ổn định ở capability level, Dấu hiệu pressure: Một interface cho hai nhánh…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Strategy Pattern [capability, flow, polymorphism, algorithms, else, infrastructure, over] — Giải thích Application Architecture · Strategy Pattern trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow. Failure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa. Evidence: Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level.",
      "seniorSignal": "Application Architecture · Strategy Pattern · senior 10: Strategy = cùng mục tiêu, nhiều cách thực hiện, caller không cần biết chi tiết.",
      "followUp": "Application Architecture · Strategy Pattern · follow-up 10: nếu “Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering, Evidence boundary: Strategy contract nên ổn định ở…” đổi, retest điều gì?"
    }
  ],
  "caseStudies": [
    {
      "title": "Application Architecture · Strategy Pattern · incident investigation",
      "scenario": "Incident Application Architecture · Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa.",
      "symptoms": [
        "Application Architecture · Strategy Pattern: symptom cần đối chiếu với owner — Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
        "Application Architecture · Strategy Pattern: runtime evidence — Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.",
        "Application Architecture · Strategy Pattern: failure hypothesis — Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa."
      ],
      "evidence": [
        "Application Architecture · Strategy Pattern: evidence ưu tiên — Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level.",
        "Application Architecture · Strategy Pattern: expected invariant — Strategy = cùng mục tiêu, nhiều cách thực hiện, caller không cần biết chi tiết.",
        "Application Architecture · Strategy Pattern: usage contract liên quan — Chọn Strategy Pattern khi boundary này cần rõ ràng: Strategy contract nên ổn định ở capability level. Dấu hiệu pressure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering."
      ],
      "tasks": [
        "Application Architecture · Strategy Pattern task owner: đối chiếu Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
        "Application Architecture · Strategy Pattern task timeline: trace Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.",
        "Application Architecture · Strategy Pattern task reproduction: tái hiện Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa.",
        "Application Architecture · Strategy Pattern task regression: khóa evidence Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level."
      ],
      "rootCause": "Application Architecture · Strategy Pattern root-cause hypothesis: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa. Evidence: Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level.",
      "decision": "Correction nên phục hồi boundary của Application Architecture · Strategy Pattern: Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
      "solution": [
        "Sửa đúng owner theo boundary: Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
        "Giữ runtime contract được mô tả bởi: Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.",
        "Thêm observability/regression dựa trên: Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level."
      ],
      "verification": [
        "Application Architecture · Strategy Pattern verification trước sửa: chứng minh Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa.",
        "Application Architecture · Strategy Pattern verification boundary: assert Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
        "Application Architecture · Strategy Pattern verification sau sửa: quan sát Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level."
      ],
      "tradeoffs": [
        "Correctness: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa.",
        "Boundary: Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
        "Operational visibility: Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level."
      ],
      "interview": "Application Architecture · Strategy Pattern incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Application Architecture · Strategy Pattern · design review",
      "scenario": "Design pressure Application Architecture · Strategy Pattern: Chọn Strategy Pattern khi boundary này cần rõ ràng: Strategy contract nên ổn định ở capability level. Dấu hiệu pressure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Counter-signal: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa.",
      "symptoms": [
        "Application Architecture · Strategy Pattern: change pressure chạm vào usage contract — Chọn Strategy Pattern khi boundary này cần rõ ràng: Strategy contract nên ổn định ở capability level. Dấu hiệu pressure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering.",
        "Application Architecture · Strategy Pattern: complexity warning — Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa.",
        "Application Architecture · Strategy Pattern: invariant cần bảo toàn — Strategy = cùng mục tiêu, nhiều cách thực hiện, caller không cần biết chi tiết."
      ],
      "evidence": [
        "Application Architecture · Strategy Pattern: cơ chế hiện tại — Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.",
        "Application Architecture · Strategy Pattern: ownership hiện tại — Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
        "Application Architecture · Strategy Pattern: design evidence — Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level."
      ],
      "tasks": [
        "Application Architecture · Strategy Pattern design task volatility: kiểm tra Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa.",
        "Application Architecture · Strategy Pattern design task direction: giữ Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
        "Application Architecture · Strategy Pattern design task alternative: so sánh với Chọn Strategy Pattern khi boundary này cần rõ ràng: Strategy contract nên ổn định ở capability level. Dấu hiệu pressure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering.",
        "Application Architecture · Strategy Pattern design task revisit: theo dõi Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level."
      ],
      "rootCause": "Application Architecture · Strategy Pattern design diagnosis: Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes. Failure pressure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa.",
      "decision": "Decision rule: Chọn Strategy Pattern khi boundary này cần rõ ràng: Strategy contract nên ổn định ở capability level. Dấu hiệu pressure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Counter-signal cần cân nhắc: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa.",
      "solution": [
        "Giữ invariant Strategy = cùng mục tiêu, nhiều cách thực hiện, caller không cần biết chi tiết. khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
        "Không che mất evidence vận hành: Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level."
      ],
      "verification": [
        "Application Architecture · Strategy Pattern design verification contract: Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
        "Application Architecture · Strategy Pattern design verification integration: Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.",
        "Application Architecture · Strategy Pattern design verification regression: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa."
      ],
      "tradeoffs": [
        "Simplicity: Chọn Strategy Pattern khi boundary này cần rõ ràng: Strategy contract nên ổn định ở capability level. Dấu hiệu pressure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering.",
        "Indirection/coupling: Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
        "Failure/maintenance cost: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa."
      ],
      "interview": "Application Architecture · Strategy Pattern design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.",
    "Ownership — Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
    "Failure — Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa.",
    "Evidence — Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level.",
    "Usage decision — Chọn Strategy Pattern khi boundary này cần rõ ràng: Strategy contract nên ổn định ở capability level. Dấu hiệu pressure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering.",
    "Memory cue — Strategy = cùng mục tiêu, nhiều cách thực hiện, caller không cần biết chi tiết."
  ],
  "glossaryFocus": [
    "Policy Object",
    "Algorithm Family",
    "Runtime Selection",
    "Composition Root",
    "Polymorphism",
    "Boundary",
    "Abstraction",
    "Coupling",
    "Cohesion",
    "Dependency Direction",
    "Invariant",
    "Trade-off",
    "Indirection Cost",
    "Observability",
    "Regression Test",
    "Contract Test"
  ],
  "codeSamples": [
    {
      "title": "Strategy Pattern — illustrative shape",
      "language": "php",
      "code": "interface PaymentGateway { public function charge(Money $amount): Receipt; } final class Checkout { public function __construct(private PaymentGateway $gateway) {} }",
      "explanation": "Application Architecture · Strategy Pattern — Strategy Pattern — illustrative shape. charge, $amount, __construct. Mechanism: Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow."
    }
  ],
  "advancedStudy": {
    "mechanismChain": "Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow.",
    "runtimeTrace": "Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow. Runtime lens: Strategy = cùng mục tiêu, nhiều cách thực hiện, caller không cần biết chi tiết.",
    "ownership": "Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
    "diagnosticPlaybook": "Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level.",
    "misconception": "Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa.",
    "apiBoundary": "Chọn Strategy Pattern khi boundary này cần rõ ràng: Strategy contract nên ổn định ở capability level. Dấu hiệu pressure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes.",
    "failureContract": "Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa. Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa.",
    "productionQA": [
      {
        "question": "Application Architecture · Strategy Pattern [polymorphism, behaviors, thien, algorithm, selection, nhanh, capability] — Debug Strategy Pattern: với Runtime Selection, kiểm state hay config trước?",
        "answer": "Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level. Failure contract: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa."
      },
      {
        "question": "Application Architecture · Strategy Pattern [engineering, family, else, classes, infrastructure, viec, level]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow. Owner/boundary: Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes. Evidence: Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level."
      },
      {
        "question": "Application Architecture · Strategy Pattern [algorithms, thien, algorithm, hiem, gian, capability, cach]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa. Boundary cần assert: Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes."
      },
      {
        "question": "Application Architecture · Strategy Pattern [behaviors, else, classes, tiet, over, level, flow]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Chọn Strategy Pattern khi boundary này cần rõ ràng: Strategy contract nên ổn định ở capability level. Dấu hiệu pressure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Reconsider khi: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa."
      }
    ]
  },
  "revisionQA": {
    "recall": [
      {
        "question": "Application Architecture · Strategy Pattern [level, interface, engineering, behaviors, algorithm, gian, caller]: cơ chế cốt lõi là gì?",
        "answer": "Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow."
      },
      {
        "question": "Application Architecture · Strategy Pattern [cach, polymorphism, algorithms, family, classes, over, implementation]: owner quan trọng nhất là ai?",
        "answer": "Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes."
      },
      {
        "question": "Application Architecture · Strategy Pattern [flow, engineering, behaviors, thien, hiem, caller, nhanh]: failure nào cần nhớ?",
        "answer": "Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa."
      }
    ],
    "explain": [
      {
        "question": "Application Architecture · Strategy Pattern [interface, algorithms, family, else, tiet, implementation, viec]: trace runtime theo mental model nào?",
        "answer": "Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow. Memory cue: Strategy = cùng mục tiêu, nhiều cách thực hiện, caller không cần biết chi tiết."
      },
      {
        "question": "Application Architecture · Strategy Pattern [polymorphism, behaviors, thien, algorithm, selection, nhanh, capability]: vì sao ownership đặt như vậy?",
        "answer": "Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes."
      },
      {
        "question": "Application Architecture · Strategy Pattern [engineering, family, else, classes, infrastructure, viec, level]: vì sao debug bắt đầu từ evidence?",
        "answer": "Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level."
      }
    ],
    "apply": [
      {
        "question": "Application Architecture · Strategy Pattern [algorithms, thien, algorithm, hiem, gian, capability, cach]: bước điều tra incident đầu tiên?",
        "answer": "Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level. Failure cần xác nhận: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa."
      },
      {
        "question": "Application Architecture · Strategy Pattern [behaviors, else, classes, tiet, over, level, flow]: pressure nào biện minh abstraction?",
        "answer": "Chọn Strategy Pattern khi boundary này cần rõ ràng: Strategy contract nên ổn định ở capability level. Dấu hiệu pressure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Reconsider khi: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa."
      },
      {
        "question": "Application Architecture · Strategy Pattern [family, algorithm, hiem, selection, caller, cach, interface]: regression test sau fix khóa gì?",
        "answer": "Boundary: Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes. Failure: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Strategy đáng dùng khi behavior biến thiên độc lập và selection có ý nghĩa."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Application Architecture · Strategy Pattern [thien, classes, tiet, infrastructure, implementation, flow, polymorphism]: causal mechanism cần nhớ?",
      "answer": "Strategy tách một family of algorithms/behaviors sau cùng contract để caller chọn implementation theo policy/context mà không nhúng if/else vào core flow. Memory cue: Strategy = cùng mục tiêu, nhiều cách thực hiện, caller không cần biết chi tiết."
    },
    {
      "question": "Application Architecture · Strategy Pattern [else, hiem, selection, gian, nhanh, interface, engineering]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Strategy Pattern: Một interface cho hai nhánh đơn giản hiếm thay đổi có thể là over-engineering. Evidence boundary: Strategy contract nên ổn định ở capability level."
    },
    {
      "question": "Application Architecture · Strategy Pattern [algorithm, tiet, infrastructure, over, viec, polymorphism, algorithms]: boundary nào tách framework và application?",
      "answer": "Strategy contract nên ổn định ở capability level. Việc chọn strategy có thể nằm ở composition root/factory/container, tránh để domain code biết infrastructure classes."
    }
  ],
  "topicDetails": [],
  "interviewQuestions": [
    "Strategy Pattern: mechanism nào quyết định behavior này?",
    "Strategy Pattern: owner nào giữ state hoặc decision?",
    "Strategy Pattern: failure nào cần tái hiện trước?",
    "Strategy Pattern: trace nào bắt đầu tại API seam?",
    "Strategy Pattern: evidence nào bác bỏ hypothesis đầu tiên?",
    "Strategy Pattern: application code có thể xuyên boundary ở đâu?",
    "Strategy Pattern: regression nào khóa failure quan trọng nhất?",
    "Strategy Pattern: khi nào direct framework use tốt hơn abstraction?",
    "Strategy Pattern: production signal nào khiến bạn đổi decision?",
    "Strategy Pattern: dạy concept này bằng một memory cue?"
  ]
};
