window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["console-tests"]={
  "title": "Console Tests",
  "kind": "Testing",
  "level": "Official Laravel 13",
  "summary": "Console test gọi Artisan qua test harness để kiểm exit code, output, prompts và interactions thay vì unit-test handle() như hàm thường.",
  "officialOutline": [
    "Introduction",
    "Success / Failure Expectations",
    "Input / Output Expectations",
    "Console Events"
  ],
  "visuals": [
    {
      "title": "Console Tests — runtime mechanism",
      "nodes": [
        [
          "Test scenario",
          "Introduction"
        ],
        [
          "Application boot",
          "Success / Failure Expectations"
        ],
        [
          "Framework boundary",
          "Input / Output Expectations"
        ],
        [
          "Action / side effect",
          "Console Events"
        ],
        [
          "Fake / persistence",
          "Console Tests"
        ],
        [
          "Assertion",
          "Console Tests"
        ]
      ]
    },
    {
      "title": "Console Tests — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "Success / Failure Expectations"
        ],
        [
          "Concept 03",
          "Input / Output Expectations"
        ],
        [
          "Concept 04",
          "Console Events"
        ]
      ]
    },
    {
      "title": "Console Tests — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "Success / Failure Expectations"
        ],
        [
          "Runtime state",
          "Console Tests"
        ],
        [
          "Advanced behavior",
          "Input / Output Expectations"
        ],
        [
          "Failure boundary",
          "Console Events"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Console Tests — runtime mechanism",
    "nodes": [
      [
        "Test scenario",
        "Introduction"
      ],
      [
        "Application boot",
        "Success / Failure Expectations"
      ],
      [
        "Framework boundary",
        "Input / Output Expectations"
      ],
      [
        "Action / side effect",
        "Console Events"
      ],
      [
        "Fake / persistence",
        "Console Tests"
      ],
      [
        "Assertion",
        "Console Tests"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Console Tests: Console test gọi Artisan qua test harness để kiểm exit code, output, prompts và interactions thay vì unit-test handle() như hàm thường. Memory: Mental model: test → artisan() → command → output/status assertions → kiểm tra output/side effect của…."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Console Tests mechanism: Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects; runtime: Console test gọi Artisan qua test harness để kiểm exit code, output, prompts và interactions thay vì unit-test handle() như hàm thường. Runtime checkpoints:…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Console Tests ownership: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call; seam: Assert Artisan output: artisan → expectsOutputToContain → Dry → assertSuccessful. Command test nên kiểm observable command contract và underlying use-case result, không…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Console Tests diagnostic: Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation; failure: Command prints expected text nhưng exit code/state sai vẫn là failure."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Console Tests / Assert Artisan output: Assert Artisan output: artisan → expectsOutputToContain → Dry → assertSuccessful. Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Console Tests misconception: Command prints expected text nhưng exit code/state sai vẫn là failure; cost: Assert private method; command hangs waiting input; exit code ignored."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Console Tests interview: Giải thích command testing không spawn shell process: nó chạy console application trong test process; evidence: Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Console Tests root cause: Console Tests: Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects. Root failure: Command prints expected text nhưng exit code/state sai vẫn là failure. Decision: Console Tests: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call. Integration decision: Assert Artisan output: artisan → expectsOutputToContain → Dry → assertSuccessful."
    ]
  ],
  "codeSamples": [
    {
      "title": "Assert Artisan output",
      "language": "php",
      "code": "$this->artisan('orders:expire', ['--dry-run' => true]) ->expectsOutputToContain('Dry run') ->assertSuccessful();",
      "explanation": "Testing · Console Tests — Assert Artisan output. $this, ->artisan, ->expectsOutputToContain. Mechanism: Assert private method; command hangs waiting input; exit code ignored."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/console-tests"
  ],
  "learningGoals": [
    "Console Tests: diễn giải mental model “Console test gọi Artisan qua test harness để kiểm exit code, output, prompts và interactions thay vì unit-test handle() như hàm thường.”.",
    "Console Tests: trace Introduction → Input / Output Expectations → Console Events; đánh dấu state/ownership handoff.",
    "Console Tests: debug bằng “Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation.”.",
    "Console Tests: phản biện “Command prints expected text nhưng exit code/state sai vẫn là failure.”."
  ],
  "checkpoints": [
    "Console Tests: Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects.",
    "Console Tests: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
    "Console Tests: Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation.",
    "Console Tests: Command prints expected text nhưng exit code/state sai vẫn là failure."
  ],
  "readingPath": "Bắt đầu từ mental model của Console Tests; đi qua Introduction → Input / Output Expectations → Console Events; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong Testing · Console Tests: Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects; handoff kế tiếp là “Success / Failure Expectations”.",
      "checkpoint": "Testing · Console Tests [expectsquestion, expected, harness, success, interactions, artisan, prompts] / “Introduction”: Fixture thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/console-tests#introduction",
      "checkpointAnswer": "Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects. Liên hệ với toàn bài: artisan call → command → output/state assertions"
    },
    {
      "title": "Success / Failure Expectations",
      "body": "Testing · Console Tests / “Success / Failure Expectations”: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call; tiếp tục ở “Input / Output Expectations” để xem responsibility đổi ra sao.",
      "checkpoint": "Testing · Console Tests [questions, harness, success, prints, tables, prompts, shell] / “Success / Failure Expectations”: evidence nào kiểm chứng Mock?",
      "source": "https://laravel.com/docs/13.x/console-tests#success-failure-expectations",
      "checkpointAnswer": "Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation. Riêng mục này, đối chiếu thêm: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call."
    },
    {
      "title": "Input / Output Expectations",
      "body": "Heading “Input / Output Expectations” của Testing · Console Tests: Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation; mục sau là “Console Events”.",
      "checkpoint": "Testing · Console Tests [internal, success, prints, interactions, spawn, shell, choice] / “Input / Output Expectations”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/console-tests#input-output-expectations",
      "checkpointAnswer": "Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call. Mental model áp dụng tại “Input / Output Expectations”: Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation."
    },
    {
      "title": "Console Events",
      "body": "Testing · Console Tests — Console Events: Command prints expected text nhưng exit code/state sai vẫn là failure; chốt owner, output và failure boundary tại đây. Evidence cho Testing · Console Tests / Console Events: Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation.",
      "checkpoint": "Testing · Console Tests [ignored, prints, interactions, tables, artisan, choice, expectations] / “Console Events”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/console-tests#console-events",
      "checkpointAnswer": "Command prints expected text nhưng exit code/state sai vẫn là failure. Vì vậy ở “Console Events”, cần kiểm tra: Command prints expected text nhưng exit code/state sai vẫn là failure."
    }
  ],
  "mastery": {
    "mechanism": "Console tests invoke Artisan commands và assert exit code/output/questions/tables; command vẫn được container resolve.",
    "usage": "Test observable CLI contract; fake dependencies; use expectsQuestion/Choice/Output.",
    "pitfalls": "Assert private method; command hangs waiting input; exit code ignored.",
    "interview": "Giải thích command testing không spawn shell process: nó chạy console application trong test process.",
    "memory": "test → artisan() → command → output/status assertions → kiểm tra output/side effect của Console Tests"
  },
  "memoryAnchors": [
    "Mental model: test → artisan() → command → output/status assertions → kiểm tra output/side effect của Console Tests",
    "Dùng đúng: Test observable CLI contract; fake dependencies; use expectsQuestion/Choice/Output.",
    "Cảnh báo: Assert private method; command hangs waiting input; exit code ignored.",
    "Console Tests: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "Testing · Console Tests · incident investigation",
      "scenario": "Incident Testing · Console Tests: Command prints expected text nhưng exit code/state sai vẫn là failure.",
      "symptoms": [
        "Testing · Console Tests: symptom cần đối chiếu với owner — Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
        "Testing · Console Tests: runtime evidence — Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects.",
        "Testing · Console Tests: failure hypothesis — Command prints expected text nhưng exit code/state sai vẫn là failure."
      ],
      "evidence": [
        "Testing · Console Tests: evidence ưu tiên — Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation.",
        "Testing · Console Tests: expected invariant — artisan call → command → output/state assertions",
        "Testing · Console Tests: usage contract liên quan — Test observable CLI contract; fake dependencies; use expectsQuestion/Choice/Output."
      ],
      "tasks": [
        "Testing · Console Tests task owner: đối chiếu Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
        "Testing · Console Tests task timeline: trace Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects.",
        "Testing · Console Tests task reproduction: tái hiện Command prints expected text nhưng exit code/state sai vẫn là failure.",
        "Testing · Console Tests task regression: khóa evidence Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation."
      ],
      "rootCause": "Testing · Console Tests root-cause hypothesis: Command prints expected text nhưng exit code/state sai vẫn là failure. Evidence: Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation.",
      "decision": "Correction nên phục hồi boundary của Testing · Console Tests: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
      "solution": [
        "Sửa đúng owner theo boundary: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
        "Giữ runtime contract được mô tả bởi: Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects.",
        "Thêm observability/regression dựa trên: Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation."
      ],
      "verification": [
        "Testing · Console Tests verification trước sửa: chứng minh Command prints expected text nhưng exit code/state sai vẫn là failure.",
        "Testing · Console Tests verification boundary: assert Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
        "Testing · Console Tests verification sau sửa: quan sát Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation."
      ],
      "tradeoffs": [
        "Correctness: Command prints expected text nhưng exit code/state sai vẫn là failure.",
        "Boundary: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
        "Operational visibility: Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation."
      ],
      "interview": "Testing · Console Tests incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Testing · Console Tests · design review",
      "scenario": "Design pressure Testing · Console Tests: Test observable CLI contract; fake dependencies; use expectsQuestion/Choice/Output. Counter-signal: Assert private method; command hangs waiting input; exit code ignored.",
      "symptoms": [
        "Testing · Console Tests: change pressure chạm vào usage contract — Test observable CLI contract; fake dependencies; use expectsQuestion/Choice/Output.",
        "Testing · Console Tests: complexity warning — Assert private method; command hangs waiting input; exit code ignored.",
        "Testing · Console Tests: invariant cần bảo toàn — artisan call → command → output/state assertions"
      ],
      "evidence": [
        "Testing · Console Tests: cơ chế hiện tại — Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects.",
        "Testing · Console Tests: ownership hiện tại — Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
        "Testing · Console Tests: design evidence — Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation."
      ],
      "tasks": [
        "Testing · Console Tests design task volatility: kiểm tra Assert private method; command hangs waiting input; exit code ignored.",
        "Testing · Console Tests design task direction: giữ Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
        "Testing · Console Tests design task alternative: so sánh với Test observable CLI contract; fake dependencies; use expectsQuestion/Choice/Output.",
        "Testing · Console Tests design task revisit: theo dõi Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation."
      ],
      "rootCause": "Testing · Console Tests design diagnosis: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call. Failure pressure: Assert private method; command hangs waiting input; exit code ignored.",
      "decision": "Decision rule: Test observable CLI contract; fake dependencies; use expectsQuestion/Choice/Output. Counter-signal cần cân nhắc: Assert private method; command hangs waiting input; exit code ignored.",
      "solution": [
        "Giữ invariant artisan call → command → output/state assertions khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
        "Không che mất evidence vận hành: Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation."
      ],
      "verification": [
        "Testing · Console Tests design verification contract: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
        "Testing · Console Tests design verification integration: Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects.",
        "Testing · Console Tests design verification regression: Command prints expected text nhưng exit code/state sai vẫn là failure."
      ],
      "tradeoffs": [
        "Simplicity: Test observable CLI contract; fake dependencies; use expectsQuestion/Choice/Output.",
        "Indirection/coupling: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
        "Failure/maintenance cost: Assert private method; command hangs waiting input; exit code ignored."
      ],
      "interview": "Testing · Console Tests design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects.",
    "Ownership — Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
    "Failure — Command prints expected text nhưng exit code/state sai vẫn là failure.",
    "Evidence — Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation.",
    "Usage decision — Test observable CLI contract; fake dependencies; use expectsQuestion/Choice/Output.",
    "Memory cue — artisan call → command → output/state assertions"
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
    "Test Double",
    "Fixture",
    "Flaky Test",
    "Contract Test",
    "Test Isolation",
    "Mock",
    "Spy",
    "Fake"
  ],
  "deepDive": {
    "mechanism": "Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects.",
    "boundary": "Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
    "diagnostic": "Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation.",
    "misconception": "Command prints expected text nhưng exit code/state sai vẫn là failure.",
    "memory": "artisan call → command → output/state assertions"
  },
  "advancedStudy": {
    "mechanismChain": "Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects.",
    "runtimeTrace": "Console test gọi Artisan qua test harness để kiểm exit code, output, prompts và interactions thay vì unit-test handle() như hàm thường. Runtime lens: artisan call → command → output/state assertions",
    "ownership": "Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
    "diagnosticPlaybook": "Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation.",
    "misconception": "Command prints expected text nhưng exit code/state sai vẫn là failure.",
    "apiBoundary": "Test observable CLI contract; fake dependencies; use expectsQuestion/Choice/Output. Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
    "failureContract": "Assert private method; command hangs waiting input; exit code ignored. Command prints expected text nhưng exit code/state sai vẫn là failure.",
    "productionQA": [
      {
        "question": "Testing · Console Tests [expectsquestion, expected, harness, success, interactions, artisan, prompts] — Console Tests: observable evidence nào đáng tin trước khi sửa code?",
        "answer": "Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation. Failure contract: Command prints expected text nhưng exit code/state sai vẫn là failure."
      },
      {
        "question": "Testing · Console Tests [expectations, internal, ignored, waiting, observable, private, invoke]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Console test gọi Artisan qua test harness để kiểm exit code, output, prompts và interactions thay vì unit-test handle() như hàm thường. Owner/boundary: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call. Evidence: Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation."
      },
      {
        "question": "Testing · Console Tests [questions, harness, success, prints, tables, prompts, shell]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Command prints expected text nhưng exit code/state sai vẫn là failure. Boundary cần assert: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call."
      },
      {
        "question": "Testing · Console Tests [expected, ignored, waiting, hangs, codes, invoke, underlying]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Test observable CLI contract; fake dependencies; use expectsQuestion/Choice/Output. Reconsider khi: Assert private method; command hangs waiting input; exit code ignored."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "Testing · Console Tests [hangs, tables, spawn, artisan, shell, expected, harness] — Console Tests: Lifecycle giữ vai trò gì trong runtime?",
      "expectedAnswer": "Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects. Memory cue: artisan call → command → output/state assertions",
      "seniorSignal": "Testing · Console Tests · senior 1: Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects.",
      "followUp": "Testing · Console Tests · follow-up 1: nếu “Command prints expected text nhưng exit code/state sai vẫn là failure,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Console Tests [interactions, codes, filesystem, private, underlying, internal, ignored] — Console Tests: ai sở hữu Runtime và ai chỉ consume nó?",
      "expectedAnswer": "Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
      "seniorSignal": "Testing · Console Tests · senior 2: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
      "followUp": "Testing · Console Tests · follow-up 2: nếu “Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Console Tests [observable, spawn, artisan, prompts, choice, harness, success] — Console Tests: signal nào chứng minh lỗi thuộc Lifecycle?",
      "expectedAnswer": "Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation.",
      "seniorSignal": "Testing · Console Tests · senior 3: Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation.",
      "followUp": "Testing · Console Tests · follow-up 3: nếu “Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Console Tests [tables, filesystem, private, invoke, expectsquestion, ignored, waiting] — Misconception nguy hiểm nhất về Console Tests là gì?",
      "expectedAnswer": "Command prints expected text nhưng exit code/state sai vẫn là failure. Mechanism liên quan: Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects.",
      "seniorSignal": "Testing · Console Tests · senior 4: Command prints expected text nhưng exit code/state sai vẫn là failure.",
      "followUp": "Testing · Console Tests · follow-up 4: nếu “Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Console Tests [codes, artisan, prompts, shell, expectations, success, prints] — Testing · Console Tests: sample “Assert Artisan output” dùng $this, ->artisan, ->expectsOutputToContain; boundary runtime ở đâu?",
      "expectedAnswer": "Testing · Console Tests — Assert Artisan output. $this, ->artisan, ->expectsOutputToContain. Mechanism: Assert private method; command hangs waiting input; exit code ignored.",
      "seniorSignal": "Testing · Console Tests · senior 5: Testing · Console Tests — Assert Artisan output. $this, ->artisan, ->expectsOutputToContain. Mechanism: Assert private method; command hangs waiting input; exit code ignored.",
      "followUp": "Testing · Console Tests · follow-up 5: nếu “Assert private method; command hangs waiting input; exit code ignored,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Console Tests [spawn, private, invoke, underlying, questions, waiting, hangs] — Testing · Console Tests: state nào đổi quanh Spy?",
      "expectedAnswer": "Console test gọi Artisan qua test harness để kiểm exit code, output, prompts và interactions thay vì unit-test handle() như hàm thường. Owner: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
      "seniorSignal": "Testing · Console Tests · senior 6: Console test gọi Artisan qua test harness để kiểm exit code, output, prompts và interactions thay vì unit-test handle() như hàm thường.",
      "followUp": "Testing · Console Tests · follow-up 6: nếu “artisan call → command → output/state assertions” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Console Tests [filesystem, prompts, shell, choice, expected, prints, interactions] — Testing · Console Tests: direct API cho Flaky Test hay abstraction cho Mock?",
      "expectedAnswer": "Test observable CLI contract; fake dependencies; use expectsQuestion/Choice/Output. Cost/failure: Assert private method; command hangs waiting input; exit code ignored.",
      "seniorSignal": "Testing · Console Tests · senior 7: Test observable CLI contract; fake dependencies; use expectsQuestion/Choice/Output.",
      "followUp": "Testing · Console Tests · follow-up 7: nếu “Assert private method; command hangs waiting input; exit code ignored,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Console Tests [artisan, invoke, underlying, expectsquestion, internal, hangs, observable] — Testing · Console Tests: hypothesis cho incident boundary là gì?",
      "expectedAnswer": "Failure: Command prints expected text nhưng exit code/state sai vẫn là failure. Evidence: Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation.",
      "seniorSignal": "Testing · Console Tests · senior 8: Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation.",
      "followUp": "Testing · Console Tests · follow-up 8: nếu “Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Console Tests [private, shell, choice, expectations, harness, interactions, tables] — Testing · Console Tests: Fake đổi trong Testing · Console Tests, invariant Contract Test nào phải giữ?",
      "expectedAnswer": "Invariant: artisan call → command → output/state assertions Boundary: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
      "seniorSignal": "Testing · Console Tests · senior 9: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call.",
      "followUp": "Testing · Console Tests · follow-up 9: nếu “Test observable CLI contract; fake dependencies; use expectsQuestion/Choice/Output,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Console Tests [prompts, underlying, expectsquestion, questions, ignored, observable, codes] — Giải thích Testing · Console Tests trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects. Failure: Command prints expected text nhưng exit code/state sai vẫn là failure. Evidence: Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation.",
      "seniorSignal": "Testing · Console Tests · senior 10: artisan call → command → output/state assertions",
      "followUp": "Testing · Console Tests · follow-up 10: nếu “Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "Testing · Console Tests [invoke, choice, expectations, expected, success, tables, spawn]: cơ chế cốt lõi là gì?",
        "answer": "Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects."
      },
      {
        "question": "Testing · Console Tests [shell, expectsquestion, questions, internal, waiting, codes, filesystem]: owner quan trọng nhất là ai?",
        "answer": "Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call."
      },
      {
        "question": "Testing · Console Tests [underlying, expectations, expected, harness, prints, spawn, artisan]: failure nào cần nhớ?",
        "answer": "Command prints expected text nhưng exit code/state sai vẫn là failure."
      }
    ],
    "explain": [
      {
        "question": "Testing · Console Tests [choice, questions, internal, ignored, hangs, filesystem, private]: trace runtime theo mental model nào?",
        "answer": "Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects. Memory cue: artisan call → command → output/state assertions"
      },
      {
        "question": "Testing · Console Tests [expectsquestion, expected, harness, success, interactions, artisan, prompts]: vì sao ownership đặt như vậy?",
        "answer": "Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call."
      },
      {
        "question": "Testing · Console Tests [expectations, internal, ignored, waiting, observable, private, invoke]: vì sao debug bắt đầu từ evidence?",
        "answer": "Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation."
      }
    ],
    "apply": [
      {
        "question": "Testing · Console Tests [questions, harness, success, prints, tables, prompts, shell]: bước điều tra incident đầu tiên?",
        "answer": "Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation. Failure cần xác nhận: Command prints expected text nhưng exit code/state sai vẫn là failure."
      },
      {
        "question": "Testing · Console Tests [expected, ignored, waiting, hangs, codes, invoke, underlying]: pressure nào biện minh abstraction?",
        "answer": "Test observable CLI contract; fake dependencies; use expectsQuestion/Choice/Output. Reconsider khi: Assert private method; command hangs waiting input; exit code ignored."
      },
      {
        "question": "Testing · Console Tests [internal, success, prints, interactions, spawn, shell, choice]: regression test sau fix khóa gì?",
        "answer": "Boundary: Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call. Failure: Command prints expected text nhưng exit code/state sai vẫn là failure."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Testing · Console Tests [harness, waiting, hangs, observable, filesystem, underlying, expectsquestion]: causal mechanism cần nhớ?",
      "answer": "Console testing invoke Artisan command trong test application và assert output/questions/exit codes/side effects. Memory cue: artisan call → command → output/state assertions"
    },
    {
      "question": "Testing · Console Tests [ignored, prints, interactions, tables, artisan, choice, expectations]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Debug command registration, environment, prompts, exit status, queued events and filesystem/DB isolation."
    },
    {
      "question": "Testing · Console Tests [success, hangs, observable, codes, private, expectsquestion, questions]: boundary nào tách framework và application?",
      "answer": "Command test nên kiểm observable command contract và underlying use-case result, không mock mọi internal call."
    }
  ],
  "interviewQuestions": [
    "Console Tests: mechanism nào quyết định behavior này?",
    "Console Tests: owner nào giữ state hoặc decision?",
    "Console Tests: failure nào cần tái hiện trước?",
    "Console Tests: trace nào bắt đầu tại API seam?",
    "Console Tests: evidence nào bác bỏ hypothesis đầu tiên?",
    "Console Tests: application code có thể xuyên boundary ở đâu?",
    "Console Tests: regression nào khóa failure quan trọng nhất?",
    "Console Tests: khi nào direct framework use tốt hơn abstraction?",
    "Console Tests: production signal nào khiến bạn đổi decision?",
    "Console Tests: dạy concept này bằng một memory cue?"
  ]
};
