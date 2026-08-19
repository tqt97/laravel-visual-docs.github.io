window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["authentication"]={
  "title": "Authentication",
  "kind": "Security",
  "level": "Official Laravel 13",
  "summary": "Authentication xác định “ai đang request” qua guard; guard dùng provider để lấy user. Session guard và token guard có lifecycle khác nhau.",
  "officialOutline": [
    "Introduction",
    "Starter Kits",
    "Database Considerations",
    "Ecosystem Overview",
    "Authentication Quickstart",
    "Authenticated User",
    "Protecting Routes",
    "Login Throttling",
    "Manual Authentication",
    "Remember Me",
    "Other Auth Methods",
    "HTTP Basic Auth",
    "Logging Out",
    "Authentication Events",
    "Custom Guards / Providers"
  ],
  "visuals": [
    {
      "title": "Authentication — runtime mechanism",
      "nodes": [
        [
          "Untrusted request",
          "Introduction"
        ],
        [
          "Identity / token",
          "Starter Kits"
        ],
        [
          "Security mechanism",
          "Database Considerations"
        ],
        [
          "Policy / verification",
          "Login Throttling"
        ],
        [
          "State change",
          "Authentication Events"
        ],
        [
          "Allowed / denied",
          "Custom Guards / Providers"
        ]
      ]
    },
    {
      "title": "Authentication — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "Database Considerations"
        ],
        [
          "Concept 03",
          "Authenticated User"
        ],
        [
          "Concept 04",
          "Login Throttling"
        ],
        [
          "Concept 05",
          "Remember Me"
        ],
        [
          "Concept 06",
          "Logging Out"
        ],
        [
          "Concept 07",
          "Custom Guards / Providers"
        ]
      ]
    },
    {
      "title": "Authentication — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "Authenticated User"
        ],
        [
          "Runtime state",
          "Authentication"
        ],
        [
          "Advanced behavior",
          "Other Auth Methods"
        ],
        [
          "Failure boundary",
          "Custom Guards / Providers"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Authentication — runtime mechanism",
    "nodes": [
      [
        "Untrusted request",
        "Introduction"
      ],
      [
        "Identity / token",
        "Starter Kits"
      ],
      [
        "Security mechanism",
        "Database Considerations"
      ],
      [
        "Policy / verification",
        "Login Throttling"
      ],
      [
        "State change",
        "Authentication Events"
      ],
      [
        "Allowed / denied",
        "Custom Guards / Providers"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Authentication: Authentication xác định “ai đang request” qua guard; guard dùng provider để lấy user. Session guard và token guard có lifecycle khác nhau. Memory: Mental model: request → guard → credentials/session/token → provider → user."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Authentication mechanism: Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state; runtime: Authentication xác định “ai đang request” qua guard; guard dùng provider để lấy user. Session guard và token guard có lifecycle khác nhau. Runtime…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Authentication ownership: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”; seam: Manual authentication + session regeneration: Auth → attempt → session → regenerate → redirect → intended. Authentication trả lời “actor là ai”;…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Authentication diagnostic: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context; failure: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Authentication / Manual authentication + session regeneration: Manual authentication + session regeneration: Auth → attempt → session → regenerate → redirect → intended. Authentication trả lời “actor là ai”; authorization trả lời “actor được làm…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Authentication misconception: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai; cost: Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Authentication interview: Giải thích guard vs provider và request authenticated user được khôi phục thế nào; evidence: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Authentication root cause: Authentication: Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state. Root failure: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai. Decision: Authentication: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”. Integration decision: Manual authentication + session regeneration: Auth → attempt → session → regenerate → redirect → intended."
    ]
  ],
  "codeSamples": [
    {
      "title": "Manual authentication + session regeneration",
      "language": "php",
      "code": "if (Auth::attempt($credentials, remember: true)) { $request->session()->regenerate(); return redirect()->intended('/dashboard'); }",
      "explanation": "Security · Authentication — Manual authentication + session regeneration. Auth::attempt, $credentials, $request. Mechanism: credential/session → guard → provider → user"
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/authentication"
  ],
  "learningGoals": [
    "Authentication: diễn giải mental model “Authentication xác định “ai đang request” qua guard; guard dùng provider để lấy user.”.",
    "Authentication: trace Introduction → Login Throttling → Custom Guards / Providers; đánh dấu state/ownership handoff.",
    "Authentication: debug bằng “Debug active guard, session/token source, provider retrieval, password/token validation và middleware context.”.",
    "Authentication: phản biện “auth()->user() null có thể do guard/context sai chứ không chỉ credential sai.”."
  ],
  "checkpoints": [
    "Authentication: Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state.",
    "Authentication: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
    "Authentication: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context.",
    "Authentication: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai."
  ],
  "readingPath": "Bắt đầu từ mental model của Authentication; đi qua Introduction → Login Throttling → Custom Guards / Providers; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong Security · Authentication: Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state; handoff kế tiếp là “Starter Kits”.",
      "checkpoint": "Security · Authentication [considerations, starter, kits, protecting, retrieve, cookie, actor] / “Introduction”: evidence thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/authentication#introduction",
      "checkpointAnswer": "Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state. Liên hệ với toàn bài: credential/session → guard → provider → user"
    },
    {
      "title": "Starter Kits",
      "body": "Security · Authentication / “Starter Kits”: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”; tiếp tục ở “Database Considerations” để xem responsibility đổi ra sao.",
      "checkpoint": "Security · Authentication [ecosystem, kits, protecting, confusion, quickstart, actor, guard] / “Starter Kits”: evidence nào kiểm chứng Lifecycle?",
      "source": "https://laravel.com/docs/13.x/authentication#starter-kits",
      "checkpointAnswer": "Debug active guard, session/token source, provider retrieval, password/token validation và middleware context. Riêng mục này, đối chiếu thêm: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”."
    },
    {
      "title": "Database Considerations",
      "body": "Heading “Database Considerations” của Security · Authentication: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context; mục sau là “Ecosystem Overview”.",
      "checkpoint": "Security · Authentication [guards, protecting, confusion, retrieve, retrieval, guard, other] / “Database Considerations”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/authentication#database-considerations",
      "checkpointAnswer": "Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”. Mental model áp dụng tại “Database Considerations”: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context."
    },
    {
      "title": "Ecosystem Overview",
      "body": "Security · Authentication — Ecosystem Overview: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai; boundary tiếp theo nằm tại “Authentication Quickstart”.",
      "checkpoint": "Security · Authentication [authenticate, confusion, retrieve, quickstart, cookie, other, regeneration] / “Ecosystem Overview”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/authentication#ecosystem-overview",
      "checkpointAnswer": "auth()->user() null có thể do guard/context sai chứ không chỉ credential sai. Vì vậy ở “Ecosystem Overview”, cần kiểm tra: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai."
    },
    {
      "title": "Authentication Quickstart",
      "body": "“Authentication Quickstart” trong Security · Authentication: Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user; handoff kế tiếp là “Authenticated User”.",
      "checkpoint": "Security · Authentication [guards, protecting, confusion, retrieve, retrieval, guard, other] / “Authentication Quickstart”: Lifecycle thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/authentication#authentication-quickstart",
      "checkpointAnswer": "Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user. Liên hệ với toàn bài: credential/session → guard → provider → user"
    },
    {
      "title": "Authenticated User",
      "body": "Security · Authentication / “Authenticated User”: Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation; tiếp tục ở “Protecting Routes” để xem responsibility đổi ra sao.",
      "checkpoint": "Security · Authentication [authenticate, confusion, retrieve, quickstart, cookie, other, regeneration] / “Authenticated User”: evidence nào kiểm chứng Side Effect?",
      "source": "https://laravel.com/docs/13.x/authentication#authenticated-user",
      "checkpointAnswer": "Debug active guard, session/token source, provider retrieval, password/token validation và middleware context. Riêng mục này, đối chiếu thêm: Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation."
    },
    {
      "title": "Protecting Routes",
      "body": "Heading “Protecting Routes” của Security · Authentication: credential/session → guard → provider → user; mục sau là “Login Throttling”. Evidence cho Security · Authentication / Protecting Routes: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context.",
      "checkpoint": "Security · Authentication [regenerate, retrieve, quickstart, retrieval, actor, regeneration, starter] / “Protecting Routes”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/authentication#protecting-routes",
      "checkpointAnswer": "Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”. Mental model áp dụng tại “Protecting Routes”: credential/session → guard → provider → user"
    },
    {
      "title": "Login Throttling",
      "body": "Security · Authentication — Login Throttling: Authentication xác định “ai đang request” qua guard; guard dùng provider để lấy user, Session guard và token guard có lifecycle khác nhau; boundary tiếp theo nằm tại “Manual Authentication”.",
      "checkpoint": "Security · Authentication [fixation, quickstart, retrieval, cookie, guard, starter, kits] / “Login Throttling”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/authentication#login-throttling",
      "checkpointAnswer": "auth()->user() null có thể do guard/context sai chứ không chỉ credential sai. Vì vậy ở “Login Throttling”, cần kiểm tra: Authentication xác định “ai đang request” qua guard; guard dùng provider để lấy user. Session guard và token guard có lifecycle khác nhau."
    },
    {
      "title": "Manual Authentication",
      "body": "“Manual Authentication” trong Security · Authentication: Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state; handoff kế tiếp là “Remember Me”.",
      "checkpoint": "Security · Authentication [regenerate, retrieve, quickstart, retrieval, actor, regeneration, starter] / “Manual Authentication”: Side Effect thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/authentication#manual-authentication",
      "checkpointAnswer": "Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state. Liên hệ với toàn bài: credential/session → guard → provider → user"
    },
    {
      "title": "Remember Me",
      "body": "Security · Authentication / “Remember Me”: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”; tiếp tục ở “Other Auth Methods” để xem responsibility đổi ra sao.",
      "checkpoint": "Security · Authentication [fixation, quickstart, retrieval, cookie, guard, starter, kits] / “Remember Me”: evidence nào kiểm chứng Regression Test?",
      "source": "https://laravel.com/docs/13.x/authentication#remember-me",
      "checkpointAnswer": "Debug active guard, session/token source, provider retrieval, password/token validation và middleware context. Riêng mục này, đối chiếu thêm: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”."
    },
    {
      "title": "Other Auth Methods",
      "body": "Heading “Other Auth Methods” của Security · Authentication: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context; mục sau là “HTTP Basic Auth”.",
      "checkpoint": "Security · Authentication [null, retrieval, cookie, actor, other, kits, protecting] / “Other Auth Methods”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/authentication#other-auth-methods",
      "checkpointAnswer": "Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”. Mental model áp dụng tại “Other Auth Methods”: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context."
    },
    {
      "title": "HTTP Basic Auth",
      "body": "Security · Authentication — HTTP Basic Auth: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai; boundary tiếp theo nằm tại “Logging Out”. Evidence cho Security · Authentication / HTTP Basic Auth: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context.",
      "checkpoint": "Security · Authentication [throttling, cookie, actor, guard, regeneration, protecting, confusion] / “HTTP Basic Auth”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/authentication#http-basic-auth",
      "checkpointAnswer": "auth()->user() null có thể do guard/context sai chứ không chỉ credential sai. Vì vậy ở “HTTP Basic Auth”, cần kiểm tra: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai."
    },
    {
      "title": "Logging Out",
      "body": "“Logging Out” trong Security · Authentication: Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user; handoff kế tiếp là “Authentication Events”.",
      "checkpoint": "Security · Authentication [null, retrieval, cookie, actor, other, kits, protecting] / “Logging Out”: Regression Test thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/authentication#logging-out",
      "checkpointAnswer": "Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user. Liên hệ với toàn bài: credential/session → guard → provider → user"
    },
    {
      "title": "Authentication Events",
      "body": "Security · Authentication / “Authentication Events”: Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation; tiếp tục ở “Custom Guards / Providers” để xem responsibility đổi ra sao.",
      "checkpoint": "Security · Authentication [throttling, cookie, actor, guard, regeneration, protecting, confusion] / “Authentication Events”: evidence nào kiểm chứng Authentication?",
      "source": "https://laravel.com/docs/13.x/authentication#authentication-events",
      "checkpointAnswer": "Debug active guard, session/token source, provider retrieval, password/token validation và middleware context. Riêng mục này, đối chiếu thêm: Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation."
    },
    {
      "title": "Custom Guards / Providers",
      "body": "Heading “Custom Guards / Providers” của Security · Authentication: credential/session → guard → provider → user; dùng credential/session → guard → provider → user để tự kiểm.",
      "checkpoint": "Security · Authentication [remember, actor, guard, other, starter, confusion, retrieve] / “Custom Guards / Providers”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/authentication#custom-guards-providers",
      "checkpointAnswer": "Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”. Mental model áp dụng tại “Custom Guards / Providers”: credential/session → guard → provider → user"
    }
  ],
  "mastery": {
    "mechanism": "Authentication tách guard (cách authenticate request) và provider (cách retrieve user); session guard lưu identity qua session/cookie.",
    "usage": "Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user.",
    "pitfalls": "Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation.",
    "interview": "Giải thích guard vs provider và request authenticated user được khôi phục thế nào.",
    "memory": "request → guard → credentials/session/token → provider → user"
  },
  "memoryAnchors": [
    "Mental model: request → guard → credentials/session/token → provider → user",
    "Dùng đúng: Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user.",
    "Cảnh báo: Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation.",
    "Authentication: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "Security · Authentication · incident investigation",
      "scenario": "Incident Security · Authentication: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai.",
      "symptoms": [
        "Security · Authentication: symptom cần đối chiếu với owner — Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
        "Security · Authentication: runtime evidence — Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state.",
        "Security · Authentication: failure hypothesis — auth()->user() null có thể do guard/context sai chứ không chỉ credential sai."
      ],
      "evidence": [
        "Security · Authentication: evidence ưu tiên — Debug active guard, session/token source, provider retrieval, password/token validation và middleware context.",
        "Security · Authentication: expected invariant — credential/session → guard → provider → user",
        "Security · Authentication: usage contract liên quan — Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user."
      ],
      "tasks": [
        "Security · Authentication task owner: đối chiếu Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
        "Security · Authentication task timeline: trace Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state.",
        "Security · Authentication task reproduction: tái hiện auth()->user() null có thể do guard/context sai chứ không chỉ credential sai.",
        "Security · Authentication task regression: khóa evidence Debug active guard, session/token source, provider retrieval, password/token validation và middleware context."
      ],
      "rootCause": "Security · Authentication root-cause hypothesis: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai. Evidence: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context.",
      "decision": "Correction nên phục hồi boundary của Security · Authentication: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
      "solution": [
        "Sửa đúng owner theo boundary: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
        "Giữ runtime contract được mô tả bởi: Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state.",
        "Thêm observability/regression dựa trên: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context."
      ],
      "verification": [
        "Security · Authentication verification trước sửa: chứng minh auth()->user() null có thể do guard/context sai chứ không chỉ credential sai.",
        "Security · Authentication verification boundary: assert Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
        "Security · Authentication verification sau sửa: quan sát Debug active guard, session/token source, provider retrieval, password/token validation và middleware context."
      ],
      "tradeoffs": [
        "Correctness: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai.",
        "Boundary: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
        "Operational visibility: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context."
      ],
      "interview": "Security · Authentication incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Security · Authentication · design review",
      "scenario": "Design pressure Security · Authentication: Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user. Counter-signal: Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation.",
      "symptoms": [
        "Security · Authentication: change pressure chạm vào usage contract — Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user.",
        "Security · Authentication: complexity warning — Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation.",
        "Security · Authentication: invariant cần bảo toàn — credential/session → guard → provider → user"
      ],
      "evidence": [
        "Security · Authentication: cơ chế hiện tại — Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state.",
        "Security · Authentication: ownership hiện tại — Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
        "Security · Authentication: design evidence — Debug active guard, session/token source, provider retrieval, password/token validation và middleware context."
      ],
      "tasks": [
        "Security · Authentication design task volatility: kiểm tra Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation.",
        "Security · Authentication design task direction: giữ Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
        "Security · Authentication design task alternative: so sánh với Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user.",
        "Security · Authentication design task revisit: theo dõi Debug active guard, session/token source, provider retrieval, password/token validation và middleware context."
      ],
      "rootCause": "Security · Authentication design diagnosis: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”. Failure pressure: Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation.",
      "decision": "Decision rule: Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user. Counter-signal cần cân nhắc: Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation.",
      "solution": [
        "Giữ invariant credential/session → guard → provider → user khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
        "Không che mất evidence vận hành: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context."
      ],
      "verification": [
        "Security · Authentication design verification contract: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
        "Security · Authentication design verification integration: Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state.",
        "Security · Authentication design verification regression: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai."
      ],
      "tradeoffs": [
        "Simplicity: Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user.",
        "Indirection/coupling: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
        "Failure/maintenance cost: Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation."
      ],
      "interview": "Security · Authentication design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state.",
    "Ownership — Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
    "Failure — auth()->user() null có thể do guard/context sai chứ không chỉ credential sai.",
    "Evidence — Debug active guard, session/token source, provider retrieval, password/token validation và middleware context.",
    "Usage decision — Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user.",
    "Memory cue — credential/session → guard → provider → user"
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
    "Trust Boundary",
    "Least Privilege",
    "Authentication",
    "Authorization",
    "Replay Attack",
    "Threat Model",
    "Credential",
    "Timing Attack"
  ],
  "deepDive": {
    "mechanism": "Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state.",
    "boundary": "Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
    "diagnostic": "Debug active guard, session/token source, provider retrieval, password/token validation và middleware context.",
    "misconception": "auth()->user() null có thể do guard/context sai chứ không chỉ credential sai.",
    "memory": "credential/session → guard → provider → user"
  },
  "advancedStudy": {
    "mechanismChain": "Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state.",
    "runtimeTrace": "Authentication xác định “ai đang request” qua guard; guard dùng provider để lấy user. Session guard và token guard có lifecycle khác nhau. Runtime lens: credential/session → guard → provider → user",
    "ownership": "Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
    "diagnosticPlaybook": "Debug active guard, session/token source, provider retrieval, password/token validation và middleware context.",
    "misconception": "auth()->user() null có thể do guard/context sai chứ không chỉ credential sai.",
    "apiBoundary": "Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user. Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
    "failureContract": "Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation. auth()->user() null có thể do guard/context sai chứ không chỉ credential sai.",
    "productionQA": [
      {
        "question": "Security · Authentication [considerations, starter, kits, protecting, retrieve, cookie, actor] — Incident Authentication: evidence đầu tiên cho Boundary là gì?",
        "answer": "Debug active guard, session/token source, provider retrieval, password/token validation và middleware context. Failure contract: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai."
      },
      {
        "question": "Security · Authentication [regeneration, guards, authenticate, regenerate, null, manual, basic]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Authentication xác định “ai đang request” qua guard; guard dùng provider để lấy user. Session guard và token guard có lifecycle khác nhau. Owner/boundary: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”. Evidence: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context."
      },
      {
        "question": "Security · Authentication [ecosystem, kits, protecting, confusion, quickstart, actor, guard]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "auth()->user() null có thể do guard/context sai chứ không chỉ credential sai. Boundary cần assert: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”."
      },
      {
        "question": "Security · Authentication [starter, authenticate, regenerate, fixation, throttling, basic, login]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user. Reconsider khi: Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "Security · Authentication [fixation, quickstart, retrieval, cookie, guard, starter, kits] — Cơ chế runtime của Authentication xử lý Lifecycle ra sao?",
      "expectedAnswer": "Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state. Memory cue: credential/session → guard → provider → user",
      "seniorSignal": "Security · Authentication · senior 1: Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state.",
      "followUp": "Security · Authentication · follow-up 1: nếu “auth()->user() null có thể do guard/context sai chứ không chỉ credential sai,” đổi, retest điều gì?"
    },
    {
      "question": "Security · Authentication [retrieve, throttling, remember, manual, login, guards, authenticate] — Boundary của Authentication giữ Runtime ở đâu?",
      "expectedAnswer": "Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
      "seniorSignal": "Security · Authentication · senior 2: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
      "followUp": "Security · Authentication · follow-up 2: nếu “Debug active guard, session/token source, provider retrieval, password/token validation và middleware context,” đổi, retest điều gì?"
    },
    {
      "question": "Security · Authentication [null, retrieval, cookie, actor, other, kits, protecting] — Debug Authentication: với Boundary, kiểm state hay config trước?",
      "expectedAnswer": "Debug active guard, session/token source, provider retrieval, password/token validation và middleware context.",
      "seniorSignal": "Security · Authentication · senior 3: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context.",
      "followUp": "Security · Authentication · follow-up 3: nếu “Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”,” đổi, retest điều gì?"
    },
    {
      "question": "Security · Authentication [quickstart, remember, manual, basic, considerations, authenticate, regenerate] — Authentication: failure boundary nào cần regression test?",
      "expectedAnswer": "auth()->user() null có thể do guard/context sai chứ không chỉ credential sai. Mechanism liên quan: Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state.",
      "seniorSignal": "Security · Authentication · senior 4: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai.",
      "followUp": "Security · Authentication · follow-up 4: nếu “Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state,” đổi, retest điều gì?"
    },
    {
      "question": "Security · Authentication [throttling, cookie, actor, guard, regeneration, protecting, confusion] — Security · Authentication: sample “Manual authentication + session regeneration” dùng Auth::attempt, $credentials, $request; boundary Invariant ở đâu?",
      "expectedAnswer": "Security · Authentication — Manual authentication + session regeneration. Auth::attempt, $credentials, $request. Mechanism: credential/session → guard → provider → user",
      "seniorSignal": "Security · Authentication · senior 5: Security · Authentication — Manual authentication + session regeneration. Auth::attempt, $credentials, $request. Mechanism: credential/session → guard → provider → user",
      "followUp": "Security · Authentication · follow-up 5: nếu “Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation,” đổi, retest điều gì?"
    },
    {
      "question": "Security · Authentication [retrieval, manual, basic, login, ecosystem, regenerate, fixation] — Security · Authentication: state nào đổi quanh Runtime?",
      "expectedAnswer": "Authentication xác định “ai đang request” qua guard; guard dùng provider để lấy user. Session guard và token guard có lifecycle khác nhau. Owner: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
      "seniorSignal": "Security · Authentication · senior 6: Authentication xác định “ai đang request” qua guard; guard dùng provider để lấy user. Session guard và token guard có lifecycle khác nhau.",
      "followUp": "Security · Authentication · follow-up 6: nếu “credential/session → guard → provider → user” đổi, retest điều gì?"
    },
    {
      "question": "Security · Authentication [remember, actor, guard, other, starter, confusion, retrieve] — Security · Authentication: direct API cho contract hay abstraction cho Lifecycle?",
      "expectedAnswer": "Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user. Cost/failure: Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation.",
      "seniorSignal": "Security · Authentication · senior 7: Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user.",
      "followUp": "Security · Authentication · follow-up 7: nếu “Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation,” đổi, retest điều gì?"
    },
    {
      "question": "Security · Authentication [cookie, basic, login, considerations, guards, fixation, null] — Security · Authentication: hypothesis cho incident Side Effect là gì?",
      "expectedAnswer": "Failure: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai. Evidence: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context.",
      "seniorSignal": "Security · Authentication · senior 8: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context.",
      "followUp": "Security · Authentication · follow-up 8: nếu “Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”,” đổi, retest điều gì?"
    },
    {
      "question": "Security · Authentication [manual, guard, other, regeneration, kits, retrieve, quickstart] — Security · Authentication: Boundary đổi trong Security · Authentication, invariant lifecycle nào phải giữ?",
      "expectedAnswer": "Invariant: credential/session → guard → provider → user Boundary: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
      "seniorSignal": "Security · Authentication · senior 9: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”.",
      "followUp": "Security · Authentication · follow-up 9: nếu “Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user,” đổi, retest điều gì?"
    },
    {
      "question": "Security · Authentication [actor, login, considerations, ecosystem, authenticate, null, throttling] — Giải thích Security · Authentication trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state. Failure: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai. Evidence: Debug active guard, session/token source, provider retrieval, password/token validation và middleware context.",
      "seniorSignal": "Security · Authentication · senior 10: credential/session → guard → provider → user",
      "followUp": "Security · Authentication · follow-up 10: nếu “Debug active guard, session/token source, provider retrieval, password/token validation và middleware context,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "Security · Authentication [basic, other, regeneration, starter, protecting, quickstart, retrieval]: cơ chế cốt lõi là gì?",
        "answer": "Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state."
      },
      {
        "question": "Security · Authentication [guard, considerations, ecosystem, guards, regenerate, throttling, remember]: owner quan trọng nhất là ai?",
        "answer": "Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”."
      },
      {
        "question": "Security · Authentication [login, regeneration, starter, kits, confusion, retrieval, cookie]: failure nào cần nhớ?",
        "answer": "auth()->user() null có thể do guard/context sai chứ không chỉ credential sai."
      }
    ],
    "explain": [
      {
        "question": "Security · Authentication [other, ecosystem, guards, authenticate, fixation, remember, manual]: trace runtime theo mental model nào?",
        "answer": "Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state. Memory cue: credential/session → guard → provider → user"
      },
      {
        "question": "Security · Authentication [considerations, starter, kits, protecting, retrieve, cookie, actor]: vì sao ownership đặt như vậy?",
        "answer": "Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”."
      },
      {
        "question": "Security · Authentication [regeneration, guards, authenticate, regenerate, null, manual, basic]: vì sao debug bắt đầu từ evidence?",
        "answer": "Debug active guard, session/token source, provider retrieval, password/token validation và middleware context."
      }
    ],
    "apply": [
      {
        "question": "Security · Authentication [ecosystem, kits, protecting, confusion, quickstart, actor, guard]: bước điều tra incident đầu tiên?",
        "answer": "Debug active guard, session/token source, provider retrieval, password/token validation và middleware context. Failure cần xác nhận: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai."
      },
      {
        "question": "Security · Authentication [starter, authenticate, regenerate, fixation, throttling, basic, login]: pressure nào biện minh abstraction?",
        "answer": "Chọn guard/provider theo client; regenerate session after login; middleware auth kiểm current user. Reconsider khi: Nhầm authentication với authorization; multi-guard confusion; remember token/session fixation."
      },
      {
        "question": "Security · Authentication [guards, protecting, confusion, retrieve, retrieval, guard, other]: regression test sau fix khóa gì?",
        "answer": "Boundary: Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”. Failure: auth()->user() null có thể do guard/context sai chứ không chỉ credential sai."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Security · Authentication [kits, regenerate, fixation, null, remember, login, considerations]: causal mechanism cần nhớ?",
      "answer": "Auth manager chọn guard; guard dùng provider/session/token strategy để resolve current user và duy trì auth state. Memory cue: credential/session → guard → provider → user"
    },
    {
      "question": "Security · Authentication [authenticate, confusion, retrieve, quickstart, cookie, other, regeneration]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Debug active guard, session/token source, provider retrieval, password/token validation và middleware context."
    },
    {
      "question": "Security · Authentication [protecting, fixation, null, throttling, manual, considerations, ecosystem]: boundary nào tách framework và application?",
      "answer": "Authentication trả lời “actor là ai”; authorization trả lời “actor được làm gì”."
    }
  ],
  "interviewQuestions": [
    "Authentication: mechanism nào quyết định behavior này?",
    "Authentication: owner nào giữ state hoặc decision?",
    "Authentication: failure nào cần tái hiện trước?",
    "Authentication: trace nào bắt đầu tại API seam?",
    "Authentication: evidence nào bác bỏ hypothesis đầu tiên?",
    "Authentication: application code có thể xuyên boundary ở đâu?",
    "Authentication: regression nào khóa failure quan trọng nhất?",
    "Authentication: khi nào direct framework use tốt hơn abstraction?",
    "Authentication: production signal nào khiến bạn đổi decision?",
    "Authentication: dạy concept này bằng một memory cue?"
  ]
};
