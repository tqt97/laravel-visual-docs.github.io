window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["asset-bundling"]={
  "title": "Asset Bundling (Vite)",
  "kind": "The Basics",
  "level": "Official Laravel 13",
  "summary": "Laravel dùng Vite cho dev server, HMR và production asset manifest. Blade directive @vite đọc manifest/dev server để tạo script/style URLs đúng môi trường.",
  "officialOutline": [
    "Introduction",
    "Installation & Setup",
    "Loading Scripts and Styles",
    "Working With Blade and Routes",
    "Asset URLs",
    "Aliases",
    "Vue / React",
    "Inertia",
    "SSR",
    "Environment Variables",
    "Disabling Vite in Tests",
    "Advanced Customization",
    "CSP Nonces",
    "SRI"
  ],
  "visuals": [
    {
      "title": "Asset Bundling (Vite) — runtime mechanism",
      "nodes": [
        [
          "HTTP input",
          "Introduction"
        ],
        [
          "Route / boundary",
          "Installation & Setup"
        ],
        [
          "Framework step",
          "Loading Scripts and Styles"
        ],
        [
          "Application handoff",
          "Inertia"
        ],
        [
          "Response shaping",
          "CSP Nonces"
        ],
        [
          "Client result",
          "SRI"
        ]
      ]
    },
    {
      "title": "Asset Bundling (Vite) — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "Loading Scripts and Styles"
        ],
        [
          "Concept 03",
          "Asset URLs"
        ],
        [
          "Concept 04",
          "Vue / React"
        ],
        [
          "Concept 05",
          "Environment Variables"
        ],
        [
          "Concept 06",
          "Advanced Customization"
        ],
        [
          "Concept 07",
          "SRI"
        ]
      ]
    },
    {
      "title": "Asset Bundling (Vite) — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "Asset URLs"
        ],
        [
          "Runtime state",
          "Asset Bundling (Vite)"
        ],
        [
          "Advanced behavior",
          "Environment Variables"
        ],
        [
          "Failure boundary",
          "SRI"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Asset Bundling (Vite) — runtime mechanism",
    "nodes": [
      [
        "HTTP input",
        "Introduction"
      ],
      [
        "Route / boundary",
        "Installation & Setup"
      ],
      [
        "Framework step",
        "Loading Scripts and Styles"
      ],
      [
        "Application handoff",
        "Inertia"
      ],
      [
        "Response shaping",
        "CSP Nonces"
      ],
      [
        "Client result",
        "SRI"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Asset Bundling (Vite): Laravel dùng Vite cho dev server, HMR và production asset manifest. Blade directive @vite đọc manifest/dev server để tạo script/style URLs đúng môi trường. Memory: Mental model: Blade @vite → dev server OR manifest → hashed asset URL → browser."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Asset Bundling (Vite) mechanism: Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp; runtime: Laravel dùng Vite cho dev server, HMR và production asset manifest. Blade directive @vite đọc manifest/dev server để tạo script/style URLs đúng môi trường.…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Asset Bundling (Vite) ownership: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output; seam: Load Vite entrypoints: vite. PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Asset Bundling (Vite) diagnostic: Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers; failure: Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Asset Bundling (Vite) / Load Vite entrypoints: Load Vite entrypoints: vite. PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Asset Bundling (Vite) misconception: Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline; cost: Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Asset Bundling (Vite) interview: Trace @vite từ template tới dev server hoặc build manifest; evidence: Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Asset Bundling (Vite) root cause: Asset Bundling (Vite): Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp. Root failure: Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline. Decision: Asset Bundling (Vite): PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output. Integration decision: Load Vite entrypoints: vite."
    ]
  ],
  "codeSamples": [
    {
      "title": "Load Vite entrypoints",
      "language": "blade",
      "code": "@vite(['resources/css/app.css', 'resources/js/app.js'])",
      "explanation": "The Basics · Asset Bundling (Vite) — Load Vite entrypoints. vite. Mechanism: Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/vite"
  ],
  "learningGoals": [
    "Asset Bundling (Vite): diễn giải mental model “Laravel dùng Vite cho dev server, HMR và production asset manifest.”.",
    "Asset Bundling (Vite): trace Introduction → Inertia → SRI; đánh dấu state/ownership handoff.",
    "Asset Bundling (Vite): debug bằng “Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers.”.",
    "Asset Bundling (Vite): phản biện “Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline.”."
  ],
  "checkpoints": [
    "Asset Bundling (Vite): Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp.",
    "Asset Bundling (Vite): PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
    "Asset Bundling (Vite): Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers.",
    "Asset Bundling (Vite): Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline."
  ],
  "readingPath": "Bắt đầu từ mental model của Asset Bundling (Vite); đi qua Introduction → Inertia → SRI; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong The Basics · Asset Bundling (Vite): Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp; handoff kế tiếp là “Installation & Setup”.",
      "checkpoint": "The Basics · Asset Bundling (Vite) [entrypoints, manifest, inertia, mixing, asset, versioned, aliases] / “Introduction”: HTTP Request thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/vite#introduction",
      "checkpointAnswer": "Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp. Liên hệ với toàn bài: source graph → Vite build → manifest → tags"
    },
    {
      "title": "Installation & Setup",
      "body": "The Basics · Asset Bundling (Vite) / “Installation & Setup”: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output; tiếp tục ở “Loading Scripts and Styles” để xem responsibility đổi ra sao.",
      "checkpoint": "The Basics · Asset Bundling (Vite) [disabling, inertia, mixing, styles, emit, aliases, hashed] / “Installation & Setup”: evidence nào kiểm chứng Validation Boundary?",
      "source": "https://laravel.com/docs/13.x/vite#installation-setup",
      "checkpointAnswer": "Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers. Riêng mục này, đối chiếu thêm: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output."
    },
    {
      "title": "Loading Scripts and Styles",
      "body": "Heading “Loading Scripts and Styles” của The Basics · Asset Bundling (Vite): Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers; mục sau là “Working With Blade and Routes”.",
      "checkpoint": "The Basics · Asset Bundling (Vite) [bundler, mixing, styles, asset, directive, hashed, base] / “Loading Scripts and Styles”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/vite#loading-scripts-and-styles",
      "checkpointAnswer": "PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output. Mental model áp dụng tại “Loading Scripts and Styles”: Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers."
    },
    {
      "title": "Working With Blade and Routes",
      "body": "The Basics · Asset Bundling (Vite) — Working With Blade and Routes: Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline; boundary tiếp theo nằm tại “Asset URLs”.",
      "checkpoint": "The Basics · Asset Bundling (Vite) [scripts, styles, asset, emit, versioned, base, artifacts] / “Working With Blade and Routes”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/vite#working-with-blade-and-routes",
      "checkpointAnswer": "Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline. Vì vậy ở “Working With Blade and Routes”, cần kiểm tra: Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline."
    },
    {
      "title": "Asset URLs",
      "body": "“Asset URLs” trong The Basics · Asset Bundling (Vite): Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset; handoff kế tiếp là “Aliases”.",
      "checkpoint": "The Basics · Asset Bundling (Vite) [bundler, mixing, styles, asset, directive, hashed, base] / “Asset URLs”: Validation Boundary thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/vite#asset-urls",
      "checkpointAnswer": "Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset. Liên hệ với toàn bài: source graph → Vite build → manifest → tags"
    },
    {
      "title": "Aliases",
      "body": "The Basics · Asset Bundling (Vite) / “Aliases”: Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite; tiếp tục ở “Vue / React” để xem responsibility đổi ra sao.",
      "checkpoint": "The Basics · Asset Bundling (Vite) [scripts, styles, asset, emit, versioned, base, artifacts] / “Aliases”: evidence nào kiểm chứng runtime?",
      "source": "https://laravel.com/docs/13.x/vite#aliases",
      "checkpointAnswer": "Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers. Riêng mục này, đối chiếu thêm: Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite."
    },
    {
      "title": "Vue / React",
      "body": "Heading “Vue / React” của The Basics · Asset Bundling (Vite): source graph → Vite build → manifest → tags; mục sau là “Inertia”. Evidence cho The Basics · Asset Bundling (Vite) / Vue / React: Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers.",
      "checkpoint": "The Basics · Asset Bundling (Vite) [nonces, asset, emit, directive, aliases, artifacts, manifest] / “Vue / React”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/vite#vue-react",
      "checkpointAnswer": "PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output. Mental model áp dụng tại “Vue / React”: source graph → Vite build → manifest → tags"
    },
    {
      "title": "Inertia",
      "body": "The Basics · Asset Bundling (Vite) — Inertia: Laravel dùng Vite cho dev server, HMR và production asset manifest, Blade directive @vite đọc manifest/dev server để tạo script/style URLs đúng môi trường; boundary tiếp theo nằm tại “SSR”.",
      "checkpoint": "The Basics · Asset Bundling (Vite) [truong, emit, directive, versioned, hashed, manifest, inertia] / “Inertia”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/vite#inertia",
      "checkpointAnswer": "Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline. Vì vậy ở “Inertia”, cần kiểm tra: Laravel dùng Vite cho dev server, HMR và production asset manifest. Blade directive @vite đọc manifest/dev server để tạo script/style URLs đúng môi trường."
    },
    {
      "title": "SSR",
      "body": "“SSR” trong The Basics · Asset Bundling (Vite): Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp; handoff kế tiếp là “Environment Variables”.",
      "checkpoint": "The Basics · Asset Bundling (Vite) [nonces, asset, emit, directive, aliases, artifacts, manifest] / “SSR”: runtime thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/vite#ssr",
      "checkpointAnswer": "Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp. Liên hệ với toàn bài: source graph → Vite build → manifest → tags"
    },
    {
      "title": "Environment Variables",
      "body": "The Basics · Asset Bundling (Vite) / “Environment Variables”: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output; tiếp tục ở “Disabling Vite in Tests” để xem responsibility đổi ra sao.",
      "checkpoint": "The Basics · Asset Bundling (Vite) [truong, emit, directive, versioned, hashed, manifest, inertia] / “Environment Variables”: evidence nào kiểm chứng evidence?",
      "source": "https://laravel.com/docs/13.x/vite#environment-variables",
      "checkpointAnswer": "Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers. Riêng mục này, đối chiếu thêm: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output."
    },
    {
      "title": "Disabling Vite in Tests",
      "body": "Heading “Disabling Vite in Tests” của The Basics · Asset Bundling (Vite): Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers; mục sau là “Advanced Customization”.",
      "checkpoint": "The Basics · Asset Bundling (Vite) [react, directive, versioned, aliases, base, inertia, mixing] / “Disabling Vite in Tests”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/vite#disabling-vite-in-tests",
      "checkpointAnswer": "PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output. Mental model áp dụng tại “Disabling Vite in Tests”: Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers."
    },
    {
      "title": "Advanced Customization",
      "body": "The Basics · Asset Bundling (Vite) — Advanced Customization: Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline; boundary tiếp theo nằm tại “CSP Nonces”.",
      "checkpoint": "The Basics · Asset Bundling (Vite) [vite, versioned, aliases, hashed, artifacts, mixing, styles] / “Advanced Customization”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/vite#advanced-customization",
      "checkpointAnswer": "Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline. Vì vậy ở “Advanced Customization”, cần kiểm tra: Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline."
    },
    {
      "title": "CSP Nonces",
      "body": "“CSP Nonces” trong The Basics · Asset Bundling (Vite): Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset; handoff kế tiếp là “SRI”.",
      "checkpoint": "The Basics · Asset Bundling (Vite) [react, directive, versioned, aliases, base, inertia, mixing] / “CSP Nonces”: evidence thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/vite#csp-nonces",
      "checkpointAnswer": "Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset. Liên hệ với toàn bài: source graph → Vite build → manifest → tags"
    },
    {
      "title": "SRI",
      "body": "The Basics · Asset Bundling (Vite) / “SRI”: Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite; đối chiếu output với source graph → Vite build → manifest → tags.",
      "checkpoint": "The Basics · Asset Bundling (Vite) [vite, versioned, aliases, hashed, artifacts, mixing, styles] / “SRI”: evidence nào kiểm chứng Lifecycle?",
      "source": "https://laravel.com/docs/13.x/vite#sri",
      "checkpointAnswer": "Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers. Riêng mục này, đối chiếu thêm: Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite."
    }
  ],
  "mastery": {
    "mechanism": "Laravel dùng Vite integration để dev server/HMR và production manifest resolve asset entrypoints, CSS/JS và versioned files.",
    "usage": "Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset.",
    "pitfalls": "Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite.",
    "interview": "Trace @vite từ template tới dev server hoặc build manifest.",
    "memory": "Blade @vite → dev server OR manifest → hashed asset URL → browser"
  },
  "memoryAnchors": [
    "Mental model: Blade @vite → dev server OR manifest → hashed asset URL → browser",
    "Dùng đúng: Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset.",
    "Cảnh báo: Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite.",
    "Asset Bundling (Vite): luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "The Basics · Asset Bundling (Vite) · incident investigation",
      "scenario": "Incident The Basics · Asset Bundling (Vite): Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline.",
      "symptoms": [
        "The Basics · Asset Bundling (Vite): symptom cần đối chiếu với owner — PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
        "The Basics · Asset Bundling (Vite): runtime evidence — Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp.",
        "The Basics · Asset Bundling (Vite): failure hypothesis — Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline."
      ],
      "evidence": [
        "The Basics · Asset Bundling (Vite): evidence ưu tiên — Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers.",
        "The Basics · Asset Bundling (Vite): expected invariant — source graph → Vite build → manifest → tags",
        "The Basics · Asset Bundling (Vite): usage contract liên quan — Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset."
      ],
      "tasks": [
        "The Basics · Asset Bundling (Vite) task owner: đối chiếu PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
        "The Basics · Asset Bundling (Vite) task timeline: trace Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp.",
        "The Basics · Asset Bundling (Vite) task reproduction: tái hiện Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline.",
        "The Basics · Asset Bundling (Vite) task regression: khóa evidence Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers."
      ],
      "rootCause": "The Basics · Asset Bundling (Vite) root-cause hypothesis: Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline. Evidence: Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers.",
      "decision": "Correction nên phục hồi boundary của The Basics · Asset Bundling (Vite): PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
      "solution": [
        "Sửa đúng owner theo boundary: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
        "Giữ runtime contract được mô tả bởi: Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp.",
        "Thêm observability/regression dựa trên: Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers."
      ],
      "verification": [
        "The Basics · Asset Bundling (Vite) verification trước sửa: chứng minh Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline.",
        "The Basics · Asset Bundling (Vite) verification boundary: assert PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
        "The Basics · Asset Bundling (Vite) verification sau sửa: quan sát Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers."
      ],
      "tradeoffs": [
        "Correctness: Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline.",
        "Boundary: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
        "Operational visibility: Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers."
      ],
      "interview": "The Basics · Asset Bundling (Vite) incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "The Basics · Asset Bundling (Vite) · design review",
      "scenario": "Design pressure The Basics · Asset Bundling (Vite): Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset. Counter-signal: Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite.",
      "symptoms": [
        "The Basics · Asset Bundling (Vite): change pressure chạm vào usage contract — Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset.",
        "The Basics · Asset Bundling (Vite): complexity warning — Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite.",
        "The Basics · Asset Bundling (Vite): invariant cần bảo toàn — source graph → Vite build → manifest → tags"
      ],
      "evidence": [
        "The Basics · Asset Bundling (Vite): cơ chế hiện tại — Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp.",
        "The Basics · Asset Bundling (Vite): ownership hiện tại — PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
        "The Basics · Asset Bundling (Vite): design evidence — Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers."
      ],
      "tasks": [
        "The Basics · Asset Bundling (Vite) design task volatility: kiểm tra Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite.",
        "The Basics · Asset Bundling (Vite) design task direction: giữ PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
        "The Basics · Asset Bundling (Vite) design task alternative: so sánh với Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset.",
        "The Basics · Asset Bundling (Vite) design task revisit: theo dõi Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers."
      ],
      "rootCause": "The Basics · Asset Bundling (Vite) design diagnosis: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output. Failure pressure: Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite.",
      "decision": "Decision rule: Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset. Counter-signal cần cân nhắc: Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite.",
      "solution": [
        "Giữ invariant source graph → Vite build → manifest → tags khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
        "Không che mất evidence vận hành: Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers."
      ],
      "verification": [
        "The Basics · Asset Bundling (Vite) design verification contract: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
        "The Basics · Asset Bundling (Vite) design verification integration: Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp.",
        "The Basics · Asset Bundling (Vite) design verification regression: Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline."
      ],
      "tradeoffs": [
        "Simplicity: Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset.",
        "Indirection/coupling: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
        "Failure/maintenance cost: Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite."
      ],
      "interview": "The Basics · Asset Bundling (Vite) design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp.",
    "Ownership — PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
    "Failure — Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline.",
    "Evidence — Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers.",
    "Usage decision — Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset.",
    "Memory cue — source graph → Vite build → manifest → tags"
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
    "mechanism": "Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp.",
    "boundary": "PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
    "diagnostic": "Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers.",
    "misconception": "Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline.",
    "memory": "source graph → Vite build → manifest → tags"
  },
  "advancedStudy": {
    "mechanismChain": "Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp.",
    "runtimeTrace": "Laravel dùng Vite cho dev server, HMR và production asset manifest. Blade directive @vite đọc manifest/dev server để tạo script/style URLs đúng môi trường. Runtime lens: source graph → Vite build → manifest → tags",
    "ownership": "PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
    "diagnosticPlaybook": "Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers.",
    "misconception": "Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline.",
    "apiBoundary": "Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset. PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
    "failureContract": "Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite. Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline.",
    "productionQA": [
      {
        "question": "The Basics · Asset Bundling (Vite) [entrypoints, manifest, inertia, mixing, asset, versioned, aliases] — Incident Asset Bundling (Vite): evidence đầu tiên cho Boundary là gì?",
        "answer": "Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers. Failure contract: Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline."
      },
      {
        "question": "The Basics · Asset Bundling (Vite) [artifacts, bundler, scripts, nonces, react, advanced, working]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Laravel dùng Vite cho dev server, HMR và production asset manifest. Blade directive @vite đọc manifest/dev server để tạo script/style URLs đúng môi trường. Owner/boundary: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output. Evidence: Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers."
      },
      {
        "question": "The Basics · Asset Bundling (Vite) [disabling, inertia, mixing, styles, emit, aliases, hashed]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline. Boundary cần assert: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output."
      },
      {
        "question": "The Basics · Asset Bundling (Vite) [manifest, scripts, nonces, truong, vite, working, script]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset. Reconsider khi: Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "The Basics · Asset Bundling (Vite) [truong, emit, directive, versioned, hashed, manifest, inertia] — Cơ chế runtime của Asset Bundling (Vite) xử lý Lifecycle ra sao?",
      "expectedAnswer": "Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp. Memory cue: source graph → Vite build → manifest → tags",
      "seniorSignal": "The Basics · Asset Bundling (Vite) · senior 1: Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp.",
      "followUp": "The Basics · Asset Bundling (Vite) · follow-up 1: nếu “Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Asset Bundling (Vite) [asset, vite, variables, advanced, script, bundler, scripts] — Boundary của Asset Bundling (Vite) giữ Runtime ở đâu?",
      "expectedAnswer": "PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
      "seniorSignal": "The Basics · Asset Bundling (Vite) · senior 2: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
      "followUp": "The Basics · Asset Bundling (Vite) · follow-up 2: nếu “Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Asset Bundling (Vite) [react, directive, versioned, aliases, base, inertia, mixing] — Debug Asset Bundling (Vite): với Boundary, kiểm state hay config trước?",
      "expectedAnswer": "Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers.",
      "seniorSignal": "The Basics · Asset Bundling (Vite) · senior 3: Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers.",
      "followUp": "The Basics · Asset Bundling (Vite) · follow-up 3: nếu “PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Asset Bundling (Vite) [emit, variables, advanced, working, entrypoints, scripts, nonces] — Asset Bundling (Vite): failure boundary nào cần regression test?",
      "expectedAnswer": "Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline. Mechanism liên quan: Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp.",
      "seniorSignal": "The Basics · Asset Bundling (Vite) · senior 4: Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline.",
      "followUp": "The Basics · Asset Bundling (Vite) · follow-up 4: nếu “Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Asset Bundling (Vite) [vite, versioned, aliases, hashed, artifacts, mixing, styles] — The Basics · Asset Bundling (Vite): sample “Load Vite entrypoints” dùng vite; boundary Escaping ở đâu?",
      "expectedAnswer": "The Basics · Asset Bundling (Vite) — Load Vite entrypoints. vite. Mechanism: Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite.",
      "seniorSignal": "The Basics · Asset Bundling (Vite) · senior 5: The Basics · Asset Bundling (Vite) — Load Vite entrypoints. vite. Mechanism: Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite.",
      "followUp": "The Basics · Asset Bundling (Vite) · follow-up 5: nếu “Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Asset Bundling (Vite) [directive, advanced, working, script, disabling, nonces, truong] — The Basics · Asset Bundling (Vite): state nào đổi quanh Authorization Boundary?",
      "expectedAnswer": "Laravel dùng Vite cho dev server, HMR và production asset manifest. Blade directive @vite đọc manifest/dev server để tạo script/style URLs đúng môi trường. Owner: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
      "seniorSignal": "The Basics · Asset Bundling (Vite) · senior 6: Laravel dùng Vite cho dev server, HMR và production asset manifest. Blade directive @vite đọc manifest/dev server để tạo script/style URLs đúng môi trường.",
      "followUp": "The Basics · Asset Bundling (Vite) · follow-up 6: nếu “source graph → Vite build → manifest → tags” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Asset Bundling (Vite) [variables, aliases, hashed, base, manifest, styles, asset] — The Basics · Asset Bundling (Vite): direct API cho HTTP Response hay abstraction cho Validation Boundary?",
      "expectedAnswer": "Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset. Cost/failure: Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite.",
      "seniorSignal": "The Basics · Asset Bundling (Vite) · senior 7: Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset.",
      "followUp": "The Basics · Asset Bundling (Vite) · follow-up 7: nếu “Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Asset Bundling (Vite) [versioned, working, script, entrypoints, bundler, truong, react] — The Basics · Asset Bundling (Vite): hypothesis cho incident runtime là gì?",
      "expectedAnswer": "Failure: Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline. Evidence: Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers.",
      "seniorSignal": "The Basics · Asset Bundling (Vite) · senior 8: Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers.",
      "followUp": "The Basics · Asset Bundling (Vite) · follow-up 8: nếu “PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Asset Bundling (Vite) [advanced, hashed, base, artifacts, inertia, asset, emit] — The Basics · Asset Bundling (Vite): Content Negotiation đổi trong The Basics · Asset Bundling (Vite), invariant Route Model Binding nào phải giữ?",
      "expectedAnswer": "Invariant: source graph → Vite build → manifest → tags Boundary: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
      "seniorSignal": "The Basics · Asset Bundling (Vite) · senior 9: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output.",
      "followUp": "The Basics · Asset Bundling (Vite) · follow-up 9: nếu “Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset,” đổi, retest điều gì?"
    },
    {
      "question": "The Basics · Asset Bundling (Vite) [aliases, script, entrypoints, disabling, scripts, react, vite] — Giải thích The Basics · Asset Bundling (Vite) trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp. Failure: Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline. Evidence: Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers.",
      "seniorSignal": "The Basics · Asset Bundling (Vite) · senior 10: source graph → Vite build → manifest → tags",
      "followUp": "The Basics · Asset Bundling (Vite) · follow-up 10: nếu “Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "The Basics · Asset Bundling (Vite) [working, base, artifacts, manifest, mixing, emit, directive]: cơ chế cốt lõi là gì?",
        "answer": "Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp."
      },
      {
        "question": "The Basics · Asset Bundling (Vite) [hashed, entrypoints, disabling, bundler, nonces, vite, variables]: owner quan trọng nhất là ai?",
        "answer": "PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output."
      },
      {
        "question": "The Basics · Asset Bundling (Vite) [script, artifacts, manifest, inertia, styles, directive, versioned]: failure nào cần nhớ?",
        "answer": "Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline."
      }
    ],
    "explain": [
      {
        "question": "The Basics · Asset Bundling (Vite) [base, disabling, bundler, scripts, truong, variables, advanced]: trace runtime theo mental model nào?",
        "answer": "Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp. Memory cue: source graph → Vite build → manifest → tags"
      },
      {
        "question": "The Basics · Asset Bundling (Vite) [entrypoints, manifest, inertia, mixing, asset, versioned, aliases]: vì sao ownership đặt như vậy?",
        "answer": "PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output."
      },
      {
        "question": "The Basics · Asset Bundling (Vite) [artifacts, bundler, scripts, nonces, react, advanced, working]: vì sao debug bắt đầu từ evidence?",
        "answer": "Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers."
      }
    ],
    "apply": [
      {
        "question": "The Basics · Asset Bundling (Vite) [disabling, inertia, mixing, styles, emit, aliases, hashed]: bước điều tra incident đầu tiên?",
        "answer": "Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers. Failure cần xác nhận: Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline."
      },
      {
        "question": "The Basics · Asset Bundling (Vite) [manifest, scripts, nonces, truong, vite, working, script]: pressure nào biện minh abstraction?",
        "answer": "Khai báo entrypoints rõ; @vite trong Blade; build production tạo manifest để helper resolve hashed asset. Reconsider khi: Dev/prod asset path khác; manifest thiếu do chưa build; mixing old Mix conventions với Vite."
      },
      {
        "question": "The Basics · Asset Bundling (Vite) [bundler, mixing, styles, asset, directive, hashed, base]: regression test sau fix khóa gì?",
        "answer": "Boundary: PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output. Failure: Lỗi asset 404 thường không nằm ở Blade directive mà ở build path/manifest/deploy pipeline."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "The Basics · Asset Bundling (Vite) [inertia, nonces, truong, react, variables, script, entrypoints]: causal mechanism cần nhớ?",
      "answer": "Laravel tích hợp Vite để resolve dev-server/HMR hoặc production manifest và emit asset URLs/tags phù hợp. Memory cue: source graph → Vite build → manifest → tags"
    },
    {
      "question": "The Basics · Asset Bundling (Vite) [scripts, styles, asset, emit, versioned, base, artifacts]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Debug dev/prod mismatch bằng manifest, base URL, build artifacts, CSP, hot file và cache/CDN headers."
    },
    {
      "question": "The Basics · Asset Bundling (Vite) [mixing, truong, react, vite, advanced, entrypoints, disabling]: boundary nào tách framework và application?",
      "answer": "PHP/Laravel sở hữu integration boundary; bundler sở hữu dependency graph/build output."
    }
  ],
  "interviewQuestions": [
    "Asset Bundling (Vite): mechanism nào quyết định behavior này?",
    "Asset Bundling (Vite): owner nào giữ state hoặc decision?",
    "Asset Bundling (Vite): failure nào cần tái hiện trước?",
    "Asset Bundling (Vite): trace nào bắt đầu tại API seam?",
    "Asset Bundling (Vite): evidence nào bác bỏ hypothesis đầu tiên?",
    "Asset Bundling (Vite): application code có thể xuyên boundary ở đâu?",
    "Asset Bundling (Vite): regression nào khóa failure quan trọng nhất?",
    "Asset Bundling (Vite): khi nào direct framework use tốt hơn abstraction?",
    "Asset Bundling (Vite): production signal nào khiến bạn đổi decision?",
    "Asset Bundling (Vite): dạy concept này bằng một memory cue?"
  ]
};
