window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["mocking"]={
  "title": "Mocking",
  "kind": "Testing",
  "level": "Official Laravel 13",
  "summary": "Laravel tích hợp Mockery và facade fakes/mocks; mock thay collaborator để test boundary nhưng over-mocking framework internals làm test brittle.",
  "officialOutline": [
    "Introduction",
    "Mocking Objects",
    "Mocking Facades",
    "Facade Spies",
    "Interacting With Time"
  ],
  "visuals": [
    {
      "title": "Mocking — runtime mechanism",
      "nodes": [
        [
          "Test scenario",
          "Introduction"
        ],
        [
          "Application boot",
          "Mocking Objects"
        ],
        [
          "Framework boundary",
          "Mocking Facades"
        ],
        [
          "Action / side effect",
          "Facade Spies"
        ],
        [
          "Fake / persistence",
          "Interacting With Time"
        ],
        [
          "Assertion",
          "Mocking"
        ]
      ]
    },
    {
      "title": "Mocking — concept progression",
      "nodes": [
        [
          "Concept 01",
          "Introduction"
        ],
        [
          "Concept 02",
          "Mocking Objects"
        ],
        [
          "Concept 03",
          "Mocking Facades"
        ],
        [
          "Concept 04",
          "Facade Spies"
        ],
        [
          "Concept 05",
          "Interacting With Time"
        ]
      ]
    },
    {
      "title": "Mocking — debug checkpoints",
      "nodes": [
        [
          "Input contract",
          "Introduction"
        ],
        [
          "Configuration",
          "Mocking Objects"
        ],
        [
          "Runtime state",
          "Mocking"
        ],
        [
          "Advanced behavior",
          "Facade Spies"
        ],
        [
          "Failure boundary",
          "Interacting With Time"
        ],
        [
          "Verification",
          "Test observed output / side effect"
        ]
      ]
    }
  ],
  "flow": {
    "title": "Mocking — runtime mechanism",
    "nodes": [
      [
        "Test scenario",
        "Introduction"
      ],
      [
        "Application boot",
        "Mocking Objects"
      ],
      [
        "Framework boundary",
        "Mocking Facades"
      ],
      [
        "Action / side effect",
        "Facade Spies"
      ],
      [
        "Fake / persistence",
        "Interacting With Time"
      ],
      [
        "Assertion",
        "Mocking"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Mocking: Laravel tích hợp Mockery và facade fakes/mocks; mock thay collaborator để test boundary nhưng over-mocking framework internals làm test brittle. Memory: Mental model: test → replace collaborator → act → interaction/state assertions."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Mocking mechanism: Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects; runtime: Laravel tích hợp Mockery và facade fakes/mocks; mock thay collaborator để test boundary nhưng over-mocking framework internals làm test brittle. Runtime checkpoints: Introduction →…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Mocking ownership: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence; seam: Mock facade: Cache → shouldReceive → once → with → andReturn. Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Mocking diagnostic: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control; failure: Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Mocking / Mock facade: Mock facade: Cache → shouldReceive → once → with → andReturn. Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Mocking misconception: Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể; cost: Over-mocking implementation calls; partial mocks; fake làm mất integration bug."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Mocking interview: Phân biệt mock, spy, fake và stub theo verification style; evidence: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Mocking root cause: Mocking: Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects. Root failure: Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể. Decision: Mocking: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence. Integration decision: Mock facade: Cache → shouldReceive → once → with → andReturn."
    ]
  ],
  "codeSamples": [
    {
      "title": "Mock facade",
      "language": "php",
      "code": "Cache::shouldReceive('get') ->once() ->with('key') ->andReturn('value');",
      "explanation": "Testing · Mocking — Mock facade. Cache::shouldReceive, ->once, ->with. Mechanism: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control."
    }
  ],
  "sources": [
    "https://laravel.com/docs/13.x/mocking"
  ],
  "learningGoals": [
    "Mocking: diễn giải mental model “Laravel tích hợp Mockery và facade fakes/mocks; mock thay collaborator để test boundary nhưng over-mocking framework internals làm test brittle.”.",
    "Mocking: trace Introduction → Mocking Facades → Interacting With Time; đánh dấu state/ownership handoff.",
    "Mocking: debug bằng “Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control.”.",
    "Mocking: phản biện “Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể.”."
  ],
  "checkpoints": [
    "Mocking: Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects.",
    "Mocking: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
    "Mocking: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control.",
    "Mocking: Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể."
  ],
  "readingPath": "Bắt đầu từ mental model của Mocking; đi qua Introduction → Mocking Facades → Interacting With Time; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "topicDetails": [
    {
      "title": "Introduction",
      "body": "“Introduction” trong Testing · Mocking: Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects; handoff kế tiếp là “Mocking Objects”.",
      "checkpoint": "Testing · Mocking [collaborator, interaction, confidence, mockery, detail, collaborators, observable] / “Introduction”: Spy thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/mocking#introduction",
      "checkpointAnswer": "Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects. Liên hệ với toàn bài: real boundary ↔ test double → observable assertion"
    },
    {
      "title": "Mocking Objects",
      "body": "Testing · Mocking / “Mocking Objects”: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence; tiếp tục ở “Mocking Facades” để xem responsibility đổi ra sao.",
      "checkpoint": "Testing · Mocking [granularity, confidence, mockery, partial, khien, observable, expensive] / “Mocking Objects”: evidence nào kiểm chứng state?",
      "source": "https://laravel.com/docs/13.x/mocking#mocking-objects",
      "checkpointAnswer": "Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control. Riêng mục này, đối chiếu thêm: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence."
    },
    {
      "title": "Mocking Facades",
      "body": "Heading “Mocking Facades” của Testing · Mocking: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control; mục sau là “Facade Spies”.",
      "checkpoint": "Testing · Mocking [behavioral, mockery, partial, detail, spies, expensive, isolate] / “Mocking Facades”: owner nào quyết định behavior?",
      "source": "https://laravel.com/docs/13.x/mocking#mocking-facades",
      "checkpointAnswer": "Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence. Mental model áp dụng tại “Mocking Facades”: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control."
    },
    {
      "title": "Facade Spies",
      "body": "Testing · Mocking — Facade Spies: Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể; boundary tiếp theo nằm tại “Interacting With Time”.",
      "checkpoint": "Testing · Mocking [refactor, partial, detail, khien, collaborators, isolate, expectation] / “Facade Spies”: failure boundary nào cần giữ rõ?",
      "source": "https://laravel.com/docs/13.x/mocking#facade-spies",
      "checkpointAnswer": "Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể. Vì vậy ở “Facade Spies”, cần kiểm tra: Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể."
    },
    {
      "title": "Interacting With Time",
      "body": "“Interacting With Time” trong Testing · Mocking: Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act; đây là checkpoint cuối của outline.",
      "checkpoint": "Testing · Mocking [behavioral, mockery, partial, detail, spies, expensive, isolate] / “Interacting With Time”: state thay đổi responsibility nào?",
      "source": "https://laravel.com/docs/13.x/mocking#interacting-with-time",
      "checkpointAnswer": "Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act. Liên hệ với toàn bài: real boundary ↔ test double → observable assertion"
    }
  ],
  "mastery": {
    "mechanism": "Laravel test helpers tích hợp Mockery, container mocks, facade mocks/spies và time travel; mục tiêu kiểm collaborator boundary.",
    "usage": "Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act.",
    "pitfalls": "Over-mocking implementation calls; partial mocks; fake làm mất integration bug.",
    "interview": "Phân biệt mock, spy, fake và stub theo verification style.",
    "memory": "test → replace collaborator → act → interaction/state assertions"
  },
  "memoryAnchors": [
    "Mental model: test → replace collaborator → act → interaction/state assertions",
    "Dùng đúng: Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act.",
    "Cảnh báo: Over-mocking implementation calls; partial mocks; fake làm mất integration bug.",
    "Mocking: luôn nhớ 4 điểm — owner → lifecycle → state/I/O → failure.",
    "Interview anchor: định nghĩa ngắn → flow → API → edge case → trade-off.",
    "Incident anchor: symptom → owner → evidence → hypothesis → fix → regression test.",
    "Design anchor: constraints → options → lifecycle/coupling → decision → consequences."
  ],
  "caseStudies": [
    {
      "title": "Testing · Mocking · incident investigation",
      "scenario": "Incident Testing · Mocking: Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể.",
      "symptoms": [
        "Testing · Mocking: symptom cần đối chiếu với owner — Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
        "Testing · Mocking: runtime evidence — Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects.",
        "Testing · Mocking: failure hypothesis — Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể."
      ],
      "evidence": [
        "Testing · Mocking: evidence ưu tiên — Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control.",
        "Testing · Mocking: expected invariant — real boundary ↔ test double → observable assertion",
        "Testing · Mocking: usage contract liên quan — Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act."
      ],
      "tasks": [
        "Testing · Mocking task owner: đối chiếu Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
        "Testing · Mocking task timeline: trace Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects.",
        "Testing · Mocking task reproduction: tái hiện Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể.",
        "Testing · Mocking task regression: khóa evidence Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control."
      ],
      "rootCause": "Testing · Mocking root-cause hypothesis: Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể. Evidence: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control.",
      "decision": "Correction nên phục hồi boundary của Testing · Mocking: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
      "solution": [
        "Sửa đúng owner theo boundary: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
        "Giữ runtime contract được mô tả bởi: Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects.",
        "Thêm observability/regression dựa trên: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control."
      ],
      "verification": [
        "Testing · Mocking verification trước sửa: chứng minh Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể.",
        "Testing · Mocking verification boundary: assert Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
        "Testing · Mocking verification sau sửa: quan sát Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control."
      ],
      "tradeoffs": [
        "Correctness: Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể.",
        "Boundary: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
        "Operational visibility: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control."
      ],
      "interview": "Testing · Mocking incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Testing · Mocking · design review",
      "scenario": "Design pressure Testing · Mocking: Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act. Counter-signal: Over-mocking implementation calls; partial mocks; fake làm mất integration bug.",
      "symptoms": [
        "Testing · Mocking: change pressure chạm vào usage contract — Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act.",
        "Testing · Mocking: complexity warning — Over-mocking implementation calls; partial mocks; fake làm mất integration bug.",
        "Testing · Mocking: invariant cần bảo toàn — real boundary ↔ test double → observable assertion"
      ],
      "evidence": [
        "Testing · Mocking: cơ chế hiện tại — Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects.",
        "Testing · Mocking: ownership hiện tại — Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
        "Testing · Mocking: design evidence — Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control."
      ],
      "tasks": [
        "Testing · Mocking design task volatility: kiểm tra Over-mocking implementation calls; partial mocks; fake làm mất integration bug.",
        "Testing · Mocking design task direction: giữ Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
        "Testing · Mocking design task alternative: so sánh với Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act.",
        "Testing · Mocking design task revisit: theo dõi Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control."
      ],
      "rootCause": "Testing · Mocking design diagnosis: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence. Failure pressure: Over-mocking implementation calls; partial mocks; fake làm mất integration bug.",
      "decision": "Decision rule: Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act. Counter-signal cần cân nhắc: Over-mocking implementation calls; partial mocks; fake làm mất integration bug.",
      "solution": [
        "Giữ invariant real boundary ↔ test double → observable assertion khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
        "Không che mất evidence vận hành: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control."
      ],
      "verification": [
        "Testing · Mocking design verification contract: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
        "Testing · Mocking design verification integration: Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects.",
        "Testing · Mocking design verification regression: Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể."
      ],
      "tradeoffs": [
        "Simplicity: Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act.",
        "Indirection/coupling: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
        "Failure/maintenance cost: Over-mocking implementation calls; partial mocks; fake làm mất integration bug."
      ],
      "interview": "Testing · Mocking design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects.",
    "Ownership — Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
    "Failure — Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể.",
    "Evidence — Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control.",
    "Usage decision — Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act.",
    "Memory cue — real boundary ↔ test double → observable assertion"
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
    "mechanism": "Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects.",
    "boundary": "Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
    "diagnostic": "Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control.",
    "misconception": "Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể.",
    "memory": "real boundary ↔ test double → observable assertion"
  },
  "advancedStudy": {
    "mechanismChain": "Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects.",
    "runtimeTrace": "Laravel tích hợp Mockery và facade fakes/mocks; mock thay collaborator để test boundary nhưng over-mocking framework internals làm test brittle. Runtime lens: real boundary ↔ test double → observable assertion",
    "ownership": "Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
    "diagnosticPlaybook": "Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control.",
    "misconception": "Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể.",
    "apiBoundary": "Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act. Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
    "failureContract": "Over-mocking implementation calls; partial mocks; fake làm mất integration bug. Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể.",
    "productionQA": [
      {
        "question": "Testing · Mocking [collaborator, interaction, confidence, mockery, detail, collaborators, observable] — Incident Mocking: evidence đầu tiên cho Boundary là gì?",
        "answer": "Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control. Failure contract: Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể."
      },
      {
        "question": "Testing · Mocking [expectation, behavioral, refactor, mocking, travel, interactions, randomness]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Laravel tích hợp Mockery và facade fakes/mocks; mock thay collaborator để test boundary nhưng over-mocking framework internals làm test brittle. Owner/boundary: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence. Evidence: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control."
      },
      {
        "question": "Testing · Mocking [granularity, confidence, mockery, partial, khien, observable, expensive]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể. Boundary cần assert: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence."
      },
      {
        "question": "Testing · Mocking [interaction, refactor, mocking, replace, mocks, randomness, internals]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act. Reconsider khi: Over-mocking implementation calls; partial mocks; fake làm mất integration bug."
      }
    ]
  },
  "interviewQA": [
    {
      "question": "Testing · Mocking [replace, khien, spies, collaborators, expensive, interaction, confidence] — Cơ chế runtime của Mocking xử lý Lifecycle ra sao?",
      "expectedAnswer": "Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects. Memory cue: real boundary ↔ test double → observable assertion",
      "seniorSignal": "Testing · Mocking · senior 1: Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects.",
      "followUp": "Testing · Mocking · follow-up 1: nếu “Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Mocking [detail, mocks, nondeterministic, interactions, internals, behavioral, refactor] — Boundary của Mocking giữ Runtime ở đâu?",
      "expectedAnswer": "Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
      "seniorSignal": "Testing · Mocking · senior 2: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
      "followUp": "Testing · Mocking · follow-up 2: nếu “Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Mocking [travel, spies, collaborators, observable, isolate, confidence, mockery] — Debug Mocking: với Boundary, kiểm state hay config trước?",
      "expectedAnswer": "Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control.",
      "seniorSignal": "Testing · Mocking · senior 3: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control.",
      "followUp": "Testing · Mocking · follow-up 3: nếu “Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Mocking [khien, nondeterministic, interactions, randomness, collaborator, refactor, mocking] — Mocking: failure boundary nào cần regression test?",
      "expectedAnswer": "Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể. Mechanism liên quan: Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects.",
      "seniorSignal": "Testing · Mocking · senior 4: Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể.",
      "followUp": "Testing · Mocking · follow-up 4: nếu “Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Mocking [mocks, collaborators, observable, expensive, expectation, mockery, partial] — Testing · Mocking: sample “Mock facade” dùng Cache::shouldReceive, ->once, ->with; boundary contract ở đâu?",
      "expectedAnswer": "Testing · Mocking — Mock facade. Cache::shouldReceive, ->once, ->with. Mechanism: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control.",
      "seniorSignal": "Testing · Mocking · senior 5: Testing · Mocking — Mock facade. Cache::shouldReceive, ->once, ->with. Mechanism: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control.",
      "followUp": "Testing · Mocking · follow-up 5: nếu “Over-mocking implementation calls; partial mocks; fake làm mất integration bug,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Mocking [spies, interactions, randomness, internals, granularity, mocking, replace] — Testing · Mocking: state nào đổi quanh failure mode?",
      "expectedAnswer": "Laravel tích hợp Mockery và facade fakes/mocks; mock thay collaborator để test boundary nhưng over-mocking framework internals làm test brittle. Owner: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
      "seniorSignal": "Testing · Mocking · senior 6: Laravel tích hợp Mockery và facade fakes/mocks; mock thay collaborator để test boundary nhưng over-mocking framework internals làm test brittle.",
      "followUp": "Testing · Mocking · follow-up 6: nếu “real boundary ↔ test double → observable assertion” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Mocking [nondeterministic, observable, expensive, isolate, interaction, partial, detail] — Testing · Mocking: direct API cho Fake hay abstraction cho state?",
      "expectedAnswer": "Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act. Cost/failure: Over-mocking implementation calls; partial mocks; fake làm mất integration bug.",
      "seniorSignal": "Testing · Mocking · senior 7: Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act.",
      "followUp": "Testing · Mocking · follow-up 7: nếu “Over-mocking implementation calls; partial mocks; fake làm mất integration bug,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Mocking [collaborators, randomness, internals, collaborator, behavioral, replace, travel] — Testing · Mocking: hypothesis cho incident lifecycle là gì?",
      "expectedAnswer": "Failure: Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể. Evidence: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control.",
      "seniorSignal": "Testing · Mocking · senior 8: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control.",
      "followUp": "Testing · Mocking · follow-up 8: nếu “Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Mocking [interactions, expensive, isolate, expectation, confidence, detail, khien] — Testing · Mocking: evidence đổi trong Testing · Mocking, invariant runtime nào phải giữ?",
      "expectedAnswer": "Invariant: real boundary ↔ test double → observable assertion Boundary: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
      "seniorSignal": "Testing · Mocking · senior 9: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence.",
      "followUp": "Testing · Mocking · follow-up 9: nếu “Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act,” đổi, retest điều gì?"
    },
    {
      "question": "Testing · Mocking [observable, internals, collaborator, granularity, refactor, travel, mocks] — Giải thích Testing · Mocking trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects. Failure: Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể. Evidence: Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control.",
      "seniorSignal": "Testing · Mocking · senior 10: real boundary ↔ test double → observable assertion",
      "followUp": "Testing · Mocking · follow-up 10: nếu “Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control,” đổi, retest điều gì?"
    }
  ],
  "revisionQA": {
    "recall": [
      {
        "question": "Testing · Mocking [randomness, isolate, expectation, interaction, mockery, khien, spies]: cơ chế cốt lõi là gì?",
        "answer": "Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects."
      },
      {
        "question": "Testing · Mocking [expensive, collaborator, granularity, behavioral, mocking, mocks, nondeterministic]: owner quan trọng nhất là ai?",
        "answer": "Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence."
      },
      {
        "question": "Testing · Mocking [internals, expectation, interaction, confidence, partial, spies, collaborators]: failure nào cần nhớ?",
        "answer": "Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể."
      }
    ],
    "explain": [
      {
        "question": "Testing · Mocking [isolate, granularity, behavioral, refactor, replace, nondeterministic, interactions]: trace runtime theo mental model nào?",
        "answer": "Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects. Memory cue: real boundary ↔ test double → observable assertion"
      },
      {
        "question": "Testing · Mocking [collaborator, interaction, confidence, mockery, detail, collaborators, observable]: vì sao ownership đặt như vậy?",
        "answer": "Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence."
      },
      {
        "question": "Testing · Mocking [expectation, behavioral, refactor, mocking, travel, interactions, randomness]: vì sao debug bắt đầu từ evidence?",
        "answer": "Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control."
      }
    ],
    "apply": [
      {
        "question": "Testing · Mocking [granularity, confidence, mockery, partial, khien, observable, expensive]: bước điều tra incident đầu tiên?",
        "answer": "Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control. Failure cần xác nhận: Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể."
      },
      {
        "question": "Testing · Mocking [interaction, refactor, mocking, replace, mocks, randomness, internals]: pressure nào biện minh abstraction?",
        "answer": "Mock external/slow/nondeterministic boundaries; fake mail/queue/event/storage; spy khi muốn assert sau act. Reconsider khi: Over-mocking implementation calls; partial mocks; fake làm mất integration bug."
      },
      {
        "question": "Testing · Mocking [behavioral, mockery, partial, detail, spies, expensive, isolate]: regression test sau fix khóa gì?",
        "answer": "Boundary: Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence. Failure: Mock implementation detail khiến refactor fail test dù behavior không đổi; ưu tiên behavioral assertions khi có thể."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Testing · Mocking [confidence, mocking, replace, travel, nondeterministic, internals, collaborator]: causal mechanism cần nhớ?",
      "answer": "Laravel/PHPUnit/Mockery fakes, mocks, spies và facade fakes thay collaborators theo contract để kiểm interactions hoặc isolate side effects. Memory cue: real boundary ↔ test double → observable assertion"
    },
    {
      "question": "Testing · Mocking [refactor, partial, detail, khien, collaborators, isolate, expectation]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Debug expectation granularity, call order/count, facade fake reset, container binding and time/randomness control."
    },
    {
      "question": "Testing · Mocking [mockery, replace, travel, mocks, interactions, collaborator, granularity]: boundary nào tách framework và application?",
      "answer": "Test double chỉ nên thay external/expensive/non-deterministic boundary; core integration bị mock quá mức sẽ mất confidence."
    }
  ],
  "interviewQuestions": [
    "Mocking: mechanism nào quyết định behavior này?",
    "Mocking: owner nào giữ state hoặc decision?",
    "Mocking: failure nào cần tái hiện trước?",
    "Mocking: trace nào bắt đầu tại API seam?",
    "Mocking: evidence nào bác bỏ hypothesis đầu tiên?",
    "Mocking: application code có thể xuyên boundary ở đâu?",
    "Mocking: regression nào khóa failure quan trọng nhất?",
    "Mocking: khi nào direct framework use tốt hơn abstraction?",
    "Mocking: production signal nào khiến bạn đổi decision?",
    "Mocking: dạy concept này bằng một memory cue?"
  ]
};
