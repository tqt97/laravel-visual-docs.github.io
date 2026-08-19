window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["middleware"]={
  "title": "Middleware",
  "kind": "The Basics",
  "level": "Official Laravel 13",
  "summary": "Middleware tạo pipeline quanh request. Phần before có thể short-circuit; nếu gọi $next($request), response quay ngược qua middleware theo thứ tự ngược để chạy after logic.",
  "officialOutline": [
    "Introduction",
    "Defining Middleware",
    "Registering Middleware",
    "Global Middleware",
    "Assigning Middleware to Routes",
    "Middleware Groups",
    "Middleware Aliases",
    "Sorting Middleware",
    "Middleware Parameters",
    "Terminable Middleware"
  ],
  "visuals": [
    {
      "title": "Middleware — runtime mechanism",
      "nodes": [
        [
          "HTTP input",
          "Introduction"
        ],
        [
          "Route / boundary",
          "Defining Middleware"
        ],
        [
          "Framework step",
          "Registering Middleware"
        ],
        [
          "Application handoff",
          "Middleware Groups"
        ],
        [
          "Response shaping",
          "Middleware Parameters"
        ],
        [
          "Client result",
          "Terminable Middleware"
        ]
      ]
    },
    {
      "title": "Middleware — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "Registering Middleware"
        ],
        [
          "Concept 03",
          "Global Middleware"
        ],
        [
          "Concept 04",
          "Assigning Middleware to Routes"
        ],
        [
          "Concept 05",
          "Middleware Aliases"
        ],
        [
          "Concept 06",
          "Middleware Parameters"
        ],
        [
          "Concept 07",
          "Terminable Middleware"
        ]
      ]
    },
    {
      "title": "Middleware — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "Global Middleware"
        ],
        [
          "Runtime state",
          "Middleware"
        ],
        [
          "Advanced behavior",
          "Middleware Aliases"
        ],
        [
          "Failure boundary",
          "Terminable Middleware"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Middleware — runtime mechanism",
    "nodes": [
      [
        "HTTP input",
        "Introduction"
      ],
      [
        "Route / boundary",
        "Defining Middleware"
      ],
      [
        "Framework step",
        "Registering Middleware"
      ],
      [
        "Application handoff",
        "Middleware Groups"
      ],
      [
        "Response shaping",
        "Middleware Parameters"
      ],
      [
        "Client result",
        "Terminable Middleware"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Middleware: Middleware tạo pipeline quanh request. Phần before có thể short-circuit; nếu gọi $next($request), response quay ngược qua middleware theo thứ tự ngược để chạy after logic. Memory: Mental model: Request → middleware A → B → destination → B after → A after…."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Middleware mechanism: Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài; runtime: Middleware tạo pipeline quanh request. Phần before có thể short-circuit; nếu gọi $next($request), response quay ngược qua middleware theo thứ tự ngược để chạy…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Middleware ownership: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer; seam: Middleware before/after: handle → Request → Closure → Response → next. Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Middleware diagnostic: Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware; failure: Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Middleware / Middleware before/after: Middleware before/after: handle → Request → Closure → Response → next. Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Middleware misconception: Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt; cost: Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Middleware interview: Giải thích before/after middleware và thứ tự A→B→controller→B→A; evidence: Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Middleware root cause: Middleware: Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài. Root failure: Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt. Decision: Middleware: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer. Integration decision: Middleware before/after: handle → Request → Closure → Response → next."
    ]
  ],
  "codeSamples": [
    {
      "title": "Middleware before/after",
      "language": "php",
      "code": "public function handle(Request $request, Closure $next): Response { // before $response = $next($request); // after return $response; }",
      "explanation": "The Basics · Middleware — Middleware before/after. handle, $request, $next. Mechanism: Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions."
    },
    {
      "title": "Đăng ký alias trong bootstrap/app.php",
      "language": "php",
      "code": "->withMiddleware(function (Middleware $middleware) { $middleware->alias([ 'subscribed' => EnsureUserIsSubscribed::class, ]); })",
      "explanation": "The Basics · Middleware — Đăng ký alias trong bootstrap/app.php. ->withMiddleware, $middleware, ->alias. Boundary: Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/middleware"
  ],
  "learningGoals": [
    "Middleware: diễn giải mental model “Middleware tạo pipeline quanh request.”.",
    "Middleware: trace Introduction → Middleware Groups → Terminable Middleware; đánh dấu state/ownership handoff.",
    "Middleware: debug bằng “Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware.”.",
    "Middleware: phản biện “Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt.”."
  ],
  "checkpoints": [
    "Middleware: Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài.",
    "Middleware: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
    "Middleware: Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware.",
    "Middleware: Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt."
  ],
  "readingPath": "Bắt đầu từ mental model của Middleware; đi qua Introduction → Middleware Groups → Terminable Middleware; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong The Basics · Middleware: Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài; handoff kế tiếp là “Defining Middleware”.",
      "checkpoint": "The Basics · Middleware [terminable, circuit, sorting, alias, background, pass, throttling] / “Introduction”: Validation Boundary thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/middleware#introduction",
      "checkpointAnswer": "Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài. Liên hệ với toàn bài: inward request, outward response"
    },
    {
      "title": "Defining Middleware",
      "body": "The Basics · Middleware / “Defining Middleware”: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer; tiếp tục ở “Registering Middleware” để xem responsibility đổi ra sao.",
      "checkpoint": "The Basics · Middleware [effective, sorting, alias, short, aliases, throttling, throttle] / “Defining Middleware”: evidence nào kiểm chứng runtime?",
      "source": "https://laravel.com/docs/13.x/middleware#defining-middleware",
      "checkpointAnswer": "Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware. Riêng mục này, đối chiếu thêm: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer."
    },
    {
      "title": "Registering Middleware",
      "body": "Heading “Registering Middleware” của The Basics · Middleware: Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware; mục sau là “Global Middleware”.",
      "checkpoint": "The Basics · Middleware [outward, alias, short, background, group, throttle, nguoc] / “Registering Middleware”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/middleware#registering-middleware",
      "checkpointAnswer": "Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer. Mental model áp dụng tại “Registering Middleware”: Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware."
    },
    {
      "title": "Global Middleware",
      "body": "The Basics · Middleware — Global Middleware: Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt; boundary tiếp theo nằm tại “Assigning Middleware to Routes”.",
      "checkpoint": "The Basics · Middleware [inward, short, background, aliases, pass, nguoc, assigning] / “Global Middleware”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/middleware#global-middleware",
      "checkpointAnswer": "Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt. Vì vậy ở “Global Middleware”, cần kiểm tra: Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt."
    },
    {
      "title": "Assigning Middleware to Routes",
      "body": "“Assigning Middleware to Routes” trong The Basics · Middleware: Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app,php theo Laravel 13 conventions; handoff kế tiếp là “Middleware Groups”.",
      "checkpoint": "The Basics · Middleware [outward, alias, short, background, group, throttle, nguoc] / “Assigning Middleware to Routes”: runtime thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/middleware#assigning-middleware-to-routes",
      "checkpointAnswer": "Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions. Liên hệ với toàn bài: inward request, outward response"
    },
    {
      "title": "Middleware Groups",
      "body": "The Basics · Middleware / “Middleware Groups”: Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug; tiếp tục ở “Middleware Aliases” để xem responsibility đổi ra sao.",
      "checkpoint": "The Basics · Middleware [inward, short, background, aliases, pass, nguoc, assigning] / “Middleware Groups”: evidence nào kiểm chứng evidence?",
      "source": "https://laravel.com/docs/13.x/middleware#middleware-groups",
      "checkpointAnswer": "Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware. Riêng mục này, đối chiếu thêm: Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug."
    },
    {
      "title": "Middleware Aliases",
      "body": "Heading “Middleware Aliases” của The Basics · Middleware: inward request, outward response; mục sau là “Sorting Middleware”. Evidence cho The Basics · Middleware / Middleware Aliases: Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware.",
      "checkpoint": "The Basics · Middleware [onion, background, aliases, group, throttling, assigning, circuit] / “Middleware Aliases”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/middleware#middleware-aliases",
      "checkpointAnswer": "Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer. Mental model áp dụng tại “Middleware Aliases”: inward request, outward response"
    },
    {
      "title": "Sorting Middleware",
      "body": "The Basics · Middleware — Sorting Middleware: Middleware tạo pipeline quanh request, Phần before có thể short-circuit; nếu gọi $next($request), response quay ngược qua middleware theo thứ tự ngược để chạy after logic; boundary tiếp theo nằm tại “Middleware Parameters”.",
      "checkpoint": "The Basics · Middleware [destination, aliases, group, pass, throttle, circuit, sorting] / “Sorting Middleware”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/middleware#sorting-middleware",
      "checkpointAnswer": "Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt. Vì vậy ở “Sorting Middleware”, cần kiểm tra: Middleware tạo pipeline quanh request. Phần before có thể short-circuit; nếu gọi $next($request), response quay ngược qua middleware theo thứ tự ngược để chạy after logic."
    },
    {
      "title": "Middleware Parameters",
      "body": "“Middleware Parameters” trong The Basics · Middleware: Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài; handoff kế tiếp là “Terminable Middleware”.",
      "checkpoint": "The Basics · Middleware [onion, background, aliases, group, throttling, assigning, circuit] / “Middleware Parameters”: evidence thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/middleware#middleware-parameters",
      "checkpointAnswer": "Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài. Liên hệ với toàn bài: inward request, outward response"
    },
    {
      "title": "Terminable Middleware",
      "body": "The Basics · Middleware / “Terminable Middleware”: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer; đối chiếu output với inward request, outward response.",
      "checkpoint": "The Basics · Middleware [destination, aliases, group, pass, throttle, circuit, sorting] / “Terminable Middleware”: evidence nào kiểm chứng Lifecycle?",
      "source": "https://laravel.com/docs/13.x/middleware#terminable-middleware",
      "checkpointAnswer": "Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware. Riêng mục này, đối chiếu thêm: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer."
    }
  ],
  "mastery": {
    "mechanism": "Middleware tạo onion/pipeline quanh request; mỗi middleware quyết định pass, mutate, short-circuit, và xử lý response khi stack unwind.",
    "usage": "Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions.",
    "pitfalls": "Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug.",
    "interview": "Giải thích before/after middleware và thứ tự A→B→controller→B→A.",
    "memory": "Request → middleware A → B → destination → B after → A after → response"
  },
  "memoryAnchors": [
    "Mental model: Request → middleware A → B → destination → B after → A after → response",
    "Dùng đúng: Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions.",
    "Cảnh báo: Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug.",
    "Middleware: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "The Basics · Middleware · incident investigation",
      "scenario": "Incident The Basics · Middleware: Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt.",
      "symptoms": [
        "The Basics · Middleware: symptom cần đối chiếu với owner — Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
        "The Basics · Middleware: runtime evidence — Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài.",
        "The Basics · Middleware: failure hypothesis — Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt."
      ],
      "evidence": [
        "The Basics · Middleware: evidence ưu tiên — Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware.",
        "The Basics · Middleware: expected invariant — inward request, outward response",
        "The Basics · Middleware: usage contract liên quan — Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions."
      ],
      "tasks": [
        "The Basics · Middleware task owner: đối chiếu Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
        "The Basics · Middleware task timeline: trace Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài.",
        "The Basics · Middleware task reproduction: tái hiện Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt.",
        "The Basics · Middleware task regression: khóa evidence Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware."
      ],
      "rootCause": "The Basics · Middleware root-cause hypothesis: Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt. Evidence: Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware.",
      "decision": "Correction nên phục hồi boundary của The Basics · Middleware: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
      "solution": [
        "Sửa đúng owner theo boundary: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
        "Giữ runtime contract được mô tả bởi: Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài.",
        "Thêm observability/regression dựa trên: Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware."
      ],
      "verification": [
        "The Basics · Middleware verification trước sửa: chứng minh Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt.",
        "The Basics · Middleware verification boundary: assert Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
        "The Basics · Middleware verification sau sửa: quan sát Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware."
      ],
      "tradeoffs": [
        "Correctness: Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt.",
        "Boundary: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
        "Operational visibility: Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware."
      ],
      "interview": "The Basics · Middleware incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "The Basics · Middleware · design review",
      "scenario": "Design pressure The Basics · Middleware: Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions. Counter-signal: Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug.",
      "symptoms": [
        "The Basics · Middleware: change pressure chạm vào usage contract — Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions.",
        "The Basics · Middleware: complexity warning — Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug.",
        "The Basics · Middleware: invariant cần bảo toàn — inward request, outward response"
      ],
      "evidence": [
        "The Basics · Middleware: cơ chế hiện tại — Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài.",
        "The Basics · Middleware: ownership hiện tại — Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
        "The Basics · Middleware: design evidence — Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware."
      ],
      "tasks": [
        "The Basics · Middleware design task volatility: kiểm tra Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug.",
        "The Basics · Middleware design task direction: giữ Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
        "The Basics · Middleware design task alternative: so sánh với Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions.",
        "The Basics · Middleware design task revisit: theo dõi Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware."
      ],
      "rootCause": "The Basics · Middleware design diagnosis: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer. Failure pressure: Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug.",
      "decision": "Decision rule: Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions. Counter-signal cần cân nhắc: Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug.",
      "solution": [
        "Giữ invariant inward request, outward response khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
        "Không che mất evidence vận hành: Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware."
      ],
      "verification": [
        "The Basics · Middleware design verification contract: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
        "The Basics · Middleware design verification integration: Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài.",
        "The Basics · Middleware design verification regression: Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt."
      ],
      "tradeoffs": [
        "Simplicity: Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions.",
        "Indirection/coupling: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
        "Failure/maintenance cost: Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug."
      ],
      "interview": "The Basics · Middleware design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài.",
    "Ownership — Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
    "Failure — Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt.",
    "Evidence — Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware.",
    "Usage decision — Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions.",
    "Memory cue — inward request, outward response"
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
    "HTTP Request",
    "HTTP Response",
    "Route Model Binding",
    "Middleware Pipeline",
    "Validation Boundary",
    "Authorization Boundary",
    "Content Negotiation",
    "Escaping"
  ],
  "deepDive": {
    "mechanism": "Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài.",
    "boundary": "Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
    "diagnostic": "Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware.",
    "misconception": "Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt.",
    "memory": "inward request, outward response"
  },
  "advancedStudy": {
    "mechanismChain": "Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài.",
    "runtimeTrace": "Middleware tạo pipeline quanh request. Phần before có thể short-circuit; nếu gọi $next($request), response quay ngược qua middleware theo thứ tự ngược để chạy after logic. Runtime lens: inward request, outward response",
    "ownership": "Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
    "diagnosticPlaybook": "Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware.",
    "misconception": "Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt.",
    "apiBoundary": "Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions. Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
    "failureContract": "Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug. Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt.",
    "productionQA": [
      {
        "question": "The Basics · Middleware [terminable, circuit, sorting, alias, background, pass, throttling] — Debug Middleware: với Boundary, kiểm state hay config trước?",
        "answer": "Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware. Failure contract: Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt."
      },
      {
        "question": "The Basics · Middleware [assigning, outward, inward, onion, concerns, quay, ordering]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Middleware tạo pipeline quanh request. Phần before có thể short-circuit; nếu gọi $next($request), response quay ngược qua middleware theo thứ tự ngược để chạy after logic. Owner/boundary: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer. Evidence: Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware."
      },
      {
        "question": "The Basics · Middleware [effective, sorting, alias, short, aliases, throttling, throttle]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt. Boundary cần assert: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer."
      },
      {
        "question": "The Basics · Middleware [circuit, inward, onion, destination, cutting, ordering, unwind]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions. Reconsider khi: Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "The Basics · Middleware [destination, aliases, group, pass, throttle, circuit, sorting] — Middleware: Runtime quyết định behavior ở bước nào?",
      "expectedAnswer": "Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài. Memory cue: inward request, outward response",
      "seniorSignal": "The Basics · Middleware · senior 1: Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài.",
      "followUp": "The Basics · Middleware · follow-up 1: nếu “Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Middleware [background, cutting, next, quay, unwind, outward, inward] — Middleware chia framework responsibility và application responsibility thế nào?",
      "expectedAnswer": "Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
      "seniorSignal": "The Basics · Middleware · senior 2: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
      "followUp": "The Basics · Middleware · follow-up 2: nếu “Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Middleware [concerns, group, pass, throttling, nguoc, sorting, alias] — Incident Middleware: evidence đầu tiên cho Boundary là gì?",
      "expectedAnswer": "Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware.",
      "seniorSignal": "The Basics · Middleware · senior 3: Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware.",
      "followUp": "The Basics · Middleware · follow-up 3: nếu “Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Middleware [aliases, next, quay, ordering, terminable, inward, onion] — Middleware: happy path nào có thể vỡ khi Invariant đổi?",
      "expectedAnswer": "Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt. Mechanism liên quan: Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài.",
      "seniorSignal": "The Basics · Middleware · senior 4: Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt.",
      "followUp": "The Basics · Middleware · follow-up 4: nếu “Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Middleware [cutting, pass, throttling, throttle, assigning, alias, short] — The Basics · Middleware: sample “Middleware before/after” dùng handle, $request, $next; boundary failure mode ở đâu?",
      "expectedAnswer": "The Basics · Middleware — Middleware before/after. handle, $request, $next. Mechanism: Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions.",
      "seniorSignal": "The Basics · Middleware · senior 5: The Basics · Middleware — Middleware before/after. handle, $request, $next. Mechanism: Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions.",
      "followUp": "The Basics · Middleware · follow-up 5: nếu “Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Middleware [group, quay, ordering, unwind, effective, onion, destination] — The Basics · Middleware: state nào đổi quanh boundary?",
      "expectedAnswer": "Middleware tạo pipeline quanh request. Phần before có thể short-circuit; nếu gọi $next($request), response quay ngược qua middleware theo thứ tự ngược để chạy after logic. Owner: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
      "seniorSignal": "The Basics · Middleware · senior 6: Middleware tạo pipeline quanh request. Phần before có thể short-circuit; nếu gọi $next($request), response quay ngược qua middleware theo thứ tự ngược để chạy after logic.",
      "followUp": "The Basics · Middleware · follow-up 6: nếu “inward request, outward response” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Middleware [next, throttling, throttle, nguoc, circuit, short, background] — The Basics · Middleware: direct API cho Authorization Boundary hay abstraction cho runtime?",
      "expectedAnswer": "Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions. Cost/failure: Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug.",
      "seniorSignal": "The Basics · Middleware · senior 7: Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions.",
      "followUp": "The Basics · Middleware · follow-up 7: nếu “Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Middleware [pass, ordering, unwind, terminable, outward, destination, concerns] — The Basics · Middleware: hypothesis cho incident evidence là gì?",
      "expectedAnswer": "Failure: Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt. Evidence: Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware.",
      "seniorSignal": "The Basics · Middleware · senior 8: Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware.",
      "followUp": "The Basics · Middleware · follow-up 8: nếu “Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Middleware [quay, throttle, nguoc, assigning, sorting, background, aliases] — The Basics · Middleware: state đổi trong The Basics · Middleware, invariant Content Negotiation nào phải giữ?",
      "expectedAnswer": "Invariant: inward request, outward response Boundary: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
      "seniorSignal": "The Basics · Middleware · senior 9: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer.",
      "followUp": "The Basics · Middleware · follow-up 9: nếu “Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app,php theo Laravel 13 conventions,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Middleware [throttling, unwind, terminable, effective, inward, concerns, cutting] — Giải thích The Basics · Middleware trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài. Failure: Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt. Evidence: Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware.",
      "seniorSignal": "The Basics · Middleware · senior 10: inward request, outward response",
      "followUp": "The Basics · Middleware · follow-up 10: nếu “Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "The Basics · Middleware [ordering, nguoc, assigning, circuit, alias, aliases, group]: cơ chế cốt lõi là gì?",
        "answer": "Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài."
      },
      {
        "question": "The Basics · Middleware [throttle, terminable, effective, outward, onion, cutting, next]: owner quan trọng nhất là ai?",
        "answer": "Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer."
      },
      {
        "question": "The Basics · Middleware [unwind, assigning, circuit, sorting, short, group, pass]: failure nào cần nhớ?",
        "answer": "Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt."
      }
    ],
    "explain": [
      {
        "question": "The Basics · Middleware [nguoc, effective, outward, inward, destination, next, quay]: trace runtime theo mental model nào?",
        "answer": "Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài. Memory cue: inward request, outward response"
      },
      {
        "question": "The Basics · Middleware [terminable, circuit, sorting, alias, background, pass, throttling]: vì sao ownership đặt như vậy?",
        "answer": "Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer."
      },
      {
        "question": "The Basics · Middleware [assigning, outward, inward, onion, concerns, quay, ordering]: vì sao debug bắt đầu từ evidence?",
        "answer": "Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware."
      }
    ],
    "apply": [
      {
        "question": "The Basics · Middleware [effective, sorting, alias, short, aliases, throttling, throttle]: bước điều tra incident đầu tiên?",
        "answer": "Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware. Failure cần xác nhận: Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt."
      },
      {
        "question": "The Basics · Middleware [circuit, inward, onion, destination, cutting, ordering, unwind]: pressure nào biện minh abstraction?",
        "answer": "Tách cross-cutting concerns như auth, throttling, headers; alias/group trong bootstrap/app.php theo Laravel 13 conventions. Reconsider khi: Business logic trong middleware; ordering sai; đọc session trước middleware khởi tạo session; short-circuit khó debug."
      },
      {
        "question": "The Basics · Middleware [outward, alias, short, background, group, throttle, nguoc]: regression test sau fix khóa gì?",
        "answer": "Boundary: Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer. Failure: Nhầm “after middleware” với background work: nó vẫn nằm trong request lifecycle trừ terminable behavior/runtime đặc biệt."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "The Basics · Middleware [sorting, onion, destination, concerns, next, unwind, terminable]: causal mechanism cần nhớ?",
      "answer": "Middleware tạo onion pipeline: code trước $next chạy khi request đi vào; code sau $next chạy khi response unwind ra ngoài. Memory cue: inward request, outward response"
    },
    {
      "question": "The Basics · Middleware [inward, short, background, aliases, pass, nguoc, assigning]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Inspect effective middleware order, aliases/groups và short-circuit response; order sai thường quan trọng hơn code từng middleware."
    },
    {
      "question": "The Basics · Middleware [alias, destination, concerns, cutting, quay, terminable, effective]: boundary nào tách framework và application?",
      "answer": "Middleware phù hợp cross-cutting concerns như auth/throttle/headers; domain invariant nên nằm trong application/domain layer."
    }
  ],
  "interviewQuestions": [
    "Middleware: mechanism nào quyết định behavior này?",
    "Middleware: owner nào giữ state hoặc decision?",
    "Middleware: failure nào cần tái hiện trước?",
    "Middleware: trace nào bắt đầu tại API seam?",
    "Middleware: evidence nào bác bỏ hypothesis đầu tiên?",
    "Middleware: application code có thể xuyên boundary ở đâu?",
    "Middleware: regression nào khóa failure quan trọng nhất?",
    "Middleware: khi nào direct framework use tốt hơn abstraction?",
    "Middleware: production signal nào khiến bạn đổi decision?",
    "Middleware: dạy concept này bằng một memory cue?"
  ]
};
