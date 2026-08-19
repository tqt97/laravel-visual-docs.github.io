window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["processes"]={
  "title": "Processes",
  "kind": "Digging Deeper",
  "level": "Official Laravel 13",
  "summary": "Process facade chạy OS process với command, cwd, env, timeout, input/output và async pool semantics.",
  "officialOutline": [
    "Introduction",
    "Invoking Processes",
    "Options / Output / Pipelines",
    "Asynchronous Processes",
    "Process IDs / Signals / Timeouts",
    "Concurrent Processes",
    "Pools",
    "Testing / Fakes"
  ],
  "visuals": [
    {
      "title": "Processes — runtime mechanism",
      "nodes": [
        [
          "Caller intent",
          "Introduction"
        ],
        [
          "Public API",
          "Invoking Processes"
        ],
        [
          "Configuration / manager",
          "Options / Output / Pipelines"
        ],
        [
          "Concrete mechanism",
          "Process IDs / Signals / Timeouts"
        ],
        [
          "Side effect / state",
          "Pools"
        ],
        [
          "Normalized result",
          "Testing / Fakes"
        ]
      ]
    },
    {
      "title": "Processes — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "Invoking Processes"
        ],
        [
          "Concept 03",
          "Options / Output / Pipelines"
        ],
        [
          "Concept 04",
          "Process IDs / Signals / Timeouts"
        ],
        [
          "Concept 05",
          "Concurrent Processes"
        ],
        [
          "Concept 06",
          "Pools"
        ],
        [
          "Concept 07",
          "Testing / Fakes"
        ]
      ]
    },
    {
      "title": "Processes — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "Options / Output / Pipelines"
        ],
        [
          "Runtime state",
          "Processes"
        ],
        [
          "Advanced behavior",
          "Concurrent Processes"
        ],
        [
          "Failure boundary",
          "Testing / Fakes"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Processes — runtime mechanism",
    "nodes": [
      [
        "Caller intent",
        "Introduction"
      ],
      [
        "Public API",
        "Invoking Processes"
      ],
      [
        "Configuration / manager",
        "Options / Output / Pipelines"
      ],
      [
        "Concrete mechanism",
        "Process IDs / Signals / Timeouts"
      ],
      [
        "Side effect / state",
        "Pools"
      ],
      [
        "Normalized result",
        "Testing / Fakes"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Processes: Process facade chạy OS process với command, cwd, env, timeout, input/output và async pool semantics. Memory: Mental model: Laravel Process → OS process → stdout/stderr/exit code → kiểm tra output/side effect của…."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Processes mechanism: Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle; runtime: Process facade chạy OS process với command, cwd, env, timeout, input/output và async pool semantics. Runtime checkpoints: Introduction → Invoking Processes → Options /…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Processes ownership: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát; seam: Run external process: Process → timeout → failed → RuntimeException → errorOutput. External process là security/resource boundary; command arguments, timeout và output…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Processes diagnostic: Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user; failure: Nối user input vào shell string gây command injection; ưu tiên argument-safe API."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Processes / Run external process: Run external process: Process → timeout → failed → RuntimeException → errorOutput. External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Processes misconception: Nối user input vào shell string gây command injection; ưu tiên argument-safe API; cost: Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Processes interview: Trace command definition → process spawn → stdout/stderr → exit result; evidence: Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Processes root cause: Processes: Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle. Root failure: Nối user input vào shell string gây command injection; ưu tiên argument-safe API. Decision: Processes: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát. Integration decision: Run external process: Process → timeout → failed → RuntimeException → errorOutput."
    ]
  ],
  "codeSamples": [
    {
      "title": "Run external process",
      "language": "php",
      "code": "$result = Process::timeout(30)->run('php artisan about'); if ($result->failed()) { throw new RuntimeException($result->errorOutput()); }",
      "explanation": "Digging Deeper · Processes — Run external process. $result, Process::timeout, ->run. Mechanism: Nối user input vào shell string gây command injection; ưu tiên argument-safe API."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/processes"
  ],
  "learningGoals": [
    "Processes: diễn giải mental model “Process facade chạy OS process với command, cwd, env, timeout, input/output và async pool semantics.”.",
    "Processes: trace Introduction → Process IDs / Signals / Timeouts → Testing / Fakes; đánh dấu state/ownership handoff.",
    "Processes: debug bằng “Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user.”.",
    "Processes: phản biện “Nối user input vào shell string gây command injection; ưu tiên argument-safe API.”."
  ],
  "checkpoints": [
    "Processes: Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle.",
    "Processes: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
    "Processes: Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user.",
    "Processes: Nối user input vào shell string gây command injection; ưu tiên argument-safe API."
  ],
  "readingPath": "Bắt đầu từ mental model của Processes; đi qua Introduction → Process IDs / Signals / Timeouts → Testing / Fakes; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong Digging Deeper · Processes: Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle; handoff kế tiếp là “Invoking Processes”.",
      "checkpoint": "Digging Deeper · Processes [availability, pipelines, invoking, escape, asynchronous, start, arguments] / “Introduction”: failure mode thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/processes#introduction",
      "checkpointAnswer": "Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle. Liên hệ với toàn bài: argv/env → spawn → stdout/stderr/exit"
    },
    {
      "title": "Invoking Processes",
      "body": "Digging Deeper · Processes / “Invoking Processes”: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát; tiếp tục ở “Options / Output / Pipelines” để xem responsibility đổi ra sao.",
      "checkpoint": "Digging Deeper · Processes [operating, invoking, escape, stdout, system, arguments, shell] / “Invoking Processes”: evidence nào kiểm chứng integration?",
      "source": "https://laravel.com/docs/13.x/processes#invoking-processes",
      "checkpointAnswer": "Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user. Riêng mục này, đối chiếu thêm: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát."
    },
    {
      "title": "Options / Output / Pipelines",
      "body": "Heading “Options / Output / Pipelines” của Digging Deeper · Processes: Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user; mục sau là “Asynchronous Processes”.",
      "checkpoint": "Digging Deeper · Processes [argument, escape, stdout, asynchronous, pools, shell, zero] / “Options / Output / Pipelines”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/processes#options-output-pipelines",
      "checkpointAnswer": "External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát. Mental model áp dụng tại “Options / Output / Pipelines”: Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user."
    },
    {
      "title": "Asynchronous Processes",
      "body": "Digging Deeper · Processes — Asynchronous Processes: Nối user input vào shell string gây command injection; ưu tiên argument-safe API; boundary tiếp theo nằm tại “Process IDs / Signals / Timeouts”.",
      "checkpoint": "Digging Deeper · Processes [signals, stdout, asynchronous, system, start, zero, executable] / “Asynchronous Processes”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/processes#asynchronous-processes",
      "checkpointAnswer": "Nối user input vào shell string gây command injection; ưu tiên argument-safe API. Vì vậy ở “Asynchronous Processes”, cần kiểm tra: Nối user input vào shell string gây command injection; ưu tiên argument-safe API."
    },
    {
      "title": "Process IDs / Signals / Timeouts",
      "body": "“Process IDs / Signals / Timeouts” trong Digging Deeper · Processes: Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests; handoff kế tiếp là “Concurrent Processes”.",
      "checkpoint": "Digging Deeper · Processes [argument, escape, stdout, asynchronous, pools, shell, zero] / “Process IDs / Signals / Timeouts”: integration thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/processes#process-ids-signals-timeouts",
      "checkpointAnswer": "Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests. Liên hệ với toàn bài: argv/env → spawn → stdout/stderr/exit"
    },
    {
      "title": "Concurrent Processes",
      "body": "Digging Deeper · Processes / “Concurrent Processes”: Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output; tiếp tục ở “Pools” để xem responsibility đổi ra sao.",
      "checkpoint": "Digging Deeper · Processes [signals, stdout, asynchronous, system, start, zero, executable] / “Concurrent Processes”: evidence nào kiểm chứng Invariant?",
      "source": "https://laravel.com/docs/13.x/processes#concurrent-processes",
      "checkpointAnswer": "Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user. Riêng mục này, đối chiếu thêm: Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output."
    },
    {
      "title": "Pools",
      "body": "Heading “Pools” của Digging Deeper · Processes: argv/env → spawn → stdout/stderr/exit; mục sau là “Testing / Fakes”. Evidence cho Digging Deeper · Processes / Pools: Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user.",
      "checkpoint": "Digging Deeper · Processes [stderr, asynchronous, system, pools, arguments, executable, pipelines] / “Pools”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/processes#pools",
      "checkpointAnswer": "External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát. Mental model áp dụng tại “Pools”: argv/env → spawn → stdout/stderr/exit"
    },
    {
      "title": "Testing / Fakes",
      "body": "Digging Deeper · Processes — Testing / Fakes: Process facade chạy OS process với command, cwd, env, timeout, input/output và async pool semantics; chốt owner, output và failure boundary tại đây.",
      "checkpoint": "Digging Deeper · Processes [avoid, system, pools, start, shell, pipelines, invoking] / “Testing / Fakes”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/processes#testing-fakes",
      "checkpointAnswer": "Nối user input vào shell string gây command injection; ưu tiên argument-safe API. Vì vậy ở “Testing / Fakes”, cần kiểm tra: Process facade chạy OS process với command, cwd, env, timeout, input/output và async pool semantics."
    }
  ],
  "mastery": {
    "mechanism": "Process facade chạy external OS process với input/env/timeout, inspect result hoặc start async; isolation boundary là operating system process.",
    "usage": "Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests.",
    "pitfalls": "Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output.",
    "interview": "Trace command definition → process spawn → stdout/stderr → exit result.",
    "memory": "Laravel Process → OS process → stdout/stderr/exit code → kiểm tra output/side effect của Processes"
  },
  "memoryAnchors": [
    "Mental model: Laravel Process → OS process → stdout/stderr/exit code → kiểm tra output/side effect của Processes",
    "Dùng đúng: Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests.",
    "Cảnh báo: Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output.",
    "Processes: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "Digging Deeper · Processes · incident investigation",
      "scenario": "Incident Digging Deeper · Processes: Nối user input vào shell string gây command injection; ưu tiên argument-safe API.",
      "symptoms": [
        "Digging Deeper · Processes: symptom cần đối chiếu với owner — External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
        "Digging Deeper · Processes: runtime evidence — Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle.",
        "Digging Deeper · Processes: failure hypothesis — Nối user input vào shell string gây command injection; ưu tiên argument-safe API."
      ],
      "evidence": [
        "Digging Deeper · Processes: evidence ưu tiên — Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user.",
        "Digging Deeper · Processes: expected invariant — argv/env → spawn → stdout/stderr/exit",
        "Digging Deeper · Processes: usage contract liên quan — Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests."
      ],
      "tasks": [
        "Digging Deeper · Processes task owner: đối chiếu External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
        "Digging Deeper · Processes task timeline: trace Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle.",
        "Digging Deeper · Processes task reproduction: tái hiện Nối user input vào shell string gây command injection; ưu tiên argument-safe API.",
        "Digging Deeper · Processes task regression: khóa evidence Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user."
      ],
      "rootCause": "Digging Deeper · Processes root-cause hypothesis: Nối user input vào shell string gây command injection; ưu tiên argument-safe API. Evidence: Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user.",
      "decision": "Correction nên phục hồi boundary của Digging Deeper · Processes: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
      "solution": [
        "Sửa đúng owner theo boundary: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
        "Giữ runtime contract được mô tả bởi: Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle.",
        "Thêm observability/regression dựa trên: Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user."
      ],
      "verification": [
        "Digging Deeper · Processes verification trước sửa: chứng minh Nối user input vào shell string gây command injection; ưu tiên argument-safe API.",
        "Digging Deeper · Processes verification boundary: assert External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
        "Digging Deeper · Processes verification sau sửa: quan sát Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user."
      ],
      "tradeoffs": [
        "Correctness: Nối user input vào shell string gây command injection; ưu tiên argument-safe API.",
        "Boundary: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
        "Operational visibility: Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user."
      ],
      "interview": "Digging Deeper · Processes incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Digging Deeper · Processes · design review",
      "scenario": "Design pressure Digging Deeper · Processes: Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests. Counter-signal: Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output.",
      "symptoms": [
        "Digging Deeper · Processes: change pressure chạm vào usage contract — Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests.",
        "Digging Deeper · Processes: complexity warning — Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output.",
        "Digging Deeper · Processes: invariant cần bảo toàn — argv/env → spawn → stdout/stderr/exit"
      ],
      "evidence": [
        "Digging Deeper · Processes: cơ chế hiện tại — Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle.",
        "Digging Deeper · Processes: ownership hiện tại — External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
        "Digging Deeper · Processes: design evidence — Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user."
      ],
      "tasks": [
        "Digging Deeper · Processes design task volatility: kiểm tra Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output.",
        "Digging Deeper · Processes design task direction: giữ External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
        "Digging Deeper · Processes design task alternative: so sánh với Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests.",
        "Digging Deeper · Processes design task revisit: theo dõi Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user."
      ],
      "rootCause": "Digging Deeper · Processes design diagnosis: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát. Failure pressure: Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output.",
      "decision": "Decision rule: Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests. Counter-signal cần cân nhắc: Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output.",
      "solution": [
        "Giữ invariant argv/env → spawn → stdout/stderr/exit khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
        "Không che mất evidence vận hành: Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user."
      ],
      "verification": [
        "Digging Deeper · Processes design verification contract: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
        "Digging Deeper · Processes design verification integration: Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle.",
        "Digging Deeper · Processes design verification regression: Nối user input vào shell string gây command injection; ưu tiên argument-safe API."
      ],
      "tradeoffs": [
        "Simplicity: Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests.",
        "Indirection/coupling: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
        "Failure/maintenance cost: Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output."
      ],
      "interview": "Digging Deeper · Processes design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle.",
    "Ownership — External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
    "Failure — Nối user input vào shell string gây command injection; ưu tiên argument-safe API.",
    "Evidence — Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user.",
    "Usage decision — Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests.",
    "Memory cue — argv/env → spawn → stdout/stderr/exit"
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
    "mechanism": "Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle.",
    "boundary": "External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
    "diagnostic": "Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user.",
    "misconception": "Nối user input vào shell string gây command injection; ưu tiên argument-safe API.",
    "memory": "argv/env → spawn → stdout/stderr/exit"
  },
  "advancedStudy": {
    "mechanismChain": "Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle.",
    "runtimeTrace": "Process facade chạy OS process với command, cwd, env, timeout, input/output và async pool semantics. Runtime lens: argv/env → spawn → stdout/stderr/exit",
    "ownership": "External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
    "diagnosticPlaybook": "Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user.",
    "misconception": "Nối user input vào shell string gây command injection; ưu tiên argument-safe API.",
    "apiBoundary": "Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests. External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
    "failureContract": "Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output. Nối user input vào shell string gây command injection; ưu tiên argument-safe API.",
    "productionQA": [
      {
        "question": "Digging Deeper · Processes [availability, pipelines, invoking, escape, asynchronous, start, arguments] — Processes: observable evidence nào đáng tin trước khi sửa code?",
        "answer": "Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user. Failure contract: Nối user input vào shell string gây command injection; ưu tiên argument-safe API."
      },
      {
        "question": "Digging Deeper · Processes [executable, argument, signals, stderr, ignore, argv, processes]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Process facade chạy OS process với command, cwd, env, timeout, input/output và async pool semantics. Owner/boundary: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát. Evidence: Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user."
      },
      {
        "question": "Digging Deeper · Processes [operating, invoking, escape, stdout, system, arguments, shell]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Nối user input vào shell string gây command injection; ưu tiên argument-safe API. Boundary cần assert: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát."
      },
      {
        "question": "Digging Deeper · Processes [pipelines, signals, stderr, avoid, volume, processes, safe]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests. Reconsider khi: Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "Digging Deeper · Processes [avoid, system, pools, start, shell, pipelines, invoking] — Processes: Lifecycle giữ vai trò gì trong runtime?",
      "expectedAnswer": "Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle. Memory cue: argv/env → spawn → stdout/stderr/exit",
      "seniorSignal": "Digging Deeper · Processes · senior 1: Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle.",
      "followUp": "Digging Deeper · Processes · follow-up 1: nếu “Nối user input vào shell string gây command injection; ưu tiên argument-safe API,” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Processes [asynchronous, volume, spawn, argv, safe, argument, signals] — Processes: ai sở hữu Runtime và ai chỉ consume nó?",
      "expectedAnswer": "External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
      "seniorSignal": "Digging Deeper · Processes · senior 2: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
      "followUp": "Digging Deeper · Processes · follow-up 2: nếu “Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user,” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Processes [ignore, pools, start, arguments, zero, invoking, escape] — Processes: signal nào chứng minh lỗi thuộc Lifecycle?",
      "expectedAnswer": "Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user.",
      "seniorSignal": "Digging Deeper · Processes · senior 3: Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user.",
      "followUp": "Digging Deeper · Processes · follow-up 3: nếu “External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát,” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Processes [system, spawn, argv, processes, availability, signals, stderr] — Misconception nguy hiểm nhất về Processes là gì?",
      "expectedAnswer": "Nối user input vào shell string gây command injection; ưu tiên argument-safe API. Mechanism liên quan: Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle.",
      "seniorSignal": "Digging Deeper · Processes · senior 4: Nối user input vào shell string gây command injection; ưu tiên argument-safe API.",
      "followUp": "Digging Deeper · Processes · follow-up 4: nếu “Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle,” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Processes [volume, start, arguments, shell, executable, escape, stdout] — Digging Deeper · Processes: sample “Run external process” dùng $result, Process::timeout, ->run; boundary Boundary ở đâu?",
      "expectedAnswer": "Digging Deeper · Processes — Run external process. $result, Process::timeout, ->run. Mechanism: Nối user input vào shell string gây command injection; ưu tiên argument-safe API.",
      "seniorSignal": "Digging Deeper · Processes · senior 5: Digging Deeper · Processes — Run external process. $result, Process::timeout, ->run. Mechanism: Nối user input vào shell string gây command injection; ưu tiên argument-safe API.",
      "followUp": "Digging Deeper · Processes · follow-up 5: nếu “Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output,” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Processes [pools, argv, processes, safe, operating, stderr, avoid] — Digging Deeper · Processes: state nào đổi quanh Lifecycle?",
      "expectedAnswer": "Process facade chạy OS process với command, cwd, env, timeout, input/output và async pool semantics. Owner: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
      "seniorSignal": "Digging Deeper · Processes · senior 6: Process facade chạy OS process với command, cwd, env, timeout, input/output và async pool semantics.",
      "followUp": "Digging Deeper · Processes · follow-up 6: nếu “argv/env → spawn → stdout/stderr/exit” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Processes [spawn, arguments, shell, zero, pipelines, stdout, asynchronous] — Digging Deeper · Processes: direct API cho evidence hay abstraction cho integration?",
      "expectedAnswer": "Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests. Cost/failure: Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output.",
      "seniorSignal": "Digging Deeper · Processes · senior 7: Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests.",
      "followUp": "Digging Deeper · Processes · follow-up 7: nếu “Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output,” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Processes [start, processes, safe, availability, argument, avoid, ignore] — Digging Deeper · Processes: hypothesis cho incident Invariant là gì?",
      "expectedAnswer": "Failure: Nối user input vào shell string gây command injection; ưu tiên argument-safe API. Evidence: Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user.",
      "seniorSignal": "Digging Deeper · Processes · senior 8: Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user.",
      "followUp": "Digging Deeper · Processes · follow-up 8: nếu “External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát,” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Processes [argv, shell, zero, executable, invoking, asynchronous, system] — Digging Deeper · Processes: Runtime đổi trong Digging Deeper · Processes, invariant contract nào phải giữ?",
      "expectedAnswer": "Invariant: argv/env → spawn → stdout/stderr/exit Boundary: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
      "seniorSignal": "Digging Deeper · Processes · senior 9: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát.",
      "followUp": "Digging Deeper · Processes · follow-up 9: nếu “Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests,” đổi, retest điều gì?"
    },
    {
      "question": "Digging Deeper · Processes [arguments, safe, availability, operating, signals, ignore, volume] — Giải thích Digging Deeper · Processes trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle. Failure: Nối user input vào shell string gây command injection; ưu tiên argument-safe API. Evidence: Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user.",
      "seniorSignal": "Digging Deeper · Processes · senior 10: argv/env → spawn → stdout/stderr/exit",
      "followUp": "Digging Deeper · Processes · follow-up 10: nếu “Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "Digging Deeper · Processes [processes, zero, executable, pipelines, escape, system, pools]: cơ chế cốt lõi là gì?",
        "answer": "Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle."
      },
      {
        "question": "Digging Deeper · Processes [shell, availability, operating, argument, stderr, volume, spawn]: owner quan trọng nhất là ai?",
        "answer": "External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát."
      },
      {
        "question": "Digging Deeper · Processes [safe, executable, pipelines, invoking, stdout, pools, start]: failure nào cần nhớ?",
        "answer": "Nối user input vào shell string gây command injection; ưu tiên argument-safe API."
      }
    ],
    "explain": [
      {
        "question": "Digging Deeper · Processes [zero, operating, argument, signals, avoid, spawn, argv]: trace runtime theo mental model nào?",
        "answer": "Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle. Memory cue: argv/env → spawn → stdout/stderr/exit"
      },
      {
        "question": "Digging Deeper · Processes [availability, pipelines, invoking, escape, asynchronous, start, arguments]: vì sao ownership đặt như vậy?",
        "answer": "External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát."
      },
      {
        "question": "Digging Deeper · Processes [executable, argument, signals, stderr, ignore, argv, processes]: vì sao debug bắt đầu từ evidence?",
        "answer": "Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user."
      }
    ],
    "apply": [
      {
        "question": "Digging Deeper · Processes [operating, invoking, escape, stdout, system, arguments, shell]: bước điều tra incident đầu tiên?",
        "answer": "Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user. Failure cần xác nhận: Nối user input vào shell string gây command injection; ưu tiên argument-safe API."
      },
      {
        "question": "Digging Deeper · Processes [pipelines, signals, stderr, avoid, volume, processes, safe]: pressure nào biện minh abstraction?",
        "answer": "Escape/avoid shell injection, set timeout, inspect exit code/stderr, fake in tests. Reconsider khi: Build shell string từ user input; bỏ timeout; ignore non-zero exit; deadlock output."
      },
      {
        "question": "Digging Deeper · Processes [argument, escape, stdout, asynchronous, pools, shell, zero]: regression test sau fix khóa gì?",
        "answer": "Boundary: External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát. Failure: Nối user input vào shell string gây command injection; ưu tiên argument-safe API."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Digging Deeper · Processes [invoking, stderr, avoid, ignore, spawn, safe, availability]: causal mechanism cần nhớ?",
      "answer": "Process API xây command/env/input/timeout rồi spawn OS process, thu stdout/stderr/exit code; async mode thêm process lifecycle. Memory cue: argv/env → spawn → stdout/stderr/exit"
    },
    {
      "question": "Digging Deeper · Processes [signals, stdout, asynchronous, system, start, zero, executable]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Debug exact argv/env/cwd, exit code, stderr, timeout và executable availability theo production user."
    },
    {
      "question": "Digging Deeper · Processes [escape, avoid, ignore, volume, argv, availability, operating]: boundary nào tách framework và application?",
      "answer": "External process là security/resource boundary; command arguments, timeout và output volume phải kiểm soát."
    }
  ],
  "interviewQuestions": [
    "Processes: mechanism nào quyết định behavior này?",
    "Processes: owner nào giữ state hoặc decision?",
    "Processes: failure nào cần tái hiện trước?",
    "Processes: trace nào bắt đầu tại API seam?",
    "Processes: evidence nào bác bỏ hypothesis đầu tiên?",
    "Processes: application code có thể xuyên boundary ở đâu?",
    "Processes: regression nào khóa failure quan trọng nhất?",
    "Processes: khi nào direct framework use tốt hơn abstraction?",
    "Processes: production signal nào khiến bạn đổi decision?",
    "Processes: dạy concept này bằng một memory cue?"
  ]
};
