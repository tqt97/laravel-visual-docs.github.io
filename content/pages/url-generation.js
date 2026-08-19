window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["url-generation"]={
  "title": "URL Generation",
  "kind": "The Basics",
  "level": "Official Laravel 13",
  "summary": "URL generator dùng route collection và named routes để tạo URL; signed URLs gắn signature/HMAC để phát hiện tham số bị sửa.",
  "officialOutline": [
    "Introduction",
    "Generating URLs",
    "Accessing Current URL",
    "URLs for Named Routes",
    "Signed URLs",
    "URLs for Controller Actions",
    "Default Values"
  ],
  "visuals": [
    {
      "title": "URL Generation — runtime mechanism",
      "nodes": [
        [
          "HTTP input",
          "Introduction"
        ],
        [
          "Route / boundary",
          "Generating URLs"
        ],
        [
          "Framework step",
          "Accessing Current URL"
        ],
        [
          "Application handoff",
          "URLs for Named Routes"
        ],
        [
          "Response shaping",
          "URLs for Controller Actions"
        ],
        [
          "Client result",
          "Default Values"
        ]
      ]
    },
    {
      "title": "URL Generation — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "Generating URLs"
        ],
        [
          "Concept 03",
          "Accessing Current URL"
        ],
        [
          "Concept 04",
          "URLs for Named Routes"
        ],
        [
          "Concept 05",
          "Signed URLs"
        ],
        [
          "Concept 06",
          "URLs for Controller Actions"
        ],
        [
          "Concept 07",
          "Default Values"
        ]
      ]
    },
    {
      "title": "URL Generation — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "Accessing Current URL"
        ],
        [
          "Runtime state",
          "URL Generation"
        ],
        [
          "Advanced behavior",
          "Signed URLs"
        ],
        [
          "Failure boundary",
          "Default Values"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "URL Generation — runtime mechanism",
    "nodes": [
      [
        "HTTP input",
        "Introduction"
      ],
      [
        "Route / boundary",
        "Generating URLs"
      ],
      [
        "Framework step",
        "Accessing Current URL"
      ],
      [
        "Application handoff",
        "URLs for Named Routes"
      ],
      [
        "Response shaping",
        "URLs for Controller Actions"
      ],
      [
        "Client result",
        "Default Values"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "URL Generation: URL generator dùng route collection và named routes để tạo URL; signed URLs gắn signature/HMAC để phát hiện tham số bị sửa. Memory: Mental model: route name + params → route collection → URL generator → URL/signature."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "URL Generation mechanism: UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data; runtime: URL generator dùng route collection và named routes để tạo URL; signed URLs gắn signature/HMAC để phát hiện tham số bị sửa. Runtime checkpoints:…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "URL Generation ownership: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại; seam: URL từ named route: route → URL → temporarySignedRoute → addMinutes. URL generation là routing boundary, không nên hard-code host/path khi route…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "URL Generation diagnostic: Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret; failure: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "URL Generation / URL từ named route: URL từ named route: route → URL → temporarySignedRoute → addMinutes. URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "URL Generation misconception: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address; cost: Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "URL Generation interview: Giải thích route() resolve named route và signed URL bảo vệ integrity chứ không mã hóa; evidence: Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "URL Generation root cause: URL Generation: UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data. Root failure: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address. Decision: URL Generation: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại. Integration decision: URL từ named route: route → URL → temporarySignedRoute → addMinutes."
    ]
  ],
  "codeSamples": [
    {
      "title": "URL từ named route",
      "language": "php",
      "code": "$url = route('orders.show', ['order' => $order]); $signed = URL::temporarySignedRoute( 'invite.accept', now()->addMinutes(30), ['invite' => $invite->id] );",
      "explanation": "The Basics · URL Generation — URL từ named route. $url, route, $order. Mechanism: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/urls"
  ],
  "learningGoals": [
    "URL Generation: diễn giải mental model “URL generator dùng route collection và named routes để tạo URL; signed URLs gắn signature/HMAC để phát hiện tham số bị sửa.”.",
    "URL Generation: trace Introduction → URLs for Named Routes → Default Values; đánh dấu state/ownership handoff.",
    "URL Generation: debug bằng “Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret.”.",
    "URL Generation: phản biện “Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address.”."
  ],
  "checkpoints": [
    "URL Generation: UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data.",
    "URL Generation: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
    "URL Generation: Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret.",
    "URL Generation: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address."
  ],
  "readingPath": "Bắt đầu từ mental model của URL Generation; đi qua Introduction → URLs for Named Routes → Default Values; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong The Basics · URL Generation: UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data; handoff kế tiếp là “Generating URLs”.",
      "checkpoint": "The Basics · URL Generation [canonicalized, generator, defaults, address, actions, tham, parameter] / “Introduction”: evidence thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/urls#introduction",
      "checkpointAnswer": "UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data. Liên hệ với toàn bài: route identity + params + context → URL"
    },
    {
      "title": "Generating URLs",
      "body": "The Basics · URL Generation / “Generating URLs”: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại; tiếp tục ở “Accessing Current URL” để xem responsibility đổi ra sao.",
      "checkpoint": "The Basics · URL Generation [canonical, defaults, address, hmac, params, parameter, hardcode] / “Generating URLs”: evidence nào kiểm chứng Lifecycle?",
      "source": "https://laravel.com/docs/13.x/urls#generating-urls",
      "checkpointAnswer": "Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret. Riêng mục này, đối chiếu thêm: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại."
    },
    {
      "title": "Accessing Current URL",
      "body": "Heading “Accessing Current URL” của The Basics · URL Generation: Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret; mục sau là “URLs for Named Routes”.",
      "checkpoint": "The Basics · URL Generation [absolute, address, hmac, actions, secret, hardcode, locale] / “Accessing Current URL”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/urls#accessing-current-url",
      "checkpointAnswer": "URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại. Mental model áp dụng tại “Accessing Current URL”: Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret."
    },
    {
      "title": "URLs for Named Routes",
      "body": "The Basics · URL Generation — URLs for Named Routes: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address; boundary tiếp theo nằm tại “Signed URLs”.",
      "checkpoint": "The Basics · URL Generation [relative, hmac, actions, params, tham, locale, urlgenerator] / “URLs for Named Routes”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/urls#urls-for-named-routes",
      "checkpointAnswer": "Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address. Vì vậy ở “URLs for Named Routes”, cần kiểm tra: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address."
    },
    {
      "title": "Signed URLs",
      "body": "“Signed URLs” trong The Basics · URL Generation: Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát; handoff kế tiếp là “URLs for Controller Actions”.",
      "checkpoint": "The Basics · URL Generation [absolute, address, hmac, actions, secret, hardcode, locale] / “Signed URLs”: Lifecycle thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/urls#signed-urls",
      "checkpointAnswer": "Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát. Liên hệ với toàn bài: route identity + params + context → URL"
    },
    {
      "title": "URLs for Controller Actions",
      "body": "The Basics · URL Generation / “URLs for Controller Actions”: Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config; tiếp tục ở “Default Values” để xem responsibility đổi ra sao.",
      "checkpoint": "The Basics · URL Generation [relative, hmac, actions, params, tham, locale, urlgenerator] / “URLs for Controller Actions”: evidence nào kiểm chứng Side Effect?",
      "source": "https://laravel.com/docs/13.x/urls#urls-for-controller-actions",
      "checkpointAnswer": "Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret. Riêng mục này, đối chiếu thêm: Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config."
    },
    {
      "title": "Default Values",
      "body": "Heading “Default Values” của The Basics · URL Generation: route identity + params + context → URL; dùng route identity + params + context → URL để tự kiểm. Evidence cho The Basics · URL Generation / Default Values: Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret.",
      "checkpoint": "The Basics · URL Generation [names, actions, params, secret, parameter, urlgenerator, generator] / “Default Values”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/urls#default-values",
      "checkpointAnswer": "URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại. Mental model áp dụng tại “Default Values”: route identity + params + context → URL"
    }
  ],
  "mastery": {
    "mechanism": "URL generator dựa trên routes, app URL/request context và route parameters để tạo absolute/relative/signed URLs.",
    "usage": "Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát.",
    "pitfalls": "Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config.",
    "interview": "Giải thích route() resolve named route và signed URL bảo vệ integrity chứ không mã hóa.",
    "memory": "route name + params → route collection → URL generator → URL/signature"
  },
  "memoryAnchors": [
    "Mental model: route name + params → route collection → URL generator → URL/signature",
    "Dùng đúng: Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát.",
    "Cảnh báo: Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config.",
    "URL Generation: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "The Basics · URL Generation · incident investigation",
      "scenario": "Incident The Basics · URL Generation: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address.",
      "symptoms": [
        "The Basics · URL Generation: symptom cần đối chiếu với owner — URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
        "The Basics · URL Generation: runtime evidence — UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data.",
        "The Basics · URL Generation: failure hypothesis — Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address."
      ],
      "evidence": [
        "The Basics · URL Generation: evidence ưu tiên — Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret.",
        "The Basics · URL Generation: expected invariant — route identity + params + context → URL",
        "The Basics · URL Generation: usage contract liên quan — Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát."
      ],
      "tasks": [
        "The Basics · URL Generation task owner: đối chiếu URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
        "The Basics · URL Generation task timeline: trace UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data.",
        "The Basics · URL Generation task reproduction: tái hiện Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address.",
        "The Basics · URL Generation task regression: khóa evidence Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret."
      ],
      "rootCause": "The Basics · URL Generation root-cause hypothesis: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address. Evidence: Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret.",
      "decision": "Correction nên phục hồi boundary của The Basics · URL Generation: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
      "solution": [
        "Sửa đúng owner theo boundary: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
        "Giữ runtime contract được mô tả bởi: UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data.",
        "Thêm observability/regression dựa trên: Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret."
      ],
      "verification": [
        "The Basics · URL Generation verification trước sửa: chứng minh Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address.",
        "The Basics · URL Generation verification boundary: assert URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
        "The Basics · URL Generation verification sau sửa: quan sát Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret."
      ],
      "tradeoffs": [
        "Correctness: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address.",
        "Boundary: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
        "Operational visibility: Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret."
      ],
      "interview": "The Basics · URL Generation incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "The Basics · URL Generation · design review",
      "scenario": "Design pressure The Basics · URL Generation: Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát. Counter-signal: Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config.",
      "symptoms": [
        "The Basics · URL Generation: change pressure chạm vào usage contract — Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát.",
        "The Basics · URL Generation: complexity warning — Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config.",
        "The Basics · URL Generation: invariant cần bảo toàn — route identity + params + context → URL"
      ],
      "evidence": [
        "The Basics · URL Generation: cơ chế hiện tại — UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data.",
        "The Basics · URL Generation: ownership hiện tại — URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
        "The Basics · URL Generation: design evidence — Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret."
      ],
      "tasks": [
        "The Basics · URL Generation design task volatility: kiểm tra Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config.",
        "The Basics · URL Generation design task direction: giữ URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
        "The Basics · URL Generation design task alternative: so sánh với Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát.",
        "The Basics · URL Generation design task revisit: theo dõi Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret."
      ],
      "rootCause": "The Basics · URL Generation design diagnosis: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại. Failure pressure: Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config.",
      "decision": "Decision rule: Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát. Counter-signal cần cân nhắc: Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config.",
      "solution": [
        "Giữ invariant route identity + params + context → URL khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
        "Không che mất evidence vận hành: Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret."
      ],
      "verification": [
        "The Basics · URL Generation design verification contract: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
        "The Basics · URL Generation design verification integration: UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data.",
        "The Basics · URL Generation design verification regression: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address."
      ],
      "tradeoffs": [
        "Simplicity: Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát.",
        "Indirection/coupling: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
        "Failure/maintenance cost: Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config."
      ],
      "interview": "The Basics · URL Generation design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data.",
    "Ownership — URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
    "Failure — Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address.",
    "Evidence — Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret.",
    "Usage decision — Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát.",
    "Memory cue — route identity + params + context → URL"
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
    "mechanism": "UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data.",
    "boundary": "URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
    "diagnostic": "Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret.",
    "misconception": "Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address.",
    "memory": "route identity + params + context → URL"
  },
  "advancedStudy": {
    "mechanismChain": "UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data.",
    "runtimeTrace": "URL generator dùng route collection và named routes để tạo URL; signed URLs gắn signature/HMAC để phát hiện tham số bị sửa. Runtime lens: route identity + params + context → URL",
    "ownership": "URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
    "diagnosticPlaybook": "Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret.",
    "misconception": "Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address.",
    "apiBoundary": "Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát. URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
    "failureContract": "Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config. Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address.",
    "productionQA": [
      {
        "question": "The Basics · URL Generation [canonicalized, generator, defaults, address, actions, tham, parameter] — Incident URL Generation: evidence đầu tiên cho Boundary là gì?",
        "answer": "Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret. Failure contract: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address."
      },
      {
        "question": "The Basics · URL Generation [urlgenerator, absolute, relative, names, default, accessing, signature]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "URL generator dùng route collection và named routes để tạo URL; signed URLs gắn signature/HMAC để phát hiện tham số bị sửa. Owner/boundary: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại. Evidence: Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret."
      },
      {
        "question": "The Basics · URL Generation [canonical, defaults, address, hmac, params, parameter, hardcode]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address. Boundary cần assert: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại."
      },
      {
        "question": "The Basics · URL Generation [generator, relative, names, integrity, scheme, signature, expiry]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát. Reconsider khi: Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "The Basics · URL Generation [integrity, params, secret, tham, hardcode, generator, defaults] — Cơ chế runtime của URL Generation xử lý Lifecycle ra sao?",
      "expectedAnswer": "UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data. Memory cue: route identity + params + context → URL",
      "seniorSignal": "The Basics · URL Generation · senior 1: UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data.",
      "followUp": "The Basics · URL Generation · follow-up 1: nếu “Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · URL Generation [actions, scheme, hard, accessing, expiry, absolute, relative] — Boundary của URL Generation giữ Runtime ở đâu?",
      "expectedAnswer": "URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
      "seniorSignal": "The Basics · URL Generation · senior 2: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
      "followUp": "The Basics · URL Generation · follow-up 2: nếu “Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · URL Generation [default, secret, tham, parameter, locale, defaults, address] — Debug URL Generation: với Boundary, kiểm state hay config trước?",
      "expectedAnswer": "Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret.",
      "seniorSignal": "The Basics · URL Generation · senior 3: Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret.",
      "followUp": "The Basics · URL Generation · follow-up 3: nếu “URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · URL Generation [params, hard, accessing, signature, canonicalized, relative, names] — URL Generation: failure boundary nào cần regression test?",
      "expectedAnswer": "Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address. Mechanism liên quan: UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data.",
      "seniorSignal": "The Basics · URL Generation · senior 4: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address.",
      "followUp": "The Basics · URL Generation · follow-up 4: nếu “UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · URL Generation [scheme, tham, parameter, hardcode, urlgenerator, address, hmac] — The Basics · URL Generation: sample “URL từ named route” dùng $url, route, $order; boundary Invariant ở đâu?",
      "expectedAnswer": "The Basics · URL Generation — URL từ named route. $url, route, $order. Mechanism: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address.",
      "seniorSignal": "The Basics · URL Generation · senior 5: The Basics · URL Generation — URL từ named route. $url, route, $order. Mechanism: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address.",
      "followUp": "The Basics · URL Generation · follow-up 5: nếu “Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · URL Generation [secret, accessing, signature, expiry, canonical, names, integrity] — The Basics · URL Generation: state nào đổi quanh Runtime?",
      "expectedAnswer": "URL generator dùng route collection và named routes để tạo URL; signed URLs gắn signature/HMAC để phát hiện tham số bị sửa. Owner: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
      "seniorSignal": "The Basics · URL Generation · senior 6: URL generator dùng route collection và named routes để tạo URL; signed URLs gắn signature/HMAC để phát hiện tham số bị sửa.",
      "followUp": "The Basics · URL Generation · follow-up 6: nếu “route identity + params + context → URL” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · URL Generation [hard, parameter, hardcode, locale, generator, hmac, actions] — The Basics · URL Generation: direct API cho contract hay abstraction cho Lifecycle?",
      "expectedAnswer": "Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát. Cost/failure: Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config.",
      "seniorSignal": "The Basics · URL Generation · senior 7: Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát.",
      "followUp": "The Basics · URL Generation · follow-up 7: nếu “Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · URL Generation [tham, signature, expiry, canonicalized, absolute, integrity, default] — The Basics · URL Generation: hypothesis cho incident Side Effect là gì?",
      "expectedAnswer": "Failure: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address. Evidence: Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret.",
      "seniorSignal": "The Basics · URL Generation · senior 8: Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret.",
      "followUp": "The Basics · URL Generation · follow-up 8: nếu “URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · URL Generation [accessing, hardcode, locale, urlgenerator, defaults, actions, params] — The Basics · URL Generation: Boundary đổi trong The Basics · URL Generation, invariant lifecycle nào phải giữ?",
      "expectedAnswer": "Invariant: route identity + params + context → URL Boundary: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
      "seniorSignal": "The Basics · URL Generation · senior 9: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại.",
      "followUp": "The Basics · URL Generation · follow-up 9: nếu “Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · URL Generation [parameter, expiry, canonicalized, canonical, relative, default, scheme] — Giải thích The Basics · URL Generation trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data. Failure: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address. Evidence: Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret.",
      "seniorSignal": "The Basics · URL Generation · senior 10: route identity + params + context → URL",
      "followUp": "The Basics · URL Generation · follow-up 10: nếu “Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "The Basics · URL Generation [signature, locale, urlgenerator, generator, address, params, secret]: cơ chế cốt lõi là gì?",
        "answer": "UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data."
      },
      {
        "question": "The Basics · URL Generation [hardcode, canonicalized, canonical, absolute, names, scheme, hard]: owner quan trọng nhất là ai?",
        "answer": "URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại."
      },
      {
        "question": "The Basics · URL Generation [expiry, urlgenerator, generator, defaults, hmac, secret, tham]: failure nào cần nhớ?",
        "answer": "Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address."
      }
    ],
    "explain": [
      {
        "question": "The Basics · URL Generation [locale, canonical, absolute, relative, integrity, hard, accessing]: trace runtime theo mental model nào?",
        "answer": "UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data. Memory cue: route identity + params + context → URL"
      },
      {
        "question": "The Basics · URL Generation [canonicalized, generator, defaults, address, actions, tham, parameter]: vì sao ownership đặt như vậy?",
        "answer": "URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại."
      },
      {
        "question": "The Basics · URL Generation [urlgenerator, absolute, relative, names, default, accessing, signature]: vì sao debug bắt đầu từ evidence?",
        "answer": "Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret."
      }
    ],
    "apply": [
      {
        "question": "The Basics · URL Generation [canonical, defaults, address, hmac, params, parameter, hardcode]: bước điều tra incident đầu tiên?",
        "answer": "Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret. Failure cần xác nhận: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address."
      },
      {
        "question": "The Basics · URL Generation [generator, relative, names, integrity, scheme, signature, expiry]: pressure nào biện minh abstraction?",
        "answer": "Ưu tiên named routes; signed URLs cho integrity/expiry; defaults cho locale/context có kiểm soát. Reconsider khi: Hardcode URL; signed URL bị sửa query; host/scheme sai sau proxy config."
      },
      {
        "question": "The Basics · URL Generation [absolute, address, hmac, actions, secret, hardcode, locale]: regression test sau fix khóa gì?",
        "answer": "Boundary: URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại. Failure: Route URL và storage/public URL có ownership khác nhau; đừng dùng một helper cho mọi loại address."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "The Basics · URL Generation [defaults, names, integrity, default, hard, expiry, canonicalized]: causal mechanism cần nhớ?",
      "answer": "UrlGenerator dùng route names/parameters/request context để dựng absolute/relative URLs; signed URLs thêm HMAC over canonicalized URL data. Memory cue: route identity + params + context → URL"
    },
    {
      "question": "The Basics · URL Generation [relative, hmac, actions, params, tham, locale, urlgenerator]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Với signed URL fail, so sánh scheme/host/proxy headers, parameter encoding, expiry và canonical URL trước khi đổi secret."
    },
    {
      "question": "The Basics · URL Generation [address, integrity, default, scheme, accessing, canonicalized, canonical]: boundary nào tách framework và application?",
      "answer": "URL generation là routing boundary, không nên hard-code host/path khi route identity đã tồn tại."
    }
  ],
  "interviewQuestions": [
    "URL Generation: mechanism nào quyết định behavior này?",
    "URL Generation: owner nào giữ state hoặc decision?",
    "URL Generation: failure nào cần tái hiện trước?",
    "URL Generation: trace nào bắt đầu tại API seam?",
    "URL Generation: evidence nào bác bỏ hypothesis đầu tiên?",
    "URL Generation: application code có thể xuyên boundary ở đâu?",
    "URL Generation: regression nào khóa failure quan trọng nhất?",
    "URL Generation: khi nào direct framework use tốt hơn abstraction?",
    "URL Generation: production signal nào khiến bạn đổi decision?",
    "URL Generation: dạy concept này bằng một memory cue?"
  ]
};
