window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["controller-boundary"]={
  "title": "Controller as HTTP Boundary",
  "kind": "Application Architecture",
  "level": "Entry",
  "summary": "Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller.",
  "flow": {
    "title": "Controller as HTTP Boundary — responsibility flow",
    "nodes": [
      [
        "Entry point",
        "Transport / caller"
      ],
      [
        "Boundary",
        "Controller as HTTP Boundary"
      ],
      [
        "Core responsibility",
        "Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển…"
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
      "Controller as HTTP Boundary: Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller. Memory: Controller là adapter, không phải nơi “kinh doanh”."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Controller as HTTP Boundary mechanism: Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên…; runtime: Controller as HTTP Boundary runtime map: Entry point → Transport / caller → Boundary → Controller as HTTP Boundary → Core responsibility → Controller…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Controller as HTTP Boundary ownership: Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision; seam: Controller as HTTP Boundary — illustrative shape: StoreOrderController → StoreOrderRequest → CreateOrder → JsonResponse → action → CreateOrderData → from → validated…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Controller as HTTP Boundary diagnostic: Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là…; failure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai:…."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Controller as HTTP Boundary / Controller as HTTP Boundary — illustrative shape: Controller as HTTP Boundary — illustrative shape: StoreOrderController → StoreOrderRequest → CreateOrder → JsonResponse → action → CreateOrderData → from → validated → response → json. Boundary đúng…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Controller as HTTP Boundary misconception: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải…; cost: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai:…."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Controller as HTTP Boundary interview: Controller as HTTP Boundary: giải thích mechanism “Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result…; evidence: Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence…."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Controller as HTTP Boundary root cause: Controller as HTTP Boundary: Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Root failure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Decision: Controller as HTTP Boundary: Boundary đúng là HTTP ↔ application. Integration decision: Controller as HTTP Boundary — illustrative shape: StoreOrderController → StoreOrderRequest → CreateOrder → JsonResponse → action → CreateOrderData → from → validated → response → json."
    ]
  ],
  "sources": [
    "https://laravel.com/docs/13.x/controllers",
    "https://laravel.com/docs/13.x/requests",
    "https://laravel.com/docs/13.x/responses"
  ],
  "learningGoals": [
    "Controller as HTTP Boundary: diễn giải mental model “Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response.”.",
    "Controller as HTTP Boundary: trace Controller as HTTP Boundary → Controller as HTTP Boundary → Controller as HTTP Boundary; đánh dấu state/ownership handoff.",
    "Controller as HTTP Boundary: debug bằng “Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn.”.",
    "Controller as HTTP Boundary: phản biện “Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn.”."
  ],
  "checkpoints": [
    "Controller as HTTP Boundary: Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response.",
    "Controller as HTTP Boundary: Boundary đúng là HTTP ↔ application.",
    "Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn.",
    "Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn."
  ],
  "readingPath": "Bắt đầu từ mental model của Controller as HTTP Boundary; đi qua Controller as HTTP Boundary → Controller as HTTP Boundary → Controller as HTTP Boundary; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "visuals": [
    {
      "title": "Controller as HTTP Boundary — responsibility flow",
      "nodes": [
        [
          "Entry point",
          "Transport / caller"
        ],
        [
          "Boundary",
          "Controller as HTTP Boundary"
        ],
        [
          "Core responsibility",
          "Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển…"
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
      "title": "Controller as HTTP Boundary — boundary map",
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
          "Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như …"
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
      "title": "Controller as HTTP Boundary — failure & review checkpoints",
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
          "Fat controller thường xuất hiện khi query, transaction, policy decision, notific…"
        ],
        [
          "Decision",
          "Keep / simplify / evolve"
        ]
      ]
    }
  ],
  "deepDive": {
    "mechanism": "Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller.",
    "boundary": "Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
    "diagnostic": "Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application.",
    "misconception": "Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
    "memory": "Controller là adapter, không phải nơi “kinh doanh”."
  },
  "mastery": {
    "mechanism": "Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller.",
    "usage": "Chọn Controller as HTTP Boundary khi boundary này cần rõ ràng: Boundary đúng là HTTP ↔ application. Dấu hiệu pressure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn.",
    "pitfalls": "Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
    "interview": "Controller as HTTP Boundary: giải thích mechanism “Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response.”, rồi defend boundary “Boundary đúng là HTTP ↔ application.”.",
    "memory": "Controller là adapter, không phải nơi “kinh doanh”."
  },
  "interviewQA": [
    {
      "question": "Application Architecture · Controller as HTTP Boundary [orchestration, call, transport, chuyen, resource, tron, dong] — Trace bên trong Controller as HTTP Boundary: Controller Boundary đi qua những checkpoint nào?",
      "expectedAnswer": "Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller. Memory cue: Controller là adapter, không phải nơi “kinh doanh”.",
      "seniorSignal": "Application Architecture · Controller as HTTP Boundary · senior 1: Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller.",
      "followUp": "Application Architecture · Controller as HTTP Boundary · follow-up 1: nếu “Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn, Tách chỉ vì số dòng cũng sai:…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Controller as HTTP Boundary [status, nhan, adapter, command, controller, concerns, song] — Review Controller as HTTP Boundary: ownership của Controller Boundary nên đặt tại đâu?",
      "expectedAnswer": "Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
      "seniorSignal": "Application Architecture · Controller as HTTP Boundary · senior 2: Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
      "followUp": "Application Architecture · Controller as HTTP Boundary · follow-up 2: nếu “Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn, Evidence…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Controller as HTTP Boundary [xuat, transport, chuyen, layer, result, dong, redirect] — Controller as HTTP Boundary: observable evidence nào đáng tin trước khi sửa code?",
      "expectedAnswer": "Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application.",
      "seniorSignal": "Application Architecture · Controller as HTTP Boundary · senior 3: Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application.",
      "followUp": "Application Architecture · Controller as HTTP Boundary · follow-up 3: nếu “Boundary đúng là HTTP ↔ application, Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Controller as HTTP Boundary [call, adapter, command, hien, doanh, song, responsibility] — Failure quan trọng của Controller as HTTP Boundary hình thành như thế nào?",
      "expectedAnswer": "Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility. Mechanism liên quan: Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller.",
      "seniorSignal": "Application Architecture · Controller as HTTP Boundary · senior 4: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
      "followUp": "Application Architecture · Controller as HTTP Boundary · follow-up 4: nếu “Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response, Business…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Controller as HTTP Boundary [nhan, chuyen, layer, resource, kinh, redirect, notification] — Application Architecture · Controller as HTTP Boundary: sample “Controller as HTTP Boundary — illustrative shape” dùng __invoke, $request, $action; boundary Dependency Direction ở đâu?",
      "expectedAnswer": "Application Architecture · Controller as HTTP Boundary — Controller as HTTP Boundary — illustrative shape. __invoke, $request, $action. Mechanism: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
      "seniorSignal": "Application Architecture · Controller as HTTP Boundary · senior 5: Application Architecture · Controller as HTTP Boundary — Controller as HTTP Boundary — illustrative shape. __invoke, $request, $action. Mechanism: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
      "followUp": "Application Architecture · Controller as HTTP Boundary · follow-up 5: nếu “Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn, Tách chỉ vì số dòng cũng sai:…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Controller as HTTP Boundary [transport, command, hien, controller, thin, responsibility, orchestration] — Application Architecture · Controller as HTTP Boundary: state nào đổi quanh Coupling?",
      "expectedAnswer": "Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller. Owner: Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
      "seniorSignal": "Application Architecture · Controller as HTTP Boundary · senior 6: Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller.",
      "followUp": "Application Architecture · Controller as HTTP Boundary · follow-up 6: nếu “Controller là adapter, không phải nơi “kinh doanh”,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Controller as HTTP Boundary [adapter, layer, resource, result, tron, notification, status] — Application Architecture · Controller as HTTP Boundary: direct API cho Thin Controller hay abstraction cho Abstraction?",
      "expectedAnswer": "Chọn Controller as HTTP Boundary khi boundary này cần rõ ràng: Boundary đúng là HTTP ↔ application. Dấu hiệu pressure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Cost/failure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
      "seniorSignal": "Application Architecture · Controller as HTTP Boundary · senior 7: Chọn Controller as HTTP Boundary khi boundary này cần rõ ràng: Boundary đúng là HTTP ↔ application. Dấu hiệu pressure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn.",
      "followUp": "Application Architecture · Controller as HTTP Boundary · follow-up 7: nếu “Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn, Tách chỉ vì số dòng cũng sai:…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Controller as HTTP Boundary [chuyen, hien, controller, doanh, concerns, orchestration, xuat] — Application Architecture · Controller as HTTP Boundary: hypothesis cho incident Composition Root là gì?",
      "expectedAnswer": "Failure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility. Evidence: Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application.",
      "seniorSignal": "Application Architecture · Controller as HTTP Boundary · senior 8: Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application.",
      "followUp": "Application Architecture · Controller as HTTP Boundary · follow-up 8: nếu “Boundary đúng là HTTP ↔ application, Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Controller as HTTP Boundary [command, resource, result, kinh, dong, status, call] — Application Architecture · Controller as HTTP Boundary: Cohesion đổi trong Application Architecture · Controller as HTTP Boundary, invariant Command DTO nào phải giữ?",
      "expectedAnswer": "Invariant: Controller là adapter, không phải nơi “kinh doanh”. Boundary: Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
      "seniorSignal": "Application Architecture · Controller as HTTP Boundary · senior 9: Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
      "followUp": "Application Architecture · Controller as HTTP Boundary · follow-up 9: nếu “Chọn Controller as HTTP Boundary khi boundary này cần rõ ràng: Boundary đúng là HTTP ↔ application, Dấu hiệu pressure: Fat controller thường xuất…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Controller as HTTP Boundary [layer, controller, doanh, thin, song, xuat, nhan] — Giải thích Application Architecture · Controller as HTTP Boundary trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller. Failure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility. Evidence: Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application.",
      "seniorSignal": "Application Architecture · Controller as HTTP Boundary · senior 10: Controller là adapter, không phải nơi “kinh doanh”.",
      "followUp": "Application Architecture · Controller as HTTP Boundary · follow-up 10: nếu “Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn, Evidence…” đổi, retest điều gì?"
    }
  ],
  "caseStudies": [
    {
      "title": "Application Architecture · Controller as HTTP Boundary · incident investigation",
      "scenario": "Incident Application Architecture · Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
      "symptoms": [
        "Application Architecture · Controller as HTTP Boundary: symptom cần đối chiếu với owner — Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
        "Application Architecture · Controller as HTTP Boundary: runtime evidence — Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller.",
        "Application Architecture · Controller as HTTP Boundary: failure hypothesis — Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility."
      ],
      "evidence": [
        "Application Architecture · Controller as HTTP Boundary: evidence ưu tiên — Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application.",
        "Application Architecture · Controller as HTTP Boundary: expected invariant — Controller là adapter, không phải nơi “kinh doanh”.",
        "Application Architecture · Controller as HTTP Boundary: usage contract liên quan — Chọn Controller as HTTP Boundary khi boundary này cần rõ ràng: Boundary đúng là HTTP ↔ application. Dấu hiệu pressure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn."
      ],
      "tasks": [
        "Application Architecture · Controller as HTTP Boundary task owner: đối chiếu Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
        "Application Architecture · Controller as HTTP Boundary task timeline: trace Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller.",
        "Application Architecture · Controller as HTTP Boundary task reproduction: tái hiện Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
        "Application Architecture · Controller as HTTP Boundary task regression: khóa evidence Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application."
      ],
      "rootCause": "Application Architecture · Controller as HTTP Boundary root-cause hypothesis: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility. Evidence: Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application.",
      "decision": "Correction nên phục hồi boundary của Application Architecture · Controller as HTTP Boundary: Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
      "solution": [
        "Sửa đúng owner theo boundary: Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
        "Giữ runtime contract được mô tả bởi: Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller.",
        "Thêm observability/regression dựa trên: Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application."
      ],
      "verification": [
        "Application Architecture · Controller as HTTP Boundary verification trước sửa: chứng minh Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
        "Application Architecture · Controller as HTTP Boundary verification boundary: assert Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
        "Application Architecture · Controller as HTTP Boundary verification sau sửa: quan sát Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application."
      ],
      "tradeoffs": [
        "Correctness: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
        "Boundary: Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
        "Operational visibility: Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application."
      ],
      "interview": "Application Architecture · Controller as HTTP Boundary incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Application Architecture · Controller as HTTP Boundary · design review",
      "scenario": "Design pressure Application Architecture · Controller as HTTP Boundary: Chọn Controller as HTTP Boundary khi boundary này cần rõ ràng: Boundary đúng là HTTP ↔ application. Dấu hiệu pressure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Counter-signal: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
      "symptoms": [
        "Application Architecture · Controller as HTTP Boundary: change pressure chạm vào usage contract — Chọn Controller as HTTP Boundary khi boundary này cần rõ ràng: Boundary đúng là HTTP ↔ application. Dấu hiệu pressure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn.",
        "Application Architecture · Controller as HTTP Boundary: complexity warning — Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
        "Application Architecture · Controller as HTTP Boundary: invariant cần bảo toàn — Controller là adapter, không phải nơi “kinh doanh”."
      ],
      "evidence": [
        "Application Architecture · Controller as HTTP Boundary: cơ chế hiện tại — Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller.",
        "Application Architecture · Controller as HTTP Boundary: ownership hiện tại — Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
        "Application Architecture · Controller as HTTP Boundary: design evidence — Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application."
      ],
      "tasks": [
        "Application Architecture · Controller as HTTP Boundary design task volatility: kiểm tra Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
        "Application Architecture · Controller as HTTP Boundary design task direction: giữ Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
        "Application Architecture · Controller as HTTP Boundary design task alternative: so sánh với Chọn Controller as HTTP Boundary khi boundary này cần rõ ràng: Boundary đúng là HTTP ↔ application. Dấu hiệu pressure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn.",
        "Application Architecture · Controller as HTTP Boundary design task revisit: theo dõi Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application."
      ],
      "rootCause": "Application Architecture · Controller as HTTP Boundary design diagnosis: Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision. Failure pressure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
      "decision": "Decision rule: Chọn Controller as HTTP Boundary khi boundary này cần rõ ràng: Boundary đúng là HTTP ↔ application. Dấu hiệu pressure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Counter-signal cần cân nhắc: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
      "solution": [
        "Giữ invariant Controller là adapter, không phải nơi “kinh doanh”. khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
        "Không che mất evidence vận hành: Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application."
      ],
      "verification": [
        "Application Architecture · Controller as HTTP Boundary design verification contract: Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
        "Application Architecture · Controller as HTTP Boundary design verification integration: Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller.",
        "Application Architecture · Controller as HTTP Boundary design verification regression: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility."
      ],
      "tradeoffs": [
        "Simplicity: Chọn Controller as HTTP Boundary khi boundary này cần rõ ràng: Boundary đúng là HTTP ↔ application. Dấu hiệu pressure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn.",
        "Indirection/coupling: Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
        "Failure/maintenance cost: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility."
      ],
      "interview": "Application Architecture · Controller as HTTP Boundary design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller.",
    "Ownership — Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
    "Failure — Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
    "Evidence — Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application.",
    "Usage decision — Chọn Controller as HTTP Boundary khi boundary này cần rõ ràng: Boundary đúng là HTTP ↔ application. Dấu hiệu pressure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn.",
    "Memory cue — Controller là adapter, không phải nơi “kinh doanh”."
  ],
  "glossaryFocus": [
    "Controller Boundary",
    "Transport Layer",
    "Application Layer",
    "Orchestration",
    "Thin Controller",
    "Command DTO",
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
      "title": "Controller as HTTP Boundary — illustrative shape",
      "language": "php",
      "code": "final class StoreOrderController { public function __invoke(StoreOrderRequest $request, CreateOrder $action): JsonResponse { $order = $action(CreateOrderData::from($request->validated())); return response()->json(OrderResource::make($order), 201); } }",
      "explanation": "Application Architecture · Controller as HTTP Boundary — Controller as HTTP Boundary — illustrative shape. __invoke, $request, $action. Mechanism: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility."
    }
  ],
  "advancedStudy": {
    "mechanismChain": "Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller.",
    "runtimeTrace": "Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller. Runtime lens: Controller là adapter, không phải nơi “kinh doanh”.",
    "ownership": "Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
    "diagnosticPlaybook": "Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application.",
    "misconception": "Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
    "apiBoundary": "Chọn Controller as HTTP Boundary khi boundary này cần rõ ràng: Boundary đúng là HTTP ↔ application. Dấu hiệu pressure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision.",
    "failureContract": "Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility. Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility.",
    "productionQA": [
      {
        "question": "Application Architecture · Controller as HTTP Boundary [doanh, tron, dong, redirect, status, chuyen, layer] — Controller as HTTP Boundary: signal nào chứng minh lỗi thuộc Controller Boundary?",
        "answer": "Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application. Failure contract: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility."
      },
      {
        "question": "Application Architecture · Controller as HTTP Boundary [kinh, concerns, song, responsibility, xuat, command, hien]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller. Owner/boundary: Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision. Evidence: Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application."
      },
      {
        "question": "Application Architecture · Controller as HTTP Boundary [thin, dong, redirect, notification, call, layer, resource]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility. Boundary cần assert: Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision."
      },
      {
        "question": "Application Architecture · Controller as HTTP Boundary [tron, song, responsibility, orchestration, nhan, hien, controller]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Chọn Controller as HTTP Boundary khi boundary này cần rõ ràng: Boundary đúng là HTTP ↔ application. Dấu hiệu pressure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Reconsider khi: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility."
      }
    ]
  },
  "revisionQA": {
    "recall": [
      {
        "question": "Application Architecture · Controller as HTTP Boundary [hien, result, kinh, tron, redirect, call, transport]: cơ chế cốt lõi là gì?",
        "answer": "Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller."
      },
      {
        "question": "Application Architecture · Controller as HTTP Boundary [resource, doanh, thin, concerns, responsibility, nhan, adapter]: owner quan trọng nhất là ai?",
        "answer": "Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision."
      },
      {
        "question": "Application Architecture · Controller as HTTP Boundary [controller, kinh, tron, dong, notification, transport, chuyen]: failure nào cần nhớ?",
        "answer": "Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility."
      }
    ],
    "explain": [
      {
        "question": "Application Architecture · Controller as HTTP Boundary [result, thin, concerns, song, orchestration, adapter, command]: trace runtime theo mental model nào?",
        "answer": "Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller. Memory cue: Controller là adapter, không phải nơi “kinh doanh”."
      },
      {
        "question": "Application Architecture · Controller as HTTP Boundary [doanh, tron, dong, redirect, status, chuyen, layer]: vì sao ownership đặt như vậy?",
        "answer": "Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision."
      },
      {
        "question": "Application Architecture · Controller as HTTP Boundary [kinh, concerns, song, responsibility, xuat, command, hien]: vì sao debug bắt đầu từ evidence?",
        "answer": "Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application."
      }
    ],
    "apply": [
      {
        "question": "Application Architecture · Controller as HTTP Boundary [thin, dong, redirect, notification, call, layer, resource]: bước điều tra incident đầu tiên?",
        "answer": "Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application. Failure cần xác nhận: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility."
      },
      {
        "question": "Application Architecture · Controller as HTTP Boundary [tron, song, responsibility, orchestration, nhan, hien, controller]: pressure nào biện minh abstraction?",
        "answer": "Chọn Controller as HTTP Boundary khi boundary này cần rõ ràng: Boundary đúng là HTTP ↔ application. Dấu hiệu pressure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Reconsider khi: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility."
      },
      {
        "question": "Application Architecture · Controller as HTTP Boundary [concerns, redirect, notification, status, transport, resource, result]: regression test sau fix khóa gì?",
        "answer": "Boundary: Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision. Failure: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Tách chỉ vì số dòng cũng sai: boundary phải theo responsibility."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Application Architecture · Controller as HTTP Boundary [dong, responsibility, orchestration, xuat, adapter, controller, doanh]: causal mechanism cần nhớ?",
      "answer": "Controller là HTTP adapter: nhận request đã đi qua middleware/validation, chuyển input thành use-case call và map result thành response. Business invariant không nên sống ở controller. Memory cue: Controller là adapter, không phải nơi “kinh doanh”."
    },
    {
      "question": "Application Architecture · Controller as HTTP Boundary [song, notification, status, call, chuyen, result, kinh]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Controller as HTTP Boundary: Fat controller thường xuất hiện khi query, transaction, policy decision, notification và orchestration bị trộn. Evidence boundary: Boundary đúng là HTTP ↔ application."
    },
    {
      "question": "Application Architecture · Controller as HTTP Boundary [redirect, orchestration, xuat, nhan, command, doanh, thin]: boundary nào tách framework và application?",
      "answer": "Boundary đúng là HTTP ↔ application. Controller sở hữu transport concerns như status code, redirect, resource/response; use case sở hữu business decision."
    }
  ],
  "topicDetails": [],
  "interviewQuestions": [
    "Controller as HTTP Boundary: mechanism nào quyết định behavior này?",
    "Controller as HTTP Boundary: owner nào giữ state hoặc decision?",
    "Controller as HTTP Boundary: failure nào cần tái hiện trước?",
    "Controller as HTTP Boundary: trace nào bắt đầu tại API seam?",
    "Controller as HTTP Boundary: evidence nào bác bỏ hypothesis đầu tiên?",
    "Controller as HTTP Boundary: application code có thể xuyên boundary ở đâu?",
    "Controller as HTTP Boundary: regression nào khóa failure quan trọng nhất?",
    "Controller as HTTP Boundary: khi nào direct framework use tốt hơn abstraction?",
    "Controller as HTTP Boundary: production signal nào khiến bạn đổi decision?",
    "Controller as HTTP Boundary: dạy concept này bằng một memory cue?"
  ]
};
