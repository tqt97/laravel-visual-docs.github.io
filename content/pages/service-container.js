window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["service-container"]={
  "title": "Service Container",
  "kind": "Architecture Concepts",
  "level": "Official Laravel 13",
  "summary": "Container quản lý dependency graph và dependency injection. Concrete class thường được autowire bằng reflection; interface/abstract cần binding. bind tạo instance mới theo lần resolve, singleton giữ một instance, scoped giữ một instance trong lifecycle request/job.",
  "officialOutline": [
    "Introduction",
    "Zero Configuration Resolution",
    "When to Utilize the Container",
    "Binding Basics",
    "Binding Interfaces to Implementations",
    "Contextual Binding",
    "Contextual Attributes",
    "Binding Primitives",
    "Binding Typed Variadics",
    "Tagging",
    "Extending Bindings",
    "Resolving / make",
    "Automatic Injection",
    "Method Invocation and Injection",
    "Container Events / Rebinding",
    "PSR-11"
  ],
  "visuals": [
    {
      "title": "Service Container — runtime mechanism",
      "nodes": [
        [
          "Entry / bootstrap",
          "Introduction"
        ],
        [
          "Container state",
          "Zero Configuration Resolution"
        ],
        [
          "Registration",
          "When to Utilize the Container"
        ],
        [
          "Resolution / dispatch",
          "Binding Typed Variadics"
        ],
        [
          "Runtime hook",
          "Container Events / Rebinding"
        ],
        [
          "Return / ready",
          "PSR-11"
        ]
      ]
    },
    {
      "title": "Service Container — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "When to Utilize the Container"
        ],
        [
          "Concept 03",
          "Contextual Binding"
        ],
        [
          "Concept 04",
          "Binding Typed Variadics"
        ],
        [
          "Concept 05",
          "Extending Bindings"
        ],
        [
          "Concept 06",
          "Automatic Injection"
        ],
        [
          "Concept 07",
          "PSR-11"
        ]
      ]
    },
    {
      "title": "Service Container — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "Contextual Binding"
        ],
        [
          "Runtime state",
          "Service Container"
        ],
        [
          "Advanced behavior",
          "Extending Bindings"
        ],
        [
          "Failure boundary",
          "PSR-11"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Service Container — runtime mechanism",
    "nodes": [
      [
        "Entry / bootstrap",
        "Introduction"
      ],
      [
        "Container state",
        "Zero Configuration Resolution"
      ],
      [
        "Registration",
        "When to Utilize the Container"
      ],
      [
        "Resolution / dispatch",
        "Binding Typed Variadics"
      ],
      [
        "Runtime hook",
        "Container Events / Rebinding"
      ],
      [
        "Return / ready",
        "PSR-11"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Service Container: Container quản lý dependency graph và dependency injection. Concrete class thường được autowire bằng reflection; interface/abstract cần binding. bind tạo instance mới theo lần resolve, singleton giữ một…. Memory: Mental model: Consumer → type hint → container → binding/lifetime → concrete instance."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Service Container mechanism: Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể; runtime: Container quản lý dependency graph và dependency injection. Concrete class thường được autowire bằng reflection; interface/abstract cần binding. bind tạo instance mới theo lần…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Service Container ownership: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code; seam: Bind interface → implementation trong provider: App → Contracts → PaymentGateway → Infrastructure → StripePaymentGateway → register → bind. Binding quyết định…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Service Container diagnostic: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay…; failure: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Service Container / Bind interface → implementation trong provider: Bind interface → implementation trong provider: App → Contracts → PaymentGateway → Infrastructure → StripePaymentGateway → register → bind. Binding quyết định construction/lifetime; consumer chỉ nên khai báo…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Service Container misconception: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes; cost: Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Service Container interview: Giải thích bind vs singleton vs scoped và vì sao register() là nơi phù hợp để khai báo binding; evidence: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state…."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Service Container root cause: Service Container: Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể. Root failure: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes. Decision: Service Container: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code. Integration decision: Bind interface → implementation trong provider: App → Contracts → PaymentGateway → Infrastructure → StripePaymentGateway → register → bind."
    ]
  ],
  "codeSamples": [
    {
      "title": "Bind interface → implementation trong provider",
      "language": "php",
      "code": "use App\\Contracts\\PaymentGateway; use App\\Infrastructure\\StripePaymentGateway; public function register(): void { $this->app->bind( PaymentGateway::class, StripePaymentGateway::class, ); }",
      "explanation": "Architecture Concepts · Service Container — Bind interface → implementation trong provider. register, $this, ->app. Mechanism: Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer."
    },
    {
      "title": "Transient, singleton và scoped",
      "language": "php",
      "code": "$this->app->bind(ReportBuilder::class, fn ($app) => new ReportBuilder()); $this->app->singleton(MetricsClient::class, fn ($app) => new MetricsClient()); $this->app->scoped(RequestContext::class, fn ($app) => new RequestContext());",
      "explanation": "Architecture Concepts · Service Container — Transient, singleton và scoped. $this, ->app, ->bind. Boundary: Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers."
    },
    {
      "title": "Contextual binding",
      "language": "php",
      "code": "$this->app->when(PhotoController::class) ->needs(Filesystem::class) ->give(fn () => Storage::disk('s3')); $this->app->when(LocalReportController::class) ->needs(Filesystem::class) ->give(fn () => Storage::disk('local'));",
      "explanation": "Architecture Concepts · Service Container — Contextual binding. $this, ->app, ->when. Diagnostic: type-hint → resolve → binding/lifetime → instance"
    },
    {
      "title": "Automatic constructor injection",
      "language": "php",
      "code": "final class CheckoutController { public function __construct( private PaymentGateway $payments, ) {} }",
      "explanation": "Architecture Concepts · Service Container — Automatic constructor injection. __construct, $payments. Failure lens: Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể."
    },
    {
      "title": "Resolve trực tiếp bằng make",
      "language": "php",
      "code": "$gateway = app()->make(PaymentGateway::class); // Tương đương khi cần container object: $gateway = app(PaymentGateway::class);",
      "explanation": "Architecture Concepts · Service Container — Resolve trực tiếp bằng make. $gateway, app, ->make. Runtime usage: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/container"
  ],
  "learningGoals": [
    "Service Container: diễn giải mental model “Container quản lý dependency graph và dependency injection.”.",
    "Service Container: trace Introduction → Binding Typed Variadics → PSR-11; đánh dấu state/ownership handoff.",
    "Service Container: debug bằng “Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không.”.",
    "Service Container: phản biện “Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes.”."
  ],
  "checkpoints": [
    "Service Container: Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể.",
    "Service Container: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
    "Service Container: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không.",
    "Service Container: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes."
  ],
  "readingPath": "Bắt đầu từ mental model của Service Container; đi qua Introduction → Binding Typed Variadics → PSR-11; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong Architecture Concepts · Service Container: Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể; handoff kế tiếp là “Zero Configuration Resolution”.",
      "checkpoint": "Architecture Concepts · Service Container [implementations, rebinding, transient, autowire, workers, locator, basics] / “Introduction”: boundary thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/container#introduction",
      "checkpointAnswer": "Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể. Liên hệ với toàn bài: type-hint → resolve → binding/lifetime → instance"
    },
    {
      "title": "Zero Configuration Resolution",
      "body": "Architecture Concepts · Service Container / “Zero Configuration Resolution”: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code; tiếp tục ở “When to Utilize the Container” để xem responsibility đổi ra sao.",
      "checkpoint": "Architecture Concepts · Service Container [reflection, transient, autowire, runtimes, interfaces, basics, bind] / “Zero Configuration Resolution”: evidence nào kiểm chứng contract?",
      "source": "https://laravel.com/docs/13.x/container#zero-configuration-resolution",
      "checkpointAnswer": "Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không. Riêng mục này, đối chiếu thêm: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code."
    },
    {
      "title": "When to Utilize the Container",
      "body": "Heading “When to Utilize the Container” của Architecture Concepts · Service Container: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không; mục sau là “Binding Basics”.",
      "checkpoint": "Architecture Concepts · Service Container [resolving, autowire, runtimes, workers, abstract, bind, song] / “When to Utilize the Container”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/container#when-to-utilize-the-container",
      "checkpointAnswer": "Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code. Mental model áp dụng tại “When to Utilize the Container”: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không."
    },
    {
      "title": "Binding Basics",
      "body": "Architecture Concepts · Service Container — Binding Basics: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes; boundary tiếp theo nằm tại “Binding Interfaces to Implementations”.",
      "checkpoint": "Architecture Concepts · Service Container [variadics, runtimes, workers, interfaces, locator, song, invocation] / “Binding Basics”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/container#binding-basics",
      "checkpointAnswer": "Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes. Vì vậy ở “Binding Basics”, cần kiểm tra: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes."
    },
    {
      "title": "Binding Interfaces to Implementations",
      "body": "“Binding Interfaces to Implementations” trong Architecture Concepts · Service Container: Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer; handoff kế tiếp là “Contextual Binding”.",
      "checkpoint": "Architecture Concepts · Service Container [resolving, autowire, runtimes, workers, abstract, bind, song] / “Binding Interfaces to Implementations”: contract thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/container#binding-interfaces-to-implementations",
      "checkpointAnswer": "Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer. Liên hệ với toàn bài: type-hint → resolve → binding/lifetime → instance"
    },
    {
      "title": "Contextual Binding",
      "body": "Architecture Concepts · Service Container / “Contextual Binding”: Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers; tiếp tục ở “Contextual Attributes” để xem responsibility đổi ra sao.",
      "checkpoint": "Architecture Concepts · Service Container [variadics, runtimes, workers, interfaces, locator, song, invocation] / “Contextual Binding”: evidence nào kiểm chứng Runtime?",
      "source": "https://laravel.com/docs/13.x/container#contextual-binding",
      "checkpointAnswer": "Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không. Riêng mục này, đối chiếu thêm: Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers."
    },
    {
      "title": "Contextual Attributes",
      "body": "Heading “Contextual Attributes” của Architecture Concepts · Service Container: type-hint → resolve → binding/lifetime → instance; mục sau là “Binding Primitives”. Evidence cho Architecture Concepts · Service Container / Contextual Attributes: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không.",
      "checkpoint": "Architecture Concepts · Service Container [registry, workers, interfaces, abstract, basics, invocation, rebinding] / “Contextual Attributes”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/container#contextual-attributes",
      "checkpointAnswer": "Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code. Mental model áp dụng tại “Contextual Attributes”: type-hint → resolve → binding/lifetime → instance"
    },
    {
      "title": "Binding Primitives",
      "body": "Architecture Concepts · Service Container — Binding Primitives: Container quản lý dependency graph và dependency injection, Concrete class thường được autowire bằng reflection; interface/abstract cần binding, bind tạo instance mới theo lần resolve, singleton giữ một instance, scoped giữ một instance trong lifecycle request/job; boundary tiếp theo nằm tại “Binding Typed Variadics”.",
      "checkpoint": "Architecture Concepts · Service Container [tagging, interfaces, abstract, locator, bind, rebinding, transient] / “Binding Primitives”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/container#binding-primitives",
      "checkpointAnswer": "Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes. Vì vậy ở “Binding Primitives”, cần kiểm tra: Container quản lý dependency graph và dependency injection. Concrete class thường được autowire bằng reflection; interface/abstract cần binding. bind tạo instance mới theo lần resolve, singleton giữ một instance, scoped…"
    },
    {
      "title": "Binding Typed Variadics",
      "body": "“Binding Typed Variadics” trong Architecture Concepts · Service Container: Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể; handoff kế tiếp là “Tagging”.",
      "checkpoint": "Architecture Concepts · Service Container [registry, workers, interfaces, abstract, basics, invocation, rebinding] / “Binding Typed Variadics”: Runtime thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/container#binding-typed-variadics",
      "checkpointAnswer": "Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể. Liên hệ với toàn bài: type-hint → resolve → binding/lifetime → instance"
    },
    {
      "title": "Tagging",
      "body": "Architecture Concepts · Service Container / “Tagging”: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code; tiếp tục ở “Extending Bindings” để xem responsibility đổi ra sao.",
      "checkpoint": "Architecture Concepts · Service Container [tagging, interfaces, abstract, locator, bind, rebinding, transient] / “Tagging”: evidence nào kiểm chứng Failure Mode?",
      "source": "https://laravel.com/docs/13.x/container#tagging",
      "checkpointAnswer": "Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không. Riêng mục này, đối chiếu thêm: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code."
    },
    {
      "title": "Extending Bindings",
      "body": "Heading “Extending Bindings” của Architecture Concepts · Service Container: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không; mục sau là “Resolving / make”.",
      "checkpoint": "Architecture Concepts · Service Container [contextual, abstract, locator, basics, song, transient, autowire] / “Extending Bindings”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/container#extending-bindings",
      "checkpointAnswer": "Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code. Mental model áp dụng tại “Extending Bindings”: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không."
    },
    {
      "title": "Resolving / make",
      "body": "Architecture Concepts · Service Container — Resolving / make: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes; boundary tiếp theo nằm tại “Automatic Injection”.",
      "checkpoint": "Architecture Concepts · Service Container [automatic, locator, basics, bind, invocation, autowire, runtimes] / “Resolving / make”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/container#resolving-make",
      "checkpointAnswer": "Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes. Vì vậy ở “Resolving / make”, cần kiểm tra: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes."
    },
    {
      "title": "Automatic Injection",
      "body": "“Automatic Injection” trong Architecture Concepts · Service Container: Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer; handoff kế tiếp là “Method Invocation and Injection”.",
      "checkpoint": "Architecture Concepts · Service Container [contextual, abstract, locator, basics, song, transient, autowire] / “Automatic Injection”: Failure Mode thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/container#automatic-injection",
      "checkpointAnswer": "Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer. Liên hệ với toàn bài: type-hint → resolve → binding/lifetime → instance"
    },
    {
      "title": "Method Invocation and Injection",
      "body": "Architecture Concepts · Service Container / “Method Invocation and Injection”: Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers; tiếp tục ở “Container Events / Rebinding” để xem responsibility đổi ra sao.",
      "checkpoint": "Architecture Concepts · Service Container [automatic, locator, basics, bind, invocation, autowire, runtimes] / “Method Invocation and Injection”: evidence nào kiểm chứng Idempotency?",
      "source": "https://laravel.com/docs/13.x/container#method-invocation-and-injection",
      "checkpointAnswer": "Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không. Riêng mục này, đối chiếu thêm: Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers."
    },
    {
      "title": "Container Events / Rebinding",
      "body": "Heading “Container Events / Rebinding” của Architecture Concepts · Service Container: type-hint → resolve → binding/lifetime → instance; mục sau là “PSR-11”. Evidence cho Architecture Concepts · Service Container / Container Events / Rebinding: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không.",
      "checkpoint": "Architecture Concepts · Service Container [concrete, basics, bind, song, rebinding, runtimes, workers] / “Container Events / Rebinding”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/container#container-events-rebinding",
      "checkpointAnswer": "Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code. Mental model áp dụng tại “Container Events / Rebinding”: type-hint → resolve → binding/lifetime → instance"
    },
    {
      "title": "PSR-11",
      "body": "Architecture Concepts · Service Container — PSR-11: Container quản lý dependency graph và dependency injection, Concrete class thường được autowire bằng reflection; interface/abstract cần binding, bind tạo instance mới theo lần resolve, singleton giữ một instance, scoped giữ một instance trong lifecycle request/job; chốt owner, output và failure boundary tại đây.",
      "checkpoint": "Architecture Concepts · Service Container [utilize, bind, song, invocation, transient, workers, interfaces] / “PSR-11”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/container#psr-11",
      "checkpointAnswer": "Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes. Vì vậy ở “PSR-11”, cần kiểm tra: Container quản lý dependency graph và dependency injection. Concrete class thường được autowire bằng reflection; interface/abstract cần binding. bind tạo instance mới theo lần resolve, singleton giữ một instance, scoped…"
    }
  ],
  "mastery": {
    "mechanism": "Container ánh xạ abstraction sang concrete và dựng object graph; concrete class có thể zero-config resolve bằng reflection, còn interface thường cần binding.",
    "usage": "Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer.",
    "pitfalls": "Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers.",
    "interview": "Giải thích bind vs singleton vs scoped và vì sao register() là nơi phù hợp để khai báo binding.",
    "memory": "Consumer → type hint → container → binding/lifetime → concrete instance"
  },
  "memoryAnchors": [
    "Mental model: Consumer → type hint → container → binding/lifetime → concrete instance",
    "Dùng đúng: Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer.",
    "Cảnh báo: Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers.",
    "Service Container: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "Architecture Concepts · Service Container · incident investigation",
      "scenario": "Incident Architecture Concepts · Service Container: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes.",
      "symptoms": [
        "Architecture Concepts · Service Container: symptom cần đối chiếu với owner — Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
        "Architecture Concepts · Service Container: runtime evidence — Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể.",
        "Architecture Concepts · Service Container: failure hypothesis — Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes."
      ],
      "evidence": [
        "Architecture Concepts · Service Container: evidence ưu tiên — Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không.",
        "Architecture Concepts · Service Container: expected invariant — type-hint → resolve → binding/lifetime → instance",
        "Architecture Concepts · Service Container: usage contract liên quan — Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer."
      ],
      "tasks": [
        "Architecture Concepts · Service Container task owner: đối chiếu Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
        "Architecture Concepts · Service Container task timeline: trace Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể.",
        "Architecture Concepts · Service Container task reproduction: tái hiện Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes.",
        "Architecture Concepts · Service Container task regression: khóa evidence Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không."
      ],
      "rootCause": "Architecture Concepts · Service Container root-cause hypothesis: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes. Evidence: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không.",
      "decision": "Correction nên phục hồi boundary của Architecture Concepts · Service Container: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
      "solution": [
        "Sửa đúng owner theo boundary: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
        "Giữ runtime contract được mô tả bởi: Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể.",
        "Thêm observability/regression dựa trên: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không."
      ],
      "verification": [
        "Architecture Concepts · Service Container verification trước sửa: chứng minh Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes.",
        "Architecture Concepts · Service Container verification boundary: assert Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
        "Architecture Concepts · Service Container verification sau sửa: quan sát Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không."
      ],
      "tradeoffs": [
        "Correctness: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes.",
        "Boundary: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
        "Operational visibility: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không."
      ],
      "interview": "Architecture Concepts · Service Container incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Architecture Concepts · Service Container · design review",
      "scenario": "Design pressure Architecture Concepts · Service Container: Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer. Counter-signal: Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers.",
      "symptoms": [
        "Architecture Concepts · Service Container: change pressure chạm vào usage contract — Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer.",
        "Architecture Concepts · Service Container: complexity warning — Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers.",
        "Architecture Concepts · Service Container: invariant cần bảo toàn — type-hint → resolve → binding/lifetime → instance"
      ],
      "evidence": [
        "Architecture Concepts · Service Container: cơ chế hiện tại — Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể.",
        "Architecture Concepts · Service Container: ownership hiện tại — Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
        "Architecture Concepts · Service Container: design evidence — Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không."
      ],
      "tasks": [
        "Architecture Concepts · Service Container design task volatility: kiểm tra Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers.",
        "Architecture Concepts · Service Container design task direction: giữ Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
        "Architecture Concepts · Service Container design task alternative: so sánh với Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer.",
        "Architecture Concepts · Service Container design task revisit: theo dõi Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không."
      ],
      "rootCause": "Architecture Concepts · Service Container design diagnosis: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code. Failure pressure: Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers.",
      "decision": "Decision rule: Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer. Counter-signal cần cân nhắc: Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers.",
      "solution": [
        "Giữ invariant type-hint → resolve → binding/lifetime → instance khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
        "Không che mất evidence vận hành: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không."
      ],
      "verification": [
        "Architecture Concepts · Service Container design verification contract: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
        "Architecture Concepts · Service Container design verification integration: Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể.",
        "Architecture Concepts · Service Container design verification regression: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes."
      ],
      "tradeoffs": [
        "Simplicity: Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer.",
        "Indirection/coupling: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
        "Failure/maintenance cost: Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers."
      ],
      "interview": "Architecture Concepts · Service Container design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể.",
    "Ownership — Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
    "Failure — Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes.",
    "Evidence — Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không.",
    "Usage decision — Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer.",
    "Memory cue — type-hint → resolve → binding/lifetime → instance"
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
    "mechanism": "Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể.",
    "boundary": "Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
    "diagnostic": "Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không.",
    "misconception": "Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes.",
    "memory": "type-hint → resolve → binding/lifetime → instance"
  },
  "advancedStudy": {
    "mechanismChain": "Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể.",
    "runtimeTrace": "Container quản lý dependency graph và dependency injection. Concrete class thường được autowire bằng reflection; interface/abstract cần binding. bind tạo instance mới theo lần resolve, singleton giữ một instance, scoped giữ một instance trong lifecycle request/job. Runtime lens: type-hint → resolve → binding/lifetime → instance",
    "ownership": "Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
    "diagnosticPlaybook": "Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không.",
    "misconception": "Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes.",
    "apiBoundary": "Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer. Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
    "failureContract": "Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers. Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes.",
    "productionQA": [
      {
        "question": "Architecture Concepts · Service Container [implementations, rebinding, transient, autowire, workers, locator, basics] — Service Container: signal nào chứng minh lỗi thuộc Lifecycle?",
        "answer": "Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không. Failure contract: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes."
      },
      {
        "question": "Architecture Concepts · Service Container [invocation, resolving, variadics, registry, contextual, utilize, lived]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Container quản lý dependency graph và dependency injection. Concrete class thường được autowire bằng reflection; interface/abstract cần binding. bind tạo instance mới theo lần resolve, singleton giữ một instance, scoped giữ một instance trong lifecycle request/job. Owner/boundary: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code. Evidence: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không."
      },
      {
        "question": "Architecture Concepts · Service Container [reflection, transient, autowire, runtimes, interfaces, basics, bind]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes. Boundary cần assert: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code."
      },
      {
        "question": "Architecture Concepts · Service Container [rebinding, variadics, registry, tagging, automatic, lived, make]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer. Reconsider khi: Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "Architecture Concepts · Service Container [tagging, interfaces, abstract, locator, bind, rebinding, transient] — Trace bên trong Service Container: Lifecycle đi qua những checkpoint nào?",
      "expectedAnswer": "Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể. Memory cue: type-hint → resolve → binding/lifetime → instance",
      "seniorSignal": "Architecture Concepts · Service Container · senior 1: Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể.",
      "followUp": "Architecture Concepts · Service Container · follow-up 1: nếu “Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Service Container [workers, automatic, concrete, utilize, make, resolving, variadics] — Review Service Container: ownership của Lifecycle nên đặt tại đâu?",
      "expectedAnswer": "Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
      "seniorSignal": "Architecture Concepts · Service Container · senior 2: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
      "followUp": "Architecture Concepts · Service Container · follow-up 2: nếu “Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job…” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Service Container [contextual, abstract, locator, basics, song, transient, autowire] — Service Container: observable evidence nào đáng tin trước khi sửa code?",
      "expectedAnswer": "Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không.",
      "seniorSignal": "Architecture Concepts · Service Container · senior 3: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không.",
      "followUp": "Architecture Concepts · Service Container · follow-up 3: nếu “Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Service Container [interfaces, concrete, utilize, lived, implementations, variadics, registry] — Failure quan trọng của Service Container hình thành như thế nào?",
      "expectedAnswer": "Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes. Mechanism liên quan: Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể.",
      "seniorSignal": "Architecture Concepts · Service Container · senior 4: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes.",
      "followUp": "Architecture Concepts · Service Container · follow-up 4: nếu “Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Service Container [automatic, locator, basics, bind, invocation, autowire, runtimes] — Architecture Concepts · Service Container: sample “Bind interface → implementation trong provider” dùng register, $this, ->app; boundary Lifecycle ở đâu?",
      "expectedAnswer": "Architecture Concepts · Service Container — Bind interface → implementation trong provider. register, $this, ->app. Mechanism: Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer.",
      "seniorSignal": "Architecture Concepts · Service Container · senior 5: Architecture Concepts · Service Container — Bind interface → implementation trong provider. register, $this, ->app. Mechanism: Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer.",
      "followUp": "Architecture Concepts · Service Container · follow-up 5: nếu “Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Service Container [abstract, utilize, lived, make, reflection, registry, tagging] — Architecture Concepts · Service Container: state nào đổi quanh lifecycle?",
      "expectedAnswer": "Container quản lý dependency graph và dependency injection. Concrete class thường được autowire bằng reflection; interface/abstract cần binding. bind tạo instance mới theo lần resolve, singleton giữ một instance, scoped giữ một instance trong lifecycle request/job. Owner: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
      "seniorSignal": "Architecture Concepts · Service Container · senior 6: Container quản lý dependency graph và dependency injection. Concrete class thường được autowire bằng reflection; interface/abstract cần binding. bind tạo instance mới theo lần resolve, singleton giữ một instance, scoped giữ một instance trong lifecycle request/job.",
      "followUp": "Architecture Concepts · Service Container · follow-up 6: nếu “type-hint → resolve → binding/lifetime → instance” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Service Container [concrete, basics, bind, song, rebinding, runtimes, workers] — Architecture Concepts · Service Container: direct API cho state hay abstraction cho contract?",
      "expectedAnswer": "Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer. Cost/failure: Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers.",
      "seniorSignal": "Architecture Concepts · Service Container · senior 7: Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer.",
      "followUp": "Architecture Concepts · Service Container · follow-up 7: nếu “Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Service Container [locator, lived, make, implementations, resolving, tagging, contextual] — Architecture Concepts · Service Container: hypothesis cho incident Runtime là gì?",
      "expectedAnswer": "Failure: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes. Evidence: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không.",
      "seniorSignal": "Architecture Concepts · Service Container · senior 8: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không.",
      "followUp": "Architecture Concepts · Service Container · follow-up 8: nếu “Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Service Container [utilize, bind, song, invocation, transient, workers, interfaces] — Architecture Concepts · Service Container: integration đổi trong Architecture Concepts · Service Container, invariant failure mode nào phải giữ?",
      "expectedAnswer": "Invariant: type-hint → resolve → binding/lifetime → instance Boundary: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
      "seniorSignal": "Architecture Concepts · Service Container · senior 9: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code.",
      "followUp": "Architecture Concepts · Service Container · follow-up 9: nếu “Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer,” đổi, retest điều gì?"
    },
    {
      "question": "Architecture Concepts · Service Container [basics, make, implementations, reflection, variadics, contextual, automatic] — Giải thích Architecture Concepts · Service Container trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể. Failure: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes. Evidence: Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không.",
      "seniorSignal": "Architecture Concepts · Service Container · senior 10: type-hint → resolve → binding/lifetime → instance",
      "followUp": "Architecture Concepts · Service Container · follow-up 10: nếu “Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job…” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "Architecture Concepts · Service Container [lived, song, invocation, rebinding, autowire, interfaces, abstract]: cơ chế cốt lõi là gì?",
        "answer": "Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể."
      },
      {
        "question": "Architecture Concepts · Service Container [bind, implementations, reflection, resolving, registry, automatic, concrete]: owner quan trọng nhất là ai?",
        "answer": "Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code."
      },
      {
        "question": "Architecture Concepts · Service Container [make, invocation, rebinding, transient, runtimes, abstract, locator]: failure nào cần nhớ?",
        "answer": "Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes."
      }
    ],
    "explain": [
      {
        "question": "Architecture Concepts · Service Container [song, reflection, resolving, variadics, tagging, concrete, utilize]: trace runtime theo mental model nào?",
        "answer": "Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể. Memory cue: type-hint → resolve → binding/lifetime → instance"
      },
      {
        "question": "Architecture Concepts · Service Container [implementations, rebinding, transient, autowire, workers, locator, basics]: vì sao ownership đặt như vậy?",
        "answer": "Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code."
      },
      {
        "question": "Architecture Concepts · Service Container [invocation, resolving, variadics, registry, contextual, utilize, lived]: vì sao debug bắt đầu từ evidence?",
        "answer": "Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không."
      }
    ],
    "apply": [
      {
        "question": "Architecture Concepts · Service Container [reflection, transient, autowire, runtimes, interfaces, basics, bind]: bước điều tra incident đầu tiên?",
        "answer": "Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không. Failure cần xác nhận: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes."
      },
      {
        "question": "Architecture Concepts · Service Container [rebinding, variadics, registry, tagging, automatic, lived, make]: pressure nào biện minh abstraction?",
        "answer": "Ưu tiên constructor injection; dùng bind/singleton/scoped theo lifetime, contextual binding khi cùng contract cần implementation khác theo consumer. Reconsider khi: Service locator khắp code làm dependency ẩn; singleton giữ mutable request state gây leak với long-lived workers."
      },
      {
        "question": "Architecture Concepts · Service Container [resolving, autowire, runtimes, workers, abstract, bind, song]: regression test sau fix khóa gì?",
        "answer": "Boundary: Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code. Failure: Singleton không có nghĩa “an toàn để chứa mọi state”; singleton mutable có thể leak state giữa requests/jobs trong long-lived runtimes."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Architecture Concepts · Service Container [transient, registry, tagging, contextual, concrete, make, implementations]: causal mechanism cần nhớ?",
      "answer": "Container dùng reflection để autowire concrete dependencies và dùng binding registry khi abstraction cần implementation/lifetime cụ thể. Memory cue: type-hint → resolve → binding/lifetime → instance"
    },
    {
      "question": "Architecture Concepts · Service Container [variadics, runtimes, workers, interfaces, locator, song, invocation]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Inspect binding key, concrete, contextual rule và lifetime; với worker lâu sống phải kiểm tra instance scoped/singleton có mang state của request/job trước hay không."
    },
    {
      "question": "Architecture Concepts · Service Container [autowire, tagging, contextual, automatic, utilize, implementations, reflection]: boundary nào tách framework và application?",
      "answer": "Binding quyết định construction/lifetime; consumer chỉ nên khai báo dependency qua type-hint thay vì kéo container vào business code."
    }
  ],
  "interviewQuestions": [
    "Service Container: mechanism nào quyết định behavior này?",
    "Service Container: owner nào giữ state hoặc decision?",
    "Service Container: failure nào cần tái hiện trước?",
    "Service Container: trace nào bắt đầu tại API seam?",
    "Service Container: evidence nào bác bỏ hypothesis đầu tiên?",
    "Service Container: application code có thể xuyên boundary ở đâu?",
    "Service Container: regression nào khóa failure quan trọng nhất?",
    "Service Container: khi nào direct framework use tốt hơn abstraction?",
    "Service Container: production signal nào khiến bạn đổi decision?",
    "Service Container: dạy concept này bằng một memory cue?"
  ]
};
