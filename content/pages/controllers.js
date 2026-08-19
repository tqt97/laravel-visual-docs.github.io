window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["controllers"]={
  "title": "Controllers",
  "kind": "The Basics",
  "level": "Official Laravel 13",
  "summary": "Controller là HTTP orchestration boundary: nhận dependencies/request data, gọi use case/domain/application service và tạo response. Resource controller chỉ là routing convention, không phải kiến trúc bắt buộc.",
  "officialOutline": [
    "Introduction",
    "Writing Controllers",
    "Single Action Controllers",
    "Controller Middleware",
    "Resource Controllers",
    "Singleton Resource Controllers",
    "Dependency Injection and Controllers"
  ],
  "visuals": [
    {
      "title": "Controllers — runtime mechanism",
      "nodes": [
        [
          "HTTP input",
          "Introduction"
        ],
        [
          "Route / boundary",
          "Writing Controllers"
        ],
        [
          "Framework step",
          "Single Action Controllers"
        ],
        [
          "Application handoff",
          "Controller Middleware"
        ],
        [
          "Response shaping",
          "Singleton Resource Controllers"
        ],
        [
          "Client result",
          "Dependency Injection and Controllers"
        ]
      ]
    },
    {
      "title": "Controllers — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "Writing Controllers"
        ],
        [
          "Concept 03",
          "Single Action Controllers"
        ],
        [
          "Concept 04",
          "Controller Middleware"
        ],
        [
          "Concept 05",
          "Resource Controllers"
        ],
        [
          "Concept 06",
          "Singleton Resource Controllers"
        ],
        [
          "Concept 07",
          "Dependency Injection and Controllers"
        ]
      ]
    },
    {
      "title": "Controllers — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "Single Action Controllers"
        ],
        [
          "Runtime state",
          "Controllers"
        ],
        [
          "Advanced behavior",
          "Resource Controllers"
        ],
        [
          "Failure boundary",
          "Dependency Injection and Controllers"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Controllers — runtime mechanism",
    "nodes": [
      [
        "HTTP input",
        "Introduction"
      ],
      [
        "Route / boundary",
        "Writing Controllers"
      ],
      [
        "Framework step",
        "Single Action Controllers"
      ],
      [
        "Application handoff",
        "Controller Middleware"
      ],
      [
        "Response shaping",
        "Singleton Resource Controllers"
      ],
      [
        "Client result",
        "Dependency Injection and Controllers"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Controllers: Controller là HTTP orchestration boundary: nhận dependencies/request data, gọi use case/domain/application service và tạo response. Resource controller chỉ là routing convention, không phải kiến trúc bắt buộc. Memory: Mental model: Route → controller method → application boundary → response."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Controllers mechanism: Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies; runtime: Controller là HTTP orchestration boundary: nhận dependencies/request data, gọi use case/domain/application service và tạo response. Resource controller chỉ là routing convention, không phải kiến…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Controllers ownership: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài; seam: Controller constructor injection: OrderController → Controller → CreateOrder → store → StoreOrderRequest → RedirectResponse → handle → validated → redirect → route.…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Controllers diagnostic: Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen; failure: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Controllers / Controller constructor injection: Controller constructor injection: OrderController → Controller → CreateOrder → store → StoreOrderRequest → RedirectResponse → handle → validated → redirect → route. Controller là HTTP adapter, không nên…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Controllers misconception: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count; cost: Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Controllers interview: Khi nào resource controller hợp lý và khi nào invokable/action riêng rõ hơn; evidence: Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Controllers root cause: Controllers: Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies. Root failure: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count. Decision: Controllers: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài. Integration decision: Controller constructor injection: OrderController → Controller → CreateOrder → store → StoreOrderRequest → RedirectResponse → handle → validated → redirect → route."
    ]
  ],
  "codeSamples": [
    {
      "title": "Controller constructor injection",
      "language": "php",
      "code": "final class OrderController extends Controller { public function __construct(private CreateOrder $createOrder) {} public function store(StoreOrderRequest $request): RedirectResponse { $order = $this->createOrder->handle($request->validated()); return redirect()->route('orders.show', $order); } }",
      "explanation": "The Basics · Controllers — Controller constructor injection. __construct, $createOrder, store. Mechanism: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/controllers"
  ],
  "learningGoals": [
    "Controllers: diễn giải mental model “Controller là HTTP orchestration boundary: nhận dependencies/request data, gọi use case/domain/application service và tạo response.”.",
    "Controllers: trace Introduction → Controller Middleware → Dependency Injection and Controllers; đánh dấu state/ownership handoff.",
    "Controllers: debug bằng “Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen.”.",
    "Controllers: phản biện “Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count.”."
  ],
  "checkpoints": [
    "Controllers: Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies.",
    "Controllers: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
    "Controllers: Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen.",
    "Controllers: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count."
  ],
  "readingPath": "Bắt đầu từ mental model của Controllers; đi qua Introduction → Controller Middleware → Dependency Injection and Controllers; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong The Basics · Controllers: Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies; handoff kế tiếp là “Writing Controllers”.",
      "checkpoint": "The Basics · Controllers [convention, dong, mong, singleton, surface, phoi, repository] / “Introduction”: HTTP Response thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/controllers#introduction",
      "checkpointAnswer": "Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies. Liên hệ với toàn bài: HTTP adapter → use case → response"
    },
    {
      "title": "Writing Controllers",
      "body": "The Basics · Controllers / “Writing Controllers”: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài; tiếp tục ở “Single Action Controllers” để xem responsibility đổi ra sao.",
      "checkpoint": "The Basics · Controllers [invokable, mong, singleton, quen, responsibility, repository, crud] / “Writing Controllers”: evidence nào kiểm chứng Authorization Boundary?",
      "source": "https://laravel.com/docs/13.x/controllers#writing-controllers",
      "checkpointAnswer": "Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen. Riêng mục này, đối chiếu thêm: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài."
    },
    {
      "title": "Single Action Controllers",
      "body": "Heading “Single Action Controllers” của The Basics · Controllers: Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen; mục sau là “Controller Middleware”.",
      "checkpoint": "The Basics · Controllers [kien, singleton, quen, surface, buoc, crud, thoi] / “Single Action Controllers”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/controllers#single-action-controllers",
      "checkpointAnswer": "Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài. Mental model áp dụng tại “Single Action Controllers”: Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen."
    },
    {
      "title": "Controller Middleware",
      "body": "The Basics · Controllers — Controller Middleware: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count; boundary tiếp theo nằm tại “Resource Controllers”.",
      "checkpoint": "The Basics · Controllers [controllers, quen, surface, responsibility, phoi, thoi, line] / “Controller Middleware”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/controllers#controller-middleware",
      "checkpointAnswer": "Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count. Vì vậy ở “Controller Middleware”, cần kiểm tra: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count."
    },
    {
      "title": "Resource Controllers",
      "body": "“Resource Controllers” trong The Basics · Controllers: Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action; handoff kế tiếp là “Singleton Resource Controllers”.",
      "checkpoint": "The Basics · Controllers [kien, singleton, quen, surface, buoc, crud, thoi] / “Resource Controllers”: Authorization Boundary thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/controllers#resource-controllers",
      "checkpointAnswer": "Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action. Liên hệ với toàn bài: HTTP adapter → use case → response"
    },
    {
      "title": "Singleton Resource Controllers",
      "body": "The Basics · Controllers / “Singleton Resource Controllers”: Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic; tiếp tục ở “Dependency Injection and Controllers” để xem responsibility đổi ra sao.",
      "checkpoint": "The Basics · Controllers [controllers, quen, surface, responsibility, phoi, thoi, line] / “Singleton Resource Controllers”: evidence nào kiểm chứng boundary?",
      "source": "https://laravel.com/docs/13.x/controllers#singleton-resource-controllers",
      "checkpointAnswer": "Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen. Riêng mục này, đối chiếu thêm: Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic."
    },
    {
      "title": "Dependency Injection and Controllers",
      "body": "Heading “Dependency Injection and Controllers” của The Basics · Controllers: HTTP adapter → use case → response; dùng HTTP adapter → use case → response để tự kiểm. Evidence cho The Basics · Controllers / Dependency Injection and Controllers: Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen.",
      "checkpoint": "The Basics · Controllers [inject, surface, responsibility, buoc, repository, line, dong] / “Dependency Injection and Controllers”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/controllers#dependency-injection-and-controllers",
      "checkpointAnswer": "Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài. Mental model áp dụng tại “Dependency Injection and Controllers”: HTTP adapter → use case → response"
    }
  ],
  "mastery": {
    "mechanism": "Controller gom HTTP orchestration: nhận request/dependencies, gọi application logic và trả response; resource controllers chuẩn hóa CRUD route surface.",
    "usage": "Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action.",
    "pitfalls": "Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic.",
    "interview": "Khi nào resource controller hợp lý và khi nào invokable/action riêng rõ hơn?",
    "memory": "Route → controller method → application boundary → response"
  },
  "memoryAnchors": [
    "Mental model: Route → controller method → application boundary → response",
    "Dùng đúng: Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action.",
    "Cảnh báo: Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic.",
    "Controllers: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "The Basics · Controllers · incident investigation",
      "scenario": "Incident The Basics · Controllers: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count.",
      "symptoms": [
        "The Basics · Controllers: symptom cần đối chiếu với owner — Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
        "The Basics · Controllers: runtime evidence — Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies.",
        "The Basics · Controllers: failure hypothesis — Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count."
      ],
      "evidence": [
        "The Basics · Controllers: evidence ưu tiên — Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen.",
        "The Basics · Controllers: expected invariant — HTTP adapter → use case → response",
        "The Basics · Controllers: usage contract liên quan — Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action."
      ],
      "tasks": [
        "The Basics · Controllers task owner: đối chiếu Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
        "The Basics · Controllers task timeline: trace Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies.",
        "The Basics · Controllers task reproduction: tái hiện Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count.",
        "The Basics · Controllers task regression: khóa evidence Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen."
      ],
      "rootCause": "The Basics · Controllers root-cause hypothesis: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count. Evidence: Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen.",
      "decision": "Correction nên phục hồi boundary của The Basics · Controllers: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
      "solution": [
        "Sửa đúng owner theo boundary: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
        "Giữ runtime contract được mô tả bởi: Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies.",
        "Thêm observability/regression dựa trên: Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen."
      ],
      "verification": [
        "The Basics · Controllers verification trước sửa: chứng minh Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count.",
        "The Basics · Controllers verification boundary: assert Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
        "The Basics · Controllers verification sau sửa: quan sát Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen."
      ],
      "tradeoffs": [
        "Correctness: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count.",
        "Boundary: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
        "Operational visibility: Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen."
      ],
      "interview": "The Basics · Controllers incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "The Basics · Controllers · design review",
      "scenario": "Design pressure The Basics · Controllers: Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action. Counter-signal: Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic.",
      "symptoms": [
        "The Basics · Controllers: change pressure chạm vào usage contract — Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action.",
        "The Basics · Controllers: complexity warning — Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic.",
        "The Basics · Controllers: invariant cần bảo toàn — HTTP adapter → use case → response"
      ],
      "evidence": [
        "The Basics · Controllers: cơ chế hiện tại — Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies.",
        "The Basics · Controllers: ownership hiện tại — Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
        "The Basics · Controllers: design evidence — Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen."
      ],
      "tasks": [
        "The Basics · Controllers design task volatility: kiểm tra Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic.",
        "The Basics · Controllers design task direction: giữ Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
        "The Basics · Controllers design task alternative: so sánh với Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action.",
        "The Basics · Controllers design task revisit: theo dõi Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen."
      ],
      "rootCause": "The Basics · Controllers design diagnosis: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài. Failure pressure: Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic.",
      "decision": "Decision rule: Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action. Counter-signal cần cân nhắc: Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic.",
      "solution": [
        "Giữ invariant HTTP adapter → use case → response khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
        "Không che mất evidence vận hành: Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen."
      ],
      "verification": [
        "The Basics · Controllers design verification contract: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
        "The Basics · Controllers design verification integration: Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies.",
        "The Basics · Controllers design verification regression: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count."
      ],
      "tradeoffs": [
        "Simplicity: Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action.",
        "Indirection/coupling: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
        "Failure/maintenance cost: Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic."
      ],
      "interview": "The Basics · Controllers design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies.",
    "Ownership — Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
    "Failure — Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count.",
    "Evidence — Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen.",
    "Usage decision — Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action.",
    "Memory cue — HTTP adapter → use case → response"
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
    "mechanism": "Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies.",
    "boundary": "Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
    "diagnostic": "Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen.",
    "misconception": "Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count.",
    "memory": "HTTP adapter → use case → response"
  },
  "advancedStudy": {
    "mechanismChain": "Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies.",
    "runtimeTrace": "Controller là HTTP orchestration boundary: nhận dependencies/request data, gọi use case/domain/application service và tạo response. Resource controller chỉ là routing convention, không phải kiến trúc bắt buộc. Runtime lens: HTTP adapter → use case → response",
    "ownership": "Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
    "diagnosticPlaybook": "Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen.",
    "misconception": "Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count.",
    "apiBoundary": "Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action. Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
    "failureContract": "Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic. Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count.",
    "productionQA": [
      {
        "question": "The Basics · Controllers [convention, dong, mong, singleton, surface, phoi, repository] — Controllers: observable evidence nào đáng tin trước khi sửa code?",
        "answer": "Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen. Failure contract: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count."
      },
      {
        "question": "The Basics · Controllers [line, kien, controllers, inject, single, truc, count]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Controller là HTTP orchestration boundary: nhận dependencies/request data, gọi use case/domain/application service và tạo response. Resource controller chỉ là routing convention, không phải kiến trúc bắt buộc. Owner/boundary: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài. Evidence: Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen."
      },
      {
        "question": "The Basics · Controllers [invokable, mong, singleton, quen, responsibility, repository, crud]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count. Boundary cần assert: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài."
      },
      {
        "question": "The Basics · Controllers [dong, controllers, inject, constructor, dependencies, count, them]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action. Reconsider khi: Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "The Basics · Controllers [constructor, responsibility, buoc, phoi, crud, dong, mong] — Controllers: Lifecycle giữ vai trò gì trong runtime?",
      "expectedAnswer": "Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies. Memory cue: HTTP adapter → use case → response",
      "seniorSignal": "The Basics · Controllers · senior 1: Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies.",
      "followUp": "The Basics · Controllers · follow-up 1: nếu “Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Controllers [surface, dependencies, mail, truc, them, kien, controllers] — Controllers: ai sở hữu Runtime và ai chỉ consume nó?",
      "expectedAnswer": "Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
      "seniorSignal": "The Basics · Controllers · senior 2: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
      "followUp": "The Basics · Controllers · follow-up 2: nếu “Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Controllers [single, buoc, phoi, repository, thoi, mong, singleton] — Controllers: signal nào chứng minh lỗi thuộc Lifecycle?",
      "expectedAnswer": "Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen.",
      "seniorSignal": "The Basics · Controllers · senior 3: Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen.",
      "followUp": "The Basics · Controllers · follow-up 3: nếu “Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Controllers [responsibility, mail, truc, count, convention, controllers, inject] — Misconception nguy hiểm nhất về Controllers là gì?",
      "expectedAnswer": "Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count. Mechanism liên quan: Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies.",
      "seniorSignal": "The Basics · Controllers · senior 4: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count.",
      "followUp": "The Basics · Controllers · follow-up 4: nếu “Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Controllers [dependencies, phoi, repository, crud, line, singleton, quen] — The Basics · Controllers: sample “Controller constructor injection” dùng __construct, $createOrder, store; boundary runtime ở đâu?",
      "expectedAnswer": "The Basics · Controllers — Controller constructor injection. __construct, $createOrder, store. Mechanism: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count.",
      "seniorSignal": "The Basics · Controllers · senior 5: The Basics · Controllers — Controller constructor injection. __construct, $createOrder, store. Mechanism: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count.",
      "followUp": "The Basics · Controllers · follow-up 5: nếu “Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Controllers [buoc, truc, count, them, invokable, inject, constructor] — The Basics · Controllers: state nào đổi quanh Content Negotiation?",
      "expectedAnswer": "Controller là HTTP orchestration boundary: nhận dependencies/request data, gọi use case/domain/application service và tạo response. Resource controller chỉ là routing convention, không phải kiến trúc bắt buộc. Owner: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
      "seniorSignal": "The Basics · Controllers · senior 6: Controller là HTTP orchestration boundary: nhận dependencies/request data, gọi use case/domain/application service và tạo response. Resource controller chỉ là routing convention, không phải kiến trúc bắt buộc.",
      "followUp": "The Basics · Controllers · follow-up 6: nếu “HTTP adapter → use case → response” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Controllers [mail, repository, crud, thoi, dong, quen, surface] — The Basics · Controllers: direct API cho Route Model Binding hay abstraction cho Authorization Boundary?",
      "expectedAnswer": "Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action. Cost/failure: Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic.",
      "seniorSignal": "The Basics · Controllers · senior 7: Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action.",
      "followUp": "The Basics · Controllers · follow-up 7: nếu “Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Controllers [phoi, count, them, convention, kien, constructor, single] — The Basics · Controllers: hypothesis cho incident boundary là gì?",
      "expectedAnswer": "Failure: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count. Evidence: Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen.",
      "seniorSignal": "The Basics · Controllers · senior 8: Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen.",
      "followUp": "The Basics · Controllers · follow-up 8: nếu “Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Controllers [truc, crud, thoi, line, mong, surface, responsibility] — The Basics · Controllers: Escaping đổi trong The Basics · Controllers, invariant Middleware Pipeline nào phải giữ?",
      "expectedAnswer": "Invariant: HTTP adapter → use case → response Boundary: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
      "seniorSignal": "The Basics · Controllers · senior 9: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài.",
      "followUp": "The Basics · Controllers · follow-up 9: nếu “Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Controllers [repository, them, convention, invokable, controllers, single, dependencies] — Giải thích The Basics · Controllers trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies. Failure: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count. Evidence: Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen.",
      "seniorSignal": "The Basics · Controllers · senior 10: HTTP adapter → use case → response",
      "followUp": "The Basics · Controllers · follow-up 10: nếu “Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "The Basics · Controllers [count, thoi, line, dong, singleton, responsibility, buoc]: cơ chế cốt lõi là gì?",
        "answer": "Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies."
      },
      {
        "question": "The Basics · Controllers [crud, convention, invokable, kien, inject, dependencies, mail]: owner quan trọng nhất là ai?",
        "answer": "Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài."
      },
      {
        "question": "The Basics · Controllers [them, line, dong, mong, quen, buoc, phoi]: failure nào cần nhớ?",
        "answer": "Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count."
      }
    ],
    "explain": [
      {
        "question": "The Basics · Controllers [thoi, invokable, kien, controllers, constructor, mail, truc]: trace runtime theo mental model nào?",
        "answer": "Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies. Memory cue: HTTP adapter → use case → response"
      },
      {
        "question": "The Basics · Controllers [convention, dong, mong, singleton, surface, phoi, repository]: vì sao ownership đặt như vậy?",
        "answer": "Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài."
      },
      {
        "question": "The Basics · Controllers [line, kien, controllers, inject, single, truc, count]: vì sao debug bắt đầu từ evidence?",
        "answer": "Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen."
      }
    ],
    "apply": [
      {
        "question": "The Basics · Controllers [invokable, mong, singleton, quen, responsibility, repository, crud]: bước điều tra incident đầu tiên?",
        "answer": "Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen. Failure cần xác nhận: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count."
      },
      {
        "question": "The Basics · Controllers [dong, controllers, inject, constructor, dependencies, count, them]: pressure nào biện minh abstraction?",
        "answer": "Giữ controller mỏng theo boundary HTTP, dùng dependency injection và route model binding; invokable controller cho single action. Reconsider khi: Controller thành service layer; validation/query/transaction/mail dồn một chỗ; coupling request object vào domain logic."
      },
      {
        "question": "The Basics · Controllers [kien, singleton, quen, surface, buoc, crud, thoi]: regression test sau fix khóa gì?",
        "answer": "Boundary: Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài. Failure: Controller mỏng không có nghĩa mỗi method chỉ một dòng; mục tiêu là ownership rõ, không phải line-count."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "The Basics · Controllers [mong, inject, constructor, single, mail, them, convention]: causal mechanism cần nhớ?",
      "answer": "Controller nhận request đã qua routing/middleware, phối hợp application boundary và trả response; container có thể inject dependencies. Memory cue: HTTP adapter → use case → response"
    },
    {
      "question": "The Basics · Controllers [controllers, quen, surface, responsibility, phoi, thoi, line]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Khi controller khó test, đo số responsibility và hidden I/O trước khi thêm service/repository theo thói quen."
    },
    {
      "question": "The Basics · Controllers [singleton, constructor, single, dependencies, truc, convention, invokable]: boundary nào tách framework và application?",
      "answer": "Controller là HTTP adapter, không nên biến thành nơi chứa transaction, query phức tạp và business policy dài."
    }
  ],
  "interviewQuestions": [
    "Controllers: mechanism nào quyết định behavior này?",
    "Controllers: owner nào giữ state hoặc decision?",
    "Controllers: failure nào cần tái hiện trước?",
    "Controllers: trace nào bắt đầu tại API seam?",
    "Controllers: evidence nào bác bỏ hypothesis đầu tiên?",
    "Controllers: application code có thể xuyên boundary ở đâu?",
    "Controllers: regression nào khóa failure quan trọng nhất?",
    "Controllers: khi nào direct framework use tốt hơn abstraction?",
    "Controllers: production signal nào khiến bạn đổi decision?",
    "Controllers: dạy concept này bằng một memory cue?"
  ]
};
