window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["facades"]={
  "title": "Facades",
  "kind": "Architecture Concepts",
  "level": "Official Laravel 13",
  "summary": "Facade cung cấp static-looking API nhưng lời gọi được chuyển tới object trong service container qua facade accessor; vì vậy nó khác static method thuần và vẫn có thể swap/mock trong test.",
  "officialOutline": [
    "Introduction",
    "When to Utilize Facades",
    "Facades vs Dependency Injection",
    "Facades vs Helper Functions",
    "How Facades Work",
    "Real-Time Facades",
    "Facade Class Reference"
  ],
  "visuals": [
    {
      "title": "Facades — runtime mechanism",
      "nodes": [
        [
          "Entry / bootstrap",
          "Introduction"
        ],
        [
          "Container state",
          "When to Utilize Facades"
        ],
        [
          "Registration",
          "Facades vs Dependency Injection"
        ],
        [
          "Resolution / dispatch",
          "Facades vs Helper Functions"
        ],
        [
          "Runtime hook",
          "Real-Time Facades"
        ],
        [
          "Return / ready",
          "Facade Class Reference"
        ]
      ]
    },
    {
      "title": "Facades — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "When to Utilize Facades"
        ],
        [
          "Concept 03",
          "Facades vs Dependency Injection"
        ],
        [
          "Concept 04",
          "Facades vs Helper Functions"
        ],
        [
          "Concept 05",
          "How Facades Work"
        ],
        [
          "Concept 06",
          "Real-Time Facades"
        ],
        [
          "Concept 07",
          "Facade Class Reference"
        ]
      ]
    },
    {
      "title": "Facades — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "Facades vs Dependency Injection"
        ],
        [
          "Runtime state",
          "Facades"
        ],
        [
          "Advanced behavior",
          "How Facades Work"
        ],
        [
          "Failure boundary",
          "Facade Class Reference"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Facades — runtime mechanism",
    "nodes": [
      [
        "Entry / bootstrap",
        "Introduction"
      ],
      [
        "Container state",
        "When to Utilize Facades"
      ],
      [
        "Registration",
        "Facades vs Dependency Injection"
      ],
      [
        "Resolution / dispatch",
        "Facades vs Helper Functions"
      ],
      [
        "Runtime hook",
        "Real-Time Facades"
      ],
      [
        "Return / ready",
        "Facade Class Reference"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Facades: Facade cung cấp static-looking API nhưng lời gọi được chuyển tới object trong service container qua facade accessor; vì vậy nó khác static method thuần và vẫn có…. Memory: Mental model: Facade class → __callStatic → accessor → container → service instance."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Facades mechanism: Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật; runtime: Facade cung cấp static-looking API nhưng lời gọi được chuyển tới object trong service container qua facade accessor; vì vậy nó khác static method…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Facades ownership: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới; seam: Facade và dependency injection: Terse → Cache → Explicit → DashboardService → Repository. Facade API là presentation convenience; lifetime/state vẫn thuộc service…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Facades diagnostic: Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug; failure: Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Facades / Facade và dependency injection: Facade và dependency injection: Terse → Cache → Explicit → DashboardService → Repository. Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Facades misconception: Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state; cost: Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Facades interview: Giải thích tại sao Cache::get() không phải static call thuần và facade root đến từ đâu; evidence: Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Facades root cause: Facades: Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật. Root failure: Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state. Decision: Facades: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới. Integration decision: Facade và dependency injection: Terse → Cache → Explicit → DashboardService → Repository."
    ]
  ],
  "codeSamples": [
    {
      "title": "Facade và dependency injection",
      "language": "php",
      "code": "// Terse call $value = Cache::get('dashboard'); // Explicit dependency final class DashboardService { public function __construct(private Repository $cache) {} }",
      "explanation": "Architecture Concepts · Facades — Facade và dependency injection. $value, Cache::get, __construct. Mechanism: Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/facades"
  ],
  "learningGoals": [
    "Facades: diễn giải mental model “Facade cung cấp static-looking API nhưng lời gọi được chuyển tới object trong service container qua facade accessor; vì vậy nó khác static method thuần và vẫn có thể swap/mock trong test.”.",
    "Facades: trace Introduction → Facades vs Helper Functions → Facade Class Reference; đánh dấu state/ownership handoff.",
    "Facades: debug bằng “Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug.”.",
    "Facades: phản biện “Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state.”."
  ],
  "checkpoints": [
    "Facades: Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật.",
    "Facades: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
    "Facades: Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug.",
    "Facades: Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state."
  ],
  "readingPath": "Bắt đầu từ mental model của Facades; đi qua Introduction → Facades vs Helper Functions → Facade Class Reference; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong Architecture Concepts · Facades: Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật; handoff kế tiếp là “When to Utilize Facades”.",
      "checkpoint": "Architecture Concepts · Facades [__callstatic, overuse, swap, resolved, convenience, static, reference] / “Introduction”: Idempotency thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/facades#introduction",
      "checkpointAnswer": "Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật. Liên hệ với toàn bài: Facade → accessor → container → service"
    },
    {
      "title": "When to Utilize Facades",
      "body": "Architecture Concepts · Facades / “When to Utilize Facades”: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới; tiếp tục ở “Facades vs Dependency Injection” để xem responsibility đổi ra sao.",
      "checkpoint": "Architecture Concepts · Facades [looking, swap, resolved, lived, accessor, reference, real] / “When to Utilize Facades”: evidence nào kiểm chứng Dependency Graph?",
      "source": "https://laravel.com/docs/13.x/facades#when-to-utilize-facades",
      "checkpointAnswer": "Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug. Riêng mục này, đối chiếu thêm: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới."
    },
    {
      "title": "Facades vs Dependency Injection",
      "body": "Heading “Facades vs Dependency Injection” của Architecture Concepts · Facades: Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug; mục sau là “Facades vs Helper Functions”.",
      "checkpoint": "Architecture Concepts · Facades [duoi, resolved, lived, convenience, facades, real, resolution] / “Facades vs Dependency Injection”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/facades#facades-vs-dependency-injection",
      "checkpointAnswer": "Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới. Mental model áp dụng tại “Facades vs Dependency Injection”: Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug."
    },
    {
      "title": "Facades vs Helper Functions",
      "body": "Architecture Concepts · Facades — Facades vs Helper Functions: Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state; boundary tiếp theo nằm tại “How Facades Work”.",
      "checkpoint": "Architecture Concepts · Facades [functions, lived, convenience, accessor, static, resolution, readability] / “Facades vs Helper Functions”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/facades#facades-vs-helper-functions",
      "checkpointAnswer": "Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state. Vì vậy ở “Facades vs Helper Functions”, cần kiểm tra: Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state."
    },
    {
      "title": "How Facades Work",
      "body": "“How Facades Work” trong Architecture Concepts · Facades: Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel; handoff kế tiếp là “Real-Time Facades”.",
      "checkpoint": "Architecture Concepts · Facades [duoi, resolved, lived, convenience, facades, real, resolution] / “How Facades Work”: Dependency Graph thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/facades#how-facades-work",
      "checkpointAnswer": "Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel. Liên hệ với toàn bài: Facade → accessor → container → service"
    },
    {
      "title": "Real-Time Facades",
      "body": "Architecture Concepts · Facades / “Real-Time Facades”: Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu; tiếp tục ở “Facade Class Reference” để xem responsibility đổi ra sao.",
      "checkpoint": "Architecture Concepts · Facades [functions, lived, convenience, accessor, static, resolution, readability] / “Real-Time Facades”: evidence nào kiểm chứng Registration?",
      "source": "https://laravel.com/docs/13.x/facades#real-time-facades",
      "checkpointAnswer": "Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug. Riêng mục này, đối chiếu thêm: Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu."
    },
    {
      "title": "Facade Class Reference",
      "body": "Heading “Facade Class Reference” của Architecture Concepts · Facades: Facade → accessor → container → service; dùng Facade → accessor → container → service để tự kiểm. Evidence cho Architecture Concepts · Facades / Facade Class Reference: Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug.",
      "checkpoint": "Architecture Concepts · Facades [utilize, convenience, accessor, facades, reference, readability, overuse] / “Facade Class Reference”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/facades#facade-class-reference",
      "checkpointAnswer": "Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới. Mental model áp dụng tại “Facade Class Reference”: Facade → accessor → container → service"
    }
  ],
  "mastery": {
    "mechanism": "Facade là static-looking proxy tới object trong container; accessor xác định binding được resolve, nên vẫn có thể swap/mock qua container.",
    "usage": "Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel.",
    "pitfalls": "Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu.",
    "interview": "Giải thích tại sao Cache::get() không phải static call thuần và facade root đến từ đâu.",
    "memory": "Facade class → __callStatic → accessor → container → service instance"
  },
  "memoryAnchors": [
    "Mental model: Facade class → __callStatic → accessor → container → service instance",
    "Dùng đúng: Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel.",
    "Cảnh báo: Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu.",
    "Facades: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "Architecture Concepts · Facades · incident investigation",
      "scenario": "Incident Architecture Concepts · Facades: Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state.",
      "symptoms": [
        "Architecture Concepts · Facades: symptom cần đối chiếu với owner — Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
        "Architecture Concepts · Facades: runtime evidence — Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật.",
        "Architecture Concepts · Facades: failure hypothesis — Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state."
      ],
      "evidence": [
        "Architecture Concepts · Facades: evidence ưu tiên — Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug.",
        "Architecture Concepts · Facades: expected invariant — Facade → accessor → container → service",
        "Architecture Concepts · Facades: usage contract liên quan — Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel."
      ],
      "tasks": [
        "Architecture Concepts · Facades task owner: đối chiếu Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
        "Architecture Concepts · Facades task timeline: trace Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật.",
        "Architecture Concepts · Facades task reproduction: tái hiện Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state.",
        "Architecture Concepts · Facades task regression: khóa evidence Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug."
      ],
      "rootCause": "Architecture Concepts · Facades root-cause hypothesis: Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state. Evidence: Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug.",
      "decision": "Correction nên phục hồi boundary của Architecture Concepts · Facades: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
      "solution": [
        "Sửa đúng owner theo boundary: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
        "Giữ runtime contract được mô tả bởi: Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật.",
        "Thêm observability/regression dựa trên: Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug."
      ],
      "verification": [
        "Architecture Concepts · Facades verification trước sửa: chứng minh Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state.",
        "Architecture Concepts · Facades verification boundary: assert Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
        "Architecture Concepts · Facades verification sau sửa: quan sát Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug."
      ],
      "tradeoffs": [
        "Correctness: Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state.",
        "Boundary: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
        "Operational visibility: Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug."
      ],
      "interview": "Architecture Concepts · Facades incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Architecture Concepts · Facades · design review",
      "scenario": "Design pressure Architecture Concepts · Facades: Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel. Counter-signal: Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu.",
      "symptoms": [
        "Architecture Concepts · Facades: change pressure chạm vào usage contract — Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel.",
        "Architecture Concepts · Facades: complexity warning — Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu.",
        "Architecture Concepts · Facades: invariant cần bảo toàn — Facade → accessor → container → service"
      ],
      "evidence": [
        "Architecture Concepts · Facades: cơ chế hiện tại — Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật.",
        "Architecture Concepts · Facades: ownership hiện tại — Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
        "Architecture Concepts · Facades: design evidence — Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug."
      ],
      "tasks": [
        "Architecture Concepts · Facades design task volatility: kiểm tra Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu.",
        "Architecture Concepts · Facades design task direction: giữ Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
        "Architecture Concepts · Facades design task alternative: so sánh với Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel.",
        "Architecture Concepts · Facades design task revisit: theo dõi Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug."
      ],
      "rootCause": "Architecture Concepts · Facades design diagnosis: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới. Failure pressure: Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu.",
      "decision": "Decision rule: Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel. Counter-signal cần cân nhắc: Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu.",
      "solution": [
        "Giữ invariant Facade → accessor → container → service khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
        "Không che mất evidence vận hành: Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug."
      ],
      "verification": [
        "Architecture Concepts · Facades design verification contract: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
        "Architecture Concepts · Facades design verification integration: Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật.",
        "Architecture Concepts · Facades design verification regression: Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state."
      ],
      "tradeoffs": [
        "Simplicity: Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel.",
        "Indirection/coupling: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
        "Failure/maintenance cost: Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu."
      ],
      "interview": "Architecture Concepts · Facades design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật.",
    "Ownership — Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
    "Failure — Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state.",
    "Evidence — Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug.",
    "Usage decision — Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel.",
    "Memory cue — Facade → accessor → container → service"
  ],
  "glossaryFocus": [
    "Lifecycle",
    "Runtime",
    "Boundary",
    "Invariant",
    "Side Effect",
    "Failure Mode",
    "Trade-off",
    "Observability",
    "Regression Test",
    "Idempotency",
    "Application",
    "Bootstrap",
    "HTTP Kernel",
    "Dependency Graph",
    "Autowiring",
    "Binding",
    "Resolution",
    "Registration"
  ],
  "deepDive": {
    "mechanism": "Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật.",
    "boundary": "Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
    "diagnostic": "Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug.",
    "misconception": "Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state.",
    "memory": "Facade → accessor → container → service"
  },
  "advancedStudy": {
    "mechanismChain": "Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật.",
    "runtimeTrace": "Facade cung cấp static-looking API nhưng lời gọi được chuyển tới object trong service container qua facade accessor; vì vậy nó khác static method thuần và vẫn có thể swap/mock trong test. Runtime lens: Facade → accessor → container → service",
    "ownership": "Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
    "diagnosticPlaybook": "Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug.",
    "misconception": "Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state.",
    "apiBoundary": "Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel. Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
    "failureContract": "Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu. Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state.",
    "productionQA": [
      {
        "question": "Architecture Concepts · Facades [__callstatic, overuse, swap, resolved, convenience, static, reference] — Facades: observable evidence nào đáng tin trước khi sửa code?",
        "answer": "Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug. Failure contract: Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state."
      },
      {
        "question": "Architecture Concepts · Facades [readability, duoi, functions, utilize, singleton, autowiring, details]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Facade cung cấp static-looking API nhưng lời gọi được chuyển tới object trong service container qua facade accessor; vì vậy nó khác static method thuần và vẫn có thể swap/mock trong test. Owner/boundary: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới. Evidence: Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug."
      },
      {
        "question": "Architecture Concepts · Facades [looking, swap, resolved, lived, accessor, reference, real]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state. Boundary cần assert: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới."
      },
      {
        "question": "Architecture Concepts · Facades [overuse, functions, utilize, thuan, lifetime, details, presentation]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel. Reconsider khi: Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "Architecture Concepts · Facades [thuan, accessor, facades, static, real, overuse, swap] — Facades: Lifecycle giữ vai trò gì trong runtime?",
      "expectedAnswer": "Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật. Memory cue: Facade → accessor → container → service",
      "seniorSignal": "Architecture Concepts · Facades · senior 1: Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật.",
      "followUp": "Architecture Concepts · Facades · follow-up 1: nếu “Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Facades [convenience, lifetime, forward, autowiring, presentation, duoi, functions] — Facades: ai sở hữu Runtime và ai chỉ consume nó?",
      "expectedAnswer": "Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
      "seniorSignal": "Architecture Concepts · Facades · senior 2: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
      "followUp": "Architecture Concepts · Facades · follow-up 2: nếu “Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Facades [singleton, facades, static, reference, resolution, swap, resolved] — Facades: signal nào chứng minh lỗi thuộc Lifecycle?",
      "expectedAnswer": "Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug.",
      "seniorSignal": "Architecture Concepts · Facades · senior 3: Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug.",
      "followUp": "Architecture Concepts · Facades · follow-up 3: nếu “Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên…” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Facades [accessor, forward, autowiring, details, __callstatic, functions, utilize] — Misconception nguy hiểm nhất về Facades là gì?",
      "expectedAnswer": "Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state. Mechanism liên quan: Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật.",
      "seniorSignal": "Architecture Concepts · Facades · senior 4: Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state.",
      "followUp": "Architecture Concepts · Facades · follow-up 4: nếu “Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Facades [lifetime, static, reference, real, readability, resolved, lived] — Architecture Concepts · Facades: sample “Facade và dependency injection” dùng $value, Cache::get, __construct; boundary Resolution ở đâu?",
      "expectedAnswer": "Architecture Concepts · Facades — Facade và dependency injection. $value, Cache::get, __construct. Mechanism: Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel.",
      "seniorSignal": "Architecture Concepts · Facades · senior 5: Architecture Concepts · Facades — Facade và dependency injection. $value, Cache::get, __construct. Mechanism: Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel.",
      "followUp": "Architecture Concepts · Facades · follow-up 5: nếu “Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Facades [facades, autowiring, details, presentation, looking, utilize, thuan] — Architecture Concepts · Facades: state nào đổi quanh Autowiring?",
      "expectedAnswer": "Facade cung cấp static-looking API nhưng lời gọi được chuyển tới object trong service container qua facade accessor; vì vậy nó khác static method thuần và vẫn có thể swap/mock trong test. Owner: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
      "seniorSignal": "Architecture Concepts · Facades · senior 6: Facade cung cấp static-looking API nhưng lời gọi được chuyển tới object trong service container qua facade accessor; vì vậy nó khác static method thuần và vẫn có thể swap/mock trong test.",
      "followUp": "Architecture Concepts · Facades · follow-up 6: nếu “Facade → accessor → container → service” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Facades [forward, reference, real, resolution, overuse, lived, convenience] — Architecture Concepts · Facades: direct API cho Application hay abstraction cho Dependency Graph?",
      "expectedAnswer": "Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel. Cost/failure: Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu.",
      "seniorSignal": "Architecture Concepts · Facades · senior 7: Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel.",
      "followUp": "Architecture Concepts · Facades · follow-up 7: nếu “Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Facades [static, details, presentation, __callstatic, duoi, thuan, singleton] — Architecture Concepts · Facades: hypothesis cho incident Registration là gì?",
      "expectedAnswer": "Failure: Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state. Evidence: Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug.",
      "seniorSignal": "Architecture Concepts · Facades · senior 8: Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug.",
      "followUp": "Architecture Concepts · Facades · follow-up 8: nếu “Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên…” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Facades [autowiring, real, resolution, readability, swap, convenience, accessor] — Architecture Concepts · Facades: Binding đổi trong Architecture Concepts · Facades, invariant Bootstrap nào phải giữ?",
      "expectedAnswer": "Invariant: Facade → accessor → container → service Boundary: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
      "seniorSignal": "Architecture Concepts · Facades · senior 9: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới.",
      "followUp": "Architecture Concepts · Facades · follow-up 9: nếu “Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Facades [reference, presentation, __callstatic, looking, functions, singleton, lifetime] — Giải thích Architecture Concepts · Facades trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật. Failure: Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state. Evidence: Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug.",
      "seniorSignal": "Architecture Concepts · Facades · senior 10: Facade → accessor → container → service",
      "followUp": "Architecture Concepts · Facades · follow-up 10: nếu “Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "Architecture Concepts · Facades [details, resolution, readability, overuse, resolved, accessor, facades]: cơ chế cốt lõi là gì?",
        "answer": "Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật."
      },
      {
        "question": "Architecture Concepts · Facades [real, __callstatic, looking, duoi, utilize, lifetime, forward]: owner quan trọng nhất là ai?",
        "answer": "Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới."
      },
      {
        "question": "Architecture Concepts · Facades [presentation, readability, overuse, swap, lived, facades, static]: failure nào cần nhớ?",
        "answer": "Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state."
      }
    ],
    "explain": [
      {
        "question": "Architecture Concepts · Facades [resolution, looking, duoi, functions, thuan, forward, autowiring]: trace runtime theo mental model nào?",
        "answer": "Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật. Memory cue: Facade → accessor → container → service"
      },
      {
        "question": "Architecture Concepts · Facades [__callstatic, overuse, swap, resolved, convenience, static, reference]: vì sao ownership đặt như vậy?",
        "answer": "Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới."
      },
      {
        "question": "Architecture Concepts · Facades [readability, duoi, functions, utilize, singleton, autowiring, details]: vì sao debug bắt đầu từ evidence?",
        "answer": "Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug."
      }
    ],
    "apply": [
      {
        "question": "Architecture Concepts · Facades [looking, swap, resolved, lived, accessor, reference, real]: bước điều tra incident đầu tiên?",
        "answer": "Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug. Failure cần xác nhận: Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state."
      },
      {
        "question": "Architecture Concepts · Facades [overuse, functions, utilize, thuan, lifetime, details, presentation]: pressure nào biện minh abstraction?",
        "answer": "Dùng facade khi readability tốt và dependency không cần explicit ở domain core; DI khi muốn dependency rõ và dễ tái sử dụng ngoài Laravel. Reconsider khi: Nhầm facade với static global thật; facade overuse làm dependency ẩn; mock implementation details quá sâu."
      },
      {
        "question": "Architecture Concepts · Facades [duoi, resolved, lived, convenience, facades, real, resolution]: regression test sau fix khóa gì?",
        "answer": "Boundary: Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới. Failure: Nhầm Facade với static singleton thuần PHP; facade không tự chứa implementation state."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Architecture Concepts · Facades [swap, utilize, thuan, singleton, forward, presentation, __callstatic]: causal mechanism cần nhớ?",
      "answer": "Facade là static-looking proxy; __callStatic resolve facade root từ container rồi forward method tới service thật. Memory cue: Facade → accessor → container → service"
    },
    {
      "question": "Architecture Concepts · Facades [functions, lived, convenience, accessor, static, resolution, readability]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Trace accessor → container binding → resolved instance → driver; đừng dừng ở tên facade khi debug."
    },
    {
      "question": "Architecture Concepts · Facades [resolved, thuan, singleton, lifetime, autowiring, __callstatic, looking]: boundary nào tách framework và application?",
      "answer": "Facade API là presentation convenience; lifetime/state vẫn thuộc service trong container, vì vậy test và long-lived process phải hiểu service bên dưới."
    }
  ],
  "interviewQuestions": [
    "Facades: mechanism nào quyết định behavior này?",
    "Facades: owner nào giữ state hoặc decision?",
    "Facades: failure nào cần tái hiện trước?",
    "Facades: trace nào bắt đầu tại API seam?",
    "Facades: evidence nào bác bỏ hypothesis đầu tiên?",
    "Facades: application code có thể xuyên boundary ở đâu?",
    "Facades: regression nào khóa failure quan trọng nhất?",
    "Facades: khi nào direct framework use tốt hơn abstraction?",
    "Facades: production signal nào khiến bạn đổi decision?",
    "Facades: dạy concept này bằng một memory cue?"
  ]
};
