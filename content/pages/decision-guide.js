window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["decision-guide"]={
  "title": "Architecture Decision Guide",
  "kind": "Patterns",
  "level": "Decision",
  "summary": "Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility.",
  "flow": {
    "title": "Architecture Decision Guide — responsibility flow",
    "nodes": [
      [
        "Entry point",
        "Transport / caller"
      ],
      [
        "Boundary",
        "Architecture Decision Guide"
      ],
      [
        "Core responsibility",
        "Decision Guide biến architecture choice thành decision record dựa trên forces: d…"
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
      "Architecture Decision Guide: Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility. Memory: Quyết định tốt = forces rõ + alternatives thật + cost chấp nhận được."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Architecture Decision Guide mechanism: Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility; runtime: Architecture Decision Guide runtime map: Entry point → Transport / caller → Boundary → Architecture Decision Guide → Core responsibility → Decision Guide biến…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Architecture Decision Guide ownership: Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi…; seam: Architecture Decision Guide — illustrative shape: ADR → Context → Decision → Alternatives → Consequences. Guide không quyết định thay developer. Nó…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Architecture Decision Guide diagnostic: Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer; failure: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Architecture Decision Guide / Architecture Decision Guide — illustrative shape: Architecture Decision Guide — illustrative shape: ADR → Context → Decision → Alternatives → Consequences. Guide không quyết định thay developer. Nó buộc giả định và trade-off được…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Architecture Decision Guide misconception: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm; cost: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Architecture Decision Guide interview: Architecture Decision Guide: giải thích mechanism “Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team…; evidence: Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Architecture Decision Guide root cause: Architecture Decision Guide: Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility. Root failure: Scorecard cơ học có thể tạo false precision. Decision: Architecture Decision Guide: Guide không quyết định thay developer. Integration decision: Architecture Decision Guide — illustrative shape: ADR → Context → Decision → Alternatives → Consequences."
    ]
  ],
  "sources": [
    "https://martinfowler.com/architecture/",
    "https://laravel.com/docs/13.x/structure"
  ],
  "learningGoals": [
    "Architecture Decision Guide: diễn giải mental model “Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility.”.",
    "Architecture Decision Guide: trace Architecture Decision Guide → Architecture Decision Guide → Architecture Decision Guide; đánh dấu state/ownership handoff.",
    "Architecture Decision Guide: debug bằng “Architecture Decision Guide: Scorecard cơ học có thể tạo false precision.”.",
    "Architecture Decision Guide: phản biện “Scorecard cơ học có thể tạo false precision.”."
  ],
  "checkpoints": [
    "Architecture Decision Guide: Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility.",
    "Architecture Decision Guide: Guide không quyết định thay developer.",
    "Architecture Decision Guide: Scorecard cơ học có thể tạo false precision.",
    "Architecture Decision Guide: Scorecard cơ học có thể tạo false precision."
  ],
  "readingPath": "Bắt đầu từ mental model của Architecture Decision Guide; đi qua Architecture Decision Guide → Architecture Decision Guide → Architecture Decision Guide; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "visuals": [
    {
      "title": "Architecture Decision Guide — responsibility flow",
      "nodes": [
        [
          "Entry point",
          "Transport / caller"
        ],
        [
          "Boundary",
          "Architecture Decision Guide"
        ],
        [
          "Core responsibility",
          "Decision Guide biến architecture choice thành decision record dựa trên forces: d…"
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
      "title": "Architecture Decision Guide — boundary map",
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
          "Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết…"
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
      "title": "Architecture Decision Guide — failure & review checkpoints",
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
          "Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context…"
        ],
        [
          "Decision",
          "Keep / simplify / evolve"
        ]
      ]
    }
  ],
  "deepDive": {
    "mechanism": "Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility.",
    "boundary": "Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
    "diagnostic": "Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer.",
    "misconception": "Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
    "memory": "Quyết định tốt = forces rõ + alternatives thật + cost chấp nhận được."
  },
  "mastery": {
    "mechanism": "Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility.",
    "usage": "Chọn Architecture Decision Guide khi boundary này cần rõ ràng: Guide không quyết định thay developer. Dấu hiệu pressure: Scorecard cơ học có thể tạo false precision.",
    "pitfalls": "Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
    "interview": "Architecture Decision Guide: giải thích mechanism “Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility.”, rồi defend boundary “Guide không quyết định thay developer.”.",
    "memory": "Quyết định tốt = forces rõ + alternatives thật + cost chấp nhận được."
  },
  "interviewQA": [
    {
      "question": "Patterns · Architecture Decision Guide [chap, complexity, fitness, size, record, precision, forces] — Trace bên trong Architecture Decision Guide: Architecture Decision Record đi qua những checkpoint nào?",
      "expectedAnswer": "Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility. Memory cue: Quyết định tốt = forces rõ + alternatives thật + cost chấp nhận được.",
      "seniorSignal": "Patterns · Architecture Decision Guide · senior 1: Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility.",
      "followUp": "Patterns · Architecture Decision Guide · follow-up 1: nếu “Scorecard cơ học có thể tạo false precision, Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm,” đổi, retest điều gì?"
    },
    {
      "question": "Patterns · Architecture Decision Guide [tong, developer, change, function, risk, scorecard, matrix] — Review Architecture Decision Guide: ownership của Architecture Decision Record nên đặt tại đâu?",
      "expectedAnswer": "Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
      "seniorSignal": "Patterns · Architecture Decision Guide · senior 2: Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
      "followUp": "Patterns · Architecture Decision Guide · follow-up 2: nếu “Architecture Decision Guide: Scorecard cơ học có thể tạo false precision, Evidence boundary: Guide không quyết định thay developer,” đổi, retest điều gì?"
    },
    {
      "question": "Patterns · Architecture Decision Guide [viet, fitness, size, team, buoc, forces, review] — Architecture Decision Guide: observable evidence nào đáng tin trước khi sửa code?",
      "expectedAnswer": "Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer.",
      "seniorSignal": "Patterns · Architecture Decision Guide · senior 3: Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer.",
      "followUp": "Patterns · Architecture Decision Guide · follow-up 3: nếu “Guide không quyết định thay developer, Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi,” đổi, retest điều gì?"
    },
    {
      "question": "Patterns · Architecture Decision Guide [complexity, change, function, choice, reversibility, matrix, false] — Failure quan trọng của Architecture Decision Guide hình thành như thế nào?",
      "expectedAnswer": "Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm. Mechanism liên quan: Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility.",
      "seniorSignal": "Patterns · Architecture Decision Guide · senior 4: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
      "followUp": "Patterns · Architecture Decision Guide · follow-up 4: nếu “Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size…” đổi, retest điều gì?"
    },
    {
      "question": "Patterns · Architecture Decision Guide [developer, size, team, record, alternatives, review, guide] — Patterns · Architecture Decision Guide: sample “Architecture Decision Guide — illustrative shape” dùng API call trong snippet; boundary integration ở đâu?",
      "expectedAnswer": "Patterns · Architecture Decision Guide — Architecture Decision Guide — illustrative shape. API call trong snippet. Mechanism: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
      "seniorSignal": "Patterns · Architecture Decision Guide · senior 5: Patterns · Architecture Decision Guide — Architecture Decision Guide — illustrative shape. API call trong snippet. Mechanism: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
      "followUp": "Patterns · Architecture Decision Guide · follow-up 5: nếu “Scorecard cơ học có thể tạo false precision, Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm,” đổi, retest điều gì?"
    },
    {
      "question": "Patterns · Architecture Decision Guide [fitness, function, choice, risk, operational, false, chap] — Patterns · Architecture Decision Guide: state nào đổi quanh contract?",
      "expectedAnswer": "Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility. Owner: Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
      "seniorSignal": "Patterns · Architecture Decision Guide · senior 6: Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility.",
      "followUp": "Patterns · Architecture Decision Guide · follow-up 6: nếu “Quyết định tốt = forces rõ + alternatives thật + cost chấp nhận được,” đổi, retest điều gì?"
    },
    {
      "question": "Patterns · Architecture Decision Guide [change, team, record, buoc, precision, guide, tong] — Patterns · Architecture Decision Guide: direct API cho boundary hay abstraction cho evidence?",
      "expectedAnswer": "Chọn Architecture Decision Guide khi boundary này cần rõ ràng: Guide không quyết định thay developer. Dấu hiệu pressure: Scorecard cơ học có thể tạo false precision. Cost/failure: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
      "seniorSignal": "Patterns · Architecture Decision Guide · senior 7: Chọn Architecture Decision Guide khi boundary này cần rõ ràng: Guide không quyết định thay developer. Dấu hiệu pressure: Scorecard cơ học có thể tạo false precision.",
      "followUp": "Patterns · Architecture Decision Guide · follow-up 7: nếu “Scorecard cơ học có thể tạo false precision, Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm,” đổi, retest điều gì?"
    },
    {
      "question": "Patterns · Architecture Decision Guide [size, choice, risk, reversibility, scorecard, chap, viet] — Patterns · Architecture Decision Guide: hypothesis cho incident Architecture Decision Record là gì?",
      "expectedAnswer": "Failure: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm. Evidence: Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer.",
      "seniorSignal": "Patterns · Architecture Decision Guide · senior 8: Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer.",
      "followUp": "Patterns · Architecture Decision Guide · follow-up 8: nếu “Guide không quyết định thay developer, Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi,” đổi, retest điều gì?"
    },
    {
      "question": "Patterns · Architecture Decision Guide [function, record, buoc, alternatives, forces, tong, complexity] — Patterns · Architecture Decision Guide: lifecycle đổi trong Patterns · Architecture Decision Guide, invariant state nào phải giữ?",
      "expectedAnswer": "Invariant: Quyết định tốt = forces rõ + alternatives thật + cost chấp nhận được. Boundary: Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
      "seniorSignal": "Patterns · Architecture Decision Guide · senior 9: Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
      "followUp": "Patterns · Architecture Decision Guide · follow-up 9: nếu “Chọn Architecture Decision Guide khi boundary này cần rõ ràng: Guide không quyết định thay developer, Dấu hiệu pressure: Scorecard cơ học có thể tạo…” đổi, retest điều gì?"
    },
    {
      "question": "Patterns · Architecture Decision Guide [team, risk, reversibility, operational, matrix, viet, developer] — Giải thích Patterns · Architecture Decision Guide trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility. Failure: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm. Evidence: Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer.",
      "seniorSignal": "Patterns · Architecture Decision Guide · senior 10: Quyết định tốt = forces rõ + alternatives thật + cost chấp nhận được.",
      "followUp": "Patterns · Architecture Decision Guide · follow-up 10: nếu “Architecture Decision Guide: Scorecard cơ học có thể tạo false precision, Evidence boundary: Guide không quyết định thay developer,” đổi, retest điều gì?"
    }
  ],
  "caseStudies": [
    {
      "title": "Patterns · Architecture Decision Guide · incident investigation",
      "scenario": "Incident Patterns · Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
      "symptoms": [
        "Patterns · Architecture Decision Guide: symptom cần đối chiếu với owner — Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
        "Patterns · Architecture Decision Guide: runtime evidence — Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility.",
        "Patterns · Architecture Decision Guide: failure hypothesis — Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm."
      ],
      "evidence": [
        "Patterns · Architecture Decision Guide: evidence ưu tiên — Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer.",
        "Patterns · Architecture Decision Guide: expected invariant — Quyết định tốt = forces rõ + alternatives thật + cost chấp nhận được.",
        "Patterns · Architecture Decision Guide: usage contract liên quan — Chọn Architecture Decision Guide khi boundary này cần rõ ràng: Guide không quyết định thay developer. Dấu hiệu pressure: Scorecard cơ học có thể tạo false precision."
      ],
      "tasks": [
        "Patterns · Architecture Decision Guide task owner: đối chiếu Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
        "Patterns · Architecture Decision Guide task timeline: trace Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility.",
        "Patterns · Architecture Decision Guide task reproduction: tái hiện Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
        "Patterns · Architecture Decision Guide task regression: khóa evidence Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer."
      ],
      "rootCause": "Patterns · Architecture Decision Guide root-cause hypothesis: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm. Evidence: Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer.",
      "decision": "Correction nên phục hồi boundary của Patterns · Architecture Decision Guide: Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
      "solution": [
        "Sửa đúng owner theo boundary: Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
        "Giữ runtime contract được mô tả bởi: Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility.",
        "Thêm observability/regression dựa trên: Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer."
      ],
      "verification": [
        "Patterns · Architecture Decision Guide verification trước sửa: chứng minh Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
        "Patterns · Architecture Decision Guide verification boundary: assert Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
        "Patterns · Architecture Decision Guide verification sau sửa: quan sát Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer."
      ],
      "tradeoffs": [
        "Correctness: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
        "Boundary: Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
        "Operational visibility: Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer."
      ],
      "interview": "Patterns · Architecture Decision Guide incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Patterns · Architecture Decision Guide · design review",
      "scenario": "Design pressure Patterns · Architecture Decision Guide: Chọn Architecture Decision Guide khi boundary này cần rõ ràng: Guide không quyết định thay developer. Dấu hiệu pressure: Scorecard cơ học có thể tạo false precision. Counter-signal: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
      "symptoms": [
        "Patterns · Architecture Decision Guide: change pressure chạm vào usage contract — Chọn Architecture Decision Guide khi boundary này cần rõ ràng: Guide không quyết định thay developer. Dấu hiệu pressure: Scorecard cơ học có thể tạo false precision.",
        "Patterns · Architecture Decision Guide: complexity warning — Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
        "Patterns · Architecture Decision Guide: invariant cần bảo toàn — Quyết định tốt = forces rõ + alternatives thật + cost chấp nhận được."
      ],
      "evidence": [
        "Patterns · Architecture Decision Guide: cơ chế hiện tại — Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility.",
        "Patterns · Architecture Decision Guide: ownership hiện tại — Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
        "Patterns · Architecture Decision Guide: design evidence — Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer."
      ],
      "tasks": [
        "Patterns · Architecture Decision Guide design task volatility: kiểm tra Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
        "Patterns · Architecture Decision Guide design task direction: giữ Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
        "Patterns · Architecture Decision Guide design task alternative: so sánh với Chọn Architecture Decision Guide khi boundary này cần rõ ràng: Guide không quyết định thay developer. Dấu hiệu pressure: Scorecard cơ học có thể tạo false precision.",
        "Patterns · Architecture Decision Guide design task revisit: theo dõi Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer."
      ],
      "rootCause": "Patterns · Architecture Decision Guide design diagnosis: Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi. Failure pressure: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
      "decision": "Decision rule: Chọn Architecture Decision Guide khi boundary này cần rõ ràng: Guide không quyết định thay developer. Dấu hiệu pressure: Scorecard cơ học có thể tạo false precision. Counter-signal cần cân nhắc: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
      "solution": [
        "Giữ invariant Quyết định tốt = forces rõ + alternatives thật + cost chấp nhận được. khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
        "Không che mất evidence vận hành: Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer."
      ],
      "verification": [
        "Patterns · Architecture Decision Guide design verification contract: Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
        "Patterns · Architecture Decision Guide design verification integration: Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility.",
        "Patterns · Architecture Decision Guide design verification regression: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm."
      ],
      "tradeoffs": [
        "Simplicity: Chọn Architecture Decision Guide khi boundary này cần rõ ràng: Guide không quyết định thay developer. Dấu hiệu pressure: Scorecard cơ học có thể tạo false precision.",
        "Indirection/coupling: Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
        "Failure/maintenance cost: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm."
      ],
      "interview": "Patterns · Architecture Decision Guide design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility.",
    "Ownership — Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
    "Failure — Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
    "Evidence — Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer.",
    "Usage decision — Chọn Architecture Decision Guide khi boundary này cần rõ ràng: Guide không quyết định thay developer. Dấu hiệu pressure: Scorecard cơ học có thể tạo false precision.",
    "Memory cue — Quyết định tốt = forces rõ + alternatives thật + cost chấp nhận được."
  ],
  "glossaryFocus": [
    "Architecture Decision Record",
    "Decision Matrix",
    "Reversibility",
    "Fitness Function",
    "Trade-off",
    "Decision Driver",
    "Boundary",
    "Abstraction",
    "Coupling",
    "Cohesion",
    "Dependency Direction",
    "Composition Root",
    "Invariant",
    "Indirection Cost",
    "Observability",
    "Regression Test",
    "Contract Test"
  ],
  "codeSamples": [
    {
      "title": "Architecture Decision Guide — illustrative shape",
      "language": "text",
      "code": "// ADR skeleton // Context: payment retries create duplicate risk // Decision: introduce idempotency key + DB unique constraint // Alternatives: distributed lock / exactly-once transport // Consequences: retry-safe, requires key lifecycle and conflict handling",
      "explanation": "Patterns · Architecture Decision Guide — Architecture Decision Guide — illustrative shape. API call trong snippet. Mechanism: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm."
    }
  ],
  "advancedStudy": {
    "mechanismChain": "Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility.",
    "runtimeTrace": "Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility. Runtime lens: Quyết định tốt = forces rõ + alternatives thật + cost chấp nhận được.",
    "ownership": "Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
    "diagnosticPlaybook": "Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer.",
    "misconception": "Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
    "apiBoundary": "Chọn Architecture Decision Guide khi boundary này cần rõ ràng: Guide không quyết định thay developer. Dấu hiệu pressure: Scorecard cơ học có thể tạo false precision. Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi.",
    "failureContract": "Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm. Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm.",
    "productionQA": [
      {
        "question": "Patterns · Architecture Decision Guide [reversibility, precision, forces, review, tong, size, team] — Architecture Decision Guide: signal nào chứng minh lỗi thuộc Architecture Decision Record?",
        "answer": "Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer. Failure contract: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm."
      },
      {
        "question": "Patterns · Architecture Decision Guide [alternatives, scorecard, matrix, false, viet, function, choice]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility. Owner/boundary: Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi. Evidence: Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer."
      },
      {
        "question": "Patterns · Architecture Decision Guide [operational, forces, review, guide, complexity, team, record]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm. Boundary cần assert: Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi."
      },
      {
        "question": "Patterns · Architecture Decision Guide [precision, matrix, false, chap, developer, choice, risk]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Chọn Architecture Decision Guide khi boundary này cần rõ ràng: Guide không quyết định thay developer. Dấu hiệu pressure: Scorecard cơ học có thể tạo false precision. Reconsider khi: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm."
      }
    ]
  },
  "revisionQA": {
    "recall": [
      {
        "question": "Patterns · Architecture Decision Guide [choice, buoc, alternatives, precision, review, complexity, fitness]: cơ chế cốt lõi là gì?",
        "answer": "Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility."
      },
      {
        "question": "Patterns · Architecture Decision Guide [record, reversibility, operational, scorecard, false, developer, change]: owner quan trọng nhất là ai?",
        "answer": "Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi."
      },
      {
        "question": "Patterns · Architecture Decision Guide [risk, alternatives, precision, forces, guide, fitness, size]: failure nào cần nhớ?",
        "answer": "Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm."
      }
    ],
    "explain": [
      {
        "question": "Patterns · Architecture Decision Guide [buoc, operational, scorecard, matrix, chap, change, function]: trace runtime theo mental model nào?",
        "answer": "Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility. Memory cue: Quyết định tốt = forces rõ + alternatives thật + cost chấp nhận được."
      },
      {
        "question": "Patterns · Architecture Decision Guide [reversibility, precision, forces, review, tong, size, team]: vì sao ownership đặt như vậy?",
        "answer": "Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi."
      },
      {
        "question": "Patterns · Architecture Decision Guide [alternatives, scorecard, matrix, false, viet, function, choice]: vì sao debug bắt đầu từ evidence?",
        "answer": "Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer."
      }
    ],
    "apply": [
      {
        "question": "Patterns · Architecture Decision Guide [operational, forces, review, guide, complexity, team, record]: bước điều tra incident đầu tiên?",
        "answer": "Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer. Failure cần xác nhận: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm."
      },
      {
        "question": "Patterns · Architecture Decision Guide [precision, matrix, false, chap, developer, choice, risk]: pressure nào biện minh abstraction?",
        "answer": "Chọn Architecture Decision Guide khi boundary này cần rõ ràng: Guide không quyết định thay developer. Dấu hiệu pressure: Scorecard cơ học có thể tạo false precision. Reconsider khi: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm."
      },
      {
        "question": "Patterns · Architecture Decision Guide [scorecard, review, guide, tong, fitness, record, buoc]: regression test sau fix khóa gì?",
        "answer": "Boundary: Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi. Failure: Scorecard cơ học có thể tạo false precision. Quyết định architecture cần context, alternatives và hậu quả, không chỉ tổng điểm."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Patterns · Architecture Decision Guide [forces, false, chap, viet, change, risk, reversibility]: causal mechanism cần nhớ?",
      "answer": "Decision Guide biến architecture choice thành decision record dựa trên forces: domain complexity, change rate, coupling, operational risk, team size và reversibility. Memory cue: Quyết định tốt = forces rõ + alternatives thật + cost chấp nhận được."
    },
    {
      "question": "Patterns · Architecture Decision Guide [matrix, guide, tong, complexity, size, buoc, alternatives]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Architecture Decision Guide: Scorecard cơ học có thể tạo false precision. Evidence boundary: Guide không quyết định thay developer."
    },
    {
      "question": "Patterns · Architecture Decision Guide [review, chap, viet, developer, function, reversibility, operational]: boundary nào tách framework và application?",
      "answer": "Guide không quyết định thay developer. Nó buộc giả định và trade-off được viết ra để review và có thể đảo quyết định khi evidence thay đổi."
    }
  ],
  "topicDetails": [],
  "interviewQuestions": [
    "Architecture Decision Guide: mechanism nào quyết định behavior này?",
    "Architecture Decision Guide: owner nào giữ state hoặc decision?",
    "Architecture Decision Guide: failure nào cần tái hiện trước?",
    "Architecture Decision Guide: trace nào bắt đầu tại API seam?",
    "Architecture Decision Guide: evidence nào bác bỏ hypothesis đầu tiên?",
    "Architecture Decision Guide: application code có thể xuyên boundary ở đâu?",
    "Architecture Decision Guide: regression nào khóa failure quan trọng nhất?",
    "Architecture Decision Guide: khi nào direct framework use tốt hơn abstraction?",
    "Architecture Decision Guide: production signal nào khiến bạn đổi decision?",
    "Architecture Decision Guide: dạy concept này bằng một memory cue?"
  ]
};
