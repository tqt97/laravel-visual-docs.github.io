window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["hexagonal"]={
  "title": "Hexagonal Architecture",
  "kind": "Application Architecture",
  "level": "Architecture",
  "summary": "Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core.",
  "flow": {
    "title": "Hexagonal Architecture — responsibility flow",
    "nodes": [
      [
        "Entry point",
        "Transport / caller"
      ],
      [
        "Boundary",
        "Hexagonal Architecture"
      ],
      [
        "Core responsibility",
        "Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài…"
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
      "Hexagonal Architecture: Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core. Memory: Core nói bằng ports; thế giới ngoài nói qua adapters."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Hexagonal Architecture mechanism: Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction…; runtime: Hexagonal Architecture runtime map: Entry point → Transport / caller → Boundary → Hexagonal Architecture → Core responsibility → Hexagonal Architecture đặt application/domain ở…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Hexagonal Architecture ownership: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound…; seam: Hexagonal Architecture — illustrative shape: ReserveInventory → reserve → OrderId → StockRequest → Reservation → HTTP → EloquentInventory. Inbound ports biểu diễn…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Hexagonal Architecture diagnostic: Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases;…; failure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và…."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Hexagonal Architecture / Hexagonal Architecture — illustrative shape: Hexagonal Architecture — illustrative shape: ReserveInventory → reserve → OrderId → StockRequest → Reservation → HTTP → EloquentInventory. Inbound ports biểu diễn use cases; outbound ports biểu diễn…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Hexagonal Architecture misconception: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests; cost: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và…."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Hexagonal Architecture interview: Hexagonal Architecture: giải thích mechanism “Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue,…; evidence: Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports…."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Hexagonal Architecture root cause: Hexagonal Architecture: Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Root failure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Decision: Hexagonal Architecture: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Integration decision: Hexagonal Architecture — illustrative shape: ReserveInventory → reserve → OrderId → StockRequest → Reservation → HTTP → EloquentInventory."
    ]
  ],
  "sources": [
    "https://alistair.cockburn.us/hexagonal-architecture/",
    "https://laravel.com/docs/13.x/container"
  ],
  "learningGoals": [
    "Hexagonal Architecture: diễn giải mental model “Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations.”.",
    "Hexagonal Architecture: trace Hexagonal Architecture → Hexagonal Architecture → Hexagonal Architecture; đánh dấu state/ownership handoff.",
    "Hexagonal Architecture: debug bằng “Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục.”.",
    "Hexagonal Architecture: phản biện “Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục.”."
  ],
  "checkpoints": [
    "Hexagonal Architecture: Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations.",
    "Hexagonal Architecture: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần.",
    "Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục.",
    "Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục."
  ],
  "readingPath": "Bắt đầu từ mental model của Hexagonal Architecture; đi qua Hexagonal Architecture → Hexagonal Architecture → Hexagonal Architecture; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "visuals": [
    {
      "title": "Hexagonal Architecture — responsibility flow",
      "nodes": [
        [
          "Entry point",
          "Transport / caller"
        ],
        [
          "Boundary",
          "Hexagonal Architecture"
        ],
        [
          "Core responsibility",
          "Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài…"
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
      "title": "Hexagonal Architecture — boundary map",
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
          "Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cầ…"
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
      "title": "Hexagonal Architecture — failure & review checkpoints",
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
          "Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì c…"
        ],
        [
          "Decision",
          "Keep / simplify / evolve"
        ]
      ]
    }
  ],
  "deepDive": {
    "mechanism": "Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core.",
    "boundary": "Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
    "diagnostic": "Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần.",
    "misconception": "Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests.",
    "memory": "Core nói bằng ports; thế giới ngoài nói qua adapters."
  },
  "mastery": {
    "mechanism": "Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core.",
    "usage": "Chọn Hexagonal Architecture khi boundary này cần rõ ràng: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Dấu hiệu pressure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục.",
    "pitfalls": "Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests.",
    "interview": "Hexagonal Architecture: giải thích mechanism “Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations.”, rồi defend boundary “Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần.”.",
    "memory": "Core nói bằng ports; thế giới ngoài nói qua adapters."
  },
  "interviewQA": [
    {
      "question": "Application Architecture · Hexagonal Architecture [gioi, cases, adapters, port, commands, clients, folder] — Hexagonal Architecture: Ports and Adapters giữ vai trò gì trong runtime?",
      "expectedAnswer": "Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core. Memory cue: Core nói bằng ports; thế giới ngoài nói qua adapters.",
      "seniorSignal": "Application Architecture · Hexagonal Architecture · senior 1: Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core.",
      "followUp": "Application Architecture · Hexagonal Architecture · follow-up 1: nếu “Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục, Boundary được chứng minh bằng dependency…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Hexagonal Architecture [controllers, hint, huong, tiep, bieu, inbound, ports] — Hexagonal Architecture: ai sở hữu Inbound Port và ai chỉ consume nó?",
      "expectedAnswer": "Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
      "seniorSignal": "Application Architecture · Hexagonal Architecture · senior 2: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
      "followUp": "Application Architecture · Hexagonal Architecture · follow-up 2: nếu “Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục, Evidence boundary:…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Hexagonal Architecture [vendor, adapters, port, architecture, khai, folder, trien] — Hexagonal Architecture: signal nào chứng minh lỗi thuộc Ports and Adapters?",
      "expectedAnswer": "Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần.",
      "seniorSignal": "Application Architecture · Hexagonal Architecture · senior 3: Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần.",
      "followUp": "Application Architecture · Hexagonal Architecture · follow-up 3: nếu “Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần, Laravel controllers/jobs/commands là inbound adapters;…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Hexagonal Architecture [cases, huong, tiep, capability, integrations, ports, trung] — Misconception nguy hiểm nhất về Hexagonal Architecture là gì?",
      "expectedAnswer": "Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests. Mechanism liên quan: Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core.",
      "seniorSignal": "Application Architecture · Hexagonal Architecture · senior 4: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests.",
      "followUp": "Application Architecture · Hexagonal Architecture · follow-up 4: nếu “Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations,…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Hexagonal Architecture [hint, port, architecture, commands, hexagonal, trien, giao] — Application Architecture · Hexagonal Architecture: sample “Hexagonal Architecture — illustrative shape” dùng reserve, $order, $request; boundary Coupling ở đâu?",
      "expectedAnswer": "Application Architecture · Hexagonal Architecture — Hexagonal Architecture — illustrative shape. reserve, $order, $request. Mechanism: Core nói bằng ports; thế giới ngoài nói qua adapters.",
      "seniorSignal": "Application Architecture · Hexagonal Architecture · senior 5: Application Architecture · Hexagonal Architecture — Hexagonal Architecture — illustrative shape. reserve, $order, $request. Mechanism: Core nói bằng ports; thế giới ngoài nói qua adapters.",
      "followUp": "Application Architecture · Hexagonal Architecture · follow-up 5: nếu “Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục, Boundary được chứng minh bằng dependency…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Hexagonal Architecture [adapters, tiep, capability, bieu, outbound, trung, gioi] — Application Architecture · Hexagonal Architecture: state nào đổi quanh Boundary?",
      "expectedAnswer": "Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core. Owner: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
      "seniorSignal": "Application Architecture · Hexagonal Architecture · senior 6: Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core.",
      "followUp": "Application Architecture · Hexagonal Architecture · follow-up 6: nếu “Core nói bằng ports; thế giới ngoài nói qua adapters,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Hexagonal Architecture [huong, architecture, commands, khai, clients, giao, controllers] — Application Architecture · Hexagonal Architecture: direct API cho Outbound Port hay abstraction cho Dependency Direction?",
      "expectedAnswer": "Chọn Hexagonal Architecture khi boundary này cần rõ ràng: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Dấu hiệu pressure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Cost/failure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests.",
      "seniorSignal": "Application Architecture · Hexagonal Architecture · senior 7: Chọn Hexagonal Architecture khi boundary này cần rõ ràng: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Dấu hiệu pressure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục.",
      "followUp": "Application Architecture · Hexagonal Architecture · follow-up 7: nếu “Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục, Boundary được chứng minh bằng dependency…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Hexagonal Architecture [port, capability, bieu, integrations, inbound, gioi, vendor] — Application Architecture · Hexagonal Architecture: hypothesis cho incident Cohesion là gì?",
      "expectedAnswer": "Failure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests. Evidence: Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần.",
      "seniorSignal": "Application Architecture · Hexagonal Architecture · senior 8: Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần.",
      "followUp": "Application Architecture · Hexagonal Architecture · follow-up 8: nếu “Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần, Laravel controllers/jobs/commands là inbound adapters;…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Hexagonal Architecture [tiep, commands, khai, hexagonal, folder, controllers, cases] — Application Architecture · Hexagonal Architecture: Abstraction đổi trong Application Architecture · Hexagonal Architecture, invariant Inbound Adapter nào phải giữ?",
      "expectedAnswer": "Invariant: Core nói bằng ports; thế giới ngoài nói qua adapters. Boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
      "seniorSignal": "Application Architecture · Hexagonal Architecture · senior 9: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
      "followUp": "Application Architecture · Hexagonal Architecture · follow-up 9: nếu “Chọn Hexagonal Architecture khi boundary này cần rõ ràng: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần, Dấu hiệu…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Hexagonal Architecture [architecture, bieu, integrations, outbound, ports, vendor, hint] — Giải thích Application Architecture · Hexagonal Architecture trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core. Failure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests. Evidence: Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần.",
      "seniorSignal": "Application Architecture · Hexagonal Architecture · senior 10: Core nói bằng ports; thế giới ngoài nói qua adapters.",
      "followUp": "Application Architecture · Hexagonal Architecture · follow-up 10: nếu “Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục, Evidence boundary:…” đổi, retest điều gì?"
    }
  ],
  "caseStudies": [
    {
      "title": "Application Architecture · Hexagonal Architecture · incident investigation",
      "scenario": "Incident Application Architecture · Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests.",
      "symptoms": [
        "Application Architecture · Hexagonal Architecture: symptom cần đối chiếu với owner — Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
        "Application Architecture · Hexagonal Architecture: runtime evidence — Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core.",
        "Application Architecture · Hexagonal Architecture: failure hypothesis — Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests."
      ],
      "evidence": [
        "Application Architecture · Hexagonal Architecture: evidence ưu tiên — Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần.",
        "Application Architecture · Hexagonal Architecture: expected invariant — Core nói bằng ports; thế giới ngoài nói qua adapters.",
        "Application Architecture · Hexagonal Architecture: usage contract liên quan — Chọn Hexagonal Architecture khi boundary này cần rõ ràng: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Dấu hiệu pressure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục."
      ],
      "tasks": [
        "Application Architecture · Hexagonal Architecture task owner: đối chiếu Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
        "Application Architecture · Hexagonal Architecture task timeline: trace Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core.",
        "Application Architecture · Hexagonal Architecture task reproduction: tái hiện Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests.",
        "Application Architecture · Hexagonal Architecture task regression: khóa evidence Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần."
      ],
      "rootCause": "Application Architecture · Hexagonal Architecture root-cause hypothesis: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests. Evidence: Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần.",
      "decision": "Correction nên phục hồi boundary của Application Architecture · Hexagonal Architecture: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
      "solution": [
        "Sửa đúng owner theo boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
        "Giữ runtime contract được mô tả bởi: Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core.",
        "Thêm observability/regression dựa trên: Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần."
      ],
      "verification": [
        "Application Architecture · Hexagonal Architecture verification trước sửa: chứng minh Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests.",
        "Application Architecture · Hexagonal Architecture verification boundary: assert Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
        "Application Architecture · Hexagonal Architecture verification sau sửa: quan sát Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần."
      ],
      "tradeoffs": [
        "Correctness: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests.",
        "Boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
        "Operational visibility: Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần."
      ],
      "interview": "Application Architecture · Hexagonal Architecture incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Application Architecture · Hexagonal Architecture · design review",
      "scenario": "Design pressure Application Architecture · Hexagonal Architecture: Chọn Hexagonal Architecture khi boundary này cần rõ ràng: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Dấu hiệu pressure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Counter-signal: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests.",
      "symptoms": [
        "Application Architecture · Hexagonal Architecture: change pressure chạm vào usage contract — Chọn Hexagonal Architecture khi boundary này cần rõ ràng: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Dấu hiệu pressure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên…",
        "Application Architecture · Hexagonal Architecture: complexity warning — Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests.",
        "Application Architecture · Hexagonal Architecture: invariant cần bảo toàn — Core nói bằng ports; thế giới ngoài nói qua adapters."
      ],
      "evidence": [
        "Application Architecture · Hexagonal Architecture: cơ chế hiện tại — Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core.",
        "Application Architecture · Hexagonal Architecture: ownership hiện tại — Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
        "Application Architecture · Hexagonal Architecture: design evidence — Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần."
      ],
      "tasks": [
        "Application Architecture · Hexagonal Architecture design task volatility: kiểm tra Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests.",
        "Application Architecture · Hexagonal Architecture design task direction: giữ Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
        "Application Architecture · Hexagonal Architecture design task alternative: so sánh với Chọn Hexagonal Architecture khi boundary này cần rõ ràng: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Dấu hiệu pressure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên…",
        "Application Architecture · Hexagonal Architecture design task revisit: theo dõi Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần."
      ],
      "rootCause": "Application Architecture · Hexagonal Architecture design diagnosis: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters. Failure pressure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests.",
      "decision": "Decision rule: Chọn Hexagonal Architecture khi boundary này cần rõ ràng: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Dấu hiệu pressure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Counter-signal cần cân nhắc: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests.",
      "solution": [
        "Giữ invariant Core nói bằng ports; thế giới ngoài nói qua adapters. khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
        "Không che mất evidence vận hành: Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần."
      ],
      "verification": [
        "Application Architecture · Hexagonal Architecture design verification contract: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
        "Application Architecture · Hexagonal Architecture design verification integration: Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core.",
        "Application Architecture · Hexagonal Architecture design verification regression: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests."
      ],
      "tradeoffs": [
        "Simplicity: Chọn Hexagonal Architecture khi boundary này cần rõ ràng: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Dấu hiệu pressure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì…",
        "Indirection/coupling: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
        "Failure/maintenance cost: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests."
      ],
      "interview": "Application Architecture · Hexagonal Architecture design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core.",
    "Ownership — Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
    "Failure — Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests.",
    "Evidence — Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần.",
    "Usage decision — Chọn Hexagonal Architecture khi boundary này cần rõ ràng: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Dấu hiệu pressure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục.",
    "Memory cue — Core nói bằng ports; thế giới ngoài nói qua adapters."
  ],
  "glossaryFocus": [
    "Ports and Adapters",
    "Inbound Port",
    "Outbound Port",
    "Inbound Adapter",
    "Outbound Adapter",
    "Dependency Direction",
    "Boundary",
    "Abstraction",
    "Coupling",
    "Cohesion",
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
      "title": "Hexagonal Architecture — illustrative shape",
      "language": "php",
      "code": "interface ReserveInventory { public function reserve(OrderId $order, StockRequest $request): Reservation; } // HTTP controller = inbound adapter; EloquentInventory = outbound adapter.",
      "explanation": "Application Architecture · Hexagonal Architecture — Hexagonal Architecture — illustrative shape. reserve, $order, $request. Mechanism: Core nói bằng ports; thế giới ngoài nói qua adapters."
    }
  ],
  "advancedStudy": {
    "mechanismChain": "Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core.",
    "runtimeTrace": "Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core. Runtime lens: Core nói bằng ports; thế giới ngoài nói qua adapters.",
    "ownership": "Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters.",
    "diagnosticPlaybook": "Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần.",
    "misconception": "Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests.",
    "apiBoundary": "Chọn Hexagonal Architecture khi boundary này cần rõ ràng: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Dấu hiệu pressure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients…",
    "failureContract": "Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests. Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests.",
    "productionQA": [
      {
        "question": "Application Architecture · Hexagonal Architecture [integrations, clients, folder, trien, controllers, port, architecture] — Hexagonal Architecture: observable evidence nào đáng tin trước khi sửa code?",
        "answer": "Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Failure contract: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests."
      },
      {
        "question": "Application Architecture · Hexagonal Architecture [hexagonal, inbound, ports, trung, vendor, tiep, capability]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core. Owner/boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters. Evidence: Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần."
      },
      {
        "question": "Application Architecture · Hexagonal Architecture [outbound, folder, trien, giao, cases, architecture, commands]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests. Boundary cần assert: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters."
      },
      {
        "question": "Application Architecture · Hexagonal Architecture [clients, ports, trung, gioi, hint, capability, bieu]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Chọn Hexagonal Architecture khi boundary này cần rõ ràng: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Dấu hiệu pressure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Reconsider khi: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests."
      }
    ]
  },
  "revisionQA": {
    "recall": [
      {
        "question": "Application Architecture · Hexagonal Architecture [capability, khai, hexagonal, clients, trien, cases, adapters]: cơ chế cốt lõi là gì?",
        "answer": "Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core."
      },
      {
        "question": "Application Architecture · Hexagonal Architecture [commands, integrations, outbound, inbound, trung, hint, huong]: owner quan trọng nhất là ai?",
        "answer": "Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters."
      },
      {
        "question": "Application Architecture · Hexagonal Architecture [bieu, hexagonal, clients, folder, giao, adapters, port]: failure nào cần nhớ?",
        "answer": "Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests."
      }
    ],
    "explain": [
      {
        "question": "Application Architecture · Hexagonal Architecture [khai, outbound, inbound, ports, gioi, huong, tiep]: trace runtime theo mental model nào?",
        "answer": "Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core. Memory cue: Core nói bằng ports; thế giới ngoài nói qua adapters."
      },
      {
        "question": "Application Architecture · Hexagonal Architecture [integrations, clients, folder, trien, controllers, port, architecture]: vì sao ownership đặt như vậy?",
        "answer": "Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters."
      },
      {
        "question": "Application Architecture · Hexagonal Architecture [hexagonal, inbound, ports, trung, vendor, tiep, capability]: vì sao debug bắt đầu từ evidence?",
        "answer": "Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần."
      }
    ],
    "apply": [
      {
        "question": "Application Architecture · Hexagonal Architecture [outbound, folder, trien, giao, cases, architecture, commands]: bước điều tra incident đầu tiên?",
        "answer": "Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Failure cần xác nhận: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests."
      },
      {
        "question": "Application Architecture · Hexagonal Architecture [clients, ports, trung, gioi, hint, capability, bieu]: pressure nào biện minh abstraction?",
        "answer": "Chọn Hexagonal Architecture khi boundary này cần rõ ràng: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Dấu hiệu pressure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Reconsider khi: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests."
      },
      {
        "question": "Application Architecture · Hexagonal Architecture [inbound, trien, giao, controllers, adapters, commands, khai]: regression test sau fix khóa gì?",
        "answer": "Boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters. Failure: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Boundary được chứng minh bằng dependency direction và tests."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Application Architecture · Hexagonal Architecture [folder, trung, gioi, vendor, huong, bieu, integrations]: causal mechanism cần nhớ?",
      "answer": "Hexagonal Architecture đặt application/domain ở trung tâm và giao tiếp bên ngoài qua ports; adapters triển khai HTTP, DB, queue, vendor integrations. Dependency direction hướng vào core. Memory cue: Core nói bằng ports; thế giới ngoài nói qua adapters."
    },
    {
      "question": "Application Architecture · Hexagonal Architecture [ports, giao, controllers, cases, port, khai, hexagonal]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Hexagonal Architecture: Tạo folder Ports/Adapters nhưng core vẫn type-hint Eloquent/Request/Facade thì chỉ đổi tên thư mục. Evidence boundary: Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần."
    },
    {
      "question": "Application Architecture · Hexagonal Architecture [trien, gioi, vendor, hint, tiep, integrations, outbound]: boundary nào tách framework và application?",
      "answer": "Inbound ports biểu diễn use cases; outbound ports biểu diễn capability core cần. Laravel controllers/jobs/commands là inbound adapters; Eloquent/vendor clients có thể là outbound adapters."
    }
  ],
  "topicDetails": [],
  "interviewQuestions": [
    "Hexagonal Architecture: mechanism nào quyết định behavior này?",
    "Hexagonal Architecture: owner nào giữ state hoặc decision?",
    "Hexagonal Architecture: failure nào cần tái hiện trước?",
    "Hexagonal Architecture: trace nào bắt đầu tại API seam?",
    "Hexagonal Architecture: evidence nào bác bỏ hypothesis đầu tiên?",
    "Hexagonal Architecture: application code có thể xuyên boundary ở đâu?",
    "Hexagonal Architecture: regression nào khóa failure quan trọng nhất?",
    "Hexagonal Architecture: khi nào direct framework use tốt hơn abstraction?",
    "Hexagonal Architecture: production signal nào khiến bạn đổi decision?",
    "Hexagonal Architecture: dạy concept này bằng một memory cue?"
  ]
};
