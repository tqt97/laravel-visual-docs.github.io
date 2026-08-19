window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["mcp"]={
  "title": "Laravel MCP",
  "kind": "AI",
  "level": "Official Laravel 13",
  "summary": "Laravel MCP cho phép expose server capabilities (tools/resources/prompts) tới AI clients qua local/web transport; route/middleware/auth xác định trust boundary.",
  "officialOutline": [
    "Introduction",
    "Installation / Publishing Routes",
    "Creating Servers",
    "Web / Local Servers",
    "Tools",
    "Input / Output Schemas",
    "Validation / Dependency Injection / Annotations",
    "Prompts",
    "Resources",
    "Apps",
    "Metadata / Icons",
    "Authentication / OAuth 2.1 / Sanctum",
    "Authorization",
    "MCP Client",
    "Tools / Prompts / Resources",
    "Testing Servers / Inspector / Unit Tests"
  ],
  "visuals": [
    {
      "title": "Laravel MCP — runtime mechanism",
      "nodes": [
        [
          "Prompt / client",
          "Introduction"
        ],
        [
          "Laravel AI boundary",
          "Installation / Publishing Routes"
        ],
        [
          "Agent / server config",
          "Creating Servers"
        ],
        [
          "Provider / tool",
          "Resources"
        ],
        [
          "Model / external I/O",
          "Tools / Prompts / Resources"
        ],
        [
          "Stream / result",
          "Testing Servers / Inspector / Unit Tests"
        ]
      ]
    },
    {
      "title": "Laravel MCP — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "Creating Servers"
        ],
        [
          "Concept 03",
          "Input / Output Schemas"
        ],
        [
          "Concept 04",
          "Resources"
        ],
        [
          "Concept 05",
          "Metadata / Icons"
        ],
        [
          "Concept 06",
          "Authorization"
        ],
        [
          "Concept 07",
          "Testing Servers / Inspector / Unit Tests"
        ]
      ]
    },
    {
      "title": "Laravel MCP — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "Input / Output Schemas"
        ],
        [
          "Runtime state",
          "Laravel MCP"
        ],
        [
          "Advanced behavior",
          "Metadata / Icons"
        ],
        [
          "Failure boundary",
          "Testing Servers / Inspector / Unit Tests"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Laravel MCP — runtime mechanism",
    "nodes": [
      [
        "Prompt / client",
        "Introduction"
      ],
      [
        "Laravel AI boundary",
        "Installation / Publishing Routes"
      ],
      [
        "Agent / server config",
        "Creating Servers"
      ],
      [
        "Provider / tool",
        "Resources"
      ],
      [
        "Model / external I/O",
        "Tools / Prompts / Resources"
      ],
      [
        "Stream / result",
        "Testing Servers / Inspector / Unit Tests"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Laravel MCP: Laravel MCP cho phép expose server capabilities (tools/resources/prompts) tới AI clients qua local/web transport; route/middleware/auth xác định trust boundary. Memory: Mental model: AI client → MCP endpoint → auth → tool/resource/prompt → app service."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Laravel MCP mechanism: MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary; runtime: Laravel MCP cho phép expose server capabilities (tools/resources/prompts) tới AI clients qua local/web transport; route/middleware/auth xác định trust boundary. Runtime checkpoints: Introduction → Installation…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Laravel MCP ownership: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit; seam: Protect an MCP web server: App → Mcp → Servers → ProjectServer → Laravel → Facades → middleware. MCP capability là remote-facing…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Laravel MCP diagnostic: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version; failure: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Laravel MCP / Protect an MCP web server: Protect an MCP web server: App → Mcp → Servers → ProjectServer → Laravel → Facades → middleware. MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Laravel MCP misconception: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context; cost: Expose dangerous tool, trust client identity, oversized context, tool schema drift."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Laravel MCP interview: Phân biệt MCP tool/resource/prompt và transport/auth boundary; evidence: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Laravel MCP root cause: Laravel MCP: MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary. Root failure: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context. Decision: Laravel MCP: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit. Integration decision: Protect an MCP web server: App → Mcp → Servers → ProjectServer → Laravel → Facades → middleware."
    ]
  ],
  "codeSamples": [
    {
      "title": "Protect an MCP web server",
      "language": "php",
      "code": "use App\\Mcp\\Servers\\ProjectServer; use Laravel\\Mcp\\Facades\\Mcp; Mcp::web('/mcp/project', ProjectServer::class) ->middleware('auth:sanctum');",
      "explanation": "AI · Laravel MCP — Protect an MCP web server. Mcp::web, ProjectServer::class, ->middleware. Mechanism: Expose dangerous tool, trust client identity, oversized context, tool schema drift."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/mcp"
  ],
  "learningGoals": [
    "Laravel MCP: diễn giải mental model “Laravel MCP cho phép expose server capabilities (tools/resources/prompts) tới AI clients qua local/web transport; route/middleware/auth xác định trust boundary.”.",
    "Laravel MCP: trace Introduction → Resources → Testing Servers / Inspector / Unit Tests; đánh dấu state/ownership handoff.",
    "Laravel MCP: debug bằng “Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version.”.",
    "Laravel MCP: phản biện “Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context.”."
  ],
  "checkpoints": [
    "Laravel MCP: MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary.",
    "Laravel MCP: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
    "Laravel MCP: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version.",
    "Laravel MCP: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context."
  ],
  "readingPath": "Bắt đầu từ mental model của Laravel MCP; đi qua Introduction → Resources → Testing Servers / Inspector / Unit Tests; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong AI · Laravel MCP: MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary; handoff kế tiếp là “Installation / Publishing Routes”.",
      "checkpoint": "AI · Laravel MCP [annotations, inspector, invokes, servers, oauth, protect, drift] / “Introduction”: Regression Test thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/mcp#introduction",
      "checkpointAnswer": "MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary. Liên hệ với toàn bài: discover → authorize → invoke → result"
    },
    {
      "title": "Installation / Publishing Routes",
      "body": "AI · Laravel MCP / “Installation / Publishing Routes”: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit; tiếp tục ở “Creating Servers” để xem responsibility đổi ra sao.",
      "checkpoint": "AI · Laravel MCP [discovers, invokes, servers, audit, capabilities, drift, publishing] / “Installation / Publishing Routes”: evidence nào kiểm chứng Prompt Injection?",
      "source": "https://laravel.com/docs/13.x/mcp#installation-publishing-routes",
      "checkpointAnswer": "Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version. Riêng mục này, đối chiếu thêm: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit."
    },
    {
      "title": "Creating Servers",
      "body": "Heading “Creating Servers” của AI · Laravel MCP: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version; mục sau là “Web / Local Servers”.",
      "checkpoint": "AI · Laravel MCP [oversized, servers, audit, oauth, protocol, publishing, prompts] / “Creating Servers”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/mcp#creating-servers",
      "checkpointAnswer": "MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit. Mental model áp dụng tại “Creating Servers”: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version."
    },
    {
      "title": "Web / Local Servers",
      "body": "AI · Laravel MCP — Web / Local Servers: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context; boundary tiếp theo nằm tại “Tools”. Evidence cho AI · Laravel MCP / Web / Local Servers: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version.",
      "checkpoint": "AI · Laravel MCP [sanctum, audit, oauth, capabilities, protect, prompts, dangerous] / “Web / Local Servers”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/mcp#web-local-servers",
      "checkpointAnswer": "Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context. Vì vậy ở “Web / Local Servers”, cần kiểm tra: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context."
    },
    {
      "title": "Tools",
      "body": "“Tools” trong AI · Laravel MCP: Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts; handoff kế tiếp là “Input / Output Schemas”.",
      "checkpoint": "AI · Laravel MCP [oversized, servers, audit, oauth, protocol, publishing, prompts] / “Tools”: Prompt Injection thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/mcp#tools",
      "checkpointAnswer": "Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts. Liên hệ với toàn bài: discover → authorize → invoke → result"
    },
    {
      "title": "Input / Output Schemas",
      "body": "AI · Laravel MCP / “Input / Output Schemas”: Expose dangerous tool, trust client identity, oversized context, tool schema drift; tiếp tục ở “Validation / Dependency Injection / Annotations” để xem responsibility đổi ra sao.",
      "checkpoint": "AI · Laravel MCP [sanctum, audit, oauth, capabilities, protect, prompts, dangerous] / “Input / Output Schemas”: evidence nào kiểm chứng MCP Resource?",
      "source": "https://laravel.com/docs/13.x/mcp#input-output-schemas",
      "checkpointAnswer": "Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version. Riêng mục này, đối chiếu thêm: Expose dangerous tool, trust client identity, oversized context, tool schema drift."
    },
    {
      "title": "Validation / Dependency Injection / Annotations",
      "body": "Heading “Validation / Dependency Injection / Annotations” của AI · Laravel MCP: discover → authorize → invoke → result; mục sau là “Prompts”. Evidence cho AI · Laravel MCP / Validation / Dependency Injection / Annotations: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version.",
      "checkpoint": "AI · Laravel MCP [facing, oauth, capabilities, protocol, drift, dangerous, inspector] / “Validation / Dependency Injection / Annotations”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/mcp#validation-dependency-injection-annotations",
      "checkpointAnswer": "MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit. Mental model áp dụng tại “Validation / Dependency Injection / Annotations”: discover → authorize → invoke → result"
    },
    {
      "title": "Prompts",
      "body": "AI · Laravel MCP — Prompts: Laravel MCP cho phép expose server capabilities (tools/resources/prompts) tới AI clients qua local/web transport; route/middleware/auth xác định trust boundary; boundary tiếp theo nằm tại “Resources”.",
      "checkpoint": "AI · Laravel MCP [icons, capabilities, protocol, protect, publishing, inspector, invokes] / “Prompts”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/mcp#prompts",
      "checkpointAnswer": "Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context. Vì vậy ở “Prompts”, cần kiểm tra: Laravel MCP cho phép expose server capabilities (tools/resources/prompts) tới AI clients qua local/web transport; route/middleware/auth xác định trust boundary."
    },
    {
      "title": "Resources",
      "body": "“Resources” trong AI · Laravel MCP: MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary; handoff kế tiếp là “Apps”.",
      "checkpoint": "AI · Laravel MCP [facing, oauth, capabilities, protocol, drift, dangerous, inspector] / “Resources”: MCP Resource thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/mcp#resources",
      "checkpointAnswer": "MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary. Liên hệ với toàn bài: discover → authorize → invoke → result"
    },
    {
      "title": "Apps",
      "body": "AI · Laravel MCP / “Apps”: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit; tiếp tục ở “Metadata / Icons” để xem responsibility đổi ra sao.",
      "checkpoint": "AI · Laravel MCP [icons, capabilities, protocol, protect, publishing, inspector, invokes] / “Apps”: evidence nào kiểm chứng state?",
      "source": "https://laravel.com/docs/13.x/mcp#apps",
      "checkpointAnswer": "Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version. Riêng mục này, đối chiếu thêm: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit."
    },
    {
      "title": "Metadata / Icons",
      "body": "Heading “Metadata / Icons” của AI · Laravel MCP: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version; mục sau là “Authentication / OAuth 2.1 / Sanctum”.",
      "checkpoint": "AI · Laravel MCP [apps, protocol, protect, drift, prompts, invokes, servers] / “Metadata / Icons”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/mcp#metadata-icons",
      "checkpointAnswer": "MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit. Mental model áp dụng tại “Metadata / Icons”: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version."
    },
    {
      "title": "Authentication / OAuth 2.1 / Sanctum",
      "body": "AI · Laravel MCP — Authentication / OAuth 2.1 / Sanctum: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context; boundary tiếp theo nằm tại “Authorization”.",
      "checkpoint": "AI · Laravel MCP [discover, protect, drift, publishing, dangerous, servers, audit] / “Authentication / OAuth 2.1 / Sanctum”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/mcp#authentication-oauth-2-1-sanctum",
      "checkpointAnswer": "Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context. Vì vậy ở “Authentication / OAuth 2.1 / Sanctum”, cần kiểm tra: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context."
    },
    {
      "title": "Authorization",
      "body": "“Authorization” trong AI · Laravel MCP: Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts; handoff kế tiếp là “MCP Client”. Evidence cho AI · Laravel MCP / Authorization: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version.",
      "checkpoint": "AI · Laravel MCP [apps, protocol, protect, drift, prompts, invokes, servers] / “Authorization”: state thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/mcp#authorization",
      "checkpointAnswer": "Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts. Liên hệ với toàn bài: discover → authorize → invoke → result"
    },
    {
      "title": "MCP Client",
      "body": "AI · Laravel MCP / “MCP Client”: Expose dangerous tool, trust client identity, oversized context, tool schema drift; tiếp tục ở “Tools / Prompts / Resources” để xem responsibility đổi ra sao.",
      "checkpoint": "AI · Laravel MCP [discover, protect, drift, publishing, dangerous, servers, audit] / “MCP Client”: evidence nào kiểm chứng lifecycle?",
      "source": "https://laravel.com/docs/13.x/mcp#mcp-client",
      "checkpointAnswer": "Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version. Riêng mục này, đối chiếu thêm: Expose dangerous tool, trust client identity, oversized context, tool schema drift."
    },
    {
      "title": "Tools / Prompts / Resources",
      "body": "Heading “Tools / Prompts / Resources” của AI · Laravel MCP: discover → authorize → invoke → result; mục sau là “Testing Servers / Inspector / Unit Tests”. Evidence cho AI · Laravel MCP / Tools / Prompts / Resources: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version.",
      "checkpoint": "AI · Laravel MCP [clients, drift, publishing, prompts, inspector, audit, oauth] / “Tools / Prompts / Resources”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/mcp#tools-prompts-resources",
      "checkpointAnswer": "MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit. Mental model áp dụng tại “Tools / Prompts / Resources”: discover → authorize → invoke → result"
    },
    {
      "title": "Testing Servers / Inspector / Unit Tests",
      "body": "AI · Laravel MCP — Testing Servers / Inspector / Unit Tests: Laravel MCP cho phép expose server capabilities (tools/resources/prompts) tới AI clients qua local/web transport; route/middleware/auth xác định trust boundary; chốt owner, output và failure boundary tại đây.",
      "checkpoint": "AI · Laravel MCP [schemas, publishing, prompts, dangerous, invokes, oauth, capabilities] / “Testing Servers / Inspector / Unit Tests”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/mcp#testing-servers-inspector-unit-tests",
      "checkpointAnswer": "Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context. Vì vậy ở “Testing Servers / Inspector / Unit Tests”, cần kiểm tra: Laravel MCP cho phép expose server capabilities (tools/resources/prompts) tới AI clients qua local/web transport; route/middleware/auth xác định trust boundary."
    }
  ],
  "mastery": {
    "mechanism": "MCP chuẩn hóa server expose tools/resources/prompts/apps cho AI clients; Laravel cung cấp routes/server primitives, auth và testing.",
    "usage": "Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts.",
    "pitfalls": "Expose dangerous tool, trust client identity, oversized context, tool schema drift.",
    "interview": "Phân biệt MCP tool/resource/prompt và transport/auth boundary.",
    "memory": "AI client → MCP endpoint → auth → tool/resource/prompt → app service"
  },
  "memoryAnchors": [
    "Mental model: AI client → MCP endpoint → auth → tool/resource/prompt → app service",
    "Dùng đúng: Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts.",
    "Cảnh báo: Expose dangerous tool, trust client identity, oversized context, tool schema drift.",
    "Laravel MCP: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "AI · Laravel MCP · incident investigation",
      "scenario": "Incident AI · Laravel MCP: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context.",
      "symptoms": [
        "AI · Laravel MCP: symptom cần đối chiếu với owner — MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
        "AI · Laravel MCP: runtime evidence — MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary.",
        "AI · Laravel MCP: failure hypothesis — Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context."
      ],
      "evidence": [
        "AI · Laravel MCP: evidence ưu tiên — Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version.",
        "AI · Laravel MCP: expected invariant — discover → authorize → invoke → result",
        "AI · Laravel MCP: usage contract liên quan — Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts."
      ],
      "tasks": [
        "AI · Laravel MCP task owner: đối chiếu MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
        "AI · Laravel MCP task timeline: trace MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary.",
        "AI · Laravel MCP task reproduction: tái hiện Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context.",
        "AI · Laravel MCP task regression: khóa evidence Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version."
      ],
      "rootCause": "AI · Laravel MCP root-cause hypothesis: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context. Evidence: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version.",
      "decision": "Correction nên phục hồi boundary của AI · Laravel MCP: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
      "solution": [
        "Sửa đúng owner theo boundary: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
        "Giữ runtime contract được mô tả bởi: MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary.",
        "Thêm observability/regression dựa trên: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version."
      ],
      "verification": [
        "AI · Laravel MCP verification trước sửa: chứng minh Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context.",
        "AI · Laravel MCP verification boundary: assert MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
        "AI · Laravel MCP verification sau sửa: quan sát Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version."
      ],
      "tradeoffs": [
        "Correctness: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context.",
        "Boundary: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
        "Operational visibility: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version."
      ],
      "interview": "AI · Laravel MCP incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "AI · Laravel MCP · design review",
      "scenario": "Design pressure AI · Laravel MCP: Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts. Counter-signal: Expose dangerous tool, trust client identity, oversized context, tool schema drift.",
      "symptoms": [
        "AI · Laravel MCP: change pressure chạm vào usage contract — Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts.",
        "AI · Laravel MCP: complexity warning — Expose dangerous tool, trust client identity, oversized context, tool schema drift.",
        "AI · Laravel MCP: invariant cần bảo toàn — discover → authorize → invoke → result"
      ],
      "evidence": [
        "AI · Laravel MCP: cơ chế hiện tại — MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary.",
        "AI · Laravel MCP: ownership hiện tại — MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
        "AI · Laravel MCP: design evidence — Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version."
      ],
      "tasks": [
        "AI · Laravel MCP design task volatility: kiểm tra Expose dangerous tool, trust client identity, oversized context, tool schema drift.",
        "AI · Laravel MCP design task direction: giữ MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
        "AI · Laravel MCP design task alternative: so sánh với Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts.",
        "AI · Laravel MCP design task revisit: theo dõi Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version."
      ],
      "rootCause": "AI · Laravel MCP design diagnosis: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit. Failure pressure: Expose dangerous tool, trust client identity, oversized context, tool schema drift.",
      "decision": "Decision rule: Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts. Counter-signal cần cân nhắc: Expose dangerous tool, trust client identity, oversized context, tool schema drift.",
      "solution": [
        "Giữ invariant discover → authorize → invoke → result khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
        "Không che mất evidence vận hành: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version."
      ],
      "verification": [
        "AI · Laravel MCP design verification contract: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
        "AI · Laravel MCP design verification integration: MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary.",
        "AI · Laravel MCP design verification regression: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context."
      ],
      "tradeoffs": [
        "Simplicity: Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts.",
        "Indirection/coupling: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
        "Failure/maintenance cost: Expose dangerous tool, trust client identity, oversized context, tool schema drift."
      ],
      "interview": "AI · Laravel MCP design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary.",
    "Ownership — MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
    "Failure — Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context.",
    "Evidence — Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version.",
    "Usage decision — Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts.",
    "Memory cue — discover → authorize → invoke → result"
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
    "Structured Output",
    "Tool Calling",
    "Prompt Injection",
    "Human-in-the-loop",
    "Vector Embedding",
    "MCP Tool",
    "MCP Resource",
    "Capability Boundary"
  ],
  "deepDive": {
    "mechanism": "MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary.",
    "boundary": "MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
    "diagnostic": "Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version.",
    "misconception": "Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context.",
    "memory": "discover → authorize → invoke → result"
  },
  "advancedStudy": {
    "mechanismChain": "MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary.",
    "runtimeTrace": "Laravel MCP cho phép expose server capabilities (tools/resources/prompts) tới AI clients qua local/web transport; route/middleware/auth xác định trust boundary. Runtime lens: discover → authorize → invoke → result",
    "ownership": "MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
    "diagnosticPlaybook": "Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version.",
    "misconception": "Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context.",
    "apiBoundary": "Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts. MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
    "failureContract": "Expose dangerous tool, trust client identity, oversized context, tool schema drift. Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context.",
    "productionQA": [
      {
        "question": "AI · Laravel MCP [annotations, inspector, invokes, servers, oauth, protect, drift] — Incident Laravel MCP: evidence đầu tiên cho Boundary là gì?",
        "answer": "Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version. Failure contract: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context."
      },
      {
        "question": "AI · Laravel MCP [dangerous, oversized, sanctum, facing, apps, schemas, primitives]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Laravel MCP cho phép expose server capabilities (tools/resources/prompts) tới AI clients qua local/web transport; route/middleware/auth xác định trust boundary. Owner/boundary: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit. Evidence: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version."
      },
      {
        "question": "AI · Laravel MCP [discovers, invokes, servers, audit, capabilities, drift, publishing]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context. Boundary cần assert: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit."
      },
      {
        "question": "AI · Laravel MCP [inspector, sanctum, facing, icons, discover, primitives, authorize]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts. Reconsider khi: Expose dangerous tool, trust client identity, oversized context, tool schema drift."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "AI · Laravel MCP [icons, capabilities, protocol, protect, publishing, inspector, invokes] — Cơ chế runtime của Laravel MCP xử lý Lifecycle ra sao?",
      "expectedAnswer": "MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary. Memory cue: discover → authorize → invoke → result",
      "seniorSignal": "AI · Laravel MCP · senior 1: MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary.",
      "followUp": "AI · Laravel MCP · follow-up 1: nếu “Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context,” đổi, retest điều gì?"
    },
    {
      "question": "AI · Laravel MCP [oauth, discover, clients, schemas, authorize, oversized, sanctum] — Boundary của Laravel MCP giữ Runtime ở đâu?",
      "expectedAnswer": "MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
      "seniorSignal": "AI · Laravel MCP · senior 2: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
      "followUp": "AI · Laravel MCP · follow-up 2: nếu “Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version,” đổi, retest điều gì?"
    },
    {
      "question": "AI · Laravel MCP [apps, protocol, protect, drift, prompts, invokes, servers] — Debug Laravel MCP: với Boundary, kiểm state hay config trước?",
      "expectedAnswer": "Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version.",
      "seniorSignal": "AI · Laravel MCP · senior 3: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version.",
      "followUp": "AI · Laravel MCP · follow-up 3: nếu “MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit,” đổi, retest điều gì?"
    },
    {
      "question": "AI · Laravel MCP [capabilities, clients, schemas, primitives, annotations, sanctum, facing] — Laravel MCP: failure boundary nào cần regression test?",
      "expectedAnswer": "Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context. Mechanism liên quan: MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary.",
      "seniorSignal": "AI · Laravel MCP · senior 4: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context.",
      "followUp": "AI · Laravel MCP · follow-up 4: nếu “MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary,” đổi, retest điều gì?"
    },
    {
      "question": "AI · Laravel MCP [discover, protect, drift, publishing, dangerous, servers, audit] — AI · Laravel MCP: sample “Protect an MCP web server” dùng Mcp::web, ProjectServer::class, ->middleware; boundary MCP Tool ở đâu?",
      "expectedAnswer": "AI · Laravel MCP — Protect an MCP web server. Mcp::web, ProjectServer::class, ->middleware. Mechanism: Expose dangerous tool, trust client identity, oversized context, tool schema drift.",
      "seniorSignal": "AI · Laravel MCP · senior 5: AI · Laravel MCP — Protect an MCP web server. Mcp::web, ProjectServer::class, ->middleware. Mechanism: Expose dangerous tool, trust client identity, oversized context, tool schema drift.",
      "followUp": "AI · Laravel MCP · follow-up 5: nếu “Expose dangerous tool, trust client identity, oversized context, tool schema drift,” đổi, retest điều gì?"
    },
    {
      "question": "AI · Laravel MCP [protocol, schemas, primitives, authorize, discovers, facing, icons] — AI · Laravel MCP: state nào đổi quanh Human-in-the-loop?",
      "expectedAnswer": "Laravel MCP cho phép expose server capabilities (tools/resources/prompts) tới AI clients qua local/web transport; route/middleware/auth xác định trust boundary. Owner: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
      "seniorSignal": "AI · Laravel MCP · senior 6: Laravel MCP cho phép expose server capabilities (tools/resources/prompts) tới AI clients qua local/web transport; route/middleware/auth xác định trust boundary.",
      "followUp": "AI · Laravel MCP · follow-up 6: nếu “discover → authorize → invoke → result” đổi, retest điều gì?"
    },
    {
      "question": "AI · Laravel MCP [clients, drift, publishing, prompts, inspector, audit, oauth] — AI · Laravel MCP: direct API cho Idempotency hay abstraction cho Prompt Injection?",
      "expectedAnswer": "Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts. Cost/failure: Expose dangerous tool, trust client identity, oversized context, tool schema drift.",
      "seniorSignal": "AI · Laravel MCP · senior 7: Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts.",
      "followUp": "AI · Laravel MCP · follow-up 7: nếu “Expose dangerous tool, trust client identity, oversized context, tool schema drift,” đổi, retest điều gì?"
    },
    {
      "question": "AI · Laravel MCP [protect, primitives, authorize, annotations, oversized, icons, apps] — AI · Laravel MCP: hypothesis cho incident MCP Resource là gì?",
      "expectedAnswer": "Failure: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context. Evidence: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version.",
      "seniorSignal": "AI · Laravel MCP · senior 8: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version.",
      "followUp": "AI · Laravel MCP · follow-up 8: nếu “MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit,” đổi, retest điều gì?"
    },
    {
      "question": "AI · Laravel MCP [schemas, publishing, prompts, dangerous, invokes, oauth, capabilities] — AI · Laravel MCP: Vector Embedding đổi trong AI · Laravel MCP, invariant Structured Output nào phải giữ?",
      "expectedAnswer": "Invariant: discover → authorize → invoke → result Boundary: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
      "seniorSignal": "AI · Laravel MCP · senior 9: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit.",
      "followUp": "AI · Laravel MCP · follow-up 9: nếu “Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts,” đổi, retest điều gì?"
    },
    {
      "question": "AI · Laravel MCP [drift, authorize, annotations, discovers, sanctum, apps, discover] — Giải thích AI · Laravel MCP trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary. Failure: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context. Evidence: Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version.",
      "seniorSignal": "AI · Laravel MCP · senior 10: discover → authorize → invoke → result",
      "followUp": "AI · Laravel MCP · follow-up 10: nếu “Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "AI · Laravel MCP [primitives, prompts, dangerous, inspector, servers, capabilities, protocol]: cơ chế cốt lõi là gì?",
        "answer": "MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary."
      },
      {
        "question": "AI · Laravel MCP [publishing, annotations, discovers, oversized, facing, discover, clients]: owner quan trọng nhất là ai?",
        "answer": "MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit."
      },
      {
        "question": "AI · Laravel MCP [authorize, dangerous, inspector, invokes, audit, protocol, protect]: failure nào cần nhớ?",
        "answer": "Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context."
      }
    ],
    "explain": [
      {
        "question": "AI · Laravel MCP [prompts, discovers, oversized, sanctum, icons, clients, schemas]: trace runtime theo mental model nào?",
        "answer": "MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary. Memory cue: discover → authorize → invoke → result"
      },
      {
        "question": "AI · Laravel MCP [annotations, inspector, invokes, servers, oauth, protect, drift]: vì sao ownership đặt như vậy?",
        "answer": "MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit."
      },
      {
        "question": "AI · Laravel MCP [dangerous, oversized, sanctum, facing, apps, schemas, primitives]: vì sao debug bắt đầu từ evidence?",
        "answer": "Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version."
      }
    ],
    "apply": [
      {
        "question": "AI · Laravel MCP [discovers, invokes, servers, audit, capabilities, drift, publishing]: bước điều tra incident đầu tiên?",
        "answer": "Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version. Failure cần xác nhận: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context."
      },
      {
        "question": "AI · Laravel MCP [inspector, sanctum, facing, icons, discover, primitives, authorize]: pressure nào biện minh abstraction?",
        "answer": "Tools schema nhỏ, authorization tại server, resources read-only khi phù hợp, version contracts. Reconsider khi: Expose dangerous tool, trust client identity, oversized context, tool schema drift."
      },
      {
        "question": "AI · Laravel MCP [oversized, servers, audit, oauth, protocol, publishing, prompts]: regression test sau fix khóa gì?",
        "answer": "Boundary: MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit. Failure: Expose method qua MCP không có nghĩa model được quyền gọi nó với mọi resource/user context."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "AI · Laravel MCP [invokes, facing, icons, apps, clients, authorize, annotations]: causal mechanism cần nhớ?",
      "answer": "MCP server expose tools/resources/prompts qua protocol transport; client discovers capabilities rồi invokes/read theo schemas và auth boundary. Memory cue: discover → authorize → invoke → result"
    },
    {
      "question": "AI · Laravel MCP [sanctum, audit, oauth, capabilities, protect, prompts, dangerous]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Debug transport/session, capability discovery, schema mismatch, auth context, tool execution logs and client version."
    },
    {
      "question": "AI · Laravel MCP [servers, icons, apps, discover, schemas, annotations, discovers]: boundary nào tách framework và application?",
      "answer": "MCP capability là remote-facing interface; mỗi tool/resource phải có least-privilege authorization, validation và audit."
    }
  ],
  "interviewQuestions": [
    "Laravel MCP: mechanism nào quyết định behavior này?",
    "Laravel MCP: owner nào giữ state hoặc decision?",
    "Laravel MCP: failure nào cần tái hiện trước?",
    "Laravel MCP: trace nào bắt đầu tại API seam?",
    "Laravel MCP: evidence nào bác bỏ hypothesis đầu tiên?",
    "Laravel MCP: application code có thể xuyên boundary ở đâu?",
    "Laravel MCP: regression nào khóa failure quan trọng nhất?",
    "Laravel MCP: khi nào direct framework use tốt hơn abstraction?",
    "Laravel MCP: production signal nào khiến bạn đổi decision?",
    "Laravel MCP: dạy concept này bằng một memory cue?"
  ]
};
