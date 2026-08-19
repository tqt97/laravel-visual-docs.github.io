window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["password-reset"]={
  "title": "Password Reset",
  "kind": "Security",
  "level": "Official Laravel 13",
  "summary": "Password broker tạo token reset, lưu/kiểm token và gửi notification; reset flow phải chống enumeration, expire token và cập nhật credential an toàn.",
  "officialOutline": [
    "Introduction",
    "Configuration / Driver Prerequisites",
    "Model Preparation",
    "Trusted Hosts",
    "Routing",
    "Requesting Reset Link",
    "Resetting Password",
    "Deleting Expired Tokens",
    "Customization"
  ],
  "visuals": [
    {
      "title": "Password Reset — runtime mechanism",
      "nodes": [
        [
          "Untrusted request",
          "Introduction"
        ],
        [
          "Identity / token",
          "Configuration / Driver Prerequisites"
        ],
        [
          "Security mechanism",
          "Model Preparation"
        ],
        [
          "Policy / verification",
          "Routing"
        ],
        [
          "State change",
          "Deleting Expired Tokens"
        ],
        [
          "Allowed / denied",
          "Customization"
        ]
      ]
    },
    {
      "title": "Password Reset — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "Configuration / Driver Prerequisites"
        ],
        [
          "Concept 03",
          "Trusted Hosts"
        ],
        [
          "Concept 04",
          "Routing"
        ],
        [
          "Concept 05",
          "Requesting Reset Link"
        ],
        [
          "Concept 06",
          "Deleting Expired Tokens"
        ],
        [
          "Concept 07",
          "Customization"
        ]
      ]
    },
    {
      "title": "Password Reset — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "Trusted Hosts"
        ],
        [
          "Runtime state",
          "Password Reset"
        ],
        [
          "Advanced behavior",
          "Resetting Password"
        ],
        [
          "Failure boundary",
          "Customization"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Password Reset — runtime mechanism",
    "nodes": [
      [
        "Untrusted request",
        "Introduction"
      ],
      [
        "Identity / token",
        "Configuration / Driver Prerequisites"
      ],
      [
        "Security mechanism",
        "Model Preparation"
      ],
      [
        "Policy / verification",
        "Routing"
      ],
      [
        "State change",
        "Deleting Expired Tokens"
      ],
      [
        "Allowed / denied",
        "Customization"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Password Reset: Password broker tạo token reset, lưu/kiểm token và gửi notification; reset flow phải chống enumeration, expire token và cập nhật credential an toàn. Memory: Mental model: email → broker/repository → token → signed-ish reset flow → update password."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Password Reset mechanism: Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy; runtime: Password broker tạo token reset, lưu/kiểm token và gửi notification; reset flow phải chống enumeration, expire token và cập nhật credential an toàn. Runtime…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Password Reset ownership: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng; seam: Send reset link: Password → sendResetLink. Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Password Reset diagnostic: Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue; failure: Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Password Reset / Send reset link: Send reset link: Password → sendResetLink. Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Password Reset misconception: Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential; cost: User enumeration; token leak/log; reset link host sai; token store cleanup."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Password Reset interview: Trace request reset → broker token → notification → verify → password update; evidence: Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Password Reset root cause: Password Reset: Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy. Root failure: Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential. Decision: Password Reset: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng. Integration decision: Send reset link: Password → sendResetLink."
    ]
  ],
  "codeSamples": [
    {
      "title": "Send reset link",
      "language": "php",
      "code": "$status = Password::sendResetLink(['email' => $email]);",
      "explanation": "Security · Password Reset — Send reset link. $status, Password::sendResetLink, $email. Mechanism: User enumeration; token leak/log; reset link host sai; token store cleanup."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/passwords"
  ],
  "learningGoals": [
    "Password Reset: diễn giải mental model “Password broker tạo token reset, lưu/kiểm token và gửi notification; reset flow phải chống enumeration, expire token và cập nhật credential an toàn.”.",
    "Password Reset: trace Introduction → Routing → Customization; đánh dấu state/ownership handoff.",
    "Password Reset: debug bằng “Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue.”.",
    "Password Reset: phản biện “Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential.”."
  ],
  "checkpoints": [
    "Password Reset: Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy.",
    "Password Reset: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
    "Password Reset: Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue.",
    "Password Reset: Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential."
  ],
  "readingPath": "Bắt đầu từ mental model của Password Reset; đi qua Introduction → Routing → Customization; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong Security · Password Reset: Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy; handoff kế tiếp là “Configuration / Driver Prerequisites”.",
      "checkpoint": "Security · Password Reset [enumeration, harmless, account, deliver, tokens, hashed, hosts] / “Introduction”: boundary thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/passwords#introduction",
      "checkpointAnswer": "Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy. Liên hệ với toàn bài: request token → deliver → verify → rotate password"
    },
    {
      "title": "Configuration / Driver Prerequisites",
      "body": "Security · Password Reset / “Configuration / Driver Prerequisites”: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng; tiếp tục ở “Model Preparation” để xem responsibility đổi ra sao.",
      "checkpoint": "Security · Password Reset [requesting, account, deliver, broker, preparation, hosts, prerequisites] / “Configuration / Driver Prerequisites”: evidence nào kiểm chứng contract?",
      "source": "https://laravel.com/docs/13.x/passwords#configuration-driver-prerequisites",
      "checkpointAnswer": "Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue. Riêng mục này, đối chiếu thêm: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng."
    },
    {
      "title": "Model Preparation",
      "body": "Heading “Model Preparation” của Security · Password Reset: Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue; mục sau là “Trusted Hosts”.",
      "checkpoint": "Security · Password Reset [recovery, deliver, broker, tokens, temporary, prerequisites, remember] / “Model Preparation”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/passwords#model-preparation",
      "checkpointAnswer": "Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng. Mental model áp dụng tại “Model Preparation”: Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue."
    },
    {
      "title": "Trusted Hosts",
      "body": "Security · Password Reset — Trusted Hosts: Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential; boundary tiếp theo nằm tại “Routing”. Evidence cho Security · Password Reset / Trusted Hosts: Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue.",
      "checkpoint": "Security · Password Reset [cleanup, broker, tokens, preparation, hashed, remember, invalidate] / “Trusted Hosts”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/passwords#trusted-hosts",
      "checkpointAnswer": "Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential. Vì vậy ở “Trusted Hosts”, cần kiểm tra: Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential."
    },
    {
      "title": "Routing",
      "body": "“Routing” trong Security · Password Reset: Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed; handoff kế tiếp là “Requesting Reset Link”.",
      "checkpoint": "Security · Password Reset [recovery, deliver, broker, tokens, temporary, prerequisites, remember] / “Routing”: contract thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/passwords#routing",
      "checkpointAnswer": "Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed. Liên hệ với toàn bài: request token → deliver → verify → rotate password"
    },
    {
      "title": "Requesting Reset Link",
      "body": "Security · Password Reset / “Requesting Reset Link”: User enumeration; token leak/log; reset link host sai; token store cleanup; tiếp tục ở “Resetting Password” để xem responsibility đổi ra sao.",
      "checkpoint": "Security · Password Reset [cleanup, broker, tokens, preparation, hashed, remember, invalidate] / “Requesting Reset Link”: evidence nào kiểm chứng Runtime?",
      "source": "https://laravel.com/docs/13.x/passwords#requesting-reset-link",
      "checkpointAnswer": "Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue. Riêng mục này, đối chiếu thêm: User enumeration; token leak/log; reset link host sai; token store cleanup."
    },
    {
      "title": "Resetting Password",
      "body": "Heading “Resetting Password” của Security · Password Reset: request token → deliver → verify → rotate password; mục sau là “Deleting Expired Tokens”. Evidence cho Security · Password Reset / Resetting Password: Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue.",
      "checkpoint": "Security · Password Reset [expired, tokens, preparation, temporary, hosts, invalidate, harmless] / “Resetting Password”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/passwords#resetting-password",
      "checkpointAnswer": "Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng. Mental model áp dụng tại “Resetting Password”: request token → deliver → verify → rotate password"
    },
    {
      "title": "Deleting Expired Tokens",
      "body": "Security · Password Reset — Deleting Expired Tokens: Password broker tạo token reset, lưu/kiểm token và gửi notification; reset flow phải chống enumeration, expire token và cập nhật credential an toàn; boundary tiếp theo nằm tại “Customization”.",
      "checkpoint": "Security · Password Reset [needed, preparation, temporary, hashed, prerequisites, harmless, account] / “Deleting Expired Tokens”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/passwords#deleting-expired-tokens",
      "checkpointAnswer": "Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential. Vì vậy ở “Deleting Expired Tokens”, cần kiểm tra: Password broker tạo token reset, lưu/kiểm token và gửi notification; reset flow phải chống enumeration, expire token và cập nhật credential an toàn."
    },
    {
      "title": "Customization",
      "body": "“Customization” trong Security · Password Reset: Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy; đây là checkpoint cuối của outline.",
      "checkpoint": "Security · Password Reset [expired, tokens, preparation, temporary, hosts, invalidate, harmless] / “Customization”: Runtime thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/passwords#customization",
      "checkpointAnswer": "Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy. Liên hệ với toàn bài: request token → deliver → verify → rotate password"
    }
  ],
  "mastery": {
    "mechanism": "Password broker tạo token, lưu hashed token/repository state và gửi reset notification; reset route verify token + user rồi update password.",
    "usage": "Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed.",
    "pitfalls": "User enumeration; token leak/log; reset link host sai; token store cleanup.",
    "interview": "Trace request reset → broker token → notification → verify → password update.",
    "memory": "email → broker/repository → token → signed-ish reset flow → update password"
  },
  "memoryAnchors": [
    "Mental model: email → broker/repository → token → signed-ish reset flow → update password",
    "Dùng đúng: Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed.",
    "Cảnh báo: User enumeration; token leak/log; reset link host sai; token store cleanup.",
    "Password Reset: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "Security · Password Reset · incident investigation",
      "scenario": "Incident Security · Password Reset: Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential.",
      "symptoms": [
        "Security · Password Reset: symptom cần đối chiếu với owner — Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
        "Security · Password Reset: runtime evidence — Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy.",
        "Security · Password Reset: failure hypothesis — Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential."
      ],
      "evidence": [
        "Security · Password Reset: evidence ưu tiên — Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue.",
        "Security · Password Reset: expected invariant — request token → deliver → verify → rotate password",
        "Security · Password Reset: usage contract liên quan — Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed."
      ],
      "tasks": [
        "Security · Password Reset task owner: đối chiếu Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
        "Security · Password Reset task timeline: trace Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy.",
        "Security · Password Reset task reproduction: tái hiện Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential.",
        "Security · Password Reset task regression: khóa evidence Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue."
      ],
      "rootCause": "Security · Password Reset root-cause hypothesis: Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential. Evidence: Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue.",
      "decision": "Correction nên phục hồi boundary của Security · Password Reset: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
      "solution": [
        "Sửa đúng owner theo boundary: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
        "Giữ runtime contract được mô tả bởi: Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy.",
        "Thêm observability/regression dựa trên: Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue."
      ],
      "verification": [
        "Security · Password Reset verification trước sửa: chứng minh Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential.",
        "Security · Password Reset verification boundary: assert Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
        "Security · Password Reset verification sau sửa: quan sát Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue."
      ],
      "tradeoffs": [
        "Correctness: Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential.",
        "Boundary: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
        "Operational visibility: Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue."
      ],
      "interview": "Security · Password Reset incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Security · Password Reset · design review",
      "scenario": "Design pressure Security · Password Reset: Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed. Counter-signal: User enumeration; token leak/log; reset link host sai; token store cleanup.",
      "symptoms": [
        "Security · Password Reset: change pressure chạm vào usage contract — Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed.",
        "Security · Password Reset: complexity warning — User enumeration; token leak/log; reset link host sai; token store cleanup.",
        "Security · Password Reset: invariant cần bảo toàn — request token → deliver → verify → rotate password"
      ],
      "evidence": [
        "Security · Password Reset: cơ chế hiện tại — Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy.",
        "Security · Password Reset: ownership hiện tại — Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
        "Security · Password Reset: design evidence — Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue."
      ],
      "tasks": [
        "Security · Password Reset design task volatility: kiểm tra User enumeration; token leak/log; reset link host sai; token store cleanup.",
        "Security · Password Reset design task direction: giữ Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
        "Security · Password Reset design task alternative: so sánh với Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed.",
        "Security · Password Reset design task revisit: theo dõi Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue."
      ],
      "rootCause": "Security · Password Reset design diagnosis: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng. Failure pressure: User enumeration; token leak/log; reset link host sai; token store cleanup.",
      "decision": "Decision rule: Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed. Counter-signal cần cân nhắc: User enumeration; token leak/log; reset link host sai; token store cleanup.",
      "solution": [
        "Giữ invariant request token → deliver → verify → rotate password khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
        "Không che mất evidence vận hành: Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue."
      ],
      "verification": [
        "Security · Password Reset design verification contract: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
        "Security · Password Reset design verification integration: Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy.",
        "Security · Password Reset design verification regression: Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential."
      ],
      "tradeoffs": [
        "Simplicity: Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed.",
        "Indirection/coupling: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
        "Failure/maintenance cost: User enumeration; token leak/log; reset link host sai; token store cleanup."
      ],
      "interview": "Security · Password Reset design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy.",
    "Ownership — Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
    "Failure — Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential.",
    "Evidence — Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue.",
    "Usage decision — Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed.",
    "Memory cue — request token → deliver → verify → rotate password"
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
    "mechanism": "Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy.",
    "boundary": "Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
    "diagnostic": "Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue.",
    "misconception": "Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential.",
    "memory": "request token → deliver → verify → rotate password"
  },
  "advancedStudy": {
    "mechanismChain": "Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy.",
    "runtimeTrace": "Password broker tạo token reset, lưu/kiểm token và gửi notification; reset flow phải chống enumeration, expire token và cập nhật credential an toàn. Runtime lens: request token → deliver → verify → rotate password",
    "ownership": "Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
    "diagnosticPlaybook": "Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue.",
    "misconception": "Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential.",
    "apiBoundary": "Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed. Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
    "failureContract": "User enumeration; token leak/log; reset link host sai; token store cleanup. Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential.",
    "productionQA": [
      {
        "question": "Security · Password Reset [enumeration, harmless, account, deliver, tokens, hashed, hosts] — Password Reset: observable evidence nào đáng tin trước khi sửa code?",
        "answer": "Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue. Failure contract: Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential."
      },
      {
        "question": "Security · Password Reset [invalidate, recovery, cleanup, expired, normalization, rotate, link]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Password broker tạo token reset, lưu/kiểm token và gửi notification; reset flow phải chống enumeration, expire token và cập nhật credential an toàn. Owner/boundary: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng. Evidence: Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue."
      },
      {
        "question": "Security · Password Reset [requesting, account, deliver, broker, preparation, hosts, prerequisites]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential. Boundary cần assert: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng."
      },
      {
        "question": "Security · Password Reset [harmless, cleanup, expired, needed, resetting, link, identifier]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed. Reconsider khi: User enumeration; token leak/log; reset link host sai; token store cleanup."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "Security · Password Reset [needed, preparation, temporary, hashed, prerequisites, harmless, account] — Password Reset: Lifecycle giữ vai trò gì trong runtime?",
      "expectedAnswer": "Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy. Memory cue: request token → deliver → verify → rotate password",
      "seniorSignal": "Security · Password Reset · senior 1: Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy.",
      "followUp": "Security · Password Reset · follow-up 1: nếu “Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential,” đổi, retest điều gì?"
    },
    {
      "question": "Security · Password Reset [tokens, resetting, expire, rotate, identifier, recovery, cleanup] — Password Reset: ai sở hữu Runtime và ai chỉ consume nó?",
      "expectedAnswer": "Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
      "seniorSignal": "Security · Password Reset · senior 2: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
      "followUp": "Security · Password Reset · follow-up 2: nếu “Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue,” đổi, retest điều gì?"
    },
    {
      "question": "Security · Password Reset [normalization, temporary, hashed, hosts, remember, account, deliver] — Password Reset: signal nào chứng minh lỗi thuộc Lifecycle?",
      "expectedAnswer": "Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue.",
      "seniorSignal": "Security · Password Reset · senior 3: Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue.",
      "followUp": "Security · Password Reset · follow-up 3: nếu “Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng,” đổi, retest điều gì?"
    },
    {
      "question": "Security · Password Reset [preparation, expire, rotate, link, enumeration, cleanup, expired] — Misconception nguy hiểm nhất về Password Reset là gì?",
      "expectedAnswer": "Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential. Mechanism liên quan: Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy.",
      "seniorSignal": "Security · Password Reset · senior 4: Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential.",
      "followUp": "Security · Password Reset · follow-up 4: nếu “Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy,” đổi, retest điều gì?"
    },
    {
      "question": "Security · Password Reset [resetting, hashed, hosts, prerequisites, invalidate, deliver, broker] — Security · Password Reset: sample “Send reset link” dùng $status, Password::sendResetLink, $email; boundary Lifecycle ở đâu?",
      "expectedAnswer": "Security · Password Reset — Send reset link. $status, Password::sendResetLink, $email. Mechanism: User enumeration; token leak/log; reset link host sai; token store cleanup.",
      "seniorSignal": "Security · Password Reset · senior 5: Security · Password Reset — Send reset link. $status, Password::sendResetLink, $email. Mechanism: User enumeration; token leak/log; reset link host sai; token store cleanup.",
      "followUp": "Security · Password Reset · follow-up 5: nếu “User enumeration; token leak/log; reset link host sai; token store cleanup,” đổi, retest điều gì?"
    },
    {
      "question": "Security · Password Reset [temporary, rotate, link, identifier, requesting, expired, needed] — Security · Password Reset: state nào đổi quanh lifecycle?",
      "expectedAnswer": "Password broker tạo token reset, lưu/kiểm token và gửi notification; reset flow phải chống enumeration, expire token và cập nhật credential an toàn. Owner: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
      "seniorSignal": "Security · Password Reset · senior 6: Password broker tạo token reset, lưu/kiểm token và gửi notification; reset flow phải chống enumeration, expire token và cập nhật credential an toàn.",
      "followUp": "Security · Password Reset · follow-up 6: nếu “request token → deliver → verify → rotate password” đổi, retest điều gì?"
    },
    {
      "question": "Security · Password Reset [expire, hosts, prerequisites, remember, harmless, broker, tokens] — Security · Password Reset: direct API cho state hay abstraction cho contract?",
      "expectedAnswer": "Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed. Cost/failure: User enumeration; token leak/log; reset link host sai; token store cleanup.",
      "seniorSignal": "Security · Password Reset · senior 7: Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed.",
      "followUp": "Security · Password Reset · follow-up 7: nếu “User enumeration; token leak/log; reset link host sai; token store cleanup,” đổi, retest điều gì?"
    },
    {
      "question": "Security · Password Reset [hashed, link, identifier, enumeration, recovery, needed, normalization] — Security · Password Reset: hypothesis cho incident Runtime là gì?",
      "expectedAnswer": "Failure: Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential. Evidence: Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue.",
      "seniorSignal": "Security · Password Reset · senior 8: Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue.",
      "followUp": "Security · Password Reset · follow-up 8: nếu “Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng,” đổi, retest điều gì?"
    },
    {
      "question": "Security · Password Reset [rotate, prerequisites, remember, invalidate, account, tokens, preparation] — Security · Password Reset: integration đổi trong Security · Password Reset, invariant failure mode nào phải giữ?",
      "expectedAnswer": "Invariant: request token → deliver → verify → rotate password Boundary: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
      "seniorSignal": "Security · Password Reset · senior 9: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng.",
      "followUp": "Security · Password Reset · follow-up 9: nếu “Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed,” đổi, retest điều gì?"
    },
    {
      "question": "Security · Password Reset [hosts, identifier, enumeration, requesting, cleanup, normalization, resetting] — Giải thích Security · Password Reset trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy. Failure: Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential. Evidence: Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue.",
      "seniorSignal": "Security · Password Reset · senior 10: request token → deliver → verify → rotate password",
      "followUp": "Security · Password Reset · follow-up 10: nếu “Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "Security · Password Reset [link, remember, invalidate, harmless, deliver, preparation, temporary]: cơ chế cốt lõi là gì?",
        "answer": "Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy."
      },
      {
        "question": "Security · Password Reset [prerequisites, enumeration, requesting, recovery, expired, resetting, expire]: owner quan trọng nhất là ai?",
        "answer": "Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng."
      },
      {
        "question": "Security · Password Reset [identifier, invalidate, harmless, account, broker, temporary, hashed]: failure nào cần nhớ?",
        "answer": "Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential."
      }
    ],
    "explain": [
      {
        "question": "Security · Password Reset [remember, requesting, recovery, cleanup, needed, expire, rotate]: trace runtime theo mental model nào?",
        "answer": "Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy. Memory cue: request token → deliver → verify → rotate password"
      },
      {
        "question": "Security · Password Reset [enumeration, harmless, account, deliver, tokens, hashed, hosts]: vì sao ownership đặt như vậy?",
        "answer": "Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng."
      },
      {
        "question": "Security · Password Reset [invalidate, recovery, cleanup, expired, normalization, rotate, link]: vì sao debug bắt đầu từ evidence?",
        "answer": "Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue."
      }
    ],
    "apply": [
      {
        "question": "Security · Password Reset [requesting, account, deliver, broker, preparation, hosts, prerequisites]: bước điều tra incident đầu tiên?",
        "answer": "Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue. Failure cần xác nhận: Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential."
      },
      {
        "question": "Security · Password Reset [harmless, cleanup, expired, needed, resetting, link, identifier]: pressure nào biện minh abstraction?",
        "answer": "Throttle requests, invalidate token after use, hash new password, rotate remember token/session as needed. Reconsider khi: User enumeration; token leak/log; reset link host sai; token store cleanup."
      },
      {
        "question": "Security · Password Reset [recovery, deliver, broker, tokens, temporary, prerequisites, remember]: regression test sau fix khóa gì?",
        "answer": "Boundary: Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng. Failure: Reset token không nên log hoặc coi như harmless identifier; nó là temporary credential."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Security · Password Reset [account, expired, needed, normalization, expire, identifier, enumeration]: causal mechanism cần nhớ?",
      "answer": "Password broker tạo token, lưu token state, gửi notification; reset flow validate token/email, update password và cleanup token/session as policy. Memory cue: request token → deliver → verify → rotate password"
    },
    {
      "question": "Security · Password Reset [cleanup, broker, tokens, preparation, hashed, remember, invalidate]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Debug broker/provider/config, token table/hash, email normalization, expiry/throttle và notification queue."
    },
    {
      "question": "Security · Password Reset [deliver, needed, normalization, resetting, rotate, enumeration, requesting]: boundary nào tách framework và application?",
      "answer": "Reset password là account-recovery security boundary; rate limit, token expiry và identity correlation cực quan trọng."
    }
  ],
  "interviewQuestions": [
    "Password Reset: mechanism nào quyết định behavior này?",
    "Password Reset: owner nào giữ state hoặc decision?",
    "Password Reset: failure nào cần tái hiện trước?",
    "Password Reset: trace nào bắt đầu tại API seam?",
    "Password Reset: evidence nào bác bỏ hypothesis đầu tiên?",
    "Password Reset: application code có thể xuyên boundary ở đâu?",
    "Password Reset: regression nào khóa failure quan trọng nhất?",
    "Password Reset: khi nào direct framework use tốt hơn abstraction?",
    "Password Reset: production signal nào khiến bạn đổi decision?",
    "Password Reset: dạy concept này bằng một memory cue?"
  ]
};
