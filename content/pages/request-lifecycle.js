window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["request-lifecycle"]={
  "title": "Request Lifecycle",
  "kind": "Architecture Concepts",
  "level": "Official Laravel 13",
  "summary": "Một HTTP request không đi thẳng vào controller: public/index.php nạp Composer autoloader, bootstrap/app.php tạo Application, framework xử lý request qua HTTP kernel, bootstrapper/provider, router và middleware rồi mới trả Response.",
  "officialOutline": [
    "Introduction",
    "Lifecycle Overview",
    "First Steps",
    "HTTP / Console Kernels",
    "Service Providers",
    "Routing",
    "Finishing Up",
    "Focus on Service Providers"
  ],
  "visuals": [
    {
      "title": "Request Lifecycle — runtime mechanism",
      "nodes": [
        [
          "Entry / bootstrap",
          "Introduction"
        ],
        [
          "Container state",
          "Lifecycle Overview"
        ],
        [
          "Registration",
          "First Steps"
        ],
        [
          "Resolution / dispatch",
          "Service Providers"
        ],
        [
          "Runtime hook",
          "Finishing Up"
        ],
        [
          "Return / ready",
          "Focus on Service Providers"
        ]
      ]
    },
    {
      "title": "Request Lifecycle — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "Lifecycle Overview"
        ],
        [
          "Concept 03",
          "First Steps"
        ],
        [
          "Concept 04",
          "Service Providers"
        ],
        [
          "Concept 05",
          "Routing"
        ],
        [
          "Concept 06",
          "Finishing Up"
        ],
        [
          "Concept 07",
          "Focus on Service Providers"
        ]
      ]
    },
    {
      "title": "Request Lifecycle — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "First Steps"
        ],
        [
          "Runtime state",
          "Request Lifecycle"
        ],
        [
          "Advanced behavior",
          "Routing"
        ],
        [
          "Failure boundary",
          "Focus on Service Providers"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Request Lifecycle — runtime mechanism",
    "nodes": [
      [
        "Entry / bootstrap",
        "Introduction"
      ],
      [
        "Container state",
        "Lifecycle Overview"
      ],
      [
        "Registration",
        "First Steps"
      ],
      [
        "Resolution / dispatch",
        "Service Providers"
      ],
      [
        "Runtime hook",
        "Finishing Up"
      ],
      [
        "Return / ready",
        "Focus on Service Providers"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Request Lifecycle: Một HTTP request không đi thẳng vào controller: public/index.php nạp Composer autoloader, bootstrap/app.php tạo Application, framework xử lý request qua HTTP kernel, bootstrapper/provider, router và middleware rồi mới…. Memory: Mental model: index.php → bootstrap/app.php → Application → Kernel → providers → router → middleware →…."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Request Lifecycle mechanism: Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware. Response sau đó unwind ngược qua pipeline. Runtime: Một HTTP request không đi thẳng vào controller: public/index.php nạp Composer autoloader, bootstrap/app.php tạo Application, framework xử lý request qua HTTP kernel, bootstrapper/provider, router…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Request Lifecycle ownership: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap; seam: HTTP entry point (rút gọn để trace): Illuminate → Foundation → Application → Http → Request → define → LARAVEL_START → microtime…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Request Lifecycle diagnostic: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa…; failure: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở…."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Request Lifecycle / HTTP entry point (rút gọn để trace): HTTP entry point (rút gọn để trace): Illuminate → Foundation → Application → Http → Request → define → LARAVEL_START → microtime → handleRequest → capture. Framework sở…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Request Lifecycle misconception: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn…; cost: Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Request Lifecycle interview: Hãy vẽ request lifecycle và chỉ ra nơi container, providers, router, middleware tham gia; evidence: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot…."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Request Lifecycle root cause: Request Lifecycle: Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware. Root failure: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng. Decision: Request Lifecycle: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap. Integration decision: HTTP entry point (rút gọn để trace): Illuminate → Foundation → Application → Http → Request → define → LARAVEL_START → microtime → handleRequest → capture."
    ]
  ],
  "codeSamples": [
    {
      "title": "HTTP entry point (rút gọn để trace)",
      "language": "php",
      "code": "use Illuminate\\Foundation\\Application; use Illuminate\\Http\\Request; define('LARAVEL_START', microtime(true)); /** @var Application $app */ $app = require_once __DIR__.'/../bootstrap/app.php'; $app->handleRequest(Request::capture());",
      "explanation": "Architecture Concepts · Request Lifecycle — HTTP entry point (rút gọn để trace). define, microtime, $app. Mechanism: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller."
    },
    {
      "title": "Application bootstrap configuration",
      "language": "php",
      "code": "return Application::configure(basePath: dirname(__DIR__)) ->withRouting(web: __DIR__.'/../routes/web.php') ->withMiddleware(function ($middleware) { // aliases / groups / global stack }) ->withExceptions(function ($exceptions) { // reporting / rendering customizations }) ->create();",
      "explanation": "Architecture Concepts · Request Lifecycle — Application bootstrap configuration. Application::configure, dirname, ->withRouting. Boundary: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/lifecycle"
  ],
  "learningGoals": [
    "Request Lifecycle: diễn giải mental model “Một HTTP request không đi thẳng vào controller: public/index.php nạp Composer autoloader, bootstrap/app.php tạo Application, framework xử lý request qua HTTP kernel, bootstrapper/provider, router và middleware rồi mới trả Response.”.",
    "Request Lifecycle: trace Introduction → Service Providers → Focus on Service Providers; đánh dấu state/ownership handoff.",
    "Request Lifecycle: debug bằng “Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller.”.",
    "Request Lifecycle: phản biện “Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng.”."
  ],
  "checkpoints": [
    "Request Lifecycle: Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware.",
    "Request Lifecycle: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
    "Request Lifecycle: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller.",
    "Request Lifecycle: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng."
  ],
  "readingPath": "Bắt đầu từ mental model của Request Lifecycle; đi qua Introduction → Service Providers → Focus on Service Providers; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong Architecture Concepts · Request Lifecycle: Request đi từ public/index,php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware; handoff kế tiếp là “Lifecycle Overview”.",
      "checkpoint": "Architecture Concepts · Request Lifecycle [bootstrappers, finishing, first, steps, tham, match, danh] / “Introduction”: lifecycle thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/lifecycle#introduction",
      "checkpointAnswer": "Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware. Liên hệ với toàn bài: index.php → app → providers → router → middleware → endpoint → response"
    },
    {
      "title": "Lifecycle Overview",
      "body": "Architecture Concepts · Request Lifecycle / “Lifecycle Overview”: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap; tiếp tục ở “First Steps” để xem responsibility đổi ra sao.",
      "checkpoint": "Architecture Concepts · Request Lifecycle [autoloader, first, steps, router, unwind, danh, dispatch] / “Lifecycle Overview”: evidence nào kiểm chứng Boundary?",
      "source": "https://laravel.com/docs/13.x/lifecycle#lifecycle-overview",
      "checkpointAnswer": "Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller. Riêng mục này, đối chiếu thêm: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap."
    },
    {
      "title": "First Steps",
      "body": "Heading “First Steps” của Architecture Concepts · Request Lifecycle: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller; mục sau là “HTTP / Console Kernels”.",
      "checkpoint": "Architecture Concepts · Request Lifecycle [kernels, steps, router, tham, autowiring, dispatch, console] / “First Steps”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/lifecycle#first-steps",
      "checkpointAnswer": "Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap. Mental model áp dụng tại “First Steps”: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller."
    },
    {
      "title": "HTTP / Console Kernels",
      "body": "Architecture Concepts · Request Lifecycle — HTTP / Console Kernels: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng; boundary tiếp theo nằm tại “Service Providers”.",
      "checkpoint": "Architecture Concepts · Request Lifecycle [focus, router, tham, unwind, match, console, bootstrapper] / “HTTP / Console Kernels”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/lifecycle#http-console-kernels",
      "checkpointAnswer": "Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng. Vì vậy ở “HTTP / Console Kernels”, cần kiểm tra: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng."
    },
    {
      "title": "Service Providers",
      "body": "“Service Providers” trong Architecture Concepts · Request Lifecycle: Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch; handoff kế tiếp là “Routing”.",
      "checkpoint": "Architecture Concepts · Request Lifecycle [kernels, steps, router, tham, autowiring, dispatch, console] / “Service Providers”: Boundary thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/lifecycle#service-providers",
      "checkpointAnswer": "Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch. Liên hệ với toàn bài: index.php → app → providers → router → middleware → endpoint → response"
    },
    {
      "title": "Routing",
      "body": "Architecture Concepts · Request Lifecycle / “Routing”: Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling; tiếp tục ở “Finishing Up” để xem responsibility đổi ra sao.",
      "checkpoint": "Architecture Concepts · Request Lifecycle [focus, router, tham, unwind, match, console, bootstrapper] / “Routing”: evidence nào kiểm chứng Trade-off?",
      "source": "https://laravel.com/docs/13.x/lifecycle#routing",
      "checkpointAnswer": "Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller. Riêng mục này, đối chiếu thêm: Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling."
    },
    {
      "title": "Finishing Up",
      "body": "Heading “Finishing Up” của Architecture Concepts · Request Lifecycle: index,php → app → providers → router → middleware → endpoint → response; mục sau là “Focus on Service Providers”.",
      "checkpoint": "Architecture Concepts · Request Lifecycle [thang, tham, unwind, autowiring, danh, bootstrapper, finishing] / “Finishing Up”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/lifecycle#finishing-up",
      "checkpointAnswer": "Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap. Mental model áp dụng tại “Finishing Up”: index.php → app → providers → router → middleware → endpoint → response"
    },
    {
      "title": "Focus on Service Providers",
      "body": "Architecture Concepts · Request Lifecycle — Focus on Service Providers: Một HTTP request không đi thẳng vào controller: public/index,php nạp Composer autoloader, bootstrap/app,php tạo Application, framework xử lý request qua HTTP kernel, bootstrapper/provider, router và middleware rồi mới trả Response; chốt owner, output và failure boundary tại đây.",
      "checkpoint": "Architecture Concepts · Request Lifecycle [sach, unwind, autowiring, match, dispatch, finishing, first] / “Focus on Service Providers”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/lifecycle#focus-on-service-providers",
      "checkpointAnswer": "Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng. Vì vậy ở “Focus on Service Providers”, cần kiểm tra: Một HTTP request không đi thẳng vào controller: public/index.php nạp Composer autoloader, bootstrap/app.php tạo Application, framework xử lý request qua HTTP kernel, bootstrapper/provider, router và middleware rồi mới…"
    }
  ],
  "mastery": {
    "mechanism": "HTTP request đi qua public/index.php, Application bootstrap, HTTP kernel, service provider bootstrap, router, middleware stack rồi mới tới route action; response sau đó unwind trở ra.",
    "usage": "Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch.",
    "pitfalls": "Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling.",
    "interview": "Hãy vẽ request lifecycle và chỉ ra nơi container, providers, router, middleware tham gia.",
    "memory": "index.php → bootstrap/app.php → Application → Kernel → providers → router → middleware → action → response"
  },
  "memoryAnchors": [
    "Mental model: index.php → bootstrap/app.php → Application → Kernel → providers → router → middleware → action → response",
    "Dùng đúng: Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch.",
    "Cảnh báo: Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling.",
    "Request Lifecycle: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "Architecture Concepts · Request Lifecycle · incident investigation",
      "scenario": "Incident Architecture Concepts · Request Lifecycle: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng.",
      "symptoms": [
        "Architecture Concepts · Request Lifecycle: symptom cần đối chiếu với owner — Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
        "Architecture Concepts · Request Lifecycle: runtime evidence — Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware.",
        "Architecture Concepts · Request Lifecycle: failure hypothesis — Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng."
      ],
      "evidence": [
        "Architecture Concepts · Request Lifecycle: evidence ưu tiên — Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller.",
        "Architecture Concepts · Request Lifecycle: expected invariant — index.php → app → providers → router → middleware → endpoint → response",
        "Architecture Concepts · Request Lifecycle: usage contract liên quan — Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch."
      ],
      "tasks": [
        "Architecture Concepts · Request Lifecycle task owner: đối chiếu Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
        "Architecture Concepts · Request Lifecycle task timeline: trace Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware.",
        "Architecture Concepts · Request Lifecycle task reproduction: tái hiện Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng.",
        "Architecture Concepts · Request Lifecycle task regression: khóa evidence Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller."
      ],
      "rootCause": "Architecture Concepts · Request Lifecycle root-cause hypothesis: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng. Evidence: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller.",
      "decision": "Correction nên phục hồi boundary của Architecture Concepts · Request Lifecycle: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
      "solution": [
        "Sửa đúng owner theo boundary: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
        "Giữ runtime contract được mô tả bởi: Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware.",
        "Thêm observability/regression dựa trên: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller."
      ],
      "verification": [
        "Architecture Concepts · Request Lifecycle verification trước sửa: chứng minh Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng.",
        "Architecture Concepts · Request Lifecycle verification boundary: assert Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
        "Architecture Concepts · Request Lifecycle verification sau sửa: quan sát Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller."
      ],
      "tradeoffs": [
        "Correctness: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng.",
        "Boundary: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
        "Operational visibility: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller."
      ],
      "interview": "Architecture Concepts · Request Lifecycle incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Architecture Concepts · Request Lifecycle · design review",
      "scenario": "Design pressure Architecture Concepts · Request Lifecycle: Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch. Counter-signal: Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling.",
      "symptoms": [
        "Architecture Concepts · Request Lifecycle: change pressure chạm vào usage contract — Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch.",
        "Architecture Concepts · Request Lifecycle: complexity warning — Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling.",
        "Architecture Concepts · Request Lifecycle: invariant cần bảo toàn — index.php → app → providers → router → middleware → endpoint → response"
      ],
      "evidence": [
        "Architecture Concepts · Request Lifecycle: cơ chế hiện tại — Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware.",
        "Architecture Concepts · Request Lifecycle: ownership hiện tại — Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
        "Architecture Concepts · Request Lifecycle: design evidence — Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller."
      ],
      "tasks": [
        "Architecture Concepts · Request Lifecycle design task volatility: kiểm tra Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling.",
        "Architecture Concepts · Request Lifecycle design task direction: giữ Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
        "Architecture Concepts · Request Lifecycle design task alternative: so sánh với Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch.",
        "Architecture Concepts · Request Lifecycle design task revisit: theo dõi Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller."
      ],
      "rootCause": "Architecture Concepts · Request Lifecycle design diagnosis: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap. Failure pressure: Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling.",
      "decision": "Decision rule: Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch. Counter-signal cần cân nhắc: Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling.",
      "solution": [
        "Giữ invariant index.php → app → providers → router → middleware → endpoint → response khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
        "Không che mất evidence vận hành: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller."
      ],
      "verification": [
        "Architecture Concepts · Request Lifecycle design verification contract: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
        "Architecture Concepts · Request Lifecycle design verification integration: Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware.",
        "Architecture Concepts · Request Lifecycle design verification regression: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng."
      ],
      "tradeoffs": [
        "Simplicity: Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch.",
        "Indirection/coupling: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
        "Failure/maintenance cost: Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling."
      ],
      "interview": "Architecture Concepts · Request Lifecycle design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware.",
    "Ownership — Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
    "Failure — Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng.",
    "Evidence — Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller.",
    "Usage decision — Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch.",
    "Memory cue — index.php → app → providers → router → middleware → endpoint → response"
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
    "mechanism": "Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware.",
    "boundary": "Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
    "diagnostic": "Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller.",
    "misconception": "Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng.",
    "memory": "index.php → app → providers → router → middleware → endpoint → response"
  },
  "advancedStudy": {
    "mechanismChain": "Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware.",
    "runtimeTrace": "Một HTTP request không đi thẳng vào controller: public/index.php nạp Composer autoloader, bootstrap/app.php tạo Application, framework xử lý request qua HTTP kernel, bootstrapper/provider, router và middleware rồi mới trả Response. Runtime lens: index.php → app → providers → router → middleware → endpoint → response",
    "ownership": "Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
    "diagnosticPlaybook": "Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller.",
    "misconception": "Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng.",
    "apiBoundary": "Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch. Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
    "failureContract": "Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling. Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng.",
    "productionQA": [
      {
        "question": "Architecture Concepts · Request Lifecycle [bootstrappers, finishing, first, steps, tham, match, danh] — Debug Request Lifecycle: với Boundary, kiểm state hay config trước?",
        "answer": "Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller. Failure contract: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng."
      },
      {
        "question": "Architecture Concepts · Request Lifecycle [bootstrapper, kernels, focus, thang, composer, point, resolution]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Một HTTP request không đi thẳng vào controller: public/index.php nạp Composer autoloader, bootstrap/app.php tạo Application, framework xử lý request qua HTTP kernel, bootstrapper/provider, router và middleware rồi mới trả Response. Owner/boundary: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap. Evidence: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller."
      },
      {
        "question": "Architecture Concepts · Request Lifecycle [autoloader, first, steps, router, unwind, danh, dispatch]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng. Boundary cần assert: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap."
      },
      {
        "question": "Architecture Concepts · Request Lifecycle [finishing, focus, thang, sach, nguoc, resolution, handling]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch. Reconsider khi: Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "Architecture Concepts · Request Lifecycle [sach, unwind, autowiring, match, dispatch, finishing, first] — Request Lifecycle: Runtime quyết định behavior ở bước nào?",
      "expectedAnswer": "Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware. Memory cue: index.php → app → providers → router → middleware → endpoint → response",
      "seniorSignal": "Architecture Concepts · Request Lifecycle · senior 1: Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware.",
      "followUp": "Architecture Concepts · Request Lifecycle · follow-up 1: nếu “Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Request Lifecycle [tham, nguoc, register, point, handling, kernels, focus] — Request Lifecycle chia framework responsibility và application responsibility thế nào?",
      "expectedAnswer": "Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
      "seniorSignal": "Architecture Concepts · Request Lifecycle · senior 2: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
      "followUp": "Architecture Concepts · Request Lifecycle · follow-up 2: nếu “Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa…” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Request Lifecycle [composer, autowiring, match, danh, console, first, steps] — Incident Request Lifecycle: evidence đầu tiên cho Boundary là gì?",
      "expectedAnswer": "Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller.",
      "seniorSignal": "Architecture Concepts · Request Lifecycle · senior 3: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller.",
      "followUp": "Architecture Concepts · Request Lifecycle · follow-up 3: nếu “Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào…” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Request Lifecycle [unwind, register, point, resolution, bootstrappers, focus, thang] — Request Lifecycle: happy path nào có thể vỡ khi Invariant đổi?",
      "expectedAnswer": "Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng. Mechanism liên quan: Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware.",
      "seniorSignal": "Architecture Concepts · Request Lifecycle · senior 4: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng.",
      "followUp": "Architecture Concepts · Request Lifecycle · follow-up 4: nếu “Request đi từ public/index,php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response…” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Request Lifecycle [nguoc, match, danh, dispatch, bootstrapper, steps, router] — Architecture Concepts · Request Lifecycle: sample “HTTP entry point (rút gọn để trace)” dùng define, microtime, $app; boundary Failure Mode ở đâu?",
      "expectedAnswer": "Architecture Concepts · Request Lifecycle — HTTP entry point (rút gọn để trace). define, microtime, $app. Mechanism: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller.",
      "seniorSignal": "Architecture Concepts · Request Lifecycle · senior 5: Architecture Concepts · Request Lifecycle — HTTP entry point (rút gọn để trace). define, microtime, $app. Mechanism: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller.",
      "followUp": "Architecture Concepts · Request Lifecycle · follow-up 5: nếu “Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Request Lifecycle [autowiring, point, resolution, handling, autoloader, thang, sach] — Architecture Concepts · Request Lifecycle: state nào đổi quanh Invariant?",
      "expectedAnswer": "Một HTTP request không đi thẳng vào controller: public/index.php nạp Composer autoloader, bootstrap/app.php tạo Application, framework xử lý request qua HTTP kernel, bootstrapper/provider, router và middleware rồi mới trả Response. Owner: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
      "seniorSignal": "Architecture Concepts · Request Lifecycle · senior 6: Một HTTP request không đi thẳng vào controller: public/index.php nạp Composer autoloader, bootstrap/app.php tạo Application, framework xử lý request qua HTTP kernel, bootstrapper/provider, router và middleware rồi mới trả Response.",
      "followUp": "Architecture Concepts · Request Lifecycle · follow-up 6: nếu “index,php → app → providers → router → middleware → endpoint → response” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Request Lifecycle [register, danh, dispatch, console, finishing, router, tham] — Architecture Concepts · Request Lifecycle: direct API cho integration hay abstraction cho Boundary?",
      "expectedAnswer": "Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch. Cost/failure: Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling.",
      "seniorSignal": "Architecture Concepts · Request Lifecycle · senior 7: Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch.",
      "followUp": "Architecture Concepts · Request Lifecycle · follow-up 7: nếu “Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Request Lifecycle [match, resolution, handling, bootstrappers, kernels, sach, composer] — Architecture Concepts · Request Lifecycle: hypothesis cho incident Trade-off là gì?",
      "expectedAnswer": "Failure: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng. Evidence: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller.",
      "seniorSignal": "Architecture Concepts · Request Lifecycle · senior 8: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller.",
      "followUp": "Architecture Concepts · Request Lifecycle · follow-up 8: nếu “Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào…” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Request Lifecycle [point, dispatch, console, bootstrapper, first, tham, unwind] — Architecture Concepts · Request Lifecycle: Side Effect đổi trong Architecture Concepts · Request Lifecycle, invariant Lifecycle nào phải giữ?",
      "expectedAnswer": "Invariant: index.php → app → providers → router → middleware → endpoint → response Boundary: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
      "seniorSignal": "Architecture Concepts · Request Lifecycle · senior 9: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap.",
      "followUp": "Architecture Concepts · Request Lifecycle · follow-up 9: nếu “Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Request Lifecycle [danh, handling, bootstrappers, autoloader, focus, composer, nguoc] — Giải thích Architecture Concepts · Request Lifecycle trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware. Failure: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng. Evidence: Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller.",
      "seniorSignal": "Architecture Concepts · Request Lifecycle · senior 10: index.php → app → providers → router → middleware → endpoint → response",
      "followUp": "Architecture Concepts · Request Lifecycle · follow-up 10: nếu “Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa…” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "Architecture Concepts · Request Lifecycle [resolution, console, bootstrapper, finishing, steps, unwind, autowiring]: cơ chế cốt lõi là gì?",
        "answer": "Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware."
      },
      {
        "question": "Architecture Concepts · Request Lifecycle [dispatch, bootstrappers, autoloader, kernels, thang, nguoc, register]: owner quan trọng nhất là ai?",
        "answer": "Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap."
      },
      {
        "question": "Architecture Concepts · Request Lifecycle [handling, bootstrapper, finishing, first, router, autowiring, match]: failure nào cần nhớ?",
        "answer": "Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng."
      }
    ],
    "explain": [
      {
        "question": "Architecture Concepts · Request Lifecycle [console, autoloader, kernels, focus, sach, register, point]: trace runtime theo mental model nào?",
        "answer": "Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware. Memory cue: index.php → app → providers → router → middleware → endpoint → response"
      },
      {
        "question": "Architecture Concepts · Request Lifecycle [bootstrappers, finishing, first, steps, tham, match, danh]: vì sao ownership đặt như vậy?",
        "answer": "Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap."
      },
      {
        "question": "Architecture Concepts · Request Lifecycle [bootstrapper, kernels, focus, thang, composer, point, resolution]: vì sao debug bắt đầu từ evidence?",
        "answer": "Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller."
      }
    ],
    "apply": [
      {
        "question": "Architecture Concepts · Request Lifecycle [autoloader, first, steps, router, unwind, danh, dispatch]: bước điều tra incident đầu tiên?",
        "answer": "Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller. Failure cần xác nhận: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng."
      },
      {
        "question": "Architecture Concepts · Request Lifecycle [finishing, focus, thang, sach, nguoc, resolution, handling]: pressure nào biện minh abstraction?",
        "answer": "Phân biệt bootstrap-time với request-time; middleware có before/after semantics và provider boot xảy ra trước dispatch. Reconsider khi: Debug sai layer: đổ lỗi controller khi request chưa qua middleware/router; nhầm register/boot với request handling."
      },
      {
        "question": "Architecture Concepts · Request Lifecycle [kernels, steps, router, tham, autowiring, dispatch, console]: regression test sau fix khóa gì?",
        "answer": "Boundary: Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap. Failure: Nhầm “request lifecycle” với một danh sách file khởi động; điểm quan trọng là thứ tự ownership và thời điểm service trở nên sẵn sàng."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Architecture Concepts · Request Lifecycle [first, thang, sach, composer, register, handling, bootstrappers]: causal mechanism cần nhớ?",
      "answer": "Request đi từ public/index.php vào Application, bootstrappers/service providers được chuẩn bị trước khi router dispatch route và middleware; response sau đó unwind ngược qua middleware. Memory cue: index.php → app → providers → router → middleware → endpoint → response"
    },
    {
      "question": "Architecture Concepts · Request Lifecycle [focus, router, tham, unwind, match, console, bootstrapper]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Khi lỗi chỉ xuất hiện ở production, lấy request id, route match, middleware stack, config cache state và provider boot evidence trước khi sửa controller."
    },
    {
      "question": "Architecture Concepts · Request Lifecycle [steps, sach, composer, nguoc, point, bootstrappers, autoloader]: boundary nào tách framework và application?",
      "answer": "Framework sở hữu bootstrap, routing và middleware lifecycle; business rule chỉ bắt đầu ở route/controller/use-case boundary, không nên bị nhét vào bootstrap."
    }
  ],
  "interviewQuestions": [
    "Request Lifecycle: mechanism nào quyết định behavior này?",
    "Request Lifecycle: owner nào giữ state hoặc decision?",
    "Request Lifecycle: failure nào cần tái hiện trước?",
    "Request Lifecycle: trace nào bắt đầu tại API seam?",
    "Request Lifecycle: evidence nào bác bỏ hypothesis đầu tiên?",
    "Request Lifecycle: application code có thể xuyên boundary ở đâu?",
    "Request Lifecycle: regression nào khóa failure quan trọng nhất?",
    "Request Lifecycle: khi nào direct framework use tốt hơn abstraction?",
    "Request Lifecycle: production signal nào khiến bạn đổi decision?",
    "Request Lifecycle: dạy concept này bằng một memory cue?"
  ]
};
