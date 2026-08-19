window.LVD_PAGES=window.LVD_PAGES||{};
window.LVD_PAGES["repository-pattern"]={
  "title": "Repository Pattern",
  "kind": "Application Architecture",
  "level": "Pattern",
  "summary": "Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent.",
  "flow": {
    "title": "Repository Pattern — responsibility flow",
    "nodes": [
      [
        "Entry point",
        "Transport / caller"
      ],
      [
        "Boundary",
        "Repository Pattern"
      ],
      [
        "Core responsibility",
        "Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá t…"
      ],
      [
        "Collaborator",
        "Framework / infrastructure"
      ],
      [
        "Observable outcome",
        "State / response / decision"
      ]
    ]
  },
  "sections": [
    [
      "Mental model — nắm đúng bản chất",
      "Repository Pattern: Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD…. Memory: Repository chỉ đáng tiền khi contract có domain meaning."
    ],
    [
      "Mechanism — framework thực sự làm gì",
      "Repository Pattern mechanism: Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không…; runtime: Repository Pattern runtime map: Entry point → Transport / caller → Boundary → Repository Pattern → Core responsibility → Repository cung cấp persistence contract…."
    ],
    [
      "Boundary & ownership — ai chịu trách nhiệm",
      "Repository Pattern ownership: Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics; seam: Repository Pattern — illustrative shape: OrderRepository → Order → openFor → CustomerId → save. Repository đứng ở persistence boundary. Contract nên nói…."
    ],
    [
      "Production reasoning — debug bằng evidence",
      "Repository Pattern diagnostic: Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence…; failure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa."
    ],
    [
      "API / code — nối lý thuyết với cách dùng",
      "Repository Pattern / Repository Pattern — illustrative shape: Repository Pattern — illustrative shape: OrderRepository → Order → openFor → CustomerId → save. Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder…."
    ],
    [
      "Misconception & trade-off — nơi dễ hiểu sai",
      "Repository Pattern misconception: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa; cost: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa."
    ],
    [
      "Interview reasoning — trả lời có chứng cứ",
      "Repository Pattern interview: Repository Pattern: giải thích mechanism “Repository cung cấp persistence contract theo ngôn ngữ domain/application.”, rồi defend boundary “Repository đứng ở persistence boundary.”; evidence: Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling…."
    ],
    [
      "Case lens — biến kiến thức thành quyết định",
      "Repository Pattern root cause: Repository Pattern: Repository cung cấp persistence contract theo ngôn ngữ domain/application. Root failure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Decision: Repository Pattern: Repository đứng ở persistence boundary. Integration decision: Repository Pattern — illustrative shape: OrderRepository → Order → openFor → CustomerId → save."
    ]
  ],
  "sources": [
    "https://martinfowler.com/eaaCatalog/repository.html",
    "https://laravel.com/docs/13.x/eloquent"
  ],
  "learningGoals": [
    "Repository Pattern: diễn giải mental model “Repository cung cấp persistence contract theo ngôn ngữ domain/application.”.",
    "Repository Pattern: trace Repository Pattern → Repository Pattern → Repository Pattern; đánh dấu state/ownership handoff.",
    "Repository Pattern: debug bằng “Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.”.",
    "Repository Pattern: phản biện “Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.”."
  ],
  "checkpoints": [
    "Repository Pattern: Repository cung cấp persistence contract theo ngôn ngữ domain/application.",
    "Repository Pattern: Repository đứng ở persistence boundary.",
    "Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
    "Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa."
  ],
  "readingPath": "Bắt đầu từ mental model của Repository Pattern; đi qua Repository Pattern → Repository Pattern → Repository Pattern; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.",
  "visuals": [
    {
      "title": "Repository Pattern — responsibility flow",
      "nodes": [
        [
          "Entry point",
          "Transport / caller"
        ],
        [
          "Boundary",
          "Repository Pattern"
        ],
        [
          "Core responsibility",
          "Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá t…"
        ],
        [
          "Collaborator",
          "Framework / infrastructure"
        ],
        [
          "Observable outcome",
          "State / response / decision"
        ]
      ]
    },
    {
      "title": "Repository Pattern — boundary map",
      "nodes": [
        [
          "Outside concern",
          "HTTP / DB / vendor / UI"
        ],
        [
          "Adapter or caller",
          "Translate semantics"
        ],
        [
          "Owned boundary",
          "Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(Custom…"
        ],
        [
          "Inner policy",
          "Use case / domain rule"
        ],
        [
          "Back out",
          "Mapped result"
        ]
      ]
    },
    {
      "title": "Repository Pattern — failure & review checkpoints",
      "nodes": [
        [
          "Assumption",
          "Why add this abstraction?"
        ],
        [
          "Contract check",
          "Does boundary add meaning?"
        ],
        [
          "Runtime evidence",
          "Can we trace owner/state?"
        ],
        [
          "Misuse checkpoint",
          "Generic BaseRepository với find/create/update/delete thường tạo double abstracti…"
        ],
        [
          "Decision",
          "Keep / simplify / evolve"
        ]
      ]
    }
  ],
  "deepDive": {
    "mechanism": "Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent.",
    "boundary": "Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
    "diagnostic": "Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary.",
    "misconception": "Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
    "memory": "Repository chỉ đáng tiền khi contract có domain meaning."
  },
  "mastery": {
    "mechanism": "Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent.",
    "usage": "Chọn Repository Pattern khi boundary này cần rõ ràng: Repository đứng ở persistence boundary. Dấu hiệu pressure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
    "pitfalls": "Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
    "interview": "Repository Pattern: giải thích mechanism “Repository cung cấp persistence contract theo ngôn ngữ domain/application.”, rồi defend boundary “Repository đứng ở persistence boundary.”.",
    "memory": "Repository chỉ đáng tiền khi contract có domain meaning."
  },
  "interviewQA": [
    {
      "question": "Application Architecture · Repository Pattern [primitives, meaning, ngon, update, giam, customerid, mirror] — Repository Pattern: Persistence Boundary giữ vai trò gì trong runtime?",
      "expectedAnswer": "Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent. Memory cue: Repository chỉ đáng tiền khi contract có domain meaning.",
      "seniorSignal": "Application Architecture · Repository Pattern · senior 1: Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent.",
      "followUp": "Application Architecture · Repository Pattern · follow-up 1: nếu “Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Repository Pattern [aggregate, delete, save, collection, xuat, generic, like] — Repository Pattern: ai sở hữu Aggregate Repository và ai chỉ consume nó?",
      "expectedAnswer": "Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
      "seniorSignal": "Application Architecture · Repository Pattern · senior 2: Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
      "followUp": "Application Architecture · Repository Pattern · follow-up 2: nếu “Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Repository Pattern [retrieval, ngon, update, repository, interface, mirror, volatility] — Repository Pattern: signal nào chứng minh lỗi thuộc Persistence Boundary?",
      "expectedAnswer": "Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary.",
      "seniorSignal": "Application Architecture · Repository Pattern · senior 3: Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary.",
      "followUp": "Application Architecture · Repository Pattern · follow-up 3: nếu “Repository đứng ở persistence boundary, Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Repository Pattern [meaning, save, collection, crud, baserepository, like, create] — Misconception nguy hiểm nhất về Repository Pattern là gì?",
      "expectedAnswer": "Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Mechanism liên quan: Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent.",
      "seniorSignal": "Application Architecture · Repository Pattern · senior 4: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
      "followUp": "Application Architecture · Repository Pattern · follow-up 4: nếu “Repository cung cấp persistence contract theo ngôn ngữ domain/application, Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Repository Pattern [delete, update, repository, giam, expressiveness, volatility, find] — Application Architecture · Repository Pattern: sample “Repository Pattern — illustrative shape” dùng openFor, $customer, save; boundary Indirection Cost ở đâu?",
      "expectedAnswer": "Application Architecture · Repository Pattern — Repository Pattern — illustrative shape. openFor, $customer, save. Mechanism: Repository chỉ đáng tiền khi contract có domain meaning.",
      "seniorSignal": "Application Architecture · Repository Pattern · senior 5: Application Architecture · Repository Pattern — Repository Pattern — illustrative shape. openFor, $customer, save. Mechanism: Repository chỉ đáng tiền khi contract có domain meaning.",
      "followUp": "Application Architecture · Repository Pattern · follow-up 5: nếu “Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Repository Pattern [ngon, collection, crud, xuat, openordersfor, create, primitives] — Application Architecture · Repository Pattern: state nào đổi quanh Invariant?",
      "expectedAnswer": "Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent. Owner: Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
      "seniorSignal": "Application Architecture · Repository Pattern · senior 6: Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent.",
      "followUp": "Application Architecture · Repository Pattern · follow-up 6: nếu “Repository chỉ đáng tiền khi contract có domain meaning,” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Repository Pattern [save, repository, giam, interface, customerid, find, aggregate] — Application Architecture · Repository Pattern: direct API cho Coupling hay abstraction cho Composition Root?",
      "expectedAnswer": "Chọn Repository Pattern khi boundary này cần rõ ràng: Repository đứng ở persistence boundary. Dấu hiệu pressure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Cost/failure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
      "seniorSignal": "Application Architecture · Repository Pattern · senior 7: Chọn Repository Pattern khi boundary này cần rõ ràng: Repository đứng ở persistence boundary. Dấu hiệu pressure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
      "followUp": "Application Architecture · Repository Pattern · follow-up 7: nếu “Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Repository Pattern [update, crud, xuat, baserepository, generic, primitives, retrieval] — Application Architecture · Repository Pattern: hypothesis cho incident Observability là gì?",
      "expectedAnswer": "Failure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence: Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary.",
      "seniorSignal": "Application Architecture · Repository Pattern · senior 8: Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary.",
      "followUp": "Application Architecture · Repository Pattern · follow-up 8: nếu “Repository đứng ở persistence boundary, Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Repository Pattern [collection, giam, interface, expressiveness, mirror, aggregate, meaning] — Application Architecture · Repository Pattern: Trade-off đổi trong Application Architecture · Repository Pattern, invariant Cohesion nào phải giữ?",
      "expectedAnswer": "Invariant: Repository chỉ đáng tiền khi contract có domain meaning. Boundary: Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
      "seniorSignal": "Application Architecture · Repository Pattern · senior 9: Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
      "followUp": "Application Architecture · Repository Pattern · follow-up 9: nếu “Chọn Repository Pattern khi boundary này cần rõ ràng: Repository đứng ở persistence boundary, Dấu hiệu pressure: Generic BaseRepository với…” đổi, retest điều gì?"
    },
    {
      "question": "Application Architecture · Repository Pattern [repository, xuat, baserepository, openordersfor, like, retrieval, delete] — Giải thích Application Architecture · Repository Pattern trong 90 giây: mechanism, failure, evidence?",
      "expectedAnswer": "Mechanism: Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent. Failure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence: Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary.",
      "seniorSignal": "Application Architecture · Repository Pattern · senior 10: Repository chỉ đáng tiền khi contract có domain meaning.",
      "followUp": "Application Architecture · Repository Pattern · follow-up 10: nếu “Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness…” đổi, retest điều gì?"
    }
  ],
  "caseStudies": [
    {
      "title": "Application Architecture · Repository Pattern · incident investigation",
      "scenario": "Incident Application Architecture · Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
      "symptoms": [
        "Application Architecture · Repository Pattern: symptom cần đối chiếu với owner — Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
        "Application Architecture · Repository Pattern: runtime evidence — Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent.",
        "Application Architecture · Repository Pattern: failure hypothesis — Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa."
      ],
      "evidence": [
        "Application Architecture · Repository Pattern: evidence ưu tiên — Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary.",
        "Application Architecture · Repository Pattern: expected invariant — Repository chỉ đáng tiền khi contract có domain meaning.",
        "Application Architecture · Repository Pattern: usage contract liên quan — Chọn Repository Pattern khi boundary này cần rõ ràng: Repository đứng ở persistence boundary. Dấu hiệu pressure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa."
      ],
      "tasks": [
        "Application Architecture · Repository Pattern task owner: đối chiếu Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
        "Application Architecture · Repository Pattern task timeline: trace Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent.",
        "Application Architecture · Repository Pattern task reproduction: tái hiện Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
        "Application Architecture · Repository Pattern task regression: khóa evidence Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary."
      ],
      "rootCause": "Application Architecture · Repository Pattern root-cause hypothesis: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence: Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary.",
      "decision": "Correction nên phục hồi boundary của Application Architecture · Repository Pattern: Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
      "solution": [
        "Sửa đúng owner theo boundary: Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
        "Giữ runtime contract được mô tả bởi: Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent.",
        "Thêm observability/regression dựa trên: Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary."
      ],
      "verification": [
        "Application Architecture · Repository Pattern verification trước sửa: chứng minh Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
        "Application Architecture · Repository Pattern verification boundary: assert Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
        "Application Architecture · Repository Pattern verification sau sửa: quan sát Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence…"
      ],
      "tradeoffs": [
        "Correctness: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
        "Boundary: Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
        "Operational visibility: Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary."
      ],
      "interview": "Application Architecture · Repository Pattern incident interview: mechanism → evidence → owner → correction → regression."
    },
    {
      "title": "Application Architecture · Repository Pattern · design review",
      "scenario": "Design pressure Application Architecture · Repository Pattern: Chọn Repository Pattern khi boundary này cần rõ ràng: Repository đứng ở persistence boundary. Dấu hiệu pressure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Counter-signal: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
      "symptoms": [
        "Application Architecture · Repository Pattern: change pressure chạm vào usage contract — Chọn Repository Pattern khi boundary này cần rõ ràng: Repository đứng ở persistence boundary. Dấu hiệu pressure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng…",
        "Application Architecture · Repository Pattern: complexity warning — Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
        "Application Architecture · Repository Pattern: invariant cần bảo toàn — Repository chỉ đáng tiền khi contract có domain meaning."
      ],
      "evidence": [
        "Application Architecture · Repository Pattern: cơ chế hiện tại — Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent.",
        "Application Architecture · Repository Pattern: ownership hiện tại — Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
        "Application Architecture · Repository Pattern: design evidence — Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary."
      ],
      "tasks": [
        "Application Architecture · Repository Pattern design task volatility: kiểm tra Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
        "Application Architecture · Repository Pattern design task direction: giữ Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
        "Application Architecture · Repository Pattern design task alternative: so sánh với Chọn Repository Pattern khi boundary này cần rõ ràng: Repository đứng ở persistence boundary. Dấu hiệu pressure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng…",
        "Application Architecture · Repository Pattern design task revisit: theo dõi Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary."
      ],
      "rootCause": "Application Architecture · Repository Pattern design diagnosis: Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics. Failure pressure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
      "decision": "Decision rule: Chọn Repository Pattern khi boundary này cần rõ ràng: Repository đứng ở persistence boundary. Dấu hiệu pressure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Counter-signal cần cân nhắc: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
      "solution": [
        "Giữ invariant Repository chỉ đáng tiền khi contract có domain meaning. khi thay dependency direction.",
        "Đặt abstraction tại seam được biện minh bởi Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
        "Không che mất evidence vận hành: Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary."
      ],
      "verification": [
        "Application Architecture · Repository Pattern design verification contract: Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
        "Application Architecture · Repository Pattern design verification integration: Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent.",
        "Application Architecture · Repository Pattern design verification regression: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa."
      ],
      "tradeoffs": [
        "Simplicity: Chọn Repository Pattern khi boundary này cần rõ ràng: Repository đứng ở persistence boundary. Dấu hiệu pressure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness…",
        "Indirection/coupling: Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
        "Failure/maintenance cost: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa."
      ],
      "interview": "Application Architecture · Repository Pattern design interview: invariant, pressure, alternative, boundary cost."
    }
  ],
  "expertChecklist": [
    "Mechanism — Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent.",
    "Ownership — Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
    "Failure — Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
    "Evidence — Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary.",
    "Usage decision — Chọn Repository Pattern khi boundary này cần rõ ràng: Repository đứng ở persistence boundary. Dấu hiệu pressure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
    "Memory cue — Repository chỉ đáng tiền khi contract có domain meaning."
  ],
  "glossaryFocus": [
    "Persistence Boundary",
    "Aggregate Repository",
    "Query Object",
    "Collection-like Interface",
    "Double Abstraction",
    "Boundary",
    "Abstraction",
    "Coupling",
    "Cohesion",
    "Dependency Direction",
    "Composition Root",
    "Invariant",
    "Trade-off",
    "Indirection Cost",
    "Observability",
    "Regression Test",
    "Contract Test"
  ],
  "codeSamples": [
    {
      "title": "Repository Pattern — illustrative shape",
      "language": "php",
      "code": "interface OrderRepository { /** @return list<Order> */ public function openFor(CustomerId $customer): array; public function save(Order $order): void; }",
      "explanation": "Application Architecture · Repository Pattern — Repository Pattern — illustrative shape. openFor, $customer, save. Mechanism: Repository chỉ đáng tiền khi contract có domain meaning."
    }
  ],
  "advancedStudy": {
    "mechanismChain": "Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent.",
    "runtimeTrace": "Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent. Runtime lens: Repository chỉ đáng tiền khi contract có domain meaning.",
    "ownership": "Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics.",
    "diagnosticPlaybook": "Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary.",
    "misconception": "Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
    "apiBoundary": "Chọn Repository Pattern khi boundary này cần rõ ràng: Repository đứng ở persistence boundary. Dấu hiệu pressure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives…",
    "failureContract": "Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa.",
    "productionQA": [
      {
        "question": "Application Architecture · Repository Pattern [baserepository, customerid, mirror, volatility, aggregate, update, repository] — Repository Pattern: observable evidence nào đáng tin trước khi sửa code?",
        "answer": "Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary. Failure contract: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa."
      },
      {
        "question": "Application Architecture · Repository Pattern [expressiveness, generic, like, create, retrieval, collection, crud]: local đúng, production sai; lifecycle nào cần kiểm?",
        "answer": "Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent. Owner/boundary: Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics. Evidence: Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary."
      },
      {
        "question": "Application Architecture · Repository Pattern [openordersfor, mirror, volatility, find, meaning, repository, giam]: regression test tối thiểu phải khóa behavior nào?",
        "answer": "Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Boundary cần assert: Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics."
      },
      {
        "question": "Application Architecture · Repository Pattern [customerid, like, create, primitives, delete, crud, xuat]: tín hiệu nào buộc đổi integration hiện tại?",
        "answer": "Chọn Repository Pattern khi boundary này cần rõ ràng: Repository đứng ở persistence boundary. Dấu hiệu pressure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Reconsider khi: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa."
      }
    ]
  },
  "revisionQA": {
    "recall": [
      {
        "question": "Application Architecture · Repository Pattern [crud, interface, expressiveness, customerid, volatility, meaning, ngon]: cơ chế cốt lõi là gì?",
        "answer": "Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent."
      },
      {
        "question": "Application Architecture · Repository Pattern [giam, baserepository, openordersfor, generic, create, delete, save]: owner quan trọng nhất là ai?",
        "answer": "Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics."
      },
      {
        "question": "Application Architecture · Repository Pattern [xuat, expressiveness, customerid, mirror, find, ngon, update]: failure nào cần nhớ?",
        "answer": "Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa."
      }
    ],
    "explain": [
      {
        "question": "Application Architecture · Repository Pattern [interface, openordersfor, generic, like, primitives, save, collection]: trace runtime theo mental model nào?",
        "answer": "Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent. Memory cue: Repository chỉ đáng tiền khi contract có domain meaning."
      },
      {
        "question": "Application Architecture · Repository Pattern [baserepository, customerid, mirror, volatility, aggregate, update, repository]: vì sao ownership đặt như vậy?",
        "answer": "Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics."
      },
      {
        "question": "Application Architecture · Repository Pattern [expressiveness, generic, like, create, retrieval, collection, crud]: vì sao debug bắt đầu từ evidence?",
        "answer": "Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary."
      }
    ],
    "apply": [
      {
        "question": "Application Architecture · Repository Pattern [openordersfor, mirror, volatility, find, meaning, repository, giam]: bước điều tra incident đầu tiên?",
        "answer": "Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary. Failure cần xác nhận: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa."
      },
      {
        "question": "Application Architecture · Repository Pattern [customerid, like, create, primitives, delete, crud, xuat]: pressure nào biện minh abstraction?",
        "answer": "Chọn Repository Pattern khi boundary này cần rõ ràng: Repository đứng ở persistence boundary. Dấu hiệu pressure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Reconsider khi: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa."
      },
      {
        "question": "Application Architecture · Repository Pattern [generic, volatility, find, aggregate, ngon, giam, interface]: regression test sau fix khóa gì?",
        "answer": "Boundary: Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics. Failure: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa."
      }
    ]
  },
  "checkpointQA": [
    {
      "question": "Application Architecture · Repository Pattern [mirror, create, primitives, retrieval, save, xuat, baserepository]: causal mechanism cần nhớ?",
      "answer": "Repository cung cấp persistence contract theo ngôn ngữ domain/application. Giá trị xuất hiện khi nó che volatility thực sự hoặc aggregate retrieval/persistence semantics, không phải khi mirror CRUD của Eloquent. Memory cue: Repository chỉ đáng tiền khi contract có domain meaning."
    },
    {
      "question": "Application Architecture · Repository Pattern [like, find, aggregate, meaning, update, interface, expressiveness]: behavior lệch; evidence nào kiểm trước?",
      "answer": "Repository Pattern: Generic BaseRepository với find/create/update/delete thường tạo double abstraction trên Eloquent, làm mất query expressiveness nhưng không giảm coupling có ý nghĩa. Evidence boundary: Repository đứng ở persistence boundary."
    },
    {
      "question": "Application Architecture · Repository Pattern [volatility, primitives, retrieval, delete, collection, baserepository, openordersfor]: boundary nào tách framework và application?",
      "answer": "Repository đứng ở persistence boundary. Contract nên nói “openOrdersFor(CustomerId)” hay “save(Aggregate)” thay vì query-builder primitives nếu mục tiêu là cô lập persistence semantics."
    }
  ],
  "topicDetails": [],
  "interviewQuestions": [
    "Repository Pattern: mechanism nào quyết định behavior này?",
    "Repository Pattern: owner nào giữ state hoặc decision?",
    "Repository Pattern: failure nào cần tái hiện trước?",
    "Repository Pattern: trace nào bắt đầu tại API seam?",
    "Repository Pattern: evidence nào bác bỏ hypothesis đầu tiên?",
    "Repository Pattern: application code có thể xuyên boundary ở đâu?",
    "Repository Pattern: regression nào khóa failure quan trọng nhất?",
    "Repository Pattern: khi nào direct framework use tốt hơn abstraction?",
    "Repository Pattern: production signal nào khiến bạn đổi decision?",
    "Repository Pattern: dạy concept này bằng một memory cue?"
  ]
};
