window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["adapter-pattern"]={
  "title": "Adapter Pattern",
  "kind": "Application Architecture",
  "level": "Pattern",
  "summary": "Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code.",
  "flow": {
    "title": "Adapter Pattern — responsibility flow",
    "nodes": [
      [
        "Entry point",
        "Transport / caller"
      ],
      [
        "Boundary",
        "Adapter Pattern"
      ],
      [
        "Core responsibility",
        "Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn…"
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
      "Adapter Pattern: Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code. Memory: Adapter dịch ngôn ngữ ở ranh giới."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Adapter Pattern mechanism: Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code; runtime: Adapter Pattern runtime map: Entry point → Transport / caller → Boundary → Adapter Pattern → Core responsibility → Adapter chuyển interface của hệ…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Adapter Pattern ownership: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK; seam: Adapter Pattern — illustrative shape: StripePaymentGateway → PaymentGateway → StripeClient → charge → Money → Receipt. Adapter nằm ở integration boundary. Port/contract…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Adapter Pattern diagnostic: Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary; failure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần…."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Adapter Pattern / Adapter Pattern — illustrative shape: Adapter Pattern — illustrative shape: StripePaymentGateway → PaymentGateway → StripeClient → charge → Money → Receipt. Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Adapter Pattern misconception: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết; cost: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần…."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Adapter Pattern interview: Adapter Pattern: giải thích mechanism “Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi…; evidence: Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration…."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Adapter Pattern root cause: Adapter Pattern: Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code. Root failure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Decision: Adapter Pattern: Adapter nằm ở integration boundary. Integration decision: Adapter Pattern — illustrative shape: StripePaymentGateway → PaymentGateway → StripeClient → charge → Money → Receipt."
    ]
  ],
  "sources": [
    "https://refactoring.guru/design-patterns/adapter",
    "https://laravel.com/docs/13.x/contracts"
  ],
  "learningGoals": [
    "Adapter Pattern: diễn giải mental model “Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code.”.",
    "Adapter Pattern: trace Adapter Pattern → Adapter Pattern → Adapter Pattern; đánh dấu state/ownership handoff.",
    "Adapter Pattern: debug bằng “Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại.”.",
    "Adapter Pattern: phản biện “Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại.”."
  ],
  "checkpoints": [
    "Adapter Pattern: Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code.",
    "Adapter Pattern: Adapter nằm ở integration boundary.",
    "Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại.",
    "Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại."
  ],
  "readingPath": "Bắt đầu từ mental model của Adapter Pattern; đi qua Adapter Pattern → Adapter Pattern → Adapter Pattern; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "visuals": [
    {
      "title": "Adapter Pattern — responsibility flow",
      "nodes": [
        [
          "Entry point",
          "Transport / caller"
        ],
        [
          "Boundary",
          "Adapter Pattern"
        ],
        [
          "Core responsibility",
          "Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn…"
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
      "title": "Adapter Pattern — boundary map",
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
          "Adapter nằm ở integration boundary. Port/contract thuộc phía application; adap…"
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
      "title": "Adapter Pattern — failure & review checkpoints",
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
          "Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại…"
        ],
        [
          "Decision",
          "Keep / simplify / evolve"
        ]
      ]
    }
  ],
  "deepDive": {
    "mechanism": "Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code.",
    "boundary": "Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
    "diagnostic": "Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary.",
    "misconception": "Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết.",
    "memory": "Adapter dịch ngôn ngữ ở ranh giới."
  },
  "mastery": {
    "mechanism": "Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code.",
    "usage": "Chọn Adapter Pattern khi boundary này cần rõ ràng: Adapter nằm ở integration boundary. Dấu hiệu pressure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại.",
    "pitfalls": "Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết.",
    "interview": "Adapter Pattern: giải thích mechanism “Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code.”, rồi defend boundary “Adapter nằm ở integration boundary.”.",
    "memory": "Adapter dịch ngôn ngữ ở ranh giới."
  },
  "interviewQA": [
    {
      "question": "Application Architecture · Adapter Pattern [translation, phia, semantic, leak, interface, exceptions, rename] — Cơ chế runtime của Adapter Pattern xử lý Port ra sao?",
      "expectedAnswer": "Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code. Memory cue: Adapter dịch ngôn ngữ ở ranh giới.",
      "seniorSignal": "Application Architecture · Adapter Pattern · senior 1: Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code.",
      "followUp": "Application Architecture · Adapter Pattern · follow-up 1: nếu “Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại, Adapter không chỉ rename method; nó phải normalize semantics cần…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Adapter Pattern [vendor, exception, port, muon, pattern, normalize, anti] — Boundary của Adapter Pattern giữ Anti-Corruption Layer ở đâu?",
      "expectedAnswer": "Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
      "seniorSignal": "Application Architecture · Adapter Pattern · senior 2: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
      "followUp": "Application Architecture · Adapter Pattern · follow-up 2: nếu “Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại, Evidence boundary: Adapter nằm ở integration…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Adapter Pattern [ngon, semantic, leak, thong, core, rename, dich] — Debug Adapter Pattern: với Integration Boundary, kiểm state hay config trước?",
      "expectedAnswer": "Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary.",
      "seniorSignal": "Application Architecture · Adapter Pattern · senior 3: Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary.",
      "followUp": "Application Architecture · Adapter Pattern · follow-up 3: nếu “Adapter nằm ở integration boundary, Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Adapter Pattern [phia, port, muon, sang, corruption, anti, gioi] — Adapter Pattern: failure boundary nào cần regression test?",
      "expectedAnswer": "Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết. Mechanism liên quan: Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code.",
      "seniorSignal": "Application Architecture · Adapter Pattern · senior 4: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết.",
      "followUp": "Application Architecture · Adapter Pattern · follow-up 4: nếu “Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Adapter Pattern [exception, leak, thong, interface, naming, dich, mong] — Application Architecture · Adapter Pattern: sample “Adapter Pattern — illustrative shape” dùng __construct, $stripe, charge; boundary Boundary ở đâu?",
      "expectedAnswer": "Application Architecture · Adapter Pattern — Adapter Pattern — illustrative shape. __construct, $stripe, charge. Mechanism: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
      "seniorSignal": "Application Architecture · Adapter Pattern · senior 5: Application Architecture · Adapter Pattern — Adapter Pattern — illustrative shape. __construct, $stripe, charge. Mechanism: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
      "followUp": "Application Architecture · Adapter Pattern · follow-up 5: nếu “Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại, Adapter không chỉ rename method; nó phải normalize semantics cần…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Adapter Pattern [semantic, muon, sang, pattern, ranh, gioi, translation] — Application Architecture · Adapter Pattern: state nào đổi quanh Vendor SDK?",
      "expectedAnswer": "Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code. Owner: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
      "seniorSignal": "Application Architecture · Adapter Pattern · senior 6: Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code.",
      "followUp": "Application Architecture · Adapter Pattern · follow-up 6: nếu “Adapter dịch ngôn ngữ ở ranh giới,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Adapter Pattern [port, thong, interface, core, exceptions, mong, vendor] — Application Architecture · Adapter Pattern: direct API cho integration hay abstraction cho Integration Boundary?",
      "expectedAnswer": "Chọn Adapter Pattern khi boundary này cần rõ ràng: Adapter nằm ở integration boundary. Dấu hiệu pressure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Cost/failure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết.",
      "seniorSignal": "Application Architecture · Adapter Pattern · senior 7: Chọn Adapter Pattern khi boundary này cần rõ ràng: Adapter nằm ở integration boundary. Dấu hiệu pressure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại.",
      "followUp": "Application Architecture · Adapter Pattern · follow-up 7: nếu “Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại, Adapter không chỉ rename method; nó phải normalize semantics cần…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Adapter Pattern [leak, sang, pattern, corruption, normalize, translation, ngon] — Application Architecture · Adapter Pattern: hypothesis cho incident Abstraction là gì?",
      "expectedAnswer": "Failure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết. Evidence: Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary.",
      "seniorSignal": "Application Architecture · Adapter Pattern · senior 8: Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary.",
      "followUp": "Application Architecture · Adapter Pattern · follow-up 8: nếu “Adapter nằm ở integration boundary, Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Adapter Pattern [muon, interface, core, naming, rename, vendor, phia] — Application Architecture · Adapter Pattern: Semantic Translation đổi trong Application Architecture · Adapter Pattern, invariant Port nào phải giữ?",
      "expectedAnswer": "Invariant: Adapter dịch ngôn ngữ ở ranh giới. Boundary: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
      "seniorSignal": "Application Architecture · Adapter Pattern · senior 9: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
      "followUp": "Application Architecture · Adapter Pattern · follow-up 9: nếu “Chọn Adapter Pattern khi boundary này cần rõ ràng: Adapter nằm ở integration boundary, Dấu hiệu pressure: Nếu application leak vendor DTO/exceptions…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Adapter Pattern [thong, pattern, corruption, ranh, anti, ngon, exception] — Giải thích Application Architecture · Adapter Pattern trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code. Failure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết. Evidence: Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary.",
      "seniorSignal": "Application Architecture · Adapter Pattern · senior 10: Adapter dịch ngôn ngữ ở ranh giới.",
      "followUp": "Application Architecture · Adapter Pattern · follow-up 10: nếu “Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại, Evidence boundary: Adapter nằm ở integration…” đổi, retest điều gì?"
    }
  ],
  "caseStudies": [
    {
      "title": "Application Architecture · Adapter Pattern · incident investigation",
      "scenario": "Incident Application Architecture · Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết.",
      "symptoms": [
        "Application Architecture · Adapter Pattern: symptom cần đối chiếu với owner — Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
        "Application Architecture · Adapter Pattern: runtime evidence — Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code.",
        "Application Architecture · Adapter Pattern: failure hypothesis — Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết."
      ],
      "evidence": [
        "Application Architecture · Adapter Pattern: evidence ưu tiên — Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary.",
        "Application Architecture · Adapter Pattern: expected invariant — Adapter dịch ngôn ngữ ở ranh giới.",
        "Application Architecture · Adapter Pattern: usage contract liên quan — Chọn Adapter Pattern khi boundary này cần rõ ràng: Adapter nằm ở integration boundary. Dấu hiệu pressure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại."
      ],
      "tasks": [
        "Application Architecture · Adapter Pattern task owner: đối chiếu Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
        "Application Architecture · Adapter Pattern task timeline: trace Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code.",
        "Application Architecture · Adapter Pattern task reproduction: tái hiện Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết.",
        "Application Architecture · Adapter Pattern task regression: khóa evidence Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary."
      ],
      "rootCause": "Application Architecture · Adapter Pattern root-cause hypothesis: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết. Evidence: Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary.",
      "decision": "Correction nên phục hồi boundary của Application Architecture · Adapter Pattern: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
      "solution": [
        "Sửa đúng owner theo boundary: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
        "Giữ runtime contract được mô tả bởi: Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code.",
        "Thêm observability/regression dựa trên: Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary."
      ],
      "verification": [
        "Application Architecture · Adapter Pattern verification trước sửa: chứng minh Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết.",
        "Application Architecture · Adapter Pattern verification boundary: assert Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
        "Application Architecture · Adapter Pattern verification sau sửa: quan sát Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary."
      ],
      "tradeoffs": [
        "Correctness: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết.",
        "Boundary: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
        "Operational visibility: Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary."
      ],
      "interview": "Application Architecture · Adapter Pattern incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Application Architecture · Adapter Pattern · design review",
      "scenario": "Design pressure Application Architecture · Adapter Pattern: Chọn Adapter Pattern khi boundary này cần rõ ràng: Adapter nằm ở integration boundary. Dấu hiệu pressure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Counter-signal: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết.",
      "symptoms": [
        "Application Architecture · Adapter Pattern: change pressure chạm vào usage contract — Chọn Adapter Pattern khi boundary này cần rõ ràng: Adapter nằm ở integration boundary. Dấu hiệu pressure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại.",
        "Application Architecture · Adapter Pattern: complexity warning — Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết.",
        "Application Architecture · Adapter Pattern: invariant cần bảo toàn — Adapter dịch ngôn ngữ ở ranh giới."
      ],
      "evidence": [
        "Application Architecture · Adapter Pattern: cơ chế hiện tại — Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code.",
        "Application Architecture · Adapter Pattern: ownership hiện tại — Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
        "Application Architecture · Adapter Pattern: design evidence — Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary."
      ],
      "tasks": [
        "Application Architecture · Adapter Pattern design task volatility: kiểm tra Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết.",
        "Application Architecture · Adapter Pattern design task direction: giữ Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
        "Application Architecture · Adapter Pattern design task alternative: so sánh với Chọn Adapter Pattern khi boundary này cần rõ ràng: Adapter nằm ở integration boundary. Dấu hiệu pressure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại.",
        "Application Architecture · Adapter Pattern design task revisit: theo dõi Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary."
      ],
      "rootCause": "Application Architecture · Adapter Pattern design diagnosis: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK. Failure pressure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết.",
      "decision": "Decision rule: Chọn Adapter Pattern khi boundary này cần rõ ràng: Adapter nằm ở integration boundary. Dấu hiệu pressure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Counter-signal cần cân nhắc: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết.",
      "solution": [
        "Giữ invariant Adapter dịch ngôn ngữ ở ranh giới. khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
        "Không che mất evidence vận hành: Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary."
      ],
      "verification": [
        "Application Architecture · Adapter Pattern design verification contract: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
        "Application Architecture · Adapter Pattern design verification integration: Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code.",
        "Application Architecture · Adapter Pattern design verification regression: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết."
      ],
      "tradeoffs": [
        "Simplicity: Chọn Adapter Pattern khi boundary này cần rõ ràng: Adapter nằm ở integration boundary. Dấu hiệu pressure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại.",
        "Indirection/coupling: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
        "Failure/maintenance cost: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết."
      ],
      "interview": "Application Architecture · Adapter Pattern design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code.",
    "Ownership — Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
    "Failure — Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết.",
    "Evidence — Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary.",
    "Usage decision — Chọn Adapter Pattern khi boundary này cần rõ ràng: Adapter nằm ở integration boundary. Dấu hiệu pressure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại.",
    "Memory cue — Adapter dịch ngôn ngữ ở ranh giới."
  ],
  "glossaryFocus": [
    "Port",
    "Anti-Corruption Layer",
    "Integration Boundary",
    "Vendor SDK",
    "Semantic Translation",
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
      "title": "Adapter Pattern — illustrative shape",
      "language": "php",
      "code": "final class StripePaymentGateway implements PaymentGateway { public function __construct(private StripeClient $stripe) {} public function charge(Money $amount): Receipt { /* map -> call -> normalize */ } }",
      "explanation": "Application Architecture · Adapter Pattern — Adapter Pattern — illustrative shape. __construct, $stripe, charge. Mechanism: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK."
    }
  ],
  "advancedStudy": {
    "mechanismChain": "Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code.",
    "runtimeTrace": "Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code. Runtime lens: Adapter dịch ngôn ngữ ở ranh giới.",
    "ownership": "Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
    "diagnosticPlaybook": "Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary.",
    "misconception": "Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết.",
    "apiBoundary": "Chọn Adapter Pattern khi boundary này cần rõ ràng: Adapter nằm ở integration boundary. Dấu hiệu pressure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK.",
    "failureContract": "Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết. Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết.",
    "productionQA": [
      {
        "question": "Application Architecture · Adapter Pattern [corruption, exceptions, rename, dich, vendor, leak, thong] — Incident Adapter Pattern: evidence đầu tiên cho Integration Boundary là gì?",
        "answer": "Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary. Failure contract: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết."
      },
      {
        "question": "Application Architecture · Adapter Pattern [naming, normalize, anti, gioi, ngon, muon, sang]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code. Owner/boundary: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK. Evidence: Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary."
      },
      {
        "question": "Application Architecture · Adapter Pattern [ranh, rename, dich, mong, phia, thong, interface]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết. Boundary cần assert: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK."
      },
      {
        "question": "Application Architecture · Adapter Pattern [exceptions, anti, gioi, translation, exception, sang, pattern]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Chọn Adapter Pattern khi boundary này cần rõ ràng: Adapter nằm ở integration boundary. Dấu hiệu pressure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Reconsider khi: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết."
      }
    ]
  },
  "revisionQA": {
    "recall": [
      {
        "question": "Application Architecture · Adapter Pattern [sang, core, naming, exceptions, dich, phia, semantic]: cơ chế cốt lõi là gì?",
        "answer": "Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code."
      },
      {
        "question": "Application Architecture · Adapter Pattern [interface, corruption, ranh, normalize, gioi, exception, port]: owner quan trọng nhất là ai?",
        "answer": "Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK."
      },
      {
        "question": "Application Architecture · Adapter Pattern [pattern, naming, exceptions, rename, mong, semantic, leak]: failure nào cần nhớ?",
        "answer": "Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết."
      }
    ],
    "explain": [
      {
        "question": "Application Architecture · Adapter Pattern [core, ranh, normalize, anti, translation, port, muon]: trace runtime theo mental model nào?",
        "answer": "Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code. Memory cue: Adapter dịch ngôn ngữ ở ranh giới."
      },
      {
        "question": "Application Architecture · Adapter Pattern [corruption, exceptions, rename, dich, vendor, leak, thong]: vì sao ownership đặt như vậy?",
        "answer": "Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK."
      },
      {
        "question": "Application Architecture · Adapter Pattern [naming, normalize, anti, gioi, ngon, muon, sang]: vì sao debug bắt đầu từ evidence?",
        "answer": "Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary."
      }
    ],
    "apply": [
      {
        "question": "Application Architecture · Adapter Pattern [ranh, rename, dich, mong, phia, thong, interface]: bước điều tra incident đầu tiên?",
        "answer": "Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary. Failure cần xác nhận: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết."
      },
      {
        "question": "Application Architecture · Adapter Pattern [exceptions, anti, gioi, translation, exception, sang, pattern]: pressure nào biện minh abstraction?",
        "answer": "Chọn Adapter Pattern khi boundary này cần rõ ràng: Adapter nằm ở integration boundary. Dấu hiệu pressure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Reconsider khi: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết."
      },
      {
        "question": "Application Architecture · Adapter Pattern [normalize, dich, mong, vendor, semantic, interface, core]: regression test sau fix khóa gì?",
        "answer": "Boundary: Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK. Failure: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Adapter không chỉ rename method; nó phải normalize semantics cần thiết."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Application Architecture · Adapter Pattern [rename, gioi, translation, ngon, port, pattern, corruption]: causal mechanism cần nhớ?",
      "answer": "Adapter chuyển interface của hệ thống ngoài sang interface application mong muốn, cô lập SDK/vendor payload, exception và naming khỏi core code. Memory cue: Adapter dịch ngôn ngữ ở ranh giới."
    },
    {
      "question": "Application Architecture · Adapter Pattern [anti, mong, vendor, phia, leak, core, naming]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Adapter Pattern: Nếu application leak vendor DTO/exceptions qua adapter thì boundary chưa tồn tại. Evidence boundary: Adapter nằm ở integration boundary."
    },
    {
      "question": "Application Architecture · Adapter Pattern [dich, translation, ngon, exception, muon, corruption, ranh]: boundary nào tách framework và application?",
      "answer": "Adapter nằm ở integration boundary. Port/contract thuộc phía application; adapter phụ thuộc cả port và vendor SDK nhưng core không phụ thuộc SDK."
    }
  ],
  "topicDetails": [],
  "interviewQuestions": [
    "Adapter Pattern: mechanism nào quyết định behavior này?",
    "Adapter Pattern: owner nào giữ state hoặc decision?",
    "Adapter Pattern: failure nào cần tái hiện trước?",
    "Adapter Pattern: trace nào bắt đầu tại API seam?",
    "Adapter Pattern: evidence nào bác bỏ hypothesis đầu tiên?",
    "Adapter Pattern: application code có thể xuyên boundary ở đâu?",
    "Adapter Pattern: regression nào khóa failure quan trọng nhất?",
    "Adapter Pattern: khi nào direct framework use tốt hơn abstraction?",
    "Adapter Pattern: production signal nào khiến bạn đổi decision?",
    "Adapter Pattern: dạy concept này bằng một memory cue?"
  ]
};
