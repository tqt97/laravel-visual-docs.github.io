window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["value-object"]={
  "title": "Value Object",
  "kind": "Application Architecture",
  "level": "Domain",
  "summary": "Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ.",
  "flow": {
    "title": "Value Object — responsibility flow",
    "nodes": [
      [
        "Entry point",
        "Transport / caller"
      ],
      [
        "Boundary",
        "Value Object"
      ],
      [
        "Core responsibility",
        "Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạ…"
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
      "Value Object: Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không…. Memory: Value Object biến “primitive có luật” thành type có nghĩa."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Value Object mechanism: Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory…; runtime: Value Object runtime map: Entry point → Transport / caller → Boundary → Value Object → Core responsibility → Value Object biểu diễn khái…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Value Object ownership: Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object; seam: Value Object — illustrative shape: Money → InvalidArgumentException. Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Value Object diagnostic: Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport; failure: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Value Object / Value Object — illustrative shape: Value Object — illustrative shape: Money → InvalidArgumentException. Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Value Object misconception: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai; cost: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Value Object interview: Value Object: giải thích mechanism “Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc.”, rồi defend boundary “Value Object…; evidence: Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Value Object root cause: Value Object: Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Root failure: Wrap mọi scalar thành class gây ceremony. Decision: Value Object: Value Object thuộc domain/application model, không phải transport. Integration decision: Value Object — illustrative shape: Money → InvalidArgumentException."
    ]
  ],
  "sources": [
    "https://martinfowler.com/bliki/ValueObject.html",
    "https://laravel.com/docs/13.x/eloquent-mutators"
  ],
  "learningGoals": [
    "Value Object: diễn giải mental model “Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc.”.",
    "Value Object: trace Value Object → Value Object → Value Object; đánh dấu state/ownership handoff.",
    "Value Object: debug bằng “Value Object: Wrap mọi scalar thành class gây ceremony.”.",
    "Value Object: phản biện “Wrap mọi scalar thành class gây ceremony.”."
  ],
  "checkpoints": [
    "Value Object: Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc.",
    "Value Object: Value Object thuộc domain/application model, không phải transport.",
    "Value Object: Wrap mọi scalar thành class gây ceremony.",
    "Value Object: Wrap mọi scalar thành class gây ceremony."
  ],
  "readingPath": "Bắt đầu từ mental model của Value Object; đi qua Value Object → Value Object → Value Object; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "visuals": [
    {
      "title": "Value Object — responsibility flow",
      "nodes": [
        [
          "Entry point",
          "Transport / caller"
        ],
        [
          "Boundary",
          "Value Object"
        ],
        [
          "Core responsibility",
          "Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạ…"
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
      "title": "Value Object — boundary map",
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
          "Value Object thuộc domain/application model, không phải transport. Adapter chị…"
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
      "title": "Value Object — failure & review checkpoints",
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
          "Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invarian…"
        ],
        [
          "Decision",
          "Keep / simplify / evolve"
        ]
      ]
    }
  ],
  "deepDive": {
    "mechanism": "Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ.",
    "boundary": "Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
    "diagnostic": "Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport.",
    "misconception": "Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai.",
    "memory": "Value Object biến “primitive có luật” thành type có nghĩa."
  },
  "mastery": {
    "mechanism": "Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ.",
    "usage": "Chọn Value Object khi boundary này cần rõ ràng: Value Object thuộc domain/application model, không phải transport. Dấu hiệu pressure: Wrap mọi scalar thành class gây ceremony.",
    "pitfalls": "Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai.",
    "interview": "Value Object: giải thích mechanism “Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc.”, rồi defend boundary “Value Object thuộc domain/application model, không phải transport.”.",
    "memory": "Value Object biến “primitive có luật” thành type có nghĩa."
  },
  "interviewQA": [
    {
      "question": "Application Architecture · Value Object [columns, chiu, immutable, format, khai, chan, primitive] — Trace bên trong Value Object: Value Object đi qua những checkpoint nào?",
      "expectedAnswer": "Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ. Memory cue: Value Object biến “primitive có luật” thành type có nghĩa.",
      "seniorSignal": "Application Architecture · Value Object · senior 1: Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ.",
      "followUp": "Application Architecture · Value Object · follow-up 1: nếu “Wrap mọi scalar thành class gây ceremony, Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Value Object [nhiem, constructor, ceremony, unit, dien, niem, trach] — Review Value Object: ownership của Value Object nên đặt tại đâu?",
      "expectedAnswer": "Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
      "seniorSignal": "Application Architecture · Value Object · senior 2: Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
      "followUp": "Application Architecture · Value Object · follow-up 2: nếu “Value Object: Wrap mọi scalar thành class gây ceremony, Evidence boundary: Value Object thuộc domain/application model, không phải transport,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Value Object [trang, immutable, format, string, nhat, primitive, luat] — Value Object: observable evidence nào đáng tin trước khi sửa code?",
      "expectedAnswer": "Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport.",
      "seniorSignal": "Application Architecture · Value Object · senior 3: Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport.",
      "followUp": "Application Architecture · Value Object · follow-up 3: nếu “Value Object thuộc domain/application model, không phải transport, Adapter chịu trách nhiệm map string/int/database columns ↔ value object,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Value Object [chiu, ceremony, unit, bieu, obsession, trach, thai] — Failure quan trọng của Value Object hình thành như thế nào?",
      "expectedAnswer": "Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai. Mechanism liên quan: Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ.",
      "seniorSignal": "Application Architecture · Value Object · senior 4: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai.",
      "followUp": "Application Architecture · Value Object · follow-up 4: nếu “Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc, Equality dựa trên giá trị, thường immutable, và…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Value Object [constructor, format, string, khai, equality, luat, wrap] — Application Architecture · Value Object: sample “Value Object — illustrative shape” dùng __construct, $minor, $currency; boundary Value Object ở đâu?",
      "expectedAnswer": "Application Architecture · Value Object — Value Object — illustrative shape. __construct, $minor, $currency. Mechanism: Value Object biến “primitive có luật” thành type có nghĩa.",
      "seniorSignal": "Application Architecture · Value Object · senior 5: Application Architecture · Value Object — Value Object — illustrative shape. __construct, $minor, $currency. Mechanism: Value Object biến “primitive có luật” thành type có nghĩa.",
      "followUp": "Application Architecture · Value Object · follow-up 5: nếu “Wrap mọi scalar thành class gây ceremony, Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Value Object [immutable, unit, bieu, dien, scalar, thai, columns] — Application Architecture · Value Object: state nào đổi quanh lifecycle?",
      "expectedAnswer": "Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ. Owner: Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
      "seniorSignal": "Application Architecture · Value Object · senior 6: Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ.",
      "followUp": "Application Architecture · Value Object · follow-up 6: nếu “Value Object biến “primitive có luật” thành type có nghĩa,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Value Object [ceremony, string, khai, nhat, chan, wrap, nhiem] — Application Architecture · Value Object: direct API cho state hay abstraction cho contract?",
      "expectedAnswer": "Chọn Value Object khi boundary này cần rõ ràng: Value Object thuộc domain/application model, không phải transport. Dấu hiệu pressure: Wrap mọi scalar thành class gây ceremony. Cost/failure: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai.",
      "seniorSignal": "Application Architecture · Value Object · senior 7: Chọn Value Object khi boundary này cần rõ ràng: Value Object thuộc domain/application model, không phải transport. Dấu hiệu pressure: Wrap mọi scalar thành class gây ceremony.",
      "followUp": "Application Architecture · Value Object · follow-up 7: nếu “Wrap mọi scalar thành class gây ceremony, Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Value Object [format, bieu, dien, obsession, niem, columns, trang] — Application Architecture · Value Object: hypothesis cho incident Primitive Obsession là gì?",
      "expectedAnswer": "Failure: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai. Evidence: Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport.",
      "seniorSignal": "Application Architecture · Value Object · senior 8: Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport.",
      "followUp": "Application Architecture · Value Object · follow-up 8: nếu “Value Object thuộc domain/application model, không phải transport, Adapter chịu trách nhiệm map string/int/database columns ↔ value object,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Value Object [unit, khai, nhat, equality, primitive, nhiem, chiu] — Application Architecture · Value Object: integration đổi trong Application Architecture · Value Object, invariant failure mode nào phải giữ?",
      "expectedAnswer": "Invariant: Value Object biến “primitive có luật” thành type có nghĩa. Boundary: Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
      "seniorSignal": "Application Architecture · Value Object · senior 9: Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
      "followUp": "Application Architecture · Value Object · follow-up 9: nếu “Chọn Value Object khi boundary này cần rõ ràng: Value Object thuộc domain/application model, không phải transport, Dấu hiệu pressure: Wrap mọi scalar…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Value Object [string, dien, obsession, scalar, trach, trang, constructor] — Giải thích Application Architecture · Value Object trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ. Failure: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai. Evidence: Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport.",
      "seniorSignal": "Application Architecture · Value Object · senior 10: Value Object biến “primitive có luật” thành type có nghĩa.",
      "followUp": "Application Architecture · Value Object · follow-up 10: nếu “Value Object: Wrap mọi scalar thành class gây ceremony, Evidence boundary: Value Object thuộc domain/application model, không phải transport,” đổi, retest điều gì?"
    }
  ],
  "caseStudies": [
    {
      "title": "Application Architecture · Value Object · incident investigation",
      "scenario": "Incident Application Architecture · Value Object: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai.",
      "symptoms": [
        "Application Architecture · Value Object: symptom cần đối chiếu với owner — Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
        "Application Architecture · Value Object: runtime evidence — Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ.",
        "Application Architecture · Value Object: failure hypothesis — Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai."
      ],
      "evidence": [
        "Application Architecture · Value Object: evidence ưu tiên — Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport.",
        "Application Architecture · Value Object: expected invariant — Value Object biến “primitive có luật” thành type có nghĩa.",
        "Application Architecture · Value Object: usage contract liên quan — Chọn Value Object khi boundary này cần rõ ràng: Value Object thuộc domain/application model, không phải transport. Dấu hiệu pressure: Wrap mọi scalar thành class gây ceremony."
      ],
      "tasks": [
        "Application Architecture · Value Object task owner: đối chiếu Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
        "Application Architecture · Value Object task timeline: trace Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ.",
        "Application Architecture · Value Object task reproduction: tái hiện Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai.",
        "Application Architecture · Value Object task regression: khóa evidence Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport."
      ],
      "rootCause": "Application Architecture · Value Object root-cause hypothesis: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai. Evidence: Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport.",
      "decision": "Correction nên phục hồi boundary của Application Architecture · Value Object: Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
      "solution": [
        "Sửa đúng owner theo boundary: Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
        "Giữ runtime contract được mô tả bởi: Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ.",
        "Thêm observability/regression dựa trên: Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport."
      ],
      "verification": [
        "Application Architecture · Value Object verification trước sửa: chứng minh Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai.",
        "Application Architecture · Value Object verification boundary: assert Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
        "Application Architecture · Value Object verification sau sửa: quan sát Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport."
      ],
      "tradeoffs": [
        "Correctness: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai.",
        "Boundary: Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
        "Operational visibility: Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport."
      ],
      "interview": "Application Architecture · Value Object incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Application Architecture · Value Object · design review",
      "scenario": "Design pressure Application Architecture · Value Object: Chọn Value Object khi boundary này cần rõ ràng: Value Object thuộc domain/application model, không phải transport. Dấu hiệu pressure: Wrap mọi scalar thành class gây ceremony. Counter-signal: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai.",
      "symptoms": [
        "Application Architecture · Value Object: change pressure chạm vào usage contract — Chọn Value Object khi boundary này cần rõ ràng: Value Object thuộc domain/application model, không phải transport. Dấu hiệu pressure: Wrap mọi scalar thành class gây ceremony.",
        "Application Architecture · Value Object: complexity warning — Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai.",
        "Application Architecture · Value Object: invariant cần bảo toàn — Value Object biến “primitive có luật” thành type có nghĩa."
      ],
      "evidence": [
        "Application Architecture · Value Object: cơ chế hiện tại — Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ.",
        "Application Architecture · Value Object: ownership hiện tại — Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
        "Application Architecture · Value Object: design evidence — Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport."
      ],
      "tasks": [
        "Application Architecture · Value Object design task volatility: kiểm tra Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai.",
        "Application Architecture · Value Object design task direction: giữ Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
        "Application Architecture · Value Object design task alternative: so sánh với Chọn Value Object khi boundary này cần rõ ràng: Value Object thuộc domain/application model, không phải transport. Dấu hiệu pressure: Wrap mọi scalar thành class gây ceremony.",
        "Application Architecture · Value Object design task revisit: theo dõi Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport."
      ],
      "rootCause": "Application Architecture · Value Object design diagnosis: Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object. Failure pressure: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai.",
      "decision": "Decision rule: Chọn Value Object khi boundary này cần rõ ràng: Value Object thuộc domain/application model, không phải transport. Dấu hiệu pressure: Wrap mọi scalar thành class gây ceremony. Counter-signal cần cân nhắc: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai.",
      "solution": [
        "Giữ invariant Value Object biến “primitive có luật” thành type có nghĩa. khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
        "Không che mất evidence vận hành: Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport."
      ],
      "verification": [
        "Application Architecture · Value Object design verification contract: Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
        "Application Architecture · Value Object design verification integration: Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ.",
        "Application Architecture · Value Object design verification regression: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai."
      ],
      "tradeoffs": [
        "Simplicity: Chọn Value Object khi boundary này cần rõ ràng: Value Object thuộc domain/application model, không phải transport. Dấu hiệu pressure: Wrap mọi scalar thành class gây ceremony.",
        "Indirection/coupling: Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
        "Failure/maintenance cost: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai."
      ],
      "interview": "Application Architecture · Value Object design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ.",
    "Ownership — Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
    "Failure — Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai.",
    "Evidence — Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport.",
    "Usage decision — Chọn Value Object khi boundary này cần rõ ràng: Value Object thuộc domain/application model, không phải transport. Dấu hiệu pressure: Wrap mọi scalar thành class gây ceremony.",
    "Memory cue — Value Object biến “primitive có luật” thành type có nghĩa."
  ],
  "glossaryFocus": [
    "Value Object",
    "Primitive Obsession",
    "Invariant",
    "Value Equality",
    "Domain Type",
    "Boundary",
    "Abstraction",
    "Coupling",
    "Cohesion",
    "Dependency Direction",
    "Composition Root",
    "Trade-off",
    "Indirection Cost",
    "Observability",
    "Regression Test",
    "Contract Test"
  ],
  "codeSamples": [
    {
      "title": "Value Object — illustrative shape",
      "language": "php",
      "code": "final readonly class Money { public function __construct(public int $minor, public string $currency) { if ($minor < 0) throw new InvalidArgumentException('Money cannot be negative'); } }",
      "explanation": "Application Architecture · Value Object — Value Object — illustrative shape. __construct, $minor, $currency. Mechanism: Value Object biến “primitive có luật” thành type có nghĩa."
    }
  ],
  "advancedStudy": {
    "mechanismChain": "Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ.",
    "runtimeTrace": "Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ. Runtime lens: Value Object biến “primitive có luật” thành type có nghĩa.",
    "ownership": "Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
    "diagnosticPlaybook": "Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport.",
    "misconception": "Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai.",
    "apiBoundary": "Chọn Value Object khi boundary này cần rõ ràng: Value Object thuộc domain/application model, không phải transport. Dấu hiệu pressure: Wrap mọi scalar thành class gây ceremony. Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object.",
    "failureContract": "Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai. Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai.",
    "productionQA": [
      {
        "question": "Application Architecture · Value Object [obsession, chan, primitive, luat, nhiem, format, string] — Value Object: signal nào chứng minh lỗi thuộc Value Object?",
        "answer": "Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport. Failure contract: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai."
      },
      {
        "question": "Application Architecture · Value Object [equality, niem, trach, thai, trang, unit, bieu]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ. Owner/boundary: Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object. Evidence: Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport."
      },
      {
        "question": "Application Architecture · Value Object [scalar, primitive, luat, wrap, chiu, string, khai]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai. Boundary cần assert: Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object."
      },
      {
        "question": "Application Architecture · Value Object [chan, trach, thai, columns, constructor, bieu, dien]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Chọn Value Object khi boundary này cần rõ ràng: Value Object thuộc domain/application model, không phải transport. Dấu hiệu pressure: Wrap mọi scalar thành class gây ceremony. Reconsider khi: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai."
      }
    ]
  },
  "revisionQA": {
    "recall": [
      {
        "question": "Application Architecture · Value Object [bieu, nhat, equality, chan, luat, chiu, immutable]: cơ chế cốt lõi là gì?",
        "answer": "Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ."
      },
      {
        "question": "Application Architecture · Value Object [khai, obsession, scalar, niem, thai, constructor, ceremony]: owner quan trọng nhất là ai?",
        "answer": "Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object."
      },
      {
        "question": "Application Architecture · Value Object [dien, equality, chan, primitive, wrap, immutable, format]: failure nào cần nhớ?",
        "answer": "Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai."
      }
    ],
    "explain": [
      {
        "question": "Application Architecture · Value Object [nhat, scalar, niem, trach, columns, ceremony, unit]: trace runtime theo mental model nào?",
        "answer": "Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ. Memory cue: Value Object biến “primitive có luật” thành type có nghĩa."
      },
      {
        "question": "Application Architecture · Value Object [obsession, chan, primitive, luat, nhiem, format, string]: vì sao ownership đặt như vậy?",
        "answer": "Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object."
      },
      {
        "question": "Application Architecture · Value Object [equality, niem, trach, thai, trang, unit, bieu]: vì sao debug bắt đầu từ evidence?",
        "answer": "Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport."
      }
    ],
    "apply": [
      {
        "question": "Application Architecture · Value Object [scalar, primitive, luat, wrap, chiu, string, khai]: bước điều tra incident đầu tiên?",
        "answer": "Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport. Failure cần xác nhận: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai."
      },
      {
        "question": "Application Architecture · Value Object [chan, trach, thai, columns, constructor, bieu, dien]: pressure nào biện minh abstraction?",
        "answer": "Chọn Value Object khi boundary này cần rõ ràng: Value Object thuộc domain/application model, không phải transport. Dấu hiệu pressure: Wrap mọi scalar thành class gây ceremony. Reconsider khi: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai."
      },
      {
        "question": "Application Architecture · Value Object [niem, luat, wrap, nhiem, immutable, khai, nhat]: regression test sau fix khóa gì?",
        "answer": "Boundary: Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object. Failure: Wrap mọi scalar thành class gây ceremony. Giá trị nhất khi primitive có invariant, unit, format hoặc behavior dễ bị dùng sai."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Application Architecture · Value Object [primitive, thai, columns, trang, ceremony, dien, obsession]: causal mechanism cần nhớ?",
      "answer": "Value Object biểu diễn khái niệm bằng value + invariant thay vì primitive rời rạc. Equality dựa trên giá trị, thường immutable, và constructor/factory chặn trạng thái không hợp lệ. Memory cue: Value Object biến “primitive có luật” thành type có nghĩa."
    },
    {
      "question": "Application Architecture · Value Object [trach, wrap, nhiem, chiu, format, nhat, equality]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Value Object: Wrap mọi scalar thành class gây ceremony. Evidence boundary: Value Object thuộc domain/application model, không phải transport."
    },
    {
      "question": "Application Architecture · Value Object [luat, columns, trang, constructor, unit, obsession, scalar]: boundary nào tách framework và application?",
      "answer": "Value Object thuộc domain/application model, không phải transport. Adapter chịu trách nhiệm map string/int/database columns ↔ value object."
    }
  ],
  "topicDetails": [],
  "interviewQuestions": [
    "Value Object: mechanism nào quyết định behavior này?",
    "Value Object: owner nào giữ state hoặc decision?",
    "Value Object: failure nào cần tái hiện trước?",
    "Value Object: trace nào bắt đầu tại API seam?",
    "Value Object: evidence nào bác bỏ hypothesis đầu tiên?",
    "Value Object: application code có thể xuyên boundary ở đâu?",
    "Value Object: regression nào khóa failure quan trọng nhất?",
    "Value Object: khi nào direct framework use tốt hơn abstraction?",
    "Value Object: production signal nào khiến bạn đổi decision?",
    "Value Object: dạy concept này bằng một memory cue?"
  ]
};
