window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["notifications"]={
  "title": "Notifications",
  "kind": "Digging Deeper",
  "level": "Official Laravel 13",
  "summary": "Notification định nghĩa message theo channel như mail/database/broadcast/Slack; notifiable quyết định routing destination.",
  "officialOutline": [
    "Introduction",
    "Generating Notifications",
    "Sending Notifications",
    "Notifiable Trait / Facade",
    "Delivery Channels",
    "Queueing / On-Demand",
    "Mail Notifications",
    "Markdown Mail",
    "Database Notifications",
    "Broadcast Notifications",
    "SMS / Slack",
    "Localizing Notifications",
    "Testing",
    "Notification Events",
    "Custom Channels"
  ],
  "visuals": [
    {
      "title": "Notifications — runtime mechanism",
      "nodes": [
        [
          "Caller intent",
          "Introduction"
        ],
        [
          "Public API",
          "Generating Notifications"
        ],
        [
          "Configuration / manager",
          "Sending Notifications"
        ],
        [
          "Concrete mechanism",
          "Markdown Mail"
        ],
        [
          "Side effect / state",
          "Notification Events"
        ],
        [
          "Normalized result",
          "Custom Channels"
        ]
      ]
    },
    {
      "title": "Notifications — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "Sending Notifications"
        ],
        [
          "Concept 03",
          "Queueing / On-Demand"
        ],
        [
          "Concept 04",
          "Markdown Mail"
        ],
        [
          "Concept 05",
          "Broadcast Notifications"
        ],
        [
          "Concept 06",
          "Testing"
        ],
        [
          "Concept 07",
          "Custom Channels"
        ]
      ]
    },
    {
      "title": "Notifications — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "Queueing / On-Demand"
        ],
        [
          "Runtime state",
          "Notifications"
        ],
        [
          "Advanced behavior",
          "SMS / Slack"
        ],
        [
          "Failure boundary",
          "Custom Channels"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Notifications — runtime mechanism",
    "nodes": [
      [
        "Caller intent",
        "Introduction"
      ],
      [
        "Public API",
        "Generating Notifications"
      ],
      [
        "Configuration / manager",
        "Sending Notifications"
      ],
      [
        "Concrete mechanism",
        "Markdown Mail"
      ],
      [
        "Side effect / state",
        "Notification Events"
      ],
      [
        "Normalized result",
        "Custom Channels"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Notifications: Notification định nghĩa message theo channel như mail/database/broadcast/Slack; notifiable quyết định routing destination. Memory: Mental model: notifiable + notification → via channels → channel drivers → delivery."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Notifications mechanism: Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery; runtime: Notification định nghĩa message theo channel như mail/database/broadcast/Slack; notifiable quyết định routing destination. Runtime checkpoints: Introduction → Generating Notifications → Sending Notifications → Markdown…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Notifications ownership: Notification là communication boundary; channel fan-out và preference policy nên explicit; seam: Notify model: notify → InvoicePaid. Notification là communication boundary; channel fan-out và preference policy nên explicit."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Notifications diagnostic: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries; failure: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Notifications / Notify model: Notify model: notify → InvoicePaid. Notification là communication boundary; channel fan-out và preference policy nên explicit."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Notifications misconception: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy; cost: Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Notifications interview: So sánh Notification với Mail/Event và giải thích channel fan-out; evidence: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Notifications root cause: Notifications: Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery. Root failure: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy. Decision: Notifications: Notification là communication boundary; channel fan-out và preference policy nên explicit. Integration decision: Notify model: notify → InvoicePaid."
    ]
  ],
  "codeSamples": [
    {
      "title": "Notify model",
      "language": "php",
      "code": "$user->notify(new InvoicePaid($invoice));",
      "explanation": "Digging Deeper · Notifications — Notify model. $user, ->notify, InvoicePaid. Mechanism: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/notifications"
  ],
  "learningGoals": [
    "Notifications: diễn giải mental model “Notification định nghĩa message theo channel như mail/database/broadcast/Slack; notifiable quyết định routing destination.”.",
    "Notifications: trace Introduction → Markdown Mail → Custom Channels; đánh dấu state/ownership handoff.",
    "Notifications: debug bằng “Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries.”.",
    "Notifications: phản biện “Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy.”."
  ],
  "checkpoints": [
    "Notifications: Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery.",
    "Notifications: Notification là communication boundary; channel fan-out và preference policy nên explicit.",
    "Notifications: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries.",
    "Notifications: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy."
  ],
  "readingPath": "Bắt đầu từ mental model của Notifications; đi qua Introduction → Markdown Mail → Custom Channels; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong Digging Deeper · Notifications: Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery; handoff kế tiếp là “Generating Notifications”.",
      "checkpoint": "Digging Deeper · Notifications [routenotificationfor, notifiable, notify, trait, destination, selection, channel] / “Introduction”: lifecycle thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/notifications#introduction",
      "checkpointAnswer": "Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery. Liên hệ với toàn bài: notification → channels → providers"
    },
    {
      "title": "Generating Notifications",
      "body": "Digging Deeper · Notifications / “Generating Notifications”: Notification là communication boundary; channel fan-out và preference policy nên explicit; tiếp tục ở “Sending Notifications” để xem responsibility đổi ra sao.",
      "checkpoint": "Digging Deeper · Notifications [localizing, notify, trait, notifications, markdown, channel, email] / “Generating Notifications”: evidence nào kiểm chứng Boundary?",
      "source": "https://laravel.com/docs/13.x/notifications#generating-notifications",
      "checkpointAnswer": "Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries. Riêng mục này, đối chiếu thêm: Notification là communication boundary; channel fan-out và preference policy nên explicit."
    },
    {
      "title": "Sending Notifications",
      "body": "Heading “Sending Notifications” của Digging Deeper · Notifications: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries; mục sau là “Notifiable Trait / Facade”.",
      "checkpoint": "Digging Deeper · Notifications [preference, trait, notifications, destination, sending, email, tung] / “Sending Notifications”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/notifications#sending-notifications",
      "checkpointAnswer": "Notification là communication boundary; channel fan-out và preference policy nên explicit. Mental model áp dụng tại “Sending Notifications”: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries."
    },
    {
      "title": "Notifiable Trait / Facade",
      "body": "Digging Deeper · Notifications — Notifiable Trait / Facade: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy; boundary tiếp theo nằm tại “Delivery Channels”.",
      "checkpoint": "Digging Deeper · Notifications [slack, notifications, destination, markdown, selection, tung, communication] / “Notifiable Trait / Facade”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/notifications#notifiable-trait-facade",
      "checkpointAnswer": "Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy. Vì vậy ở “Notifiable Trait / Facade”, cần kiểm tra: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy."
    },
    {
      "title": "Delivery Channels",
      "body": "“Delivery Channels” trong Digging Deeper · Notifications: Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state; handoff kế tiếp là “Queueing / On-Demand”.",
      "checkpoint": "Digging Deeper · Notifications [preference, trait, notifications, destination, sending, email, tung] / “Delivery Channels”: Boundary thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/notifications#delivery-channels",
      "checkpointAnswer": "Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state. Liên hệ với toàn bài: notification → channels → providers"
    },
    {
      "title": "Queueing / On-Demand",
      "body": "Digging Deeper · Notifications / “Queueing / On-Demand”: Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry; tiếp tục ở “Mail Notifications” để xem responsibility đổi ra sao.",
      "checkpoint": "Digging Deeper · Notifications [slack, notifications, destination, markdown, selection, tung, communication] / “Queueing / On-Demand”: evidence nào kiểm chứng Trade-off?",
      "source": "https://laravel.com/docs/13.x/notifications#queueing-on-demand",
      "checkpointAnswer": "Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries. Riêng mục này, đối chiếu thêm: Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry."
    },
    {
      "title": "Mail Notifications",
      "body": "Heading “Mail Notifications” của Digging Deeper · Notifications: notification → channels → providers; mục sau là “Markdown Mail”. Evidence cho Digging Deeper · Notifications / Mail Notifications: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries.",
      "checkpoint": "Digging Deeper · Notifications [cong, destination, markdown, sending, channel, communication, notifiable] / “Mail Notifications”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/notifications#mail-notifications",
      "checkpointAnswer": "Notification là communication boundary; channel fan-out và preference policy nên explicit. Mental model áp dụng tại “Mail Notifications”: notification → channels → providers"
    },
    {
      "title": "Markdown Mail",
      "body": "Digging Deeper · Notifications — Markdown Mail: Notification định nghĩa message theo channel như mail/database/broadcast/Slack; notifiable quyết định routing destination; boundary tiếp theo nằm tại “Database Notifications”.",
      "checkpoint": "Digging Deeper · Notifications [inconsistent, markdown, sending, selection, email, notifiable, notify] / “Markdown Mail”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/notifications#markdown-mail",
      "checkpointAnswer": "Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy. Vì vậy ở “Markdown Mail”, cần kiểm tra: Notification định nghĩa message theo channel như mail/database/broadcast/Slack; notifiable quyết định routing destination."
    },
    {
      "title": "Database Notifications",
      "body": "“Database Notifications” trong Digging Deeper · Notifications: Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery; handoff kế tiếp là “Broadcast Notifications”.",
      "checkpoint": "Digging Deeper · Notifications [cong, destination, markdown, sending, channel, communication, notifiable] / “Database Notifications”: Trade-off thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/notifications#database-notifications",
      "checkpointAnswer": "Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery. Liên hệ với toàn bài: notification → channels → providers"
    },
    {
      "title": "Broadcast Notifications",
      "body": "Digging Deeper · Notifications / “Broadcast Notifications”: Notification là communication boundary; channel fan-out và preference policy nên explicit; tiếp tục ở “SMS / Slack” để xem responsibility đổi ra sao.",
      "checkpoint": "Digging Deeper · Notifications [inconsistent, markdown, sending, selection, email, notifiable, notify] / “Broadcast Notifications”: evidence nào kiểm chứng Backpressure?",
      "source": "https://laravel.com/docs/13.x/notifications#broadcast-notifications",
      "checkpointAnswer": "Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries. Riêng mục này, đối chiếu thêm: Notification là communication boundary; channel fan-out và preference policy nên explicit."
    },
    {
      "title": "SMS / Slack",
      "body": "Heading “SMS / Slack” của Digging Deeper · Notifications: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries; mục sau là “Localizing Notifications”.",
      "checkpoint": "Digging Deeper · Notifications [broadcast, sending, selection, channel, tung, notify, trait] / “SMS / Slack”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/notifications#sms-slack",
      "checkpointAnswer": "Notification là communication boundary; channel fan-out và preference policy nên explicit. Mental model áp dụng tại “SMS / Slack”: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries."
    },
    {
      "title": "Localizing Notifications",
      "body": "Digging Deeper · Notifications — Localizing Notifications: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy; boundary tiếp theo nằm tại “Testing”.",
      "checkpoint": "Digging Deeper · Notifications [retries, selection, channel, email, communication, trait, notifications] / “Localizing Notifications”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/notifications#localizing-notifications",
      "checkpointAnswer": "Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy. Vì vậy ở “Localizing Notifications”, cần kiểm tra: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy."
    },
    {
      "title": "Testing",
      "body": "“Testing” trong Digging Deeper · Notifications: Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state; handoff kế tiếp là “Notification Events”.",
      "checkpoint": "Digging Deeper · Notifications [broadcast, sending, selection, channel, tung, notify, trait] / “Testing”: Backpressure thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/notifications#testing",
      "checkpointAnswer": "Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state. Liên hệ với toàn bài: notification → channels → providers"
    },
    {
      "title": "Notification Events",
      "body": "Digging Deeper · Notifications / “Notification Events”: Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry; tiếp tục ở “Custom Channels” để xem responsibility đổi ra sao.",
      "checkpoint": "Digging Deeper · Notifications [retries, selection, channel, email, communication, trait, notifications] / “Notification Events”: evidence nào kiểm chứng Correlation ID?",
      "source": "https://laravel.com/docs/13.x/notifications#notification-events",
      "checkpointAnswer": "Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries. Riêng mục này, đối chiếu thêm: Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry."
    },
    {
      "title": "Custom Channels",
      "body": "Heading “Custom Channels” của Digging Deeper · Notifications: notification → channels → providers; dùng notification → channels → providers để tự kiểm. Evidence cho Digging Deeper · Notifications / Custom Channels: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries.",
      "checkpoint": "Digging Deeper · Notifications [thai, channel, email, tung, notifiable, notifications, destination] / “Custom Channels”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/notifications#custom-channels",
      "checkpointAnswer": "Notification là communication boundary; channel fan-out và preference policy nên explicit. Mental model áp dụng tại “Custom Channels”: notification → channels → providers"
    }
  ],
  "mastery": {
    "mechanism": "Notification chọn delivery channels per notifiable; mỗi channel chuyển notification thành mail/database/broadcast/... representation.",
    "usage": "Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state.",
    "pitfalls": "Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry.",
    "interview": "So sánh Notification với Mail/Event và giải thích channel fan-out.",
    "memory": "notifiable + notification → via channels → channel drivers → delivery"
  },
  "memoryAnchors": [
    "Mental model: notifiable + notification → via channels → channel drivers → delivery",
    "Dùng đúng: Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state.",
    "Cảnh báo: Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry.",
    "Notifications: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "Digging Deeper · Notifications · incident investigation",
      "scenario": "Incident Digging Deeper · Notifications: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy.",
      "symptoms": [
        "Digging Deeper · Notifications: symptom cần đối chiếu với owner — Notification là communication boundary; channel fan-out và preference policy nên explicit.",
        "Digging Deeper · Notifications: runtime evidence — Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery.",
        "Digging Deeper · Notifications: failure hypothesis — Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy."
      ],
      "evidence": [
        "Digging Deeper · Notifications: evidence ưu tiên — Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries.",
        "Digging Deeper · Notifications: expected invariant — notification → channels → providers",
        "Digging Deeper · Notifications: usage contract liên quan — Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state."
      ],
      "tasks": [
        "Digging Deeper · Notifications task owner: đối chiếu Notification là communication boundary; channel fan-out và preference policy nên explicit.",
        "Digging Deeper · Notifications task timeline: trace Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery.",
        "Digging Deeper · Notifications task reproduction: tái hiện Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy.",
        "Digging Deeper · Notifications task regression: khóa evidence Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries."
      ],
      "rootCause": "Digging Deeper · Notifications root-cause hypothesis: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy. Evidence: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries.",
      "decision": "Correction nên phục hồi boundary của Digging Deeper · Notifications: Notification là communication boundary; channel fan-out và preference policy nên explicit.",
      "solution": [
        "Sửa đúng owner theo boundary: Notification là communication boundary; channel fan-out và preference policy nên explicit.",
        "Giữ runtime contract được mô tả bởi: Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery.",
        "Thêm observability/regression dựa trên: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries."
      ],
      "verification": [
        "Digging Deeper · Notifications verification trước sửa: chứng minh Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy.",
        "Digging Deeper · Notifications verification boundary: assert Notification là communication boundary; channel fan-out và preference policy nên explicit.",
        "Digging Deeper · Notifications verification sau sửa: quan sát Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries."
      ],
      "tradeoffs": [
        "Correctness: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy.",
        "Boundary: Notification là communication boundary; channel fan-out và preference policy nên explicit.",
        "Operational visibility: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries."
      ],
      "interview": "Digging Deeper · Notifications incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Digging Deeper · Notifications · design review",
      "scenario": "Design pressure Digging Deeper · Notifications: Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state. Counter-signal: Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry.",
      "symptoms": [
        "Digging Deeper · Notifications: change pressure chạm vào usage contract — Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state.",
        "Digging Deeper · Notifications: complexity warning — Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry.",
        "Digging Deeper · Notifications: invariant cần bảo toàn — notification → channels → providers"
      ],
      "evidence": [
        "Digging Deeper · Notifications: cơ chế hiện tại — Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery.",
        "Digging Deeper · Notifications: ownership hiện tại — Notification là communication boundary; channel fan-out và preference policy nên explicit.",
        "Digging Deeper · Notifications: design evidence — Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries."
      ],
      "tasks": [
        "Digging Deeper · Notifications design task volatility: kiểm tra Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry.",
        "Digging Deeper · Notifications design task direction: giữ Notification là communication boundary; channel fan-out và preference policy nên explicit.",
        "Digging Deeper · Notifications design task alternative: so sánh với Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state.",
        "Digging Deeper · Notifications design task revisit: theo dõi Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries."
      ],
      "rootCause": "Digging Deeper · Notifications design diagnosis: Notification là communication boundary; channel fan-out và preference policy nên explicit. Failure pressure: Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry.",
      "decision": "Decision rule: Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state. Counter-signal cần cân nhắc: Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry.",
      "solution": [
        "Giữ invariant notification → channels → providers khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Notification là communication boundary; channel fan-out và preference policy nên explicit.",
        "Không che mất evidence vận hành: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries."
      ],
      "verification": [
        "Digging Deeper · Notifications design verification contract: Notification là communication boundary; channel fan-out và preference policy nên explicit.",
        "Digging Deeper · Notifications design verification integration: Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery.",
        "Digging Deeper · Notifications design verification regression: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy."
      ],
      "tradeoffs": [
        "Simplicity: Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state.",
        "Indirection/coupling: Notification là communication boundary; channel fan-out và preference policy nên explicit.",
        "Failure/maintenance cost: Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry."
      ],
      "interview": "Digging Deeper · Notifications design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery.",
    "Ownership — Notification là communication boundary; channel fan-out và preference policy nên explicit.",
    "Failure — Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy.",
    "Evidence — Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries.",
    "Usage decision — Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state.",
    "Memory cue — notification → channels → providers"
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
    "Backpressure",
    "Retry Policy",
    "At-least-once Delivery",
    "Cache Stampede",
    "Correlation ID",
    "Async Boundary",
    "Distributed Lock",
    "Cache Invalidation"
  ],
  "deepDive": {
    "mechanism": "Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery.",
    "boundary": "Notification là communication boundary; channel fan-out và preference policy nên explicit.",
    "diagnostic": "Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries.",
    "misconception": "Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy.",
    "memory": "notification → channels → providers"
  },
  "advancedStudy": {
    "mechanismChain": "Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery.",
    "runtimeTrace": "Notification định nghĩa message theo channel như mail/database/broadcast/Slack; notifiable quyết định routing destination. Runtime lens: notification → channels → providers",
    "ownership": "Notification là communication boundary; channel fan-out và preference policy nên explicit.",
    "diagnosticPlaybook": "Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries.",
    "misconception": "Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy.",
    "apiBoundary": "Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state. Notification là communication boundary; channel fan-out và preference policy nên explicit.",
    "failureContract": "Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry. Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy.",
    "productionQA": [
      {
        "question": "Digging Deeper · Notifications [routenotificationfor, notifiable, notify, trait, destination, selection, channel] — Debug Notifications: với Boundary, kiểm state hay config trước?",
        "answer": "Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries. Failure contract: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy."
      },
      {
        "question": "Digging Deeper · Notifications [communication, preference, slack, cong, broadcast, channels, demand]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Notification định nghĩa message theo channel như mail/database/broadcast/Slack; notifiable quyết định routing destination. Owner/boundary: Notification là communication boundary; channel fan-out và preference policy nên explicit. Evidence: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries."
      },
      {
        "question": "Digging Deeper · Notifications [localizing, notify, trait, notifications, markdown, channel, email]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy. Boundary cần assert: Notification là communication boundary; channel fan-out và preference policy nên explicit."
      },
      {
        "question": "Digging Deeper · Notifications [notifiable, slack, cong, inconsistent, retries, demand, trang]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state. Reconsider khi: Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "Digging Deeper · Notifications [inconsistent, markdown, sending, selection, email, notifiable, notify] — Notifications: Runtime quyết định behavior ở bước nào?",
      "expectedAnswer": "Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery. Memory cue: notification → channels → providers",
      "seniorSignal": "Digging Deeper · Notifications · senior 1: Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery.",
      "followUp": "Digging Deeper · Notifications · follow-up 1: nếu “Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy,” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Notifications [destination, retries, thai, channels, trang, preference, slack] — Notifications chia framework responsibility và application responsibility thế nào?",
      "expectedAnswer": "Notification là communication boundary; channel fan-out và preference policy nên explicit.",
      "seniorSignal": "Digging Deeper · Notifications · senior 2: Notification là communication boundary; channel fan-out và preference policy nên explicit.",
      "followUp": "Digging Deeper · Notifications · follow-up 2: nếu “Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries,” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Notifications [broadcast, sending, selection, channel, tung, notify, trait] — Incident Notifications: evidence đầu tiên cho Boundary là gì?",
      "expectedAnswer": "Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries.",
      "seniorSignal": "Digging Deeper · Notifications · senior 3: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries.",
      "followUp": "Digging Deeper · Notifications · follow-up 3: nếu “Notification là communication boundary; channel fan-out và preference policy nên explicit,” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Notifications [markdown, thai, channels, demand, routenotificationfor, slack, cong] — Notifications: happy path nào có thể vỡ khi Invariant đổi?",
      "expectedAnswer": "Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy. Mechanism liên quan: Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery.",
      "seniorSignal": "Digging Deeper · Notifications · senior 4: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy.",
      "followUp": "Digging Deeper · Notifications · follow-up 4: nếu “Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery,” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Notifications [retries, selection, channel, email, communication, trait, notifications] — Digging Deeper · Notifications: sample “Notify model” dùng $user, ->notify, InvoicePaid; boundary Failure Mode ở đâu?",
      "expectedAnswer": "Digging Deeper · Notifications — Notify model. $user, ->notify, InvoicePaid. Mechanism: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries.",
      "seniorSignal": "Digging Deeper · Notifications · senior 5: Digging Deeper · Notifications — Notify model. $user, ->notify, InvoicePaid. Mechanism: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries.",
      "followUp": "Digging Deeper · Notifications · follow-up 5: nếu “Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry,” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Notifications [sending, channels, demand, trang, localizing, cong, inconsistent] — Digging Deeper · Notifications: state nào đổi quanh Invariant?",
      "expectedAnswer": "Notification định nghĩa message theo channel như mail/database/broadcast/Slack; notifiable quyết định routing destination. Owner: Notification là communication boundary; channel fan-out và preference policy nên explicit.",
      "seniorSignal": "Digging Deeper · Notifications · senior 6: Notification định nghĩa message theo channel như mail/database/broadcast/Slack; notifiable quyết định routing destination.",
      "followUp": "Digging Deeper · Notifications · follow-up 6: nếu “notification → channels → providers” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Notifications [thai, channel, email, tung, notifiable, notifications, destination] — Digging Deeper · Notifications: direct API cho integration hay abstraction cho Boundary?",
      "expectedAnswer": "Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state. Cost/failure: Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry.",
      "seniorSignal": "Digging Deeper · Notifications · senior 7: Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state.",
      "followUp": "Digging Deeper · Notifications · follow-up 7: nếu “Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry,” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Notifications [selection, demand, trang, routenotificationfor, preference, inconsistent, broadcast] — Digging Deeper · Notifications: hypothesis cho incident Trade-off là gì?",
      "expectedAnswer": "Failure: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy. Evidence: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries.",
      "seniorSignal": "Digging Deeper · Notifications · senior 8: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries.",
      "followUp": "Digging Deeper · Notifications · follow-up 8: nếu “Notification là communication boundary; channel fan-out và preference policy nên explicit,” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Notifications [channels, email, tung, communication, notify, destination, markdown] — Digging Deeper · Notifications: Side Effect đổi trong Digging Deeper · Notifications, invariant Lifecycle nào phải giữ?",
      "expectedAnswer": "Invariant: notification → channels → providers Boundary: Notification là communication boundary; channel fan-out và preference policy nên explicit.",
      "seniorSignal": "Digging Deeper · Notifications · senior 9: Notification là communication boundary; channel fan-out và preference policy nên explicit.",
      "followUp": "Digging Deeper · Notifications · follow-up 9: nếu “Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state,” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Notifications [channel, trang, routenotificationfor, localizing, slack, broadcast, retries] — Giải thích Digging Deeper · Notifications trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery. Failure: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy. Evidence: Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries.",
      "seniorSignal": "Digging Deeper · Notifications · senior 10: notification → channels → providers",
      "followUp": "Digging Deeper · Notifications · follow-up 10: nếu “Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "Digging Deeper · Notifications [demand, tung, communication, notifiable, trait, markdown, sending]: cơ chế cốt lõi là gì?",
        "answer": "Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery."
      },
      {
        "question": "Digging Deeper · Notifications [email, routenotificationfor, localizing, preference, cong, retries, thai]: owner quan trọng nhất là ai?",
        "answer": "Notification là communication boundary; channel fan-out và preference policy nên explicit."
      },
      {
        "question": "Digging Deeper · Notifications [trang, communication, notifiable, notify, notifications, sending, selection]: failure nào cần nhớ?",
        "answer": "Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy."
      }
    ],
    "explain": [
      {
        "question": "Digging Deeper · Notifications [tung, localizing, preference, slack, inconsistent, thai, channels]: trace runtime theo mental model nào?",
        "answer": "Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery. Memory cue: notification → channels → providers"
      },
      {
        "question": "Digging Deeper · Notifications [routenotificationfor, notifiable, notify, trait, destination, selection, channel]: vì sao ownership đặt như vậy?",
        "answer": "Notification là communication boundary; channel fan-out và preference policy nên explicit."
      },
      {
        "question": "Digging Deeper · Notifications [communication, preference, slack, cong, broadcast, channels, demand]: vì sao debug bắt đầu từ evidence?",
        "answer": "Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries."
      }
    ],
    "apply": [
      {
        "question": "Digging Deeper · Notifications [localizing, notify, trait, notifications, markdown, channel, email]: bước điều tra incident đầu tiên?",
        "answer": "Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries. Failure cần xác nhận: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy."
      },
      {
        "question": "Digging Deeper · Notifications [notifiable, slack, cong, inconsistent, retries, demand, trang]: pressure nào biện minh abstraction?",
        "answer": "Tách channel payload rõ; queue khi external I/O; via() quyết định channels theo user/state. Reconsider khi: Một notification làm quá nhiều; inconsistent channel payload; duplicate notifications on retry."
      },
      {
        "question": "Digging Deeper · Notifications [preference, trait, notifications, destination, sending, email, tung]: regression test sau fix khóa gì?",
        "answer": "Boundary: Notification là communication boundary; channel fan-out và preference policy nên explicit. Failure: Một notification nhiều channel không có atomic delivery; email thành công và SMS fail là trạng thái hợp lệ cần policy."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Digging Deeper · Notifications [notify, cong, inconsistent, broadcast, thai, trang, routenotificationfor]: causal mechanism cần nhớ?",
      "answer": "Notification chọn channels per notifiable, format payload từng channel và có thể queue delivery. Memory cue: notification → channels → providers"
    },
    {
      "question": "Digging Deeper · Notifications [slack, notifications, destination, markdown, selection, tung, communication]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Debug via() channel selection, routeNotificationFor, queued jobs, provider response và duplicate retries."
    },
    {
      "question": "Digging Deeper · Notifications [trait, inconsistent, broadcast, retries, channels, routenotificationfor, localizing]: boundary nào tách framework và application?",
      "answer": "Notification là communication boundary; channel fan-out và preference policy nên explicit."
    }
  ],
  "interviewQuestions": [
    "Notifications: mechanism nào quyết định behavior này?",
    "Notifications: owner nào giữ state hoặc decision?",
    "Notifications: failure nào cần tái hiện trước?",
    "Notifications: trace nào bắt đầu tại API seam?",
    "Notifications: evidence nào bác bỏ hypothesis đầu tiên?",
    "Notifications: application code có thể xuyên boundary ở đâu?",
    "Notifications: regression nào khóa failure quan trọng nhất?",
    "Notifications: khi nào direct framework use tốt hơn abstraction?",
    "Notifications: production signal nào khiến bạn đổi decision?",
    "Notifications: dạy concept này bằng một memory cue?"
  ]
};
