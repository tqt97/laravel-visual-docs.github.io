window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["routing"]={
  "title": "Routing",
  "kind": "The Basics",
  "level": "Official Laravel 13",
  "summary": "Router ánh xạ HTTP method + URI thành route action, sau đó áp dụng group attributes, middleware, binding và dispatch controller/closure. Named route và route model binding giúp tách URL generation khỏi hard-coded path.",
  "officialOutline": [
    "Basic Routing",
    "Route Files",
    "Redirect / View Routes",
    "Route Parameters",
    "Named Routes",
    "Route Groups",
    "Middleware",
    "Controllers",
    "Subdomain Routing",
    "Route Model Binding",
    "Fallback Routes",
    "Rate Limiting",
    "Form Method Spoofing",
    "Accessing Current Route",
    "CORS",
    "Route Caching"
  ],
  "visuals": [
    {
      "title": "Routing — runtime mechanism",
      "nodes": [
        [
          "HTTP input",
          "Basic Routing"
        ],
        [
          "Route / boundary",
          "Route Files"
        ],
        [
          "Framework step",
          "Redirect / View Routes"
        ],
        [
          "Application handoff",
          "Subdomain Routing"
        ],
        [
          "Response shaping",
          "CORS"
        ],
        [
          "Client result",
          "Route Caching"
        ]
      ]
    },
    {
      "title": "Routing — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Basic Routing"
        ],
        [
          "Concept 02",
          "Redirect / View Routes"
        ],
        [
          "Concept 03",
          "Route Groups"
        ],
        [
          "Concept 04",
          "Subdomain Routing"
        ],
        [
          "Concept 05",
          "Fallback Routes"
        ],
        [
          "Concept 06",
          "Form Method Spoofing"
        ],
        [
          "Concept 07",
          "Route Caching"
        ]
      ]
    },
    {
      "title": "Routing — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Basic Routing"
        ],
        [
          "Configuration",
          "Route Groups"
        ],
        [
          "Runtime state",
          "Routing"
        ],
        [
          "Advanced behavior",
          "Fallback Routes"
        ],
        [
          "Failure boundary",
          "Route Caching"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Routing — runtime mechanism",
    "nodes": [
      [
        "HTTP input",
        "Basic Routing"
      ],
      [
        "Route / boundary",
        "Route Files"
      ],
      [
        "Framework step",
        "Redirect / View Routes"
      ],
      [
        "Application handoff",
        "Subdomain Routing"
      ],
      [
        "Response shaping",
        "CORS"
      ],
      [
        "Client result",
        "Route Caching"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Routing: Router ánh xạ HTTP method + URI thành route action, sau đó áp dụng group attributes, middleware, binding và dispatch controller/closure. Named route và route model binding giúp…. Memory: Mental model: method+URI → match → bindings → middleware → action → response."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Routing mechanism: Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller; runtime: Router ánh xạ HTTP method + URI thành route action, sau đó áp dụng group attributes, middleware, binding và dispatch controller/closure. Named route và…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Routing ownership: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn; seam: Named route + implicit model binding: Route → User → view → compact → name → route. Route nên mô tả transport…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Routing diagnostic: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller; failure: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Routing / Named route + implicit model binding: Named route + implicit model binding: Route → User → view → compact → name → route. Route nên mô tả transport boundary và mapping endpoint, không gánh…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Routing misconception: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng; cost: Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Routing interview: Trace một request từ route match tới controller và giải thích implicit binding hoạt động khi nào; evidence: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Routing root cause: Routing: Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller. Root failure: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng. Decision: Routing: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn. Integration decision: Named route + implicit model binding: Route → User → view → compact → name → route."
    ]
  ],
  "codeSamples": [
    {
      "title": "Named route + implicit model binding",
      "language": "php",
      "code": "Route::get('/users/{user}', function (User $user) { return view('users.show', compact('user')); })->name('users.show'); $url = route('users.show', $user);",
      "explanation": "The Basics · Routing — Named route + implicit model binding. Route::get, $user, view. Mechanism: match → bind → middleware → action"
    },
    {
      "title": "Custom route key",
      "language": "php",
      "code": "Route::get('/posts/{post:slug}', function (Post $post) { return $post; });",
      "explanation": "The Basics · Routing — Custom route key. Route::get, $post. Boundary: Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller."
    },
    {
      "title": "Signed URL",
      "language": "php",
      "code": "$url = URL::temporarySignedRoute( 'unsubscribe', now()->addMinutes(30), ['user' => $user->id], );",
      "explanation": "The Basics · Routing — Signed URL. $url, URL::temporarySignedRoute, now. Diagnostic: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/routing"
  ],
  "learningGoals": [
    "Routing: diễn giải mental model “Router ánh xạ HTTP method + URI thành route action, sau đó áp dụng group attributes, middleware, binding và dispatch controller/closure.”.",
    "Routing: trace Basic Routing → Subdomain Routing → Route Caching; đánh dấu state/ownership handoff.",
    "Routing: debug bằng “Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller.”.",
    "Routing: phản biện “Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng.”."
  ],
  "checkpoints": [
    "Routing: Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller.",
    "Routing: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
    "Routing: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller.",
    "Routing: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng."
  ],
  "readingPath": "Bắt đầu từ mental model của Routing; đi qua Basic Routing → Subdomain Routing → Route Caching; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Basic Routing",
      "body": "“Basic Routing” trong The Basics · Routing: Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller; handoff kế tiếp là “Route Files”.",
      "checkpoint": "The Basics · Routing [subdomain, greedy, site, cached, bind, accessing, implicit] / “Basic Routing”: evidence thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/routing#basic-routing",
      "checkpointAnswer": "Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller. Liên hệ với toàn bài: match → bind → middleware → action"
    },
    {
      "title": "Route Files",
      "body": "The Basics · Routing / “Route Files”: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn; tiếp tục ở “Redirect / View Routes” để xem responsibility đổi ra sao.",
      "checkpoint": "The Basics · Routing [spoofing, site, cached, catch, hard, implicit, basic] / “Route Files”: evidence nào kiểm chứng Lifecycle?",
      "source": "https://laravel.com/docs/13.x/routing#route-files",
      "checkpointAnswer": "Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller. Riêng mục này, đối chiếu thêm: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn."
    },
    {
      "title": "Redirect / View Routes",
      "body": "Heading “Redirect / View Routes” của The Basics · Routing: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller; mục sau là “Route Parameters”.",
      "checkpoint": "The Basics · Routing [coded, cached, catch, bind, list, basic, loai] / “Redirect / View Routes”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/routing#redirect-view-routes",
      "checkpointAnswer": "Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn. Mental model áp dụng tại “Redirect / View Routes”: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller."
    },
    {
      "title": "Route Parameters",
      "body": "The Basics · Routing — Route Parameters: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng; boundary tiếp theo nằm tại “Named Routes”.",
      "checkpoint": "The Basics · Routing [fallback, catch, bind, hard, accessing, loai, limiting] / “Route Parameters”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/routing#route-parameters",
      "checkpointAnswer": "Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng. Vì vậy ở “Route Parameters”, cần kiểm tra: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng."
    },
    {
      "title": "Named Routes",
      "body": "“Named Routes” trong The Basics · Routing: Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm; handoff kế tiếp là “Route Groups”.",
      "checkpoint": "The Basics · Routing [coded, cached, catch, bind, list, basic, loai] / “Named Routes”: Lifecycle thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/routing#named-routes",
      "checkpointAnswer": "Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm. Liên hệ với toàn bài: match → bind → middleware → action"
    },
    {
      "title": "Route Groups",
      "body": "The Basics · Routing / “Route Groups”: Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định; tiếp tục ở “Middleware” để xem responsibility đổi ra sao.",
      "checkpoint": "The Basics · Routing [fallback, catch, bind, hard, accessing, loai, limiting] / “Route Groups”: evidence nào kiểm chứng Side Effect?",
      "source": "https://laravel.com/docs/13.x/routing#route-groups",
      "checkpointAnswer": "Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller. Riêng mục này, đối chiếu thêm: Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định."
    },
    {
      "title": "Middleware",
      "body": "Heading “Middleware” của The Basics · Routing: match → bind → middleware → action; mục sau là “Controllers”. Evidence cho The Basics · Routing / Middleware: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller.",
      "checkpoint": "The Basics · Routing [router, bind, hard, list, implicit, limiting, greedy] / “Middleware”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/routing#middleware",
      "checkpointAnswer": "Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn. Mental model áp dụng tại “Middleware”: match → bind → middleware → action"
    },
    {
      "title": "Controllers",
      "body": "The Basics · Routing — Controllers: Router ánh xạ HTTP method + URI thành route action, sau đó áp dụng group attributes, middleware, binding và dispatch controller/closure, Named route và route model binding giúp tách URL generation khỏi hard-coded path; boundary tiếp theo nằm tại “Subdomain Routing”.",
      "checkpoint": "The Basics · Routing [group, hard, list, accessing, basic, greedy, site] / “Controllers”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/routing#controllers",
      "checkpointAnswer": "Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng. Vì vậy ở “Controllers”, cần kiểm tra: Router ánh xạ HTTP method + URI thành route action, sau đó áp dụng group attributes, middleware, binding và dispatch controller/closure. Named route và route model binding giúp tách URL generation khỏi hard-coded path."
    },
    {
      "title": "Subdomain Routing",
      "body": "“Subdomain Routing” trong The Basics · Routing: Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller; handoff kế tiếp là “Route Model Binding”.",
      "checkpoint": "The Basics · Routing [router, bind, hard, list, implicit, limiting, greedy] / “Subdomain Routing”: Side Effect thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/routing#subdomain-routing",
      "checkpointAnswer": "Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller. Liên hệ với toàn bài: match → bind → middleware → action"
    },
    {
      "title": "Route Model Binding",
      "body": "The Basics · Routing / “Route Model Binding”: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn; tiếp tục ở “Fallback Routes” để xem responsibility đổi ra sao.",
      "checkpoint": "The Basics · Routing [group, hard, list, accessing, basic, greedy, site] / “Route Model Binding”: evidence nào kiểm chứng Regression Test?",
      "source": "https://laravel.com/docs/13.x/routing#route-model-binding",
      "checkpointAnswer": "Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller. Riêng mục này, đối chiếu thêm: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn."
    },
    {
      "title": "Fallback Routes",
      "body": "Heading “Fallback Routes” của The Basics · Routing: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller; mục sau là “Rate Limiting”.",
      "checkpoint": "The Basics · Routing [cors, list, accessing, implicit, loai, site, cached] / “Fallback Routes”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/routing#fallback-routes",
      "checkpointAnswer": "Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn. Mental model áp dụng tại “Fallback Routes”: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller."
    },
    {
      "title": "Rate Limiting",
      "body": "The Basics · Routing — Rate Limiting: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng; boundary tiếp theo nằm tại “Form Method Spoofing”.",
      "checkpoint": "The Basics · Routing [khop, accessing, implicit, basic, limiting, cached, catch] / “Rate Limiting”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/routing#rate-limiting",
      "checkpointAnswer": "Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng. Vì vậy ở “Rate Limiting”, cần kiểm tra: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng."
    },
    {
      "title": "Form Method Spoofing",
      "body": "“Form Method Spoofing” trong The Basics · Routing: Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm; handoff kế tiếp là “Accessing Current Route”.",
      "checkpoint": "The Basics · Routing [cors, list, accessing, implicit, loai, site, cached] / “Form Method Spoofing”: Regression Test thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/routing#form-method-spoofing",
      "checkpointAnswer": "Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm. Liên hệ với toàn bài: match → bind → middleware → action"
    },
    {
      "title": "Accessing Current Route",
      "body": "The Basics · Routing / “Accessing Current Route”: Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định; tiếp tục ở “CORS” để xem responsibility đổi ra sao.",
      "checkpoint": "The Basics · Routing [khop, accessing, implicit, basic, limiting, cached, catch] / “Accessing Current Route”: evidence nào kiểm chứng Route Model Binding?",
      "source": "https://laravel.com/docs/13.x/routing#accessing-current-route",
      "checkpointAnswer": "Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller. Riêng mục này, đối chiếu thêm: Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định."
    },
    {
      "title": "CORS",
      "body": "Heading “CORS” của The Basics · Routing: match → bind → middleware → action; mục sau là “Route Caching”. Evidence cho The Basics · Routing / CORS: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller.",
      "checkpoint": "The Basics · Routing [controllers, implicit, basic, loai, greedy, catch, bind] / “CORS”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/routing#cors",
      "checkpointAnswer": "Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn. Mental model áp dụng tại “CORS”: match → bind → middleware → action"
    },
    {
      "title": "Route Caching",
      "body": "The Basics · Routing — Route Caching: Router ánh xạ HTTP method + URI thành route action, sau đó áp dụng group attributes, middleware, binding và dispatch controller/closure, Named route và route model binding giúp tách URL generation khỏi hard-coded path; chốt owner, output và failure boundary tại đây.",
      "checkpoint": "The Basics · Routing [parameter, basic, loai, limiting, site, bind, hard] / “Route Caching”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/routing#route-caching",
      "checkpointAnswer": "Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng. Vì vậy ở “Route Caching”, cần kiểm tra: Router ánh xạ HTTP method + URI thành route action, sau đó áp dụng group attributes, middleware, binding và dispatch controller/closure. Named route và route model binding giúp tách URL generation khỏi hard-coded path."
    }
  ],
  "mastery": {
    "mechanism": "Router khớp HTTP method + URI, bind parameters, chạy route middleware rồi dispatch closure/controller; named routes tách URL khỏi call site.",
    "usage": "Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm.",
    "pitfalls": "Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định.",
    "interview": "Trace một request từ route match tới controller và giải thích implicit binding hoạt động khi nào.",
    "memory": "method+URI → match → bindings → middleware → action → response"
  },
  "memoryAnchors": [
    "Mental model: method+URI → match → bindings → middleware → action → response",
    "Dùng đúng: Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm.",
    "Cảnh báo: Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định.",
    "Routing: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "The Basics · Routing · incident investigation",
      "scenario": "Incident The Basics · Routing: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng.",
      "symptoms": [
        "The Basics · Routing: symptom cần đối chiếu với owner — Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
        "The Basics · Routing: runtime evidence — Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller.",
        "The Basics · Routing: failure hypothesis — Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng."
      ],
      "evidence": [
        "The Basics · Routing: evidence ưu tiên — Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller.",
        "The Basics · Routing: expected invariant — match → bind → middleware → action",
        "The Basics · Routing: usage contract liên quan — Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm."
      ],
      "tasks": [
        "The Basics · Routing task owner: đối chiếu Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
        "The Basics · Routing task timeline: trace Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller.",
        "The Basics · Routing task reproduction: tái hiện Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng.",
        "The Basics · Routing task regression: khóa evidence Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller."
      ],
      "rootCause": "The Basics · Routing root-cause hypothesis: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng. Evidence: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller.",
      "decision": "Correction nên phục hồi boundary của The Basics · Routing: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
      "solution": [
        "Sửa đúng owner theo boundary: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
        "Giữ runtime contract được mô tả bởi: Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller.",
        "Thêm observability/regression dựa trên: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller."
      ],
      "verification": [
        "The Basics · Routing verification trước sửa: chứng minh Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng.",
        "The Basics · Routing verification boundary: assert Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
        "The Basics · Routing verification sau sửa: quan sát Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller."
      ],
      "tradeoffs": [
        "Correctness: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng.",
        "Boundary: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
        "Operational visibility: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller."
      ],
      "interview": "The Basics · Routing incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "The Basics · Routing · design review",
      "scenario": "Design pressure The Basics · Routing: Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm. Counter-signal: Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định.",
      "symptoms": [
        "The Basics · Routing: change pressure chạm vào usage contract — Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm.",
        "The Basics · Routing: complexity warning — Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định.",
        "The Basics · Routing: invariant cần bảo toàn — match → bind → middleware → action"
      ],
      "evidence": [
        "The Basics · Routing: cơ chế hiện tại — Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller.",
        "The Basics · Routing: ownership hiện tại — Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
        "The Basics · Routing: design evidence — Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller."
      ],
      "tasks": [
        "The Basics · Routing design task volatility: kiểm tra Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định.",
        "The Basics · Routing design task direction: giữ Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
        "The Basics · Routing design task alternative: so sánh với Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm.",
        "The Basics · Routing design task revisit: theo dõi Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller."
      ],
      "rootCause": "The Basics · Routing design diagnosis: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn. Failure pressure: Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định.",
      "decision": "Decision rule: Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm. Counter-signal cần cân nhắc: Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định.",
      "solution": [
        "Giữ invariant match → bind → middleware → action khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
        "Không che mất evidence vận hành: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller."
      ],
      "verification": [
        "The Basics · Routing design verification contract: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
        "The Basics · Routing design verification integration: Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller.",
        "The Basics · Routing design verification regression: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng."
      ],
      "tradeoffs": [
        "Simplicity: Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm.",
        "Indirection/coupling: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
        "Failure/maintenance cost: Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định."
      ],
      "interview": "The Basics · Routing design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller.",
    "Ownership — Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
    "Failure — Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng.",
    "Evidence — Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller.",
    "Usage decision — Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm.",
    "Memory cue — match → bind → middleware → action"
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
    "mechanism": "Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller.",
    "boundary": "Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
    "diagnostic": "Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller.",
    "misconception": "Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng.",
    "memory": "match → bind → middleware → action"
  },
  "advancedStudy": {
    "mechanismChain": "Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller.",
    "runtimeTrace": "Router ánh xạ HTTP method + URI thành route action, sau đó áp dụng group attributes, middleware, binding và dispatch controller/closure. Named route và route model binding giúp tách URL generation khỏi hard-coded path. Runtime lens: match → bind → middleware → action",
    "ownership": "Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
    "diagnosticPlaybook": "Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller.",
    "misconception": "Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng.",
    "apiBoundary": "Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm. Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
    "failureContract": "Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định. Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng.",
    "productionQA": [
      {
        "question": "The Basics · Routing [subdomain, greedy, site, cached, bind, accessing, implicit] — Incident Routing: evidence đầu tiên cho Boundary là gì?",
        "answer": "Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller. Failure contract: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng."
      },
      {
        "question": "The Basics · Routing [limiting, coded, fallback, router, cors, parameter, prefix]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Router ánh xạ HTTP method + URI thành route action, sau đó áp dụng group attributes, middleware, binding và dispatch controller/closure. Named route và route model binding giúp tách URL generation khỏi hard-coded path. Owner/boundary: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn. Evidence: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller."
      },
      {
        "question": "The Basics · Routing [spoofing, site, cached, catch, hard, implicit, basic]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng. Boundary cần assert: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn."
      },
      {
        "question": "The Basics · Routing [greedy, fallback, router, group, khop, prefix, hoat]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm. Reconsider khi: Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "The Basics · Routing [group, hard, list, accessing, basic, greedy, site] — Cơ chế runtime của Routing xử lý Lifecycle ra sao?",
      "expectedAnswer": "Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller. Memory cue: match → bind → middleware → action",
      "seniorSignal": "The Basics · Routing · senior 1: Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller.",
      "followUp": "The Basics · Routing · follow-up 1: nếu “Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Routing [bind, khop, controllers, parameter, hoat, coded, fallback] — Boundary của Routing giữ Runtime ở đâu?",
      "expectedAnswer": "Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
      "seniorSignal": "The Basics · Routing · senior 2: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
      "followUp": "The Basics · Routing · follow-up 2: nếu “Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Routing [cors, list, accessing, implicit, loai, site, cached] — Debug Routing: với Boundary, kiểm state hay config trước?",
      "expectedAnswer": "Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller.",
      "seniorSignal": "The Basics · Routing · senior 3: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller.",
      "followUp": "The Basics · Routing · follow-up 3: nếu “Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Routing [hard, controllers, parameter, prefix, subdomain, fallback, router] — Routing: failure boundary nào cần regression test?",
      "expectedAnswer": "Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng. Mechanism liên quan: Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller.",
      "seniorSignal": "The Basics · Routing · senior 4: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng.",
      "followUp": "The Basics · Routing · follow-up 4: nếu “Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Routing [khop, accessing, implicit, basic, limiting, cached, catch] — The Basics · Routing: sample “Named route + implicit model binding” dùng Route::get, $user, view; boundary Invariant ở đâu?",
      "expectedAnswer": "The Basics · Routing — Named route + implicit model binding. Route::get, $user, view. Mechanism: match → bind → middleware → action",
      "seniorSignal": "The Basics · Routing · senior 5: The Basics · Routing — Named route + implicit model binding. Route::get, $user, view. Mechanism: match → bind → middleware → action",
      "followUp": "The Basics · Routing · follow-up 5: nếu “Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Routing [list, parameter, prefix, hoat, spoofing, router, group] — The Basics · Routing: state nào đổi quanh Runtime?",
      "expectedAnswer": "Router ánh xạ HTTP method + URI thành route action, sau đó áp dụng group attributes, middleware, binding và dispatch controller/closure. Named route và route model binding giúp tách URL generation khỏi hard-coded path. Owner: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
      "seniorSignal": "The Basics · Routing · senior 6: Router ánh xạ HTTP method + URI thành route action, sau đó áp dụng group attributes, middleware, binding và dispatch controller/closure. Named route và route model binding giúp tách URL generation khỏi hard-coded path.",
      "followUp": "The Basics · Routing · follow-up 6: nếu “match → bind → middleware → action” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Routing [controllers, implicit, basic, loai, greedy, catch, bind] — The Basics · Routing: direct API cho contract hay abstraction cho Lifecycle?",
      "expectedAnswer": "Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm. Cost/failure: Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định.",
      "seniorSignal": "The Basics · Routing · senior 7: Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm.",
      "followUp": "The Basics · Routing · follow-up 7: nếu “Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Routing [accessing, prefix, hoat, subdomain, coded, group, cors] — The Basics · Routing: hypothesis cho incident Side Effect là gì?",
      "expectedAnswer": "Failure: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng. Evidence: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller.",
      "seniorSignal": "The Basics · Routing · senior 8: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller.",
      "followUp": "The Basics · Routing · follow-up 8: nếu “Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Routing [parameter, basic, loai, limiting, site, bind, hard] — The Basics · Routing: Boundary đổi trong The Basics · Routing, invariant lifecycle nào phải giữ?",
      "expectedAnswer": "Invariant: match → bind → middleware → action Boundary: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
      "seniorSignal": "The Basics · Routing · senior 9: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn.",
      "followUp": "The Basics · Routing · follow-up 9: nếu “Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Routing [implicit, hoat, subdomain, spoofing, fallback, cors, khop] — Giải thích The Basics · Routing trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller. Failure: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng. Evidence: Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller.",
      "seniorSignal": "The Basics · Routing · senior 10: match → bind → middleware → action",
      "followUp": "The Basics · Routing · follow-up 10: nếu “Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "The Basics · Routing [prefix, loai, limiting, greedy, cached, hard, list]: cơ chế cốt lõi là gì?",
        "answer": "Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller."
      },
      {
        "question": "The Basics · Routing [basic, subdomain, spoofing, coded, router, khop, controllers]: owner quan trọng nhất là ai?",
        "answer": "Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn."
      },
      {
        "question": "The Basics · Routing [hoat, limiting, greedy, site, catch, list, accessing]: failure nào cần nhớ?",
        "answer": "Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng."
      }
    ],
    "explain": [
      {
        "question": "The Basics · Routing [loai, spoofing, coded, fallback, group, controllers, parameter]: trace runtime theo mental model nào?",
        "answer": "Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller. Memory cue: match → bind → middleware → action"
      },
      {
        "question": "The Basics · Routing [subdomain, greedy, site, cached, bind, accessing, implicit]: vì sao ownership đặt như vậy?",
        "answer": "Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn."
      },
      {
        "question": "The Basics · Routing [limiting, coded, fallback, router, cors, parameter, prefix]: vì sao debug bắt đầu từ evidence?",
        "answer": "Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller."
      }
    ],
    "apply": [
      {
        "question": "The Basics · Routing [spoofing, site, cached, catch, hard, implicit, basic]: bước điều tra incident đầu tiên?",
        "answer": "Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller. Failure cần xác nhận: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng."
      },
      {
        "question": "The Basics · Routing [greedy, fallback, router, group, khop, prefix, hoat]: pressure nào biện minh abstraction?",
        "answer": "Dùng route groups cho shared middleware/prefix/name; model binding cho resource identity; constraints để loại input không hợp lệ sớm. Reconsider khi: Route order/catch-all che route cụ thể; closure routes cản route:cache; binding query ngoài ý muốn; tên route thiếu ổn định."
      },
      {
        "question": "The Basics · Routing [coded, cached, catch, bind, list, basic, loai]: regression test sau fix khóa gì?",
        "answer": "Boundary: Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn. Failure: Route order, fallback, cached routes hoặc greedy parameter có thể làm request vào nhầm route dù controller đúng."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "The Basics · Routing [site, router, group, cors, controllers, hoat, subdomain]: causal mechanism cần nhớ?",
      "answer": "Router so khớp HTTP method/domain/URI, gắn route attributes rồi dispatch qua route middleware tới closure/controller. Memory cue: match → bind → middleware → action"
    },
    {
      "question": "The Basics · Routing [fallback, catch, bind, hard, accessing, loai, limiting]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Dùng route:list, kiểm tra method/domain/prefix/name/middleware và binding parameters trước khi debug controller."
    },
    {
      "question": "The Basics · Routing [cached, group, cors, khop, parameter, subdomain, spoofing]: boundary nào tách framework và application?",
      "answer": "Route nên mô tả transport boundary và mapping endpoint, không gánh business orchestration lớn."
    }
  ],
  "interviewQuestions": [
    "Routing: mechanism nào quyết định behavior này?",
    "Routing: owner nào giữ state hoặc decision?",
    "Routing: failure nào cần tái hiện trước?",
    "Routing: trace nào bắt đầu tại API seam?",
    "Routing: evidence nào bác bỏ hypothesis đầu tiên?",
    "Routing: application code có thể xuyên boundary ở đâu?",
    "Routing: regression nào khóa failure quan trọng nhất?",
    "Routing: khi nào direct framework use tốt hơn abstraction?",
    "Routing: production signal nào khiến bạn đổi decision?",
    "Routing: dạy concept này bằng một memory cue?"
  ]
};
