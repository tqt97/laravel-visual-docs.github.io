window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["dto"]={
  "title": "DTO",
  "kind": "Application Architecture",
  "level": "Pattern",
  "summary": "DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát.",
  "flow": {
    "title": "DTO — responsibility flow",
    "nodes": [
      [
        "Entry point",
        "Transport / caller"
      ],
      [
        "Boundary",
        "DTO"
      ],
      [
        "Core responsibility",
        "DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output …"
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
      "DTO: DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát. Memory: DTO = typed envelope qua boundary."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "DTO mechanism: DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không…; runtime: DTO runtime map: Entry point → Transport / caller → Boundary → DTO → Core responsibility → DTO tạo snapshot dữ liệu có schema…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "DTO ownership: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra…; seam: DTO — illustrative shape: CreateOrderData → from → StoreOrderRequest → self → integer → validated. DTO sở hữu shape và type của…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "DTO diagnostic: DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data…; failure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc…."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "DTO / DTO — illustrative shape: DTO — illustrative shape: CreateOrderData → from → StoreOrderRequest → self → integer → validated. DTO sở hữu shape và type của data transfer; không nên sở hữu…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "DTO misconception: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service…; cost: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc…."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "DTO interview: DTO: giải thích mechanism “DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary.”, rồi defend boundary “DTO sở hữu shape và type…; evidence: DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape…."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "DTO root cause: DTO: DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Root failure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Decision: DTO: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Integration decision: DTO — illustrative shape: CreateOrderData → from → StoreOrderRequest → self → integer → validated."
    ]
  ],
  "sources": [
    "https://martinfowler.com/eaaCatalog/dataTransferObject.html",
    "https://laravel.com/docs/13.x/requests"
  ],
  "learningGoals": [
    "DTO: diễn giải mental model “DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary.”.",
    "DTO: trace DTO → DTO → DTO; đánh dấu state/ownership handoff.",
    "DTO: debug bằng “DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract.”.",
    "DTO: phản biện “DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract.”."
  ],
  "checkpoints": [
    "DTO: DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary.",
    "DTO: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp.",
    "DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract.",
    "DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract."
  ],
  "readingPath": "Bắt đầu từ mental model của DTO; đi qua DTO → DTO → DTO; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "visuals": [
    {
      "title": "DTO — responsibility flow",
      "nodes": [
        [
          "Entry point",
          "Transport / caller"
        ],
        [
          "Boundary",
          "DTO"
        ],
        [
          "Core responsibility",
          "DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output …"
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
      "title": "DTO — boundary map",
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
          "DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay b…"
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
      "title": "DTO — failure & review checkpoints",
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
          "DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là…"
        ],
        [
          "Decision",
          "Keep / simplify / evolve"
        ]
      ]
    }
  ],
  "deepDive": {
    "mechanism": "DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát.",
    "boundary": "DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
    "diagnostic": "DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp.",
    "misconception": "DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
    "memory": "DTO = typed envelope qua boundary."
  },
  "mastery": {
    "mechanism": "DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát.",
    "usage": "Chọn DTO khi boundary này cần rõ ràng: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Dấu hiệu pressure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract.",
    "pitfalls": "DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
    "interview": "DTO: giải thích mechanism “DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary.”, rồi defend boundary “DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp.”.",
    "memory": "DTO = typed envelope qua boundary."
  },
  "interviewQA": [
    {
      "question": "Application Architecture · DTO [type, array, explicit, serialization, bien, anemic, typed] — DTO: Data Transfer Object giữ vai trò gì trong runtime?",
      "expectedAnswer": "DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát. Memory cue: DTO = typed envelope qua boundary.",
      "seniorSignal": "Application Architecture · DTO · senior 1: DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát.",
      "followUp": "Application Architecture · DTO · follow-up 1: nếu “DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract, Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · DTO [persistence, tieu, lieu, soat, khoi, envelope, immutable] — DTO: ai sở hữu Serialization Boundary và ai chỉ consume nó?",
      "expectedAnswer": "DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
      "seniorSignal": "Application Architecture · DTO · senior 2: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
      "followUp": "Application Architecture · DTO · follow-up 2: nếu “DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract, Evidence boundary: DTO sở hữu shape và type của data transfer; không nên…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · DTO [factory, explicit, serialization, eloquent, service, typed, mapping] — DTO: signal nào chứng minh lỗi thuộc Data Transfer Object?",
      "expectedAnswer": "DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp.",
      "seniorSignal": "Application Architecture · DTO · senior 3: DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp.",
      "followUp": "Application Architecture · DTO · follow-up 3: nếu “DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp, Validation có thể xảy ra trước khi tạo DTO…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · DTO [array, lieu, soat, container, associative, immutable, schema] — Misconception nguy hiểm nhất về DTO là gì?",
      "expectedAnswer": "DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO. Mechanism liên quan: DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát.",
      "seniorSignal": "Application Architecture · DTO · senior 4: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
      "followUp": "Application Architecture · DTO · follow-up 4: nếu “DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary, Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · DTO [tieu, serialization, eloquent, bien, snapshot, mapping, duplicate] — Application Architecture · DTO: sample “DTO — illustrative shape” dùng __construct, $customerId, $lines; boundary evidence ở đâu?",
      "expectedAnswer": "Application Architecture · DTO — DTO — illustrative shape. __construct, $customerId, $lines. Mechanism: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
      "seniorSignal": "Application Architecture · DTO · senior 5: Application Architecture · DTO — DTO — illustrative shape. __construct, $customerId, $lines. Mechanism: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
      "followUp": "Application Architecture · DTO · follow-up 5: nếu “DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract, Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · DTO [explicit, soat, container, khoi, transfer, schema, type] — Application Architecture · DTO: state nào đổi quanh state?",
      "expectedAnswer": "DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát. Owner: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
      "seniorSignal": "Application Architecture · DTO · senior 6: DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát.",
      "followUp": "Application Architecture · DTO · follow-up 6: nếu “DTO = typed envelope qua boundary,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · DTO [lieu, eloquent, bien, service, anemic, duplicate, persistence] — Application Architecture · DTO: direct API cho Regression Test hay abstraction cho boundary?",
      "expectedAnswer": "Chọn DTO khi boundary này cần rõ ràng: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Dấu hiệu pressure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Cost/failure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
      "seniorSignal": "Application Architecture · DTO · senior 7: Chọn DTO khi boundary này cần rõ ràng: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Dấu hiệu pressure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract.",
      "followUp": "Application Architecture · DTO · follow-up 7: nếu “DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract, Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · DTO [serialization, container, khoi, associative, envelope, type, factory] — Application Architecture · DTO: hypothesis cho incident contract là gì?",
      "expectedAnswer": "Failure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO. Evidence: DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp.",
      "seniorSignal": "Application Architecture · DTO · senior 8: DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp.",
      "followUp": "Application Architecture · DTO · follow-up 8: nếu “DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp, Validation có thể xảy ra trước khi tạo DTO…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · DTO [soat, bien, service, snapshot, typed, persistence, array] — Application Architecture · DTO: failure mode đổi trong Application Architecture · DTO, invariant Contract Test nào phải giữ?",
      "expectedAnswer": "Invariant: DTO = typed envelope qua boundary. Boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
      "seniorSignal": "Application Architecture · DTO · senior 9: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
      "followUp": "Application Architecture · DTO · follow-up 9: nếu “Chọn DTO khi boundary này cần rõ ràng: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp, Dấu…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · DTO [eloquent, khoi, associative, transfer, immutable, factory, tieu] — Giải thích Application Architecture · DTO trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát. Failure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO. Evidence: DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp.",
      "seniorSignal": "Application Architecture · DTO · senior 10: DTO = typed envelope qua boundary.",
      "followUp": "Application Architecture · DTO · follow-up 10: nếu “DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract, Evidence boundary: DTO sở hữu shape và type của data transfer; không nên…” đổi, retest điều gì?"
    }
  ],
  "caseStudies": [
    {
      "title": "Application Architecture · DTO · incident investigation",
      "scenario": "Incident Application Architecture · DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
      "symptoms": [
        "Application Architecture · DTO: symptom cần đối chiếu với owner — DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
        "Application Architecture · DTO: runtime evidence — DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát.",
        "Application Architecture · DTO: failure hypothesis — DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO."
      ],
      "evidence": [
        "Application Architecture · DTO: evidence ưu tiên — DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp.",
        "Application Architecture · DTO: expected invariant — DTO = typed envelope qua boundary.",
        "Application Architecture · DTO: usage contract liên quan — Chọn DTO khi boundary này cần rõ ràng: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Dấu hiệu pressure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract."
      ],
      "tasks": [
        "Application Architecture · DTO task owner: đối chiếu DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
        "Application Architecture · DTO task timeline: trace DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát.",
        "Application Architecture · DTO task reproduction: tái hiện DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
        "Application Architecture · DTO task regression: khóa evidence DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp."
      ],
      "rootCause": "Application Architecture · DTO root-cause hypothesis: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO. Evidence: DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp.",
      "decision": "Correction nên phục hồi boundary của Application Architecture · DTO: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
      "solution": [
        "Sửa đúng owner theo boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
        "Giữ runtime contract được mô tả bởi: DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát.",
        "Thêm observability/regression dựa trên: DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp."
      ],
      "verification": [
        "Application Architecture · DTO verification trước sửa: chứng minh DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
        "Application Architecture · DTO verification boundary: assert DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
        "Application Architecture · DTO verification sau sửa: quan sát DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp."
      ],
      "tradeoffs": [
        "Correctness: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
        "Boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
        "Operational visibility: DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp."
      ],
      "interview": "Application Architecture · DTO incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Application Architecture · DTO · design review",
      "scenario": "Design pressure Application Architecture · DTO: Chọn DTO khi boundary này cần rõ ràng: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Dấu hiệu pressure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Counter-signal: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
      "symptoms": [
        "Application Architecture · DTO: change pressure chạm vào usage contract — Chọn DTO khi boundary này cần rõ ràng: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Dấu hiệu pressure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract.",
        "Application Architecture · DTO: complexity warning — DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
        "Application Architecture · DTO: invariant cần bảo toàn — DTO = typed envelope qua boundary."
      ],
      "evidence": [
        "Application Architecture · DTO: cơ chế hiện tại — DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát.",
        "Application Architecture · DTO: ownership hiện tại — DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
        "Application Architecture · DTO: design evidence — DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp."
      ],
      "tasks": [
        "Application Architecture · DTO design task volatility: kiểm tra DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
        "Application Architecture · DTO design task direction: giữ DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
        "Application Architecture · DTO design task alternative: so sánh với Chọn DTO khi boundary này cần rõ ràng: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Dấu hiệu pressure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract.",
        "Application Architecture · DTO design task revisit: theo dõi DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp."
      ],
      "rootCause": "Application Architecture · DTO design diagnosis: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích. Failure pressure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
      "decision": "Decision rule: Chọn DTO khi boundary này cần rõ ràng: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Dấu hiệu pressure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Counter-signal cần cân nhắc: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
      "solution": [
        "Giữ invariant DTO = typed envelope qua boundary. khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
        "Không che mất evidence vận hành: DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp."
      ],
      "verification": [
        "Application Architecture · DTO design verification contract: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
        "Application Architecture · DTO design verification integration: DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát.",
        "Application Architecture · DTO design verification regression: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO."
      ],
      "tradeoffs": [
        "Simplicity: Chọn DTO khi boundary này cần rõ ràng: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Dấu hiệu pressure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract.",
        "Indirection/coupling: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
        "Failure/maintenance cost: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO."
      ],
      "interview": "Application Architecture · DTO design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát.",
    "Ownership — DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
    "Failure — DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
    "Evidence — DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp.",
    "Usage decision — Chọn DTO khi boundary này cần rõ ràng: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Dấu hiệu pressure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract.",
    "Memory cue — DTO = typed envelope qua boundary."
  ],
  "glossaryFocus": [
    "Data Transfer Object",
    "Serialization Boundary",
    "Immutable DTO",
    "Input Contract",
    "Output Contract",
    "Mapping",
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
      "title": "DTO — illustrative shape",
      "language": "php",
      "code": "final readonly class CreateOrderData { public function __construct(public int $customerId, public array $lines) {} public static function from(StoreOrderRequest $r): self { return new self($r->integer('customer_id'), $r->validated('lines')); } }",
      "explanation": "Application Architecture · DTO — DTO — illustrative shape. __construct, $customerId, $lines. Mechanism: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO."
    }
  ],
  "advancedStudy": {
    "mechanismChain": "DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát.",
    "runtimeTrace": "DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát. Runtime lens: DTO = typed envelope qua boundary.",
    "ownership": "DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
    "diagnosticPlaybook": "DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp.",
    "misconception": "DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
    "apiBoundary": "Chọn DTO khi boundary này cần rõ ràng: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Dấu hiệu pressure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích.",
    "failureContract": "DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO. DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO.",
    "productionQA": [
      {
        "question": "Application Architecture · DTO [associative, anemic, typed, mapping, persistence, serialization, eloquent] — DTO: observable evidence nào đáng tin trước khi sửa code?",
        "answer": "DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Failure contract: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO."
      },
      {
        "question": "Application Architecture · DTO [snapshot, envelope, immutable, schema, factory, soat, container]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát. Owner/boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích. Evidence: DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp."
      },
      {
        "question": "Application Architecture · DTO [transfer, typed, mapping, duplicate, array, eloquent, bien]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO. Boundary cần assert: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích."
      },
      {
        "question": "Application Architecture · DTO [anemic, immutable, schema, type, tieu, container, khoi]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Chọn DTO khi boundary này cần rõ ràng: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Dấu hiệu pressure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Reconsider khi: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO."
      }
    ]
  },
  "revisionQA": {
    "recall": [
      {
        "question": "Application Architecture · DTO [container, service, snapshot, anemic, mapping, array, explicit]: cơ chế cốt lõi là gì?",
        "answer": "DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát."
      },
      {
        "question": "Application Architecture · DTO [bien, associative, transfer, envelope, schema, tieu, lieu]: owner quan trọng nhất là ai?",
        "answer": "DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích."
      },
      {
        "question": "Application Architecture · DTO [khoi, snapshot, anemic, typed, duplicate, explicit, serialization]: failure nào cần nhớ?",
        "answer": "DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO."
      }
    ],
    "explain": [
      {
        "question": "Application Architecture · DTO [service, transfer, envelope, immutable, type, lieu, soat]: trace runtime theo mental model nào?",
        "answer": "DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát. Memory cue: DTO = typed envelope qua boundary."
      },
      {
        "question": "Application Architecture · DTO [associative, anemic, typed, mapping, persistence, serialization, eloquent]: vì sao ownership đặt như vậy?",
        "answer": "DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích."
      },
      {
        "question": "Application Architecture · DTO [snapshot, envelope, immutable, schema, factory, soat, container]: vì sao debug bắt đầu từ evidence?",
        "answer": "DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp."
      }
    ],
    "apply": [
      {
        "question": "Application Architecture · DTO [transfer, typed, mapping, duplicate, array, eloquent, bien]: bước điều tra incident đầu tiên?",
        "answer": "DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Failure cần xác nhận: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO."
      },
      {
        "question": "Application Architecture · DTO [anemic, immutable, schema, type, tieu, container, khoi]: pressure nào biện minh abstraction?",
        "answer": "Chọn DTO khi boundary này cần rõ ràng: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Dấu hiệu pressure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Reconsider khi: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO."
      },
      {
        "question": "Application Architecture · DTO [envelope, mapping, duplicate, persistence, explicit, bien, service]: regression test sau fix khóa gì?",
        "answer": "Boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích. Failure: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Sai lầm là biến DTO thành duplicate model hoặc nhét container/service vào DTO."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Application Architecture · DTO [typed, schema, type, factory, lieu, khoi, associative]: causal mechanism cần nhớ?",
      "answer": "DTO tạo snapshot dữ liệu có schema rõ khi đi qua boundary. Nó tách input/output contract khỏi Request, Eloquent model và associative array không kiểm soát. Memory cue: DTO = typed envelope qua boundary."
    },
    {
      "question": "Application Architecture · DTO [immutable, duplicate, persistence, array, serialization, service, snapshot]: behavior lệch; evidence nào kiểm trước?",
      "answer": "DTO: DTO “anemic” không phải vấn đề; mục tiêu của nó là explicit contract. Evidence boundary: DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp."
    },
    {
      "question": "Application Architecture · DTO [mapping, type, factory, tieu, soat, associative, transfer]: boundary nào tách framework và application?",
      "answer": "DTO sở hữu shape và type của data transfer; không nên sở hữu persistence hay business behavior phức tạp. Validation có thể xảy ra trước khi tạo DTO hoặc qua factory có chủ đích."
    }
  ],
  "topicDetails": [],
  "interviewQuestions": [
    "DTO: mechanism nào quyết định behavior này?",
    "DTO: owner nào giữ state hoặc decision?",
    "DTO: failure nào cần tái hiện trước?",
    "DTO: trace nào bắt đầu tại API seam?",
    "DTO: evidence nào bác bỏ hypothesis đầu tiên?",
    "DTO: application code có thể xuyên boundary ở đâu?",
    "DTO: regression nào khóa failure quan trọng nhất?",
    "DTO: khi nào direct framework use tốt hơn abstraction?",
    "DTO: production signal nào khiến bạn đổi decision?",
    "DTO: dạy concept này bằng một memory cue?"
  ]
};
