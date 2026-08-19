window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["action-pattern"]={
  "title": "Action / Use-case Class",
  "kind": "Application Architecture",
  "level": "Pattern",
  "summary": "Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được.",
  "flow": {
    "title": "Action / Use-case Class — responsibility flow",
    "nodes": [
      [
        "Entry point",
        "Transport / caller"
      ],
      [
        "Boundary",
        "Action / Use-case Class"
      ],
      [
        "Core responsibility",
        "Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường …"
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
      "Action / Use-case Class: Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể…. Memory: Một action = một động từ nghiệp vụ có boundary rõ."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Action / Use-case Class mechanism: Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một…; runtime: Action / Use-case Class runtime map: Entry point → Transport / caller → Boundary → Action / Use-case Class → Core responsibility → Action…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Action / Use-case Class ownership: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain…; seam: Action / Use-case Class — illustrative shape: CreateOrder → CreateOrderData → Order → transaction → create. Action sở hữu orchestration của một…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Action / Use-case Class diagnostic: Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể…; failure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side…."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Action / Use-case Class / Action / Use-case Class — illustrative shape: Action / Use-case Class — illustrative shape: CreateOrder → CreateOrderData → Order → transaction → create. Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Action / Use-case Class misconception: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect; cost: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side…."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Action / Use-case Class interview: Action / Use-case Class: giải thích mechanism “Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute.”, rồi defend…; evidence: Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không…."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Action / Use-case Class root cause: Action / Use-case Class: Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Root failure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Decision: Action / Use-case Class: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Integration decision: Action / Use-case Class — illustrative shape: CreateOrder → CreateOrderData → Order → transaction → create."
    ]
  ],
  "sources": [
    "https://laravel.com/docs/13.x/controllers",
    "https://laravel.com/docs/13.x/container"
  ],
  "learningGoals": [
    "Action / Use-case Class: diễn giải mental model “Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute.”.",
    "Action / Use-case Class: trace Action / Use-case Class → Action / Use-case Class → Action / Use-case Class; đánh dấu state/ownership handoff.",
    "Action / Use-case Class: debug bằng “Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.”.",
    "Action / Use-case Class: phản biện “Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.”."
  ],
  "checkpoints": [
    "Action / Use-case Class: Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute.",
    "Action / Use-case Class: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action.",
    "Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
    "Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect."
  ],
  "readingPath": "Bắt đầu từ mental model của Action / Use-case Class; đi qua Action / Use-case Class → Action / Use-case Class → Action / Use-case Class; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "visuals": [
    {
      "title": "Action / Use-case Class — responsibility flow",
      "nodes": [
        [
          "Entry point",
          "Transport / caller"
        ],
        [
          "Boundary",
          "Action / Use-case Class"
        ],
        [
          "Core responsibility",
          "Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường …"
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
      "title": "Action / Use-case Class — boundary map",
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
          "Action sở hữu orchestration của một use case; controller/command/job chỉ là ad…"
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
      "title": "Action / Use-case Class — failure & review checkpoints",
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
          "Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chu…"
        ],
        [
          "Decision",
          "Keep / simplify / evolve"
        ]
      ]
    }
  ],
  "deepDive": {
    "mechanism": "Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được.",
    "boundary": "Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
    "diagnostic": "Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action.",
    "misconception": "Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
    "memory": "Một action = một động từ nghiệp vụ có boundary rõ."
  },
  "mastery": {
    "mechanism": "Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được.",
    "usage": "Chọn Action / Use-case Class khi boundary này cần rõ ràng: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Dấu hiệu pressure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
    "pitfalls": "Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
    "interview": "Action / Use-case Class: giải thích mechanism “Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute.”, rồi defend boundary “Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action.”.",
    "memory": "Một action = một động từ nghiệp vụ có boundary rõ."
  },
  "interviewQA": [
    {
      "question": "Application Architecture · Action / Use-case Class [handle, handler, crud, orchestration, execute, invokable, copy] — Trace bên trong Action / Use-case Class: Action Pattern đi qua những checkpoint nào?",
      "expectedAnswer": "Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được. Memory cue: Một action = một động từ nghiệp vụ có boundary rõ.",
      "seniorSignal": "Application Architecture · Action / Use-case Class · senior 1: Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được.",
      "followUp": "Application Architecture · Action / Use-case Class · follow-up 1: nếu “Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Action / Use-case Class [single, entry, rule, bieu, class, actions, giau] — Review Action / Use-case Class: ownership của Action Pattern nên đặt tại đâu?",
      "expectedAnswer": "Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
      "seniorSignal": "Application Architecture · Action / Use-case Class · senior 2: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
      "followUp": "Application Architecture · Action / Use-case Class · follow-up 2: nếu “Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Action / Use-case Class [point, crud, orchestration, pattern, adapter, copy, nhin] — Action / Use-case Class: observable evidence nào đáng tin trước khi sửa code?",
      "expectedAnswer": "Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action.",
      "seniorSignal": "Application Architecture · Action / Use-case Class · senior 3: Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action.",
      "followUp": "Application Architecture · Action / Use-case Class · follow-up 3: nếu “Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action, Domain rule tái sử dụng nên nằm ở value object/domain…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Action / Use-case Class [handler, rule, bieu, dien, __invoke, giau, nguoc] — Failure quan trọng của Action / Use-case Class hình thành như thế nào?",
      "expectedAnswer": "Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Mechanism liên quan: Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được.",
      "seniorSignal": "Application Architecture · Action / Use-case Class · senior 4: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
      "followUp": "Application Architecture · Action / Use-case Class · follow-up 4: nếu “Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute, Nó làm dependency và transaction boundary…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Action / Use-case Class [entry, orchestration, pattern, execute, nghiep, nhin, ceremony] — Application Architecture · Action / Use-case Class: sample “Action / Use-case Class — illustrative shape” dùng __invoke, $data, DB::transaction; boundary Action Pattern ở đâu?",
      "expectedAnswer": "Application Architecture · Action / Use-case Class — Action / Use-case Class — illustrative shape. __invoke, $data, DB::transaction. Mechanism: Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được.",
      "seniorSignal": "Application Architecture · Action / Use-case Class · senior 5: Application Architecture · Action / Use-case Class — Action / Use-case Class — illustrative shape. __invoke, $data, DB::transaction. Mechanism: Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được.",
      "followUp": "Application Architecture · Action / Use-case Class · follow-up 5: nếu “Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Action / Use-case Class [crud, bieu, dien, class, hanh, nguoc, handle] — Application Architecture · Action / Use-case Class: state nào đổi quanh lifecycle?",
      "expectedAnswer": "Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được. Owner: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
      "seniorSignal": "Application Architecture · Action / Use-case Class · senior 6: Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được.",
      "followUp": "Application Architecture · Action / Use-case Class · follow-up 6: nếu “Một action = một động từ nghiệp vụ có boundary rõ,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Action / Use-case Class [rule, pattern, execute, adapter, invokable, ceremony, single] — Application Architecture · Action / Use-case Class: direct API cho state hay abstraction cho contract?",
      "expectedAnswer": "Chọn Action / Use-case Class khi boundary này cần rõ ràng: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Dấu hiệu pressure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Cost/failure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
      "seniorSignal": "Application Architecture · Action / Use-case Class · senior 7: Chọn Action / Use-case Class khi boundary này cần rõ ràng: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Dấu hiệu pressure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
      "followUp": "Application Architecture · Action / Use-case Class · follow-up 7: nếu “Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Action / Use-case Class [orchestration, dien, class, __invoke, actions, handle, point] — Application Architecture · Action / Use-case Class: hypothesis cho incident Single Use Case là gì?",
      "expectedAnswer": "Failure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence: Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action.",
      "seniorSignal": "Application Architecture · Action / Use-case Class · senior 8: Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action.",
      "followUp": "Application Architecture · Action / Use-case Class · follow-up 8: nếu “Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action, Domain rule tái sử dụng nên nằm ở value object/domain…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Action / Use-case Class [bieu, execute, adapter, nghiep, copy, single, handler] — Application Architecture · Action / Use-case Class: integration đổi trong Application Architecture · Action / Use-case Class, invariant failure mode nào phải giữ?",
      "expectedAnswer": "Invariant: Một action = một động từ nghiệp vụ có boundary rõ. Boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
      "seniorSignal": "Application Architecture · Action / Use-case Class · senior 9: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
      "followUp": "Application Architecture · Action / Use-case Class · follow-up 9: nếu “Chọn Action / Use-case Class khi boundary này cần rõ ràng: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Action / Use-case Class [pattern, class, __invoke, hanh, giau, point, entry] — Giải thích Application Architecture · Action / Use-case Class trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được. Failure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence: Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action.",
      "seniorSignal": "Application Architecture · Action / Use-case Class · senior 10: Một action = một động từ nghiệp vụ có boundary rõ.",
      "followUp": "Application Architecture · Action / Use-case Class · follow-up 10: nếu “Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu…” đổi, retest điều gì?"
    }
  ],
  "caseStudies": [
    {
      "title": "Application Architecture · Action / Use-case Class · incident investigation",
      "scenario": "Incident Application Architecture · Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
      "symptoms": [
        "Application Architecture · Action / Use-case Class: symptom cần đối chiếu với owner — Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
        "Application Architecture · Action / Use-case Class: runtime evidence — Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được.",
        "Application Architecture · Action / Use-case Class: failure hypothesis — Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect."
      ],
      "evidence": [
        "Application Architecture · Action / Use-case Class: evidence ưu tiên — Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action.",
        "Application Architecture · Action / Use-case Class: expected invariant — Một action = một động từ nghiệp vụ có boundary rõ.",
        "Application Architecture · Action / Use-case Class: usage contract liên quan — Chọn Action / Use-case Class khi boundary này cần rõ ràng: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Dấu hiệu pressure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có…"
      ],
      "tasks": [
        "Application Architecture · Action / Use-case Class task owner: đối chiếu Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
        "Application Architecture · Action / Use-case Class task timeline: trace Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được.",
        "Application Architecture · Action / Use-case Class task reproduction: tái hiện Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
        "Application Architecture · Action / Use-case Class task regression: khóa evidence Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job…"
      ],
      "rootCause": "Application Architecture · Action / Use-case Class root-cause hypothesis: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence: Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action.",
      "decision": "Correction nên phục hồi boundary của Application Architecture · Action / Use-case Class: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
      "solution": [
        "Sửa đúng owner theo boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
        "Giữ runtime contract được mô tả bởi: Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được.",
        "Thêm observability/regression dựa trên: Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action."
      ],
      "verification": [
        "Application Architecture · Action / Use-case Class verification trước sửa: chứng minh Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
        "Application Architecture · Action / Use-case Class verification boundary: assert Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
        "Application Architecture · Action / Use-case Class verification sau sửa: quan sát Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case;…"
      ],
      "tradeoffs": [
        "Correctness: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
        "Boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
        "Operational visibility: Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là…"
      ],
      "interview": "Application Architecture · Action / Use-case Class incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Application Architecture · Action / Use-case Class · design review",
      "scenario": "Design pressure Application Architecture · Action / Use-case Class: Chọn Action / Use-case Class khi boundary này cần rõ ràng: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Dấu hiệu pressure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Counter-signal: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
      "symptoms": [
        "Application Architecture · Action / Use-case Class: change pressure chạm vào usage contract — Chọn Action / Use-case Class khi boundary này cần rõ ràng: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Dấu hiệu pressure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action…",
        "Application Architecture · Action / Use-case Class: complexity warning — Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
        "Application Architecture · Action / Use-case Class: invariant cần bảo toàn — Một action = một động từ nghiệp vụ có boundary rõ."
      ],
      "evidence": [
        "Application Architecture · Action / Use-case Class: cơ chế hiện tại — Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được.",
        "Application Architecture · Action / Use-case Class: ownership hiện tại — Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
        "Application Architecture · Action / Use-case Class: design evidence — Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi…"
      ],
      "tasks": [
        "Application Architecture · Action / Use-case Class design task volatility: kiểm tra Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
        "Application Architecture · Action / Use-case Class design task direction: giữ Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
        "Application Architecture · Action / Use-case Class design task alternative: so sánh với Chọn Action / Use-case Class khi boundary này cần rõ ràng: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Dấu hiệu pressure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action…",
        "Application Architecture · Action / Use-case Class design task revisit: theo dõi Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job…"
      ],
      "rootCause": "Application Architecture · Action / Use-case Class design diagnosis: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions. Failure pressure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
      "decision": "Decision rule: Chọn Action / Use-case Class khi boundary này cần rõ ràng: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Dấu hiệu pressure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Counter-signal cần cân nhắc: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
      "solution": [
        "Giữ invariant Một action = một động từ nghiệp vụ có boundary rõ. khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
        "Không che mất evidence vận hành: Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là…"
      ],
      "verification": [
        "Application Architecture · Action / Use-case Class design verification contract: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
        "Application Architecture · Action / Use-case Class design verification integration: Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được.",
        "Application Architecture · Action / Use-case Class design verification regression: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect."
      ],
      "tradeoffs": [
        "Simplicity: Chọn Action / Use-case Class khi boundary này cần rõ ràng: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Dấu hiệu pressure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi…",
        "Indirection/coupling: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
        "Failure/maintenance cost: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect."
      ],
      "interview": "Application Architecture · Action / Use-case Class design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được.",
    "Ownership — Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
    "Failure — Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
    "Evidence — Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action.",
    "Usage decision — Chọn Action / Use-case Class khi boundary này cần rõ ràng: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Dấu hiệu pressure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
    "Memory cue — Một action = một động từ nghiệp vụ có boundary rõ."
  ],
  "glossaryFocus": [
    "Action Pattern",
    "Single Use Case",
    "Invokable Class",
    "Command Handler",
    "Application Action",
    "Orchestration",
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
      "title": "Action / Use-case Class — illustrative shape",
      "language": "php",
      "code": "final class CreateOrder { public function __invoke(CreateOrderData $data): Order { return DB::transaction(fn () => $this->orders->create($data)); } }",
      "explanation": "Application Architecture · Action / Use-case Class — Action / Use-case Class — illustrative shape. __invoke, $data, DB::transaction. Mechanism: Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được."
    }
  ],
  "advancedStudy": {
    "mechanismChain": "Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được.",
    "runtimeTrace": "Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được. Runtime lens: Một action = một động từ nghiệp vụ có boundary rõ.",
    "ownership": "Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions.",
    "diagnosticPlaybook": "Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action.",
    "misconception": "Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
    "apiBoundary": "Chọn Action / Use-case Class khi boundary này cần rõ ràng: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Dấu hiệu pressure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule…",
    "failureContract": "Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect.",
    "productionQA": [
      {
        "question": "Application Architecture · Action / Use-case Class [__invoke, invokable, copy, nhin, single, orchestration, pattern] — Action / Use-case Class: signal nào chứng minh lỗi thuộc Action Pattern?",
        "answer": "Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Failure contract: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect."
      },
      {
        "question": "Application Architecture · Action / Use-case Class [nghiep, actions, giau, nguoc, point, bieu, dien]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được. Owner/boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions. Evidence: Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action."
      },
      {
        "question": "Application Architecture · Action / Use-case Class [hanh, copy, nhin, ceremony, handler, pattern, execute]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Boundary cần assert: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions."
      },
      {
        "question": "Application Architecture · Action / Use-case Class [invokable, giau, nguoc, handle, entry, dien, class]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Chọn Action / Use-case Class khi boundary này cần rõ ràng: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Dấu hiệu pressure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Reconsider khi: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect."
      }
    ]
  },
  "revisionQA": {
    "recall": [
      {
        "question": "Application Architecture · Action / Use-case Class [dien, adapter, nghiep, invokable, nhin, handler, crud]: cơ chế cốt lõi là gì?",
        "answer": "Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được."
      },
      {
        "question": "Application Architecture · Action / Use-case Class [execute, __invoke, hanh, actions, nguoc, entry, rule]: owner quan trọng nhất là ai?",
        "answer": "Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions."
      },
      {
        "question": "Application Architecture · Action / Use-case Class [class, nghiep, invokable, copy, ceremony, crud, orchestration]: failure nào cần nhớ?",
        "answer": "Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect."
      }
    ],
    "explain": [
      {
        "question": "Application Architecture · Action / Use-case Class [adapter, hanh, actions, giau, handle, rule, bieu]: trace runtime theo mental model nào?",
        "answer": "Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được. Memory cue: Một action = một động từ nghiệp vụ có boundary rõ."
      },
      {
        "question": "Application Architecture · Action / Use-case Class [__invoke, invokable, copy, nhin, single, orchestration, pattern]: vì sao ownership đặt như vậy?",
        "answer": "Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions."
      },
      {
        "question": "Application Architecture · Action / Use-case Class [nghiep, actions, giau, nguoc, point, bieu, dien]: vì sao debug bắt đầu từ evidence?",
        "answer": "Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action."
      }
    ],
    "apply": [
      {
        "question": "Application Architecture · Action / Use-case Class [hanh, copy, nhin, ceremony, handler, pattern, execute]: bước điều tra incident đầu tiên?",
        "answer": "Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Failure cần xác nhận: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect."
      },
      {
        "question": "Application Architecture · Action / Use-case Class [invokable, giau, nguoc, handle, entry, dien, class]: pressure nào biện minh abstraction?",
        "answer": "Chọn Action / Use-case Class khi boundary này cần rõ ràng: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Dấu hiệu pressure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Reconsider khi: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect."
      },
      {
        "question": "Application Architecture · Action / Use-case Class [actions, nhin, ceremony, single, crud, execute, adapter]: regression test sau fix khóa gì?",
        "answer": "Boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions. Failure: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Application Architecture · Action / Use-case Class [copy, nguoc, handle, point, rule, class, __invoke]: causal mechanism cần nhớ?",
      "answer": "Action Pattern biểu diễn một use case bằng một class có entry point hẹp, thường __invoke/handle/execute. Nó làm dependency và transaction boundary của một hành động cụ thể nhìn thấy được. Memory cue: Một action = một động từ nghiệp vụ có boundary rõ."
    },
    {
      "question": "Application Architecture · Action / Use-case Class [giau, ceremony, single, handler, orchestration, adapter, nghiep]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Action / Use-case Class: Một action cho mọi CRUD method tạo ceremony; ngược lại action gọi action dây chuyền không kiểm soát có thể giấu transaction/side effect. Evidence boundary: Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action."
    },
    {
      "question": "Application Architecture · Action / Use-case Class [nhin, handle, point, entry, bieu, __invoke, hanh]: boundary nào tách framework và application?",
      "answer": "Action sở hữu orchestration của một use case; controller/command/job chỉ là adapter gọi action. Domain rule tái sử dụng nên nằm ở value object/domain service thay vì copy giữa actions."
    }
  ],
  "topicDetails": [],
  "interviewQuestions": [
    "Action / Use-case Class: mechanism nào quyết định behavior này?",
    "Action / Use-case Class: owner nào giữ state hoặc decision?",
    "Action / Use-case Class: failure nào cần tái hiện trước?",
    "Action / Use-case Class: trace nào bắt đầu tại API seam?",
    "Action / Use-case Class: evidence nào bác bỏ hypothesis đầu tiên?",
    "Action / Use-case Class: application code có thể xuyên boundary ở đâu?",
    "Action / Use-case Class: regression nào khóa failure quan trọng nhất?",
    "Action / Use-case Class: khi nào direct framework use tốt hơn abstraction?",
    "Action / Use-case Class: production signal nào khiến bạn đổi decision?",
    "Action / Use-case Class: dạy concept này bằng một memory cue?"
  ]
};
