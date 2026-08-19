window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["domain-service"]={
  "title": "Domain Service",
  "kind": "Application Architecture",
  "level": "Domain",
  "summary": "Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure.",
  "flow": {
    "title": "Domain Service — responsibility flow",
    "nodes": [
      [
        "Entry point",
        "Transport / caller"
      ],
      [
        "Boundary",
        "Domain Service"
      ],
      [
        "Core responsibility",
        "Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Objec…"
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
      "Domain Service: Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure. Memory: Domain Service = rule của domain không có “nhà” tự nhiên trên một object."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Domain Service mechanism: Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure; runtime: Domain Service runtime map: Entry point → Transport / caller → Boundary → Domain Service → Core responsibility → Domain Service chứa domain operation…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Domain Service ownership: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ…; seam: Domain Service — illustrative shape: PricingPolicy → price → OrderDraft → CustomerTier → Money. Domain Service không nên gọi queue, mail, HTTP…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Domain Service diagnostic: Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client…; failure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể…."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Domain Service / Domain Service — illustrative shape: Domain Service — illustrative shape: PricingPolicy → price → OrderDraft → CustomerTier → Money. Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Domain Service misconception: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không…; cost: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể…."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Domain Service interview: Domain Service: giải thích mechanism “Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule,…; evidence: Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi…."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Domain Service root cause: Domain Service: Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure. Root failure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Decision: Domain Service: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Integration decision: Domain Service — illustrative shape: PricingPolicy → price → OrderDraft → CustomerTier → Money."
    ]
  ],
  "sources": [
    "https://martinfowler.com/bliki/AnemicDomainModel.html",
    "https://laravel.com/docs/13.x/container"
  ],
  "learningGoals": [
    "Domain Service: diễn giải mental model “Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure.”.",
    "Domain Service: trace Domain Service → Domain Service → Domain Service; đánh dấu state/ownership handoff.",
    "Domain Service: debug bằng “Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure.”.",
    "Domain Service: phản biện “Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure.”."
  ],
  "checkpoints": [
    "Domain Service: Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure.",
    "Domain Service: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp.",
    "Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure.",
    "Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure."
  ],
  "readingPath": "Bắt đầu từ mental model của Domain Service; đi qua Domain Service → Domain Service → Domain Service; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "visuals": [
    {
      "title": "Domain Service — responsibility flow",
      "nodes": [
        [
          "Entry point",
          "Transport / caller"
        ],
        [
          "Boundary",
          "Domain Service"
        ],
        [
          "Core responsibility",
          "Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Objec…"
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
      "title": "Domain Service — boundary map",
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
          "Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Applic…"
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
      "title": "Domain Service — failure & review checkpoints",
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
          "Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. D…"
        ],
        [
          "Decision",
          "Keep / simplify / evolve"
        ]
      ]
    }
  ],
  "deepDive": {
    "mechanism": "Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure.",
    "boundary": "Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
    "diagnostic": "Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp.",
    "misconception": "Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel.",
    "memory": "Domain Service = rule của domain không có “nhà” tự nhiên trên một object."
  },
  "mastery": {
    "mechanism": "Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure.",
    "usage": "Chọn Domain Service khi boundary này cần rõ ràng: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Dấu hiệu pressure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure.",
    "pitfalls": "Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel.",
    "interview": "Domain Service: giải thích mechanism “Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure.”, rồi defend boundary “Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp.”.",
    "memory": "Domain Service = rule của domain không có “nhà” tự nhiên trên một object."
  },
  "interviewQA": [
    {
      "question": "Application Architecture · Domain Service [pure, boot, phoi, truc, action, entity, function] — Domain Service: Domain Rule quyết định behavior ở bước nào?",
      "expectedAnswer": "Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure. Memory cue: Domain Service = rule của domain không có “nhà” tự nhiên trên một object.",
      "seniorSignal": "Application Architecture · Domain Service · senior 1: Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure.",
      "followUp": "Application Architecture · Domain Service · follow-up 1: nếu “Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure, Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Domain Service [operation, mail, tiep, rule, client, inputs, nhiem] — Domain Service chia framework responsibility và application responsibility thế nào?",
      "expectedAnswer": "Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
      "seniorSignal": "Application Architecture · Domain Service · senior 2: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
      "followUp": "Application Architecture · Domain Service · follow-up 2: nếu “Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure, Evidence boundary: Domain Service không nên gọi queue,…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Domain Service [language, phoi, truc, orchestration, layer, function, ngon] — Incident Domain Service: evidence đầu tiên cho Pure Function là gì?",
      "expectedAnswer": "Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp.",
      "seniorSignal": "Application Architecture · Domain Service · senior 3: Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp.",
      "followUp": "Application Architecture · Domain Service · follow-up 3: nếu “Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp, Application service/action phối hợp I/O; domain service tính quyết định từ…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Domain Service [boot, tiep, rule, nhat, domainservice, nhiem, tinh] — Domain Service: happy path nào có thể vỡ khi Application Service đổi?",
      "expectedAnswer": "Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel. Mechanism liên quan: Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure.",
      "seniorSignal": "Application Architecture · Domain Service · senior 4: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel.",
      "followUp": "Application Architecture · Domain Service · follow-up 4: nếu “Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Domain Service [mail, truc, orchestration, action, ubiquitous, ngon, infrastructure] — Application Architecture · Domain Service: sample “Domain Service — illustrative shape” dùng price, $order, $tier; boundary Trade-off ở đâu?",
      "expectedAnswer": "Application Architecture · Domain Service — Domain Service — illustrative shape. price, $order, $tier. Mechanism: Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp.",
      "seniorSignal": "Application Architecture · Domain Service · senior 5: Application Architecture · Domain Service — Domain Service — illustrative shape. price, $order, $tier. Mechanism: Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp.",
      "followUp": "Application Architecture · Domain Service · follow-up 5: nếu “Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure, Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Domain Service [phoi, rule, nhat, client, nhien, tinh, pure] — Application Architecture · Domain Service: state nào đổi quanh Composition Root?",
      "expectedAnswer": "Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure. Owner: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
      "seniorSignal": "Application Architecture · Domain Service · senior 6: Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure.",
      "followUp": "Application Architecture · Domain Service · follow-up 6: nếu “Domain Service = rule của domain không có “nhà” tự nhiên trên một object,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Domain Service [tiep, orchestration, action, layer, entity, infrastructure, operation] — Application Architecture · Domain Service: direct API cho Abstraction hay abstraction cho Dependency Direction?",
      "expectedAnswer": "Chọn Domain Service khi boundary này cần rõ ràng: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Dấu hiệu pressure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Cost/failure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel.",
      "seniorSignal": "Application Architecture · Domain Service · senior 7: Chọn Domain Service khi boundary này cần rõ ràng: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Dấu hiệu pressure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure.",
      "followUp": "Application Architecture · Domain Service · follow-up 7: nếu “Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure, Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Domain Service [truc, nhat, client, domainservice, inputs, pure, language] — Application Architecture · Domain Service: hypothesis cho incident Indirection Cost là gì?",
      "expectedAnswer": "Failure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel. Evidence: Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp.",
      "seniorSignal": "Application Architecture · Domain Service · senior 8: Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp.",
      "followUp": "Application Architecture · Domain Service · follow-up 8: nếu “Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp, Application service/action phối hợp I/O; domain service tính quyết định từ…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Domain Service [rule, action, layer, ubiquitous, function, operation, boot] — Application Architecture · Domain Service: Invariant đổi trong Application Architecture · Domain Service, invariant Coupling nào phải giữ?",
      "expectedAnswer": "Invariant: Domain Service = rule của domain không có “nhà” tự nhiên trên một object. Boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
      "seniorSignal": "Application Architecture · Domain Service · senior 9: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
      "followUp": "Application Architecture · Domain Service · follow-up 9: nếu “Chọn Domain Service khi boundary này cần rõ ràng: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp, Dấu hiệu pressure: Đổi tên…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Domain Service [orchestration, client, domainservice, nhien, nhiem, language, mail] — Giải thích Application Architecture · Domain Service trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure. Failure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel. Evidence: Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp.",
      "seniorSignal": "Application Architecture · Domain Service · senior 10: Domain Service = rule của domain không có “nhà” tự nhiên trên một object.",
      "followUp": "Application Architecture · Domain Service · follow-up 10: nếu “Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure, Evidence boundary: Domain Service không nên gọi queue,…” đổi, retest điều gì?"
    }
  ],
  "caseStudies": [
    {
      "title": "Application Architecture · Domain Service · incident investigation",
      "scenario": "Incident Application Architecture · Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel.",
      "symptoms": [
        "Application Architecture · Domain Service: symptom cần đối chiếu với owner — Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
        "Application Architecture · Domain Service: runtime evidence — Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure.",
        "Application Architecture · Domain Service: failure hypothesis — Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel."
      ],
      "evidence": [
        "Application Architecture · Domain Service: evidence ưu tiên — Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp.",
        "Application Architecture · Domain Service: expected invariant — Domain Service = rule của domain không có “nhà” tự nhiên trên một object.",
        "Application Architecture · Domain Service: usage contract liên quan — Chọn Domain Service khi boundary này cần rõ ràng: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Dấu hiệu pressure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure."
      ],
      "tasks": [
        "Application Architecture · Domain Service task owner: đối chiếu Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
        "Application Architecture · Domain Service task timeline: trace Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure.",
        "Application Architecture · Domain Service task reproduction: tái hiện Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel.",
        "Application Architecture · Domain Service task regression: khóa evidence Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp."
      ],
      "rootCause": "Application Architecture · Domain Service root-cause hypothesis: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel. Evidence: Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp.",
      "decision": "Correction nên phục hồi boundary của Application Architecture · Domain Service: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
      "solution": [
        "Sửa đúng owner theo boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
        "Giữ runtime contract được mô tả bởi: Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure.",
        "Thêm observability/regression dựa trên: Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp."
      ],
      "verification": [
        "Application Architecture · Domain Service verification trước sửa: chứng minh Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel.",
        "Application Architecture · Domain Service verification boundary: assert Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
        "Application Architecture · Domain Service verification sau sửa: quan sát Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp."
      ],
      "tradeoffs": [
        "Correctness: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel.",
        "Boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
        "Operational visibility: Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp."
      ],
      "interview": "Application Architecture · Domain Service incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Application Architecture · Domain Service · design review",
      "scenario": "Design pressure Application Architecture · Domain Service: Chọn Domain Service khi boundary này cần rõ ràng: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Dấu hiệu pressure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Counter-signal: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel.",
      "symptoms": [
        "Application Architecture · Domain Service: change pressure chạm vào usage contract — Chọn Domain Service khi boundary này cần rõ ràng: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Dấu hiệu pressure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure.",
        "Application Architecture · Domain Service: complexity warning — Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel.",
        "Application Architecture · Domain Service: invariant cần bảo toàn — Domain Service = rule của domain không có “nhà” tự nhiên trên một object."
      ],
      "evidence": [
        "Application Architecture · Domain Service: cơ chế hiện tại — Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure.",
        "Application Architecture · Domain Service: ownership hiện tại — Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
        "Application Architecture · Domain Service: design evidence — Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp."
      ],
      "tasks": [
        "Application Architecture · Domain Service design task volatility: kiểm tra Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel.",
        "Application Architecture · Domain Service design task direction: giữ Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
        "Application Architecture · Domain Service design task alternative: so sánh với Chọn Domain Service khi boundary này cần rõ ràng: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Dấu hiệu pressure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure.",
        "Application Architecture · Domain Service design task revisit: theo dõi Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp."
      ],
      "rootCause": "Application Architecture · Domain Service design diagnosis: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs. Failure pressure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel.",
      "decision": "Decision rule: Chọn Domain Service khi boundary này cần rõ ràng: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Dấu hiệu pressure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Counter-signal cần cân nhắc: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel.",
      "solution": [
        "Giữ invariant Domain Service = rule của domain không có “nhà” tự nhiên trên một object. khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
        "Không che mất evidence vận hành: Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp."
      ],
      "verification": [
        "Application Architecture · Domain Service design verification contract: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
        "Application Architecture · Domain Service design verification integration: Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure.",
        "Application Architecture · Domain Service design verification regression: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel."
      ],
      "tradeoffs": [
        "Simplicity: Chọn Domain Service khi boundary này cần rõ ràng: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Dấu hiệu pressure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure.",
        "Indirection/coupling: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
        "Failure/maintenance cost: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel."
      ],
      "interview": "Application Architecture · Domain Service design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure.",
    "Ownership — Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
    "Failure — Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel.",
    "Evidence — Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp.",
    "Usage decision — Chọn Domain Service khi boundary này cần rõ ràng: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Dấu hiệu pressure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure.",
    "Memory cue — Domain Service = rule của domain không có “nhà” tự nhiên trên một object."
  ],
  "glossaryFocus": [
    "Domain Model",
    "Domain Rule",
    "Pure Function",
    "Application Service",
    "Ubiquitous Language",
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
      "title": "Domain Service — illustrative shape",
      "language": "php",
      "code": "final class PricingPolicy { public function price(OrderDraft $order, CustomerTier $tier): Money { /* domain calculation */ } }",
      "explanation": "Application Architecture · Domain Service — Domain Service — illustrative shape. price, $order, $tier. Mechanism: Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp."
    }
  ],
  "advancedStudy": {
    "mechanismChain": "Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure.",
    "runtimeTrace": "Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure. Runtime lens: Domain Service = rule của domain không có “nhà” tự nhiên trên một object.",
    "ownership": "Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
    "diagnosticPlaybook": "Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp.",
    "misconception": "Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel.",
    "apiBoundary": "Chọn Domain Service khi boundary này cần rõ ràng: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Dấu hiệu pressure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs.",
    "failureContract": "Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel. Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel.",
    "productionQA": [
      {
        "question": "Application Architecture · Domain Service [domainservice, entity, function, ngon, operation, truc, orchestration] — Debug Domain Service: với Pure Function, kiểm state hay config trước?",
        "answer": "Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Failure contract: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel."
      },
      {
        "question": "Application Architecture · Domain Service [ubiquitous, inputs, nhiem, tinh, language, rule, nhat]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure. Owner/boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs. Evidence: Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp."
      },
      {
        "question": "Application Architecture · Domain Service [nhien, function, ngon, infrastructure, boot, orchestration, action]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel. Boundary cần assert: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs."
      },
      {
        "question": "Application Architecture · Domain Service [entity, nhiem, tinh, pure, mail, nhat, client]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Chọn Domain Service khi boundary này cần rõ ràng: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Dấu hiệu pressure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Reconsider khi: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel."
      }
    ]
  },
  "revisionQA": {
    "recall": [
      {
        "question": "Application Architecture · Domain Service [nhat, layer, ubiquitous, entity, ngon, boot, phoi]: cơ chế cốt lõi là gì?",
        "answer": "Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure."
      },
      {
        "question": "Application Architecture · Domain Service [action, domainservice, nhien, inputs, tinh, mail, tiep]: owner quan trọng nhất là ai?",
        "answer": "Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs."
      },
      {
        "question": "Application Architecture · Domain Service [client, ubiquitous, entity, function, infrastructure, phoi, truc]: failure nào cần nhớ?",
        "answer": "Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel."
      }
    ],
    "explain": [
      {
        "question": "Application Architecture · Domain Service [layer, nhien, inputs, nhiem, pure, tiep, rule]: trace runtime theo mental model nào?",
        "answer": "Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure. Memory cue: Domain Service = rule của domain không có “nhà” tự nhiên trên một object."
      },
      {
        "question": "Application Architecture · Domain Service [domainservice, entity, function, ngon, operation, truc, orchestration]: vì sao ownership đặt như vậy?",
        "answer": "Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs."
      },
      {
        "question": "Application Architecture · Domain Service [ubiquitous, inputs, nhiem, tinh, language, rule, nhat]: vì sao debug bắt đầu từ evidence?",
        "answer": "Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp."
      }
    ],
    "apply": [
      {
        "question": "Application Architecture · Domain Service [nhien, function, ngon, infrastructure, boot, orchestration, action]: bước điều tra incident đầu tiên?",
        "answer": "Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Failure cần xác nhận: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel."
      },
      {
        "question": "Application Architecture · Domain Service [entity, nhiem, tinh, pure, mail, nhat, client]: pressure nào biện minh abstraction?",
        "answer": "Chọn Domain Service khi boundary này cần rõ ràng: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Dấu hiệu pressure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Reconsider khi: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel."
      },
      {
        "question": "Application Architecture · Domain Service [inputs, ngon, infrastructure, operation, phoi, action, layer]: regression test sau fix khóa gì?",
        "answer": "Boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs. Failure: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Dấu hiệu tốt: method nói ngôn ngữ domain và có thể test không boot Laravel."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Application Architecture · Domain Service [function, tinh, pure, language, tiep, client, domainservice]: causal mechanism cần nhớ?",
      "answer": "Domain Service chứa domain operation không tự nhiên thuộc một Entity/Value Object duy nhất nhưng vẫn là pure domain rule, không phải orchestration infrastructure. Memory cue: Domain Service = rule của domain không có “nhà” tự nhiên trên một object."
    },
    {
      "question": "Application Architecture · Domain Service [nhiem, infrastructure, operation, boot, truc, layer, ubiquitous]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Domain Service: Đổi tên mọi service thành DomainService làm domain layer nhiễm infrastructure. Evidence boundary: Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp."
    },
    {
      "question": "Application Architecture · Domain Service [ngon, pure, language, mail, rule, domainservice, nhien]: boundary nào tách framework và application?",
      "answer": "Domain Service không nên gọi queue, mail, HTTP client hay DB trực tiếp. Application service/action phối hợp I/O; domain service tính quyết định từ domain inputs."
    }
  ],
  "topicDetails": [],
  "interviewQuestions": [
    "Domain Service: mechanism nào quyết định behavior này?",
    "Domain Service: owner nào giữ state hoặc decision?",
    "Domain Service: failure nào cần tái hiện trước?",
    "Domain Service: trace nào bắt đầu tại API seam?",
    "Domain Service: evidence nào bác bỏ hypothesis đầu tiên?",
    "Domain Service: application code có thể xuyên boundary ở đâu?",
    "Domain Service: regression nào khóa failure quan trọng nhất?",
    "Domain Service: khi nào direct framework use tốt hơn abstraction?",
    "Domain Service: production signal nào khiến bạn đổi decision?",
    "Domain Service: dạy concept này bằng một memory cue?"
  ]
};
