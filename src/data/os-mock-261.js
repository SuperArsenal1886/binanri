// 300 câu từ 6 đề thi thử cuối kì HK261 môn Hệ điều hành (CO2017)
// Mỗi câu: exam (đề số), no (câu số trong đề), chapter, level, question, code?, table?, ask?, options[4], answer, explanation
const osMock261 = [
  {
    "id": "E1-Q1",
    "exam": 1,
    "no": 1,
    "chapter": "1",
    "level": "Recall",
    "question": "What is the hardware timer mainly used for by the OS?",
    "options": [
      "To keep a program from holding the CPU indefinitely: when the time runs out it raises an interrupt that returns control to the OS",
      "To measure CPU temperature in order to lower the clock speed",
      "To synchronize the system clock over the network",
      "To speed up RAM access"
    ],
    "answer": "A",
    "explanation": "The timer raises periodic interrupts so the kernel can regain the CPU (the foundation of time-sharing)."
  },
  {
    "id": "E1-Q2",
    "exam": 1,
    "no": 2,
    "chapter": "1",
    "level": "Recall",
    "question": "Which of the following storage devices is volatile memory (loses its data when power is lost)?",
    "options": [
      "HDD hard disk",
      "ROM holding firmware",
      "RAM (DRAM)",
      "SSD (NVM)"
    ],
    "answer": "C",
    "explanation": "Registers, cache and RAM are volatile; SSD, HDD and ROM keep their data when powered off."
  },
  {
    "id": "E1-Q3",
    "exam": 1,
    "no": 3,
    "chapter": "1",
    "level": "Comprehension",
    "question": "Which statement describes the difference between Multiprogramming and Time- sharing systems MOST accurately?",
    "options": [
      "Multiprogramming requires hardware support for memory virtualization",
      "Time-sharing does not use CPU scheduling algorithms",
      "Multiprogramming applies to single-tasking systems; Time-sharing applies to multicore systems",
      "Multiprogramming aims to maximize CPU utilization; Time-sharing aims to reduce response time for users"
    ],
    "answer": "D",
    "explanation": "Multiprogramming keeps the CPU busy by loading several processes into RAM. Time-sharing extends it by switching the CPU rapidly (time slicing) so users can interact directly."
  },
  {
    "id": "E1-Q4",
    "exam": 1,
    "no": 4,
    "chapter": "1",
    "level": "Comprehension",
    "question": "In the OS dual-mode scheme, which instruction is a privileged instruction and is NOT allowed to run in User Mode?",
    "options": [
      "Accessing data on the current process's stack",
      "Adding two integers held in CPU registers",
      "Disabling interrupts globally (clearing the Interrupt Enable flag)",
      "Reading the system time through the standard library"
    ],
    "answer": "C",
    "explanation": "Clearing the interrupt flag affects the whole system, so it must be privileged. If User Mode executes it, the CPU raises a trap (exception) that switches to Kernel Mode."
  },
  {
    "id": "E1-Q5",
    "exam": 1,
    "no": 5,
    "chapter": "1",
    "level": "Comprehension",
    "question": "In the memory hierarchy, the order from fastest to slowest access speed is:",
    "options": [
      "Registers -> Cache L1 -> Magnetic Disk -> Main Memory",
      "Cache L1 -> Registers -> Main Memory -> Magnetic Disk",
      "Registers -> Cache L1 -> Main Memory -> Solid State Drive (SSD)",
      "Registers -> Main Memory -> Cache L1 -> Solid State Drive (SSD)"
    ],
    "answer": "C",
    "explanation": "Decreasing speed: Registers > Cache L1 > Cache L2/L3 > Main memory (RAM) > SSD > Magnetic disk (HDD)."
  },
  {
    "id": "E1-Q6",
    "exam": 1,
    "no": 6,
    "chapter": "2",
    "level": "Recall",
    "question": "What is the job of the shell (command interpreter)?",
    "options": [
      "Schedule the CPU among processes",
      "Manage the kernel's virtual memory",
      "Compile the kernel at boot time",
      "Receive commands from the user and execute them (usually by creating a process that runs the corresponding program)"
    ],
    "answer": "D",
    "explanation": "Examples: bash, zsh, cmd. It reads a command and fork/execs the requested program."
  },
  {
    "id": "E1-Q7",
    "exam": 1,
    "no": 7,
    "chapter": "2",
    "level": "Comprehension",
    "question": "Which group of system calls handles creating processes, terminating processes and loading programs into memory?",
    "options": [
      "Device Management ( ioctl , read , write )",
      "Information Maintenance ( getpid , alarm )",
      "File Management ( open , read , write )",
      "Process Control ( fork , exit , exec )"
    ],
    "answer": "D",
    "explanation": "Process Control contains calls that manage the process life cycle such as fork() (create), exit() (terminate) and exec() (load and execute)."
  },
  {
    "id": "E1-Q8",
    "exam": 1,
    "no": 8,
    "chapter": "2",
    "level": "Comprehension",
    "question": "What problem do Loadable Kernel Modules (LKMs) solve in modern OSes such as Linux?",
    "options": [
      "They remove the need for a hard disk to store the OS",
      "They completely replace the system-call mechanism",
      "They let service modules be loaded into the kernel flexibly without recompiling the whole kernel",
      "They force every module to run in User Mode for security"
    ],
    "answer": "C",
    "explanation": "LKMs combine the advantages of a monolithic kernel (high performance) and a microkernel (modularity), allowing drivers and file systems to be loaded/unloaded at run time."
  },
  {
    "id": "E1-Q9",
    "exam": 1,
    "no": 9,
    "chapter": "2",
    "level": "Recall",
    "question": "What is a typical advantage of a command-line interface (CLI) over a GUI for experienced users?",
    "options": [
      "It displays icons and windows",
      "Commands can be combined and automated efficiently, and they use few system resources",
      "It requires no knowledge of commands",
      "It can only be used on mobile devices"
    ],
    "answer": "B",
    "explanation": "A CLI is fast to operate and easy to script; a GUI is easier for beginners but harder to automate."
  },
  {
    "id": "E1-Q10",
    "exam": 1,
    "no": 10,
    "chapter": "2",
    "level": "Comprehension",
    "question": "How does the system-call interface decide which kernel function to run?",
    "options": [
      "It uses the system-call number to index the system-call table and obtain the handler's address",
      "It uses the name of the application's executable file",
      "It uses the PID of the calling process",
      "It searches all of the kernel code sequentially"
    ],
    "answer": "A",
    "explanation": "Each system call has a number; the number is placed in a register before the trap."
  },
  {
    "id": "E1-Q11",
    "exam": 1,
    "no": 11,
    "chapter": "3",
    "level": "Recall",
    "question": "When does a process move from Ready to Running?",
    "options": [
      "When the I/O it was waiting for completes",
      "When it calls exit()",
      "When the CPU scheduler selects it and the dispatcher gives it the CPU",
      "When it issues an I/O operation"
    ],
    "answer": "C",
    "explanation": "Ready → Running: scheduler dispatch."
  },
  {
    "id": "E1-Q12",
    "exam": 1,
    "no": 12,
    "chapter": "3",
    "level": "Recall",
    "question": "When does a process move from Waiting to Ready?",
    "options": [
      "When the scheduler chooses it to run",
      "When its parent calls wait()",
      "When the event (e.g. I/O) it was waiting for occurs",
      "When its time quantum expires"
    ],
    "answer": "C",
    "explanation": "After the I/O completes it does not run immediately; it joins the Ready queue first."
  },
  {
    "id": "E1-Q13",
    "exam": 1,
    "no": 13,
    "chapter": "3",
    "level": "Comprehension",
    "question": "Compare two Inter-Process Communication (IPC) mechanisms: Shared Memory and Message Passing.",
    "options": [
      "Shared Memory is slower than Message Passing because every read/write goes through Kernel Mode",
      "Message Passing needs no kernel support",
      "Shared Memory automatically solves race conditions without any synchronization",
      "Shared Memory is the fastest because the kernel is involved only when the region is set up; later reads/writes happen directly at RAM speed"
    ],
    "answer": "D",
    "explanation": "Shared Memory is faster than Message Passing because data is exchanged directly in RAM, without kernel overhead on every communication."
  },
  {
    "id": "E1-Q14",
    "exam": 1,
    "no": 14,
    "chapter": "3",
    "level": "Comprehension",
    "question": "In which case does a process move from Running to Ready?",
    "options": [
      "It requests to read a file from disk",
      "It has executed its last instruction",
      "It is preempted (e.g. its time quantum expires) but still has work to do",
      "It has just been created by fork()"
    ],
    "answer": "C",
    "explanation": "Running → Waiting happens when it waits for I/O or an event; Running → Ready happens when the CPU is taken away."
  },
  {
    "id": "E1-Q15",
    "exam": 1,
    "no": 15,
    "chapter": "3",
    "level": "Application",
    "question": "How many times does the following C code print the string OS (assume every fork() succeeds)?",
    "code": "for (int i = 0; i < 4; i++)\n    fork();\nprintf(\"OS\\n\");",
    "options": [
      "18 times",
      "16 times",
      "8 times",
      "15 times"
    ],
    "answer": "B",
    "explanation": "In every iteration each existing process calls fork(), so the number of processes doubles: 24 = 16 processes, each printing once."
  },
  {
    "id": "E1-Q16",
    "exam": 1,
    "no": 16,
    "chapter": "4",
    "level": "Comprehension",
    "question": "What is the main difference between Data Parallelism and Task Parallelism?",
    "options": [
      "Data Parallelism requires external memory",
      "They are the same concept with no difference",
      "Task Parallelism applies only to single-core systems",
      "Data Parallelism splits the same data set across several cores to perform the same operation; Task Parallelism distributes different tasks/functions across cores"
    ],
    "answer": "D",
    "explanation": "Data Parallelism divides the data among cores that run the same task. Task Parallelism assigns independent tasks/threads of work to the cores."
  },
  {
    "id": "E1-Q17",
    "exam": 1,
    "no": 17,
    "chapter": "4",
    "level": "Comprehension",
    "question": "Which of the following is NOT a benefit of multithreaded programming?",
    "options": [
      "Creating a thread is cheaper than creating a process",
      "Threads are completely memory-isolated, so a fault in one thread does not affect the others",
      "Easy resource sharing within the same process",
      "Better application responsiveness"
    ],
    "answer": "B",
    "explanation": "Threads share one address space, so a memory-corrupting bug in one thread can crash the whole process."
  },
  {
    "id": "E1-Q18",
    "exam": 1,
    "no": 18,
    "chapter": "4",
    "level": "Comprehension",
    "question": "What does simultaneous multithreading (hyper-threading) do?",
    "options": [
      "It disables the cache",
      "It lets one physical core present several hardware threads and interleave their instructions to hide stalls",
      "It runs one thread on several machines",
      "It doubles the number of physical cores"
    ],
    "answer": "B",
    "explanation": "Each hardware thread has its own register state; when one stalls (e.g. on a memory access) the core executes another."
  },
  {
    "id": "E1-Q19",
    "exam": 1,
    "no": 19,
    "chapter": "4",
    "level": "Comprehension",
    "question": "On a machine with only one CPU core, what does a multithreaded program gain?",
    "options": [
      "Nothing: multithreaded programs cannot run",
      "Every thread automatically gets a virtual core that really runs in parallel",
      "Concurrency through interleaving, but no true parallelism",
      "True parallelism, just like a multicore machine"
    ],
    "answer": "C",
    "explanation": "Parallelism requires several cores executing at the same instant."
  },
  {
    "id": "E1-Q20",
    "exam": 1,
    "no": 20,
    "chapter": "4",
    "level": "Application",
    "question": "An application has 20% sequential computation; the rest is perfectly parallelizable. According to Amdahl's law, the maximum speedup on 8 cores is about:",
    "options": [
      "8x",
      "3.33x",
      "5x",
      "6.4x"
    ],
    "answer": "B",
    "explanation": "Speedup = 1 / (S + (1−S)/N) = 1 / (0.2 + 0.8/8) = 1 / 0.3 ≈ 3.33x."
  },
  {
    "id": "E1-Q21",
    "exam": 1,
    "no": 21,
    "chapter": "5",
    "level": "Comprehension",
    "question": "Why is Shortest-Job-First (SJF) scheduling considered optimal?",
    "options": [
      "It gives the minimum context-switch count",
      "It prevents starvation",
      "It maximizes response time fairness",
      "It gives the minimum average waiting time for a given set of processes"
    ],
    "answer": "D",
    "explanation": "Moving a short job ahead of a long one reduces the short job's waiting by more than it increases the long job's."
  },
  {
    "id": "E1-Q22",
    "exam": 1,
    "no": 22,
    "chapter": "5",
    "level": "Comprehension",
    "question": "In Round Robin (RR) scheduling, what happens if the time quantum q is chosen too small?",
    "options": [
      "Very large context-switch overhead, reducing overall system efficiency",
      "Response time grows toward infinity",
      "The algorithm turns into FCFS",
      "It causes a system deadlock"
    ],
    "answer": "A",
    "explanation": "If q is too small, the CPU spends most of its time context switching instead of doing real work."
  },
  {
    "id": "E1-Q23",
    "exam": 1,
    "no": 23,
    "chapter": "5",
    "level": "Comprehension",
    "question": "In CPU scheduling, which algorithm typically suffers from the \"Convoy Effect\" and what is its harm?",
    "options": [
      "Round Robin; blocking caused by too small a quantum",
      "Multilevel Feedback Queue; it increases the number of context switches",
      "Shortest Job First; it causes starvation",
      "FCFS (First-Come, First-Served); it happens when a large CPU-bound process is ahead of short I/O-bound processes, increasing the AWT"
    ],
    "answer": "D",
    "explanation": "The Convoy Effect occurs in FCFS when a big process holds the CPU for a long time, forcing many short I/O processes to queue behind it."
  },
  {
    "id": "E1-Q24",
    "exam": 1,
    "no": 24,
    "chapter": "5",
    "level": "Recall",
    "question": "How is the waiting time of a process defined?",
    "options": [
      "The total time the process spends in the Ready queue",
      "The time from arrival until termination",
      "The time spent doing I/O",
      "The time from submission until the first response"
    ],
    "answer": "A",
    "explanation": "Waiting time = turnaround time − burst time (for a process with no I/O)."
  },
  {
    "id": "E1-Q25",
    "exam": 1,
    "no": 25,
    "chapter": "5",
    "level": "Advanced application",
    "question": "Given the processes in the table below, using SJF (non-preemptive), the average waiting time (AWT) is:",
    "table": {
      "head": [
        "Process",
        "Arrival (ms)",
        "Burst (ms)"
      ],
      "rows": [
        [
          "P1",
          "0",
          "6"
        ],
        [
          "P2",
          "1",
          "3"
        ],
        [
          "P3",
          "2",
          "8"
        ],
        [
          "P4",
          "3",
          "2"
        ]
      ]
    },
    "options": [
      "6.5 ms",
      "4.75 ms",
      "7.5 ms",
      "3.75 ms"
    ],
    "answer": "B",
    "explanation": "Gantt: P1(0–6) → P4(6–8) → P2(8–11) → P3(11–19). Waiting = Finish − Arrival − Burst → P1: 0, P2: 7, P3: 9, P4: 3. Average = 4.75 ms."
  },
  {
    "id": "E1-Q26",
    "exam": 1,
    "no": 26,
    "chapter": "6",
    "level": "Comprehension",
    "question": "For the atomic hardware instruction TestAndSet(&lock) , if lock = false initially, what value does it return and what does lock become?",
    "options": [
      "Returns true , lock becomes false",
      "Returns false , lock becomes true",
      "Returns false , lock stays false",
      "Returns true , lock stays true"
    ],
    "answer": "B",
    "explanation": "TestAndSet(&lock) saves the old value of lock (returns false ) and atomically sets lock = true ."
  },
  {
    "id": "E1-Q27",
    "exam": 1,
    "no": 27,
    "chapter": "6",
    "level": "Comprehension",
    "question": "Why can counter++ executed by two threads cause a race condition?",
    "options": [
      "It consists of several machine instructions (load into a register – increment – store back) that can be interleaved between the two threads",
      "Because the compiler always ignores this instruction",
      "Because counter++ is a privileged instruction",
      "Because counter++ always causes an interrupt"
    ],
    "answer": "A",
    "explanation": "A bad interleaving loses one of the increments."
  },
  {
    "id": "E1-Q28",
    "exam": 1,
    "no": 28,
    "chapter": "6",
    "level": "Comprehension",
    "question": "How does the atomic instruction compare_and_swap(value, expected, new_value) work?",
    "options": [
      "It locks the whole main memory while all other processes run",
      "It only compares the two values and never changes *value",
      "If *value == expected it sets *value = new_value; it always returns the original *value; all of this is atomic",
      "It always sets *value = new_value and returns expected"
    ],
    "answer": "C",
    "explanation": "CAS writes the new value only if the current value equals expected; being atomic, it is the building block for locks and lock-free counters."
  },
  {
    "id": "E1-Q29",
    "exam": 1,
    "no": 29,
    "chapter": "7",
    "level": "Comprehension",
    "question": "A system has 3 resource types A, B, C with total instances (10, 5, 7). The Allocation matrix is shown in the table. The Available vector is:",
    "table": {
      "head": [
        "Process",
        "Allocation (A B C)"
      ],
      "rows": [
        [
          "P0",
          "2 1 0"
        ],
        [
          "P1",
          "3 0 2"
        ],
        [
          "P2",
          "1 2 2"
        ]
      ]
    },
    "options": [
      "(4, 2, 3)",
      "(5, 3, 4)",
      "(3, 1, 2)",
      "(6, 3, 4)"
    ],
    "answer": "A",
    "explanation": "Available = Total − ΣAllocation = (10, 5, 7) − (6, 3, 4) = (4, 2, 3)."
  },
  {
    "id": "E1-Q30",
    "exam": 1,
    "no": 30,
    "chapter": "7",
    "level": "Comprehension",
    "question": "The four NECESSARY conditions for a Deadlock are:",
    "options": [
      "Starvation, Paging, Fragmentation, Thrashing",
      "Preemption, Round Robin, Multithreading, Semaphore",
      "Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait",
      "Mutual Exclusion, Progress, Bounded Waiting, Aging"
    ],
    "answer": "C",
    "explanation": "The 4 Coffman conditions: 1. Mutual Exclusion, 2. Hold & Wait, 3. No Preemption, 4. Circular Wait."
  },
  {
    "id": "E1-Q31",
    "exam": 1,
    "no": 31,
    "chapter": "8",
    "level": "Recall",
    "question": "What does the MMU (Memory Management Unit) do?",
    "options": [
      "Maps the logical addresses generated by the CPU to physical addresses at run time",
      "Schedules processes",
      "Compiles programs",
      "Manages the disk queue"
    ],
    "answer": "A",
    "explanation": "In the simplest case: physical address = logical address + relocation register."
  },
  {
    "id": "E1-Q32",
    "exam": 1,
    "no": 32,
    "chapter": "8",
    "level": "Comprehension",
    "question": "The logical address space is 16 bits and the page size is 512 bytes. The number of bits for the page number (p) and the maximum number of pages of a process are:",
    "options": [
      "p = 7 bits, 7 pages",
      "p = 7 bits, 2^7 pages",
      "p = 6 bits, 2^6 pages",
      "p = 9 bits, 2^9 pages"
    ],
    "answer": "B",
    "explanation": "Page size = 512 bytes = 2^9 bytes → offset d = 9 bits. Page number p = 16 − 9 = 7 bits, so there are at most 2^7 pages."
  },
  {
    "id": "E1-Q33",
    "exam": 1,
    "no": 33,
    "chapter": "8",
    "level": "Comprehension",
    "question": "What is the role of the Base and Limit registers in memory-management hardware?",
    "options": [
      "Base holds the smallest physical address; Limit holds the size of the valid memory range",
      "Base stores the page number; Limit stores the frame size",
      "Base is used in User Mode; Limit is used in Kernel Mode",
      "Base holds the end address; Limit holds the start address"
    ],
    "answer": "A",
    "explanation": "Base holds the physical base address. Limit holds the length of the address space. Every access must satisfy: Base <= Address < Base + Limit."
  },
  {
    "id": "E1-Q34",
    "exam": 1,
    "no": 34,
    "chapter": "8",
    "level": "Application",
    "question": "A 100 MB process is swapped out to disk and then swapped back in. The disk transfer rate is 50 MB/s and the latency per transfer is 8 ms. The total swap time (swap out + swap in) is:",
    "options": [
      "4000 ms",
      "4016 ms",
      "4008 ms",
      "2008 ms"
    ],
    "answer": "B",
    "explanation": "One transfer = 100/50 s = 2000 ms + latency 8 ms = 2008 ms. Swap out + swap in = 2 × 2008 = 4016 ms."
  },
  {
    "id": "E1-Q35",
    "exam": 1,
    "no": 35,
    "chapter": "8",
    "level": "Application",
    "question": "With a relocation register = 14000, a process accesses logical address 346. The physical address is:",
    "options": [
      "13654",
      "346",
      "14000",
      "14346"
    ],
    "answer": "D",
    "explanation": "Physical = relocation + logical = 14000 + 346 = 14346."
  },
  {
    "id": "E1-Q36",
    "exam": 1,
    "no": 36,
    "chapter": "9",
    "level": "Comprehension",
    "question": "The steps for handling a Page Fault when the page is not yet in RAM, in order, are:",
    "options": [
      "OPT page replacement -> allocate heap -> access RAM",
      "Check the page table -> detect Invalid -> trap to the OS -> find a free frame / locate the page on disk -> load the page into RAM -> update the page table -> restart the instruction",
      "Look up the TLB -> evict the old page -> trap to the OS -> terminate the process",
      "Load the page -> update the page table -> detect the trap -> reboot the machine"
    ],
    "answer": "B",
    "explanation": "Standard page-fault handling: the CPU consults the page table -> a trap is raised -> the OS finds a free frame and reads the page from disk into RAM -> the page table is updated (valid) -> the instruction is restarted."
  },
  {
    "id": "E1-Q37",
    "exam": 1,
    "no": 37,
    "chapter": "9",
    "level": "Comprehension",
    "question": "When does Thrashing occur in virtual memory?",
    "options": [
      "The system is under network attack",
      "A process spends most of its time swapping pages (paging/page replacement) instead of executing instructions",
      "The hard disk becomes full",
      "The TLB hit ratio reaches 100%"
    ],
    "answer": "B",
    "explanation": "Thrashing occurs when the total working set of the processes exceeds physical RAM, so the OS constantly pages in and out."
  },
  {
    "id": "E1-Q38",
    "exam": 1,
    "no": 38,
    "chapter": "9",
    "level": "Comprehension",
    "question": "Pure demand paging means:",
    "options": [
      "Pages are never replaced",
      "The entire program is loaded before it runs",
      "Only code pages are loaded, not data",
      "A process starts running with no pages in RAM; every page is brought in through a page fault"
    ],
    "answer": "D",
    "explanation": "The very first instruction already causes a page fault."
  },
  {
    "id": "E1-Q39",
    "exam": 1,
    "no": 39,
    "chapter": "9",
    "level": "Comprehension",
    "question": "In the working set model with window Δ, the working set is defined as:",
    "options": [
      "The set of pages referenced in the most recent Δ references",
      "The set of free page frames",
      "The set of modified pages",
      "The set of all pages of the program"
    ],
    "answer": "A",
    "explanation": "If the sum of the working sets exceeds the number of frames → risk of thrashing."
  },
  {
    "id": "E1-Q40",
    "exam": 1,
    "no": 40,
    "chapter": "9",
    "level": "Advanced application",
    "question": "Page reference string: 1, 3, 0, 3, 5, 6, 3, 5, 1, 0, 3, 6. Memory has 3 page frames, initially empty. The number of page faults with LRU is (counting the initial loads):",
    "options": [
      "10",
      "9",
      "7",
      "8"
    ],
    "answer": "B",
    "explanation": "Simulating LRU with 3 frames gives 9 page faults. (For comparison: FIFO = 9, OPT = 7.)"
  },
  {
    "id": "E1-Q41",
    "exam": 1,
    "no": 41,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "A file has the permission string -rw-r----- . The equivalent octal chmod command is:",
    "options": [
      "chmod 640",
      "chmod 604",
      "chmod 046",
      "chmod 740"
    ],
    "answer": "A",
    "explanation": "Split into 3 groups: rw- = 6, r-- = 4, --- = 0 (r=4, w=2, x=1) → 640."
  },
  {
    "id": "E1-Q42",
    "exam": 1,
    "no": 42,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "What is the fundamental difference between a Hard Link and a Soft (Symbolic) Link in UNIX?",
    "options": [
      "A Hard Link uses twice as much disk space as a Soft Link",
      "When the original file is deleted, a Hard Link becomes broken (dangling)",
      "A Soft Link cannot point across different file systems",
      "A Hard Link points directly to the same i-node as the original file; a Soft Link is a separate file containing the path string to the original"
    ],
    "answer": "D",
    "explanation": "A Hard Link shares the i-node (after deleting the original the data remains while link count > 0). A Soft Link stores the path of the original (after deleting the original the soft link dangles)."
  },
  {
    "id": "E1-Q43",
    "exam": 1,
    "no": 43,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "What are the open-file table and the file pointer used for?",
    "options": [
      "They store the list of free disk blocks",
      "They store user passwords",
      "They store information about open files and the current read/write position, avoiding a directory lookup on every operation",
      "They keep the file contents permanently in RAM"
    ],
    "answer": "C",
    "explanation": "open() returns an index into this table (the file descriptor)."
  },
  {
    "id": "E1-Q44",
    "exam": 1,
    "no": 44,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "How do shared and exclusive file locks differ?",
    "options": [
      "Shared is used only over the network",
      "Exclusive lets all processes write concurrently",
      "Shared allows many processes to read at the same time; exclusive allows only one process (usually for writing)",
      "There is no difference"
    ],
    "answer": "C",
    "explanation": "Similar to a reader–writer lock."
  },
  {
    "id": "E1-Q45",
    "exam": 1,
    "no": 45,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "How does an advisory file lock differ from a mandatory one?",
    "options": [
      "Advisory locks only work if processes voluntarily check the lock; mandatory locks are enforced by the OS",
      "Mandatory locks are used only for directories",
      "The two types are the same",
      "Advisory locks are enforced by the kernel; mandatory ones are not"
    ],
    "answer": "A",
    "explanation": "UNIX typically uses advisory locking; Windows uses mandatory locking."
  },
  {
    "id": "E1-Q46",
    "exam": 1,
    "no": 46,
    "chapter": "10B",
    "level": "Recall",
    "question": "What is the role of the Virtual File System (VFS) in Linux?",
    "options": [
      "It encrypts the entire disk",
      "It emulates a disk in RAM",
      "It replaces virtual memory",
      "It provides a common interface so the kernel can work with many different file systems (ext4, FAT, NFS…)"
    ],
    "answer": "D",
    "explanation": "Applications call open()/read() the same way regardless of the underlying file system."
  },
  {
    "id": "E1-Q47",
    "exam": 1,
    "no": 47,
    "chapter": "10B",
    "level": "Comprehension",
    "question": "Free blocks are managed with a bit vector (bitmap): one bit per disk block. For a disk with 100,000 blocks, the memory needed to store the bit vector is:",
    "options": [
      "100 KB",
      "12.5 KB",
      "14.5 KB",
      "6.25 KB"
    ],
    "answer": "B",
    "explanation": "Needs 100,000 bits = 100,000/8 = 12,500 bytes ≈ 12.5 KB."
  },
  {
    "id": "E1-Q48",
    "exam": 1,
    "no": 48,
    "chapter": "10B",
    "level": "Comprehension",
    "question": "What are the biggest advantage and disadvantage of Contiguous Allocation of disk space?",
    "options": [
      "Advantage: extremely fast random access; Disadvantage: severe external fragmentation and difficulty extending files",
      "Advantage: no fragmentation; Disadvantage: slow sequential access",
      "Advantage: suits files that change size; Disadvantage: uses a lot of RAM",
      "Advantage: uses few i-nodes; Disadvantage: requires disk encryption"
    ],
    "answer": "A",
    "explanation": "Contiguous Allocation places blocks consecutively, so access is very fast, but it suffers heavy external fragmentation and files are hard to grow."
  },
  {
    "id": "E1-Q49",
    "exam": 1,
    "no": 49,
    "chapter": "10B",
    "level": "Application",
    "question": "An i-node has 12 direct pointers, 1 single indirect pointer. Block size = 8 KB, each pointer is 4 bytes. The maximum file size is approximately:",
    "options": [
      "16.094 MB",
      "32.094 MB",
      "32.188 MB",
      "8.094 MB"
    ],
    "answer": "A",
    "explanation": "Pointers per block = 8192/4 = 2048. Direct: 12×8 KB = 96 KB. Single indirect: 2048^1 × 8 KB = 16 MB. Total ≈ 16.094 MB."
  },
  {
    "id": "E1-Q50",
    "exam": 1,
    "no": 50,
    "chapter": "10B",
    "level": "Advanced application",
    "question": "A disk has cylinders 0–199. The head is at cylinder 50, moving toward higher cylinders. Request queue: 82, 170, 43, 140, 24, 16, 190. The total number of cylinders the head moves under SCAN is:",
    "options": [
      "314",
      "642",
      "208",
      "332"
    ],
    "answer": "D",
    "explanation": "Service order: 50 → 82 → 140 → 170 → 190 → 199 → 43 → 24 → 16. Total distance = 332 cylinders."
  },
  {
    "id": "E2-Q1",
    "exam": 2,
    "no": 1,
    "chapter": "1",
    "level": "Comprehension",
    "question": "In a Symmetric Multiprocessing (SMP) architecture, which statement is TRUE?",
    "options": [
      "CPUs cannot access shared memory and must pass messages over a network.",
      "Only 1 CPU may run in Kernel mode at a time.",
      "One CPU acts as Master and coordinates all the other CPUs (Slaves).",
      "All CPUs share the same physical memory space and run the kernel on an equal basis."
    ],
    "answer": "D",
    "explanation": "In SMP all CPUs are peers, share main memory, and any processor can run kernel code independently."
  },
  {
    "id": "E2-Q2",
    "exam": 2,
    "no": 2,
    "chapter": "1",
    "level": "Comprehension",
    "question": "What is the Interrupt Vector Table used for?",
    "options": [
      "It stores the page table of the running process.",
      "It manages the list of open files in the system.",
      "It stores the CPU register contents during a context switch.",
      "It holds pointers to the Interrupt Service Routines (ISRs) corresponding to each interrupt number."
    ],
    "answer": "D",
    "explanation": "The Interrupt Vector Table contains memory addresses pointing directly to the interrupt handler (ISR) for each interrupt number."
  },
  {
    "id": "E2-Q3",
    "exam": 2,
    "no": 3,
    "chapter": "1",
    "level": "Comprehension",
    "question": "Which concept reflects the OS's role as a Resource Allocator?",
    "options": [
      "Scanning for and removing viruses.",
      "Compiling C source code into machine language.",
      "Deciding how to distribute CPU, memory and I/O devices optimally and fairly among competing processes.",
      "Providing a graphical user interface (GUI)."
    ],
    "answer": "C",
    "explanation": "As a Resource Allocator the OS manages and resolves resource conflicts (CPU, RAM, I/O) among programs."
  },
  {
    "id": "E2-Q4",
    "exam": 2,
    "no": 4,
    "chapter": "1",
    "level": "Comprehension",
    "question": "What is spooling?",
    "options": [
      "Encrypting data on the disk",
      "Splitting RAM into equal-sized frames",
      "Compressing files before sending them over the network",
      "Overlapping the I/O of one job with the computation of others by buffering output (e.g. print jobs) on disk"
    ],
    "answer": "D",
    "explanation": "Output is stored in a spool on disk and sent to the slow device (such as a printer) later, so the CPU does not wait for the device."
  },
  {
    "id": "E2-Q5",
    "exam": 2,
    "no": 5,
    "chapter": "1",
    "level": "Comprehension",
    "question": "When does the mode bit change from 0 (kernel) back to 1 (user)?",
    "options": [
      "When the program divides by zero",
      "When the program makes a system call",
      "When an I/O device raises an interrupt",
      "When the OS finishes and returns control to the user program (return from trap / iret)"
    ],
    "answer": "D",
    "explanation": "Interrupts, traps and system calls put the CPU into kernel mode (bit = 0); only the return instruction sets the bit back to 1."
  },
  {
    "id": "E2-Q6",
    "exam": 2,
    "no": 6,
    "chapter": "2",
    "level": "Comprehension",
    "question": "What is the difference between an API (Application Programming Interface) and a System Call?",
    "options": [
      "System Calls cannot be executed from the C language.",
      "The API runs only in Kernel mode while System Calls run in User mode.",
      "The API is hardware while System Calls are software.",
      "The programmer calls an API function (such as printf , CreateProcess ), which in turn invokes the corresponding System Calls underneath."
    ],
    "answer": "D",
    "explanation": "An API provides standard library functions (POSIX, Win32 API) that hide the complexity of the real System Calls underneath."
  },
  {
    "id": "E2-Q7",
    "exam": 2,
    "no": 7,
    "chapter": "2",
    "level": "Comprehension",
    "question": "Where is the Bootstrap Program stored when the computer starts?",
    "options": [
      "In RAM.",
      "In ROM / EPROM / firmware (BIOS/UEFI).",
      "On the hard disk's swap partition.",
      "In the L2 cache."
    ],
    "answer": "B",
    "explanation": "The bootstrap program is stored in read-only memory (ROM) or flash (BIOS/UEFI) so it can automatically load the kernel at power-on."
  },
  {
    "id": "E2-Q8",
    "exam": 2,
    "no": 8,
    "chapter": "2",
    "level": "Comprehension",
    "question": "What is the main advantage of organizing an OS in layers?",
    "options": [
      "No system calls are needed",
      "Any layer may call any other layer freely",
      "Easy to test and debug: lower layers are verified before the upper ones",
      "Highest performance because there is no overhead between layers"
    ],
    "answer": "C",
    "explanation": "Disadvantages: hard to define layer boundaries and overhead when crossing many layers."
  },
  {
    "id": "E2-Q9",
    "exam": 2,
    "no": 9,
    "chapter": "2",
    "level": "Comprehension",
    "question": "What benefit does separating mechanism from policy provide?",
    "options": [
      "It removes the need for CPU scheduling",
      "It makes the kernel half the size",
      "The policy (what to do) can be changed without modifying the mechanism (how to do it)",
      "It guarantees there is never a deadlock"
    ],
    "answer": "C",
    "explanation": "Example: the timer mechanism stays the same while the scheduling policy can change."
  },
  {
    "id": "E2-Q10",
    "exam": 2,
    "no": 10,
    "chapter": "2",
    "level": "Comprehension",
    "question": "What advantage do dynamic libraries (DLL, .so) have over static linking?",
    "options": [
      "They are loaded at run time and many processes share one copy in memory, making executables smaller",
      "No loader is needed",
      "The library code is copied into every executable",
      "The program runs even if the library file is missing"
    ],
    "answer": "A",
    "explanation": "Only static linking copies library code into each executable."
  },
  {
    "id": "E2-Q11",
    "exam": 2,
    "no": 11,
    "chapter": "3",
    "level": "Comprehension",
    "question": "Consider the following C code:",
    "code": "int val = 10;\npid_t pid = fork();\nif (pid == 0) {\n    val += 5;\n    exit(0);\n} else {\n    wait(NULL);\n    printf(\"%d\\n\", val);\n}",
    "ask": "What does the parent process print?",
    "options": [
      "5",
      "The program fails to compile.",
      "10",
      "15"
    ],
    "answer": "C",
    "explanation": "fork() gives the child a completely separate memory space. The child changes val to 15 on its own copy; the parent's val is still 10."
  },
  {
    "id": "E2-Q12",
    "exam": 2,
    "no": 12,
    "chapter": "3",
    "level": "Comprehension",
    "question": "In indirect message-passing IPC (Indirect Communication), through what object do processes exchange data?",
    "options": [
      "Through the accumulator register.",
      "Through a mailbox or port as an intermediary.",
      "Through the hardware data bus.",
      "Directly via each other's PIDs."
    ],
    "answer": "B",
    "explanation": "Indirect IPC sends and receives messages through mailboxes/ports that have their own IDs."
  },
  {
    "id": "E2-Q13",
    "exam": 2,
    "no": 13,
    "chapter": "3",
    "level": "Comprehension",
    "question": "Which of the following process state transitions is NOT valid?",
    "options": [
      "Running -> Ready (when the time slice expires).",
      "Waiting -> Running (directly, without passing through the Ready queue).",
      "Ready -> Running (when chosen by the CPU scheduler).",
      "Running -> Waiting (when waiting for an I/O event)."
    ],
    "answer": "B",
    "explanation": "After its awaited event completes, a process must return to the Ready queue before the scheduler can pick it to run."
  },
  {
    "id": "E2-Q14",
    "exam": 2,
    "no": 14,
    "chapter": "3",
    "level": "Comprehension",
    "question": "What is an orphan process and how does Linux handle it?",
    "options": [
      "A child still running after its parent has terminated; it is adopted by init/systemd as its new parent",
      "A process that has terminated but whose parent has not called wait(); it is deleted immediately",
      "A process without a PCB; the kernel creates one",
      "A deadlocked process; the kernel restarts it"
    ],
    "answer": "A",
    "explanation": "init periodically calls wait() to clean up orphan processes when they terminate."
  },
  {
    "id": "E2-Q15",
    "exam": 2,
    "no": 15,
    "chapter": "3",
    "level": "Comprehension",
    "question": "When execlp() succeeds, what happens to the statements written after it in the same function?",
    "options": [
      "They run in a new child process",
      "They run right after the new program ends",
      "They run in parallel with the new program",
      "They never run because the address space has been replaced by the new program"
    ],
    "answer": "D",
    "explanation": "exec returns only on failure."
  },
  {
    "id": "E2-Q16",
    "exam": 2,
    "no": 16,
    "chapter": "4",
    "level": "Comprehension",
    "question": "In multithreading, which resources do threads of the same process SHARE?",
    "options": [
      "Each other's Thread ID.",
      "CPU registers and the Program Counter.",
      "Code, Data, Heap and system resources (open files).",
      "Each thread's Stack."
    ],
    "answer": "C",
    "explanation": "Threads in a process share the Code, Data, Heap and open files, but each has its own Thread ID, registers, PC and stack."
  },
  {
    "id": "E2-Q17",
    "exam": 2,
    "no": 17,
    "chapter": "4",
    "level": "Comprehension",
    "question": "What benefit does a thread pool provide?",
    "options": [
      "It lets threads run across different processes",
      "Every request always gets a brand-new thread",
      "It removes the need to synchronize threads",
      "It reuses existing threads, reducing thread creation/destruction cost and limiting the number of concurrent threads"
    ],
    "answer": "D",
    "explanation": "Example: a web server keeps 16 threads ready to serve requests."
  },
  {
    "id": "E2-Q18",
    "exam": 2,
    "no": 18,
    "chapter": "4",
    "level": "Comprehension",
    "question": "Where is a local variable declared in a function run by a thread stored?",
    "options": [
      "On that thread's own stack",
      "On the shared heap",
      "In the shared Data segment",
      "In the process's PCB"
    ],
    "answer": "A",
    "explanation": "Each thread has its own stack, so local variables are not directly visible to other threads."
  },
  {
    "id": "E2-Q19",
    "exam": 2,
    "no": 19,
    "chapter": "4",
    "level": "Comprehension",
    "question": "In POSIX, when one thread of a multithreaded process calls fork() , how many threads does the child process have?",
    "options": [
      "Only one (a copy of the thread that called fork)",
      "None",
      "Twice the parent's number",
      "The same number as the parent"
    ],
    "answer": "A",
    "explanation": "That is why, in a multithreaded program, exec() is usually called right after fork()."
  },
  {
    "id": "E2-Q20",
    "exam": 2,
    "no": 20,
    "chapter": "4",
    "level": "Application",
    "question": "An application has 10% sequential computation; the rest is perfectly parallelizable. According to Amdahl's law, the maximum speedup on 10 cores is about:",
    "options": [
      "0.53x",
      "5.26x",
      "9x",
      "10x"
    ],
    "answer": "B",
    "explanation": "Speedup = 1 / (S + (1−S)/N) = 1 / (0.1 + 0.9/10) = 1 / 0.19 ≈ 5.26x."
  },
  {
    "id": "E2-Q21",
    "exam": 2,
    "no": 21,
    "chapter": "5",
    "level": "Comprehension",
    "question": "Which CPU scheduling algorithm is non-preemptive?",
    "options": [
      "First-Come, First-Served (FCFS)",
      "Round Robin (RR)",
      "Shortest Remaining Time First (SRTF)",
      "Preemptive Priority Scheduling"
    ],
    "answer": "A",
    "explanation": "FCFS is non-preemptive: once the CPU is given to a process, it keeps it until it releases it voluntarily or terminates."
  },
  {
    "id": "E2-Q22",
    "exam": 2,
    "no": 22,
    "chapter": "5",
    "level": "Comprehension",
    "question": "Given the next-CPU-burst prediction formula τn+1 = α tn + (1-α)τn, if α = 0, what does the prediction τn+1 represent?",
    "options": [
      "The scheduler switches to Round Robin.",
      "The prediction ignores the most recent actual burst tn and keeps the old historical value τn.",
      "The prediction depends entirely on the most recent CPU burst tn.",
      "The CPU burst time is always 0."
    ],
    "answer": "B",
    "explanation": "When alpha = 0, taun+1 = taun, i.e. the most recent actual history tn does not affect the forecast."
  },
  {
    "id": "E2-Q23",
    "exam": 2,
    "no": 23,
    "chapter": "5",
    "level": "Comprehension",
    "question": "In multilevel queue scheduling, how is the Ready queue organized?",
    "options": [
      "A single queue ordered by arrival time",
      "Split into several fixed queues by process type, each with its own algorithm",
      "A binary search tree keyed by PID",
      "Each process has its own queue"
    ],
    "answer": "B",
    "explanation": "Example: foreground uses RR, background uses FCFS. Processes do not move between queues."
  },
  {
    "id": "E2-Q24",
    "exam": 2,
    "no": 24,
    "chapter": "5",
    "level": "Advanced application",
    "question": "Given the processes in the table below, using preemptive Priority (smaller number = higher priority), the average waiting time (AWT) is:",
    "table": {
      "head": [
        "Process",
        "Arrival (ms)",
        "Burst (ms)",
        "Priority"
      ],
      "rows": [
        [
          "P1",
          "0",
          "5",
          "3"
        ],
        [
          "P2",
          "1",
          "3",
          "1"
        ],
        [
          "P3",
          "2",
          "1",
          "4"
        ],
        [
          "P4",
          "3",
          "2",
          "2"
        ]
      ]
    },
    "options": [
      "3.5 ms",
      "2.25 ms",
      "4 ms",
      "3.25 ms"
    ],
    "answer": "A",
    "explanation": "Gantt: P1(0–1) → P2(1–4) → P4(4–6) → P1(6–10) → P3(10–11). Waiting = Finish − Arrival − Burst → P1: 5, P2: 0, P3: 8, P4: 1. Average = 3.5 ms."
  },
  {
    "id": "E2-Q25",
    "exam": 2,
    "no": 25,
    "chapter": "5",
    "level": "Advanced application",
    "question": "Given the processes in the table below, using FCFS, the average turnaround time (ATT) is:",
    "table": {
      "head": [
        "Process",
        "Arrival (ms)",
        "Burst (ms)"
      ],
      "rows": [
        [
          "P1",
          "0",
          "9"
        ],
        [
          "P2",
          "1",
          "5"
        ],
        [
          "P3",
          "3",
          "3"
        ]
      ]
    },
    "options": [
      "13.33 ms",
      "12 ms",
      "9.33 ms",
      "11.33 ms"
    ],
    "answer": "B",
    "explanation": "Gantt: P1(0–9) → P2(9–14) → P3(14–17). Turnaround = Finish − Arrival → P1: 9, P2: 13, P3: 14. Average = 12 ms."
  },
  {
    "id": "E2-Q26",
    "exam": 2,
    "no": 26,
    "chapter": "6",
    "level": "Comprehension",
    "question": "What does the Progress condition of the Critical Section problem guarantee?",
    "options": [
      "Only processes that are NOT in their remainder section may take part in deciding which process enters the critical section next.",
      "Each process may stay in the critical section for at most 5 seconds.",
      "No process is allowed to enter the critical section.",
      "Processes must enter the critical section in PID order."
    ],
    "answer": "A",
    "explanation": "The Progress condition states: if no process is in the critical section, only processes that want to enter and are not in their remainder section take part in the decision."
  },
  {
    "id": "E2-Q27",
    "exam": 2,
    "no": 27,
    "chapter": "6",
    "level": "Comprehension",
    "question": "When is a spinlock (busy waiting) most appropriate?",
    "options": [
      "On a multicore system, when the lock is held for a very short time",
      "When you want to save as much CPU as possible",
      "When a process must wait for I/O",
      "On a single-core system, when the lock is held for a long time"
    ],
    "answer": "A",
    "explanation": "A short spin is cheaper than the cost of sleeping/waking (2 context switches)."
  },
  {
    "id": "E2-Q28",
    "exam": 2,
    "no": 28,
    "chapter": "6",
    "level": "Application",
    "question": "Semaphore S is implemented with a waiting queue (wait: S−−, and if S < 0 the process blocks; signal: S++, and if S ≤ 0 one process is woken up). Initially S = 3. The following operations are executed in order: P1: wait → P2: wait → P3: wait → P4: wait → P5: wait → P6: wait → P1: signal. The resulting value of S and the number of blocked processes are:",
    "options": [
      "S = -3, 3 processes blocked",
      "S = -2, 2 processes blocked",
      "S = 2, 0 processes blocked",
      "S = -1, 1 processes blocked"
    ],
    "answer": "B",
    "explanation": "Each wait decrements by 1 and each signal increments by 1: 3 − 6 + 1 = -2. A negative value gives the number of waiting processes: 2."
  },
  {
    "id": "E2-Q29",
    "exam": 2,
    "no": 29,
    "chapter": "7",
    "level": "Comprehension",
    "question": "Preventing deadlock by numbering resources and requesting them only in increasing order breaks which condition?",
    "options": [
      "Mutual Exclusion",
      "Hold and Wait",
      "No Preemption",
      "Circular Wait"
    ],
    "answer": "D",
    "explanation": "A circular wait cannot form if every process requests resources in the same order."
  },
  {
    "id": "E2-Q30",
    "exam": 2,
    "no": 30,
    "chapter": "7",
    "level": "Advanced application",
    "question": "Consider the Banker's algorithm with Available = (2, 1, 1) and the state in the table. Which of the following is a safe sequence?",
    "table": {
      "head": [
        "Process",
        "Allocation (A B C)",
        "Max (A B C)"
      ],
      "rows": [
        [
          "P0",
          "1 0 1",
          "3 2 2"
        ],
        [
          "P1",
          "2 1 0",
          "2 2 1"
        ],
        [
          "P2",
          "0 1 1",
          "2 1 2"
        ],
        [
          "P3",
          "1 0 0",
          "3 1 1"
        ]
      ]
    },
    "options": [
      "⟨P0, P3, P1, P2⟩",
      "⟨P3, P0, P2, P1⟩",
      "⟨P1, P2, P3, P0⟩",
      "⟨P0, P1, P2, P3⟩"
    ],
    "answer": "C",
    "explanation": "Need = Max − Allocation: P0(2 2 1); P1(0 1 1); P2(2 0 1); P3(2 1 1). Running the Safety algorithm: P1: Need (0,1,1) ≤ Work → Work = (4,2,1); P2: Need (2,0,1) ≤ Work → Work = (4,3,2); P3: Need (2,1,1) ≤ Work → Work = (5,3,2); P0: Need (2,2,1) ≤ Work → Work = (6,3,3). Safe sequence: ⟨P1, P2, P3, P0⟩. Every other sequence has a step where Need > Work."
  },
  {
    "id": "E2-Q31",
    "exam": 2,
    "no": 31,
    "chapter": "8",
    "level": "Application",
    "question": "Physical memory is 4 GB, the page (frame) size is 4 KB, and each entry of an Inverted Page Table is 8 bytes. The size of the inverted page table is:",
    "options": [
      "8 MB",
      "32 MB",
      "4 MB",
      "16 MB"
    ],
    "answer": "A",
    "explanation": "An IPT has one entry per physical frame: 4 GB / 4 KB = 1048576 = 2^20 frames. Size = 1048576 × 8 B = 8 MB (independent of the logical address-space size)."
  },
  {
    "id": "E2-Q32",
    "exam": 2,
    "no": 32,
    "chapter": "8",
    "level": "Comprehension",
    "question": "How does the contiguous-allocation algorithm Best-Fit work?",
    "options": [
      "It allocates the first free block that is large enough.",
      "It allocates a random block.",
      "It allocates the largest available free block.",
      "It allocates the smallest free block that is still large enough (leaving the smallest leftover hole)."
    ],
    "answer": "D",
    "explanation": "Best-Fit searches for and allocates the smallest free block that satisfies the process's size."
  },
  {
    "id": "E2-Q33",
    "exam": 2,
    "no": 33,
    "chapter": "8",
    "level": "Comprehension",
    "question": "What is a Hashed Page Table typically used for, and how does it work?",
    "options": [
      "Only 8-bit address spaces; each slot stores the page contents",
      "Only CPUs with no TLB; the physical address is hashed to a frame",
      "Address spaces larger than 32 bits; the virtual page number is hashed to a slot, each slot being a linked list of (page, frame) entries to handle collisions",
      "One array entry per physical frame, with no linked lists"
    ],
    "answer": "C",
    "explanation": "Virtual page number → hash → chain of elements; the chain is searched for the matching page number and its frame is taken. Unlike an inverted page table (one entry per frame)."
  },
  {
    "id": "E2-Q34",
    "exam": 2,
    "no": 34,
    "chapter": "8",
    "level": "Application",
    "question": "A paging system has page size = 2048 bytes and page table: page 0 → frame 4, page 1 → frame 6, page 2 → frame 7, page 3 → frame 5. The physical address corresponding to logical address 5000 is:",
    "options": [
      "7048",
      "14336",
      "15240",
      "11144"
    ],
    "answer": "C",
    "explanation": "p = ⌊5000/2048⌋ = 2, d = 5000 mod 2048 = 904. Table lookup: page 2 → frame 7. Physical address = 7×2048 + 904 = 15240."
  },
  {
    "id": "E2-Q35",
    "exam": 2,
    "no": 35,
    "chapter": "8",
    "level": "Application",
    "question": "The TLB lookup time is 5 ns, memory access time is 80 ns and the TLB hit ratio is 95%. A single-level page table is stored in RAM. The EAT is:",
    "options": [
      "85 ns",
      "165 ns",
      "84 ns",
      "89 ns"
    ],
    "answer": "D",
    "explanation": "EAT = α(tTLB+tRAM) + (1−α)(tTLB+2tRAM) = 0.95×85 + 0.05×165 = 89 ns."
  },
  {
    "id": "E2-Q36",
    "exam": 2,
    "no": 36,
    "chapter": "9",
    "level": "Comprehension",
    "question": "How does Copy-on-Write (COW) optimize the fork() call?",
    "options": [
      "It prevents the child process from modifying data.",
      "It automatically writes all memory to the hard disk as soon as fork() is called.",
      "It speeds up the LAN.",
      "Parent and child initially share the RAM pages, and a page is copied only when one of them writes to it."
    ],
    "answer": "D",
    "explanation": "COW lets parent & child share read-only memory pages. Only when one of them writes to a page is the page actually duplicated."
  },
  {
    "id": "E2-Q37",
    "exam": 2,
    "no": 37,
    "chapter": "9",
    "level": "Comprehension",
    "question": "How does the dirty bit (modify bit) reduce the cost of page replacement?",
    "options": [
      "The victim page needs to be written to disk only if it has been modified; a clean page can be discarded immediately",
      "It marks pages belonging to the kernel",
      "It helps select the most recently used page",
      "It lets two processes share a page"
    ],
    "answer": "A",
    "explanation": "It saves one disk write every time a clean page is replaced."
  },
  {
    "id": "E2-Q38",
    "exam": 2,
    "no": 38,
    "chapter": "9",
    "level": "Comprehension",
    "question": "How does global page replacement differ from local replacement?",
    "options": [
      "Both give the same result",
      "Global is used only by the kernel",
      "Local always causes Belady's anomaly",
      "Global may pick a victim from the frames of any process; local picks only among the faulting process's own frames"
    ],
    "answer": "D",
    "explanation": "Global gives better throughput, but a process cannot control its own page-fault rate."
  },
  {
    "id": "E2-Q39",
    "exam": 2,
    "no": 39,
    "chapter": "9",
    "level": "Comprehension",
    "question": "In the enhanced second-chance algorithm with (reference, modify) pairs, which page is the best victim?",
    "options": [
      "(1, 0)",
      "(0, 0): not recently used and not modified",
      "(0, 1)",
      "(1, 1)"
    ],
    "answer": "B",
    "explanation": "(0,1) must be written to disk before replacement; (1,x) was just used."
  },
  {
    "id": "E2-Q40",
    "exam": 2,
    "no": 40,
    "chapter": "9",
    "level": "Application",
    "question": "A buddy system manages a 256 KB region (initially one single block). A request asks for 21 KB. The size of the block allocated and the internal fragmentation are:",
    "options": [
      "16 KB, internal fragmentation 0 KB",
      "32 KB, internal fragmentation 11 KB",
      "21 KB, internal fragmentation 0 KB",
      "64 KB, internal fragmentation 43 KB"
    ],
    "answer": "B",
    "explanation": "The buddy system rounds up to a power of 2: 21 KB → 32 KB. Internal fragmentation = 32 − 21 = 11 KB. The 256 KB block is halved 3 times (256 → 32)."
  },
  {
    "id": "E2-Q41",
    "exam": 2,
    "no": 41,
    "chapter": "10A",
    "level": "Recall",
    "question": "How does an absolute path differ from a relative path?",
    "options": [
      "Absolute starts from the root directory; relative is computed from the current working directory",
      "Relative is used only on Windows",
      "Relative starts with the / character",
      "Absolute is always shorter"
    ],
    "answer": "A",
    "explanation": "Example: /home/sv/os.txt (absolute) and os.txt (relative)."
  },
  {
    "id": "E2-Q42",
    "exam": 2,
    "no": 42,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "After the command chmod 751 report.sh , the file's permission string is:",
    "options": [
      "-rwxr-x--x",
      "---xr-xrwx",
      "-rwx--xr-x",
      "-rw-r-x--x"
    ],
    "answer": "A",
    "explanation": "7 = rwx, 5 = r-x, 1 = --x → -rwxr-x--x."
  },
  {
    "id": "E2-Q43",
    "exam": 2,
    "no": 43,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "What is a Mount Point in a file system?",
    "options": [
      "The IP address of the file-storage server.",
      "The name of the disk manufacturer.",
      "A directory location in the current file system used to attach a new file system (partition/secondary disk).",
      "A security PIN for the file."
    ],
    "answer": "C",
    "explanation": "A mount point is an empty directory where a new file system (partition) is attached to the common directory tree."
  },
  {
    "id": "E2-Q44",
    "exam": 2,
    "no": 44,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "What difficulty does a general-graph directory structure (cycles allowed) cause?",
    "options": [
      "Each user can have only one directory",
      "Traversal can loop forever, and it is hard to know when a file is truly no longer referenced (garbage collection is needed)",
      "New files cannot be created",
      "Relative paths cannot be created"
    ],
    "answer": "B",
    "explanation": "This is why UNIX does not allow hard links to directories."
  },
  {
    "id": "E2-Q45",
    "exam": 2,
    "no": 45,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "What does the execute (x) permission on a directory mean in UNIX?",
    "options": [
      "The right to enter (traverse) the directory and access items inside it",
      "The right to run the directory as a program",
      "The right to delete the directory",
      "The right to rename the disk"
    ],
    "answer": "A",
    "explanation": "Without x on a directory you cannot access files in it even if you know their names."
  },
  {
    "id": "E2-Q46",
    "exam": 2,
    "no": 46,
    "chapter": "10B",
    "level": "Comprehension",
    "question": "How does extent-based allocation differ from pure contiguous allocation?",
    "options": [
      "Each file is indexed by a single index table with one entry per byte",
      "A file consists of one or more extents (runs of contiguous blocks); when more space is needed a new extent is allocated and a pointer to it is stored",
      "A file always lies in exactly one run of contiguous blocks and can never grow",
      "Each block stores a pointer to the next block of the file"
    ],
    "answer": "B",
    "explanation": "An extent = (start block, length). A file grows by adding extents, keeping sequential access fast while reducing external fragmentation. Used in ext4, NTFS, Veritas."
  },
  {
    "id": "E2-Q47",
    "exam": 2,
    "no": 47,
    "chapter": "10B",
    "level": "Comprehension",
    "question": "What is the main disadvantage of Linked Allocation of disk space?",
    "options": [
      "File size is limited to under 1 MB.",
      "It causes severe external fragmentation.",
      "It does not support efficient direct (random) access and wastes space on link pointers in each block.",
      "File size cannot be increased."
    ],
    "answer": "C",
    "explanation": "Linked Allocation chains blocks together with pointers. To reach block i you must traverse the first i-1 blocks (no efficient direct access) and space is lost to pointers."
  },
  {
    "id": "E2-Q48",
    "exam": 2,
    "no": 48,
    "chapter": "10B",
    "level": "Comprehension",
    "question": "What does implementing a directory with a hash table instead of a linear list provide?",
    "options": [
      "No need for i-nodes",
      "Smaller file sizes",
      "Much faster lookup of a file by name",
      "No external fragmentation"
    ],
    "answer": "C",
    "explanation": "A linear list must scan entries one by one."
  },
  {
    "id": "E2-Q49",
    "exam": 2,
    "no": 49,
    "chapter": "10B",
    "level": "Application",
    "question": "An i-node has 10 direct pointers, 1 single indirect pointer, 1 double indirect pointer. Block size = 1 KB, each pointer is 4 bytes. The maximum file size is approximately:",
    "options": [
      "128.52 MB",
      "32.01 MB",
      "64.26 MB",
      "266 KB"
    ],
    "answer": "C",
    "explanation": "Pointers per block = 1024/4 = 256. Direct: 10×1 KB = 10 KB. Single indirect: 256^1 × 1 KB = 256 KB. Double indirect: 256^2 × 1 KB = 64 MB. Total ≈ 64.26 MB."
  },
  {
    "id": "E2-Q50",
    "exam": 2,
    "no": 50,
    "chapter": "10B",
    "level": "Advanced application",
    "question": "A disk has cylinders 0–199. The head is at cylinder 50, moving toward higher cylinders. Request queue: 95, 190, 34, 119, 11, 123, 62, 64. The total number of cylinders the head moves under SSTF is:",
    "options": [
      "337",
      "246",
      "664",
      "319"
    ],
    "answer": "B",
    "explanation": "Service order: 50 → 62 → 64 → 34 → 11 → 95 → 119 → 123 → 190. Total distance = 246 cylinders."
  },
  {
    "id": "E3-Q1",
    "exam": 3,
    "no": 1,
    "chapter": "1",
    "level": "Comprehension",
    "question": "In a modern computer, when a user application executes an invalid instruction (such as dividing by zero or accessing an illegal memory region), what signal does the hardware raise to transfer control to the Kernel?",
    "options": [
      "System call",
      "DMA (Direct Memory Access) signal",
      "Software trap (Trap / Exception)",
      "Hardware interrupt"
    ],
    "answer": "C",
    "explanation": "A trap/exception is generated by the hardware when it detects a programming error (division by zero, illegal memory access) or by a special instruction (such as a system call)."
  },
  {
    "id": "E3-Q2",
    "exam": 3,
    "no": 2,
    "chapter": "1",
    "level": "Comprehension",
    "question": "Which action of a user process does NOT necessarily trigger a switch to Kernel Mode?",
    "options": [
      "Adding two integers held in CPU registers",
      "Reading a block of data from the SSD",
      "Creating a new child process with fork()",
      "Sending a data packet through the Ethernet interface"
    ],
    "answer": "A",
    "explanation": "Adding two integers in CPU registers is done directly in User Mode with ordinary ALU instructions and does not need the kernel."
  },
  {
    "id": "E3-Q3",
    "exam": 3,
    "no": 3,
    "chapter": "1",
    "level": "Comprehension",
    "question": "How does Direct Memory Access (DMA) improve system performance?",
    "options": [
      "It completely replaces RAM with the disk's buffer",
      "It automatically corrects memory errors caused by fragmentation",
      "It lets an I/O device transfer data directly to/from RAM without the CPU handling every byte",
      "It raises the CPU clock speed when handling the hard disk"
    ],
    "answer": "C",
    "explanation": "DMA lets the I/O device controller move large blocks of data directly into/out of RAM without CPU intervention per byte; the CPU receives only one interrupt when the whole block is done."
  },
  {
    "id": "E3-Q4",
    "exam": 3,
    "no": 4,
    "chapter": "1",
    "level": "Comprehension",
    "question": "Which operation may a program in user mode perform directly?",
    "options": [
      "Write directly to the disk's I/O port",
      "Load new values into the base/limit registers",
      "Disable all interrupts",
      "Execute the trap instruction to request a system call"
    ],
    "answer": "D",
    "explanation": "The trap instruction is not privileged: it only transfers control to the OS along a predefined safe path."
  },
  {
    "id": "E3-Q5",
    "exam": 3,
    "no": 5,
    "chapter": "1",
    "level": "Comprehension",
    "question": "Which characteristic of programs makes a cache work effectively?",
    "options": [
      "RAM is always slower than disk",
      "Temporal and spatial locality of memory references",
      "Each instruction is executed only once",
      "Programs always access memory completely at random"
    ],
    "answer": "B",
    "explanation": "Data that was just used (or lies next to data just used) will likely be used again soon."
  },
  {
    "id": "E3-Q6",
    "exam": 3,
    "no": 6,
    "chapter": "2",
    "level": "Recall",
    "question": "What is the Linux command strace used for?",
    "options": [
      "Checking for disk errors",
      "Tracing the system calls a process makes",
      "Compiling C programs",
      "Listing running processes"
    ],
    "answer": "B",
    "explanation": "Very useful when debugging the interaction between an application and the kernel."
  },
  {
    "id": "E3-Q7",
    "exam": 3,
    "no": 7,
    "chapter": "2",
    "level": "Recall",
    "question": "Which group does the system call getpid() belong to?",
    "options": [
      "Process Control",
      "File Management",
      "Information Maintenance",
      "Communications"
    ],
    "answer": "C",
    "explanation": "The information-maintenance group: get/set time, PID, system attributes."
  },
  {
    "id": "E3-Q8",
    "exam": 3,
    "no": 8,
    "chapter": "2",
    "level": "Comprehension",
    "question": "Why must user programs request I/O through the operating system instead of accessing devices directly?",
    "options": [
      "Because devices have no registers",
      "Because I/O is always faster through the OS",
      "Because the CPU cannot talk to devices at all",
      "For protection and efficiency: the OS controls device access so programs cannot disturb each other or the system"
    ],
    "answer": "D",
    "explanation": "I/O instructions are privileged; the OS mediates all device access through system calls."
  },
  {
    "id": "E3-Q9",
    "exam": 3,
    "no": 9,
    "chapter": "2",
    "level": "Comprehension",
    "question": "Which system-call parameter-passing method is used when the size and number of parameters exceed the number of available CPU registers?",
    "options": [
      "Encode the parameters in a system environment variable",
      "Store the parameters in a block/table in memory and pass the block's address in a register",
      "Send the parameters through a temporary file on disk",
      "Pass them directly in CPU registers"
    ],
    "answer": "B",
    "explanation": "When there are more parameters than CPU registers, the OS stores them in a memory block or table in RAM and only loads that block's address into a register."
  },
  {
    "id": "E3-Q10",
    "exam": 3,
    "no": 10,
    "chapter": "2",
    "level": "Comprehension",
    "question": "The Linux kernel is best described as:",
    "options": [
      "An exokernel running entirely in user space",
      "A pure microkernel",
      "A strictly layered OS",
      "A monolithic kernel with support for loadable modules (LKM)"
    ],
    "answer": "D",
    "explanation": "Most services run in kernel space, but drivers/file systems can be loaded dynamically."
  },
  {
    "id": "E3-Q11",
    "exam": 3,
    "no": 11,
    "chapter": "3",
    "level": "Comprehension",
    "question": "Which information is NOT contained in the Process Control Block (PCB)?",
    "options": [
      "The original C source code of the program before compilation",
      "The CPU register values and the Program Counter",
      "CPU-scheduling information and the list of open files",
      "The current process state"
    ],
    "answer": "A",
    "explanation": "The PCB holds run-time management information about the process (PID, state, PC, registers, memory limits, open files). The original C source code is not in the PCB."
  },
  {
    "id": "E3-Q12",
    "exam": 3,
    "no": 12,
    "chapter": "3",
    "level": "Comprehension",
    "question": "What does the long-term scheduler (job scheduler) decide?",
    "options": [
      "Which process gets the CPU in the next millisecond",
      "Which page is replaced when frames run out",
      "Which disk request is served first",
      "Which processes are loaded into memory, thereby controlling the degree of multiprogramming"
    ],
    "answer": "D",
    "explanation": "The short-term scheduler is the one that selects a process for the CPU, and it runs very frequently."
  },
  {
    "id": "E3-Q13",
    "exam": 3,
    "no": 13,
    "chapter": "3",
    "level": "Comprehension",
    "question": "What is dispatch latency?",
    "options": [
      "The TLB lookup time",
      "The time the dispatcher needs to stop one process and start running another",
      "The time for the disk to rotate to the right sector",
      "The time from a process's arrival to its completion"
    ],
    "answer": "B",
    "explanation": "It includes saving/restoring context and switching back to user mode."
  },
  {
    "id": "E3-Q14",
    "exam": 3,
    "no": 14,
    "chapter": "3",
    "level": "Comprehension",
    "question": "What characterizes an ordinary pipe in UNIX?",
    "options": [
      "It persists like a file after the processes terminate",
      "Two-way communication between any processes on the network",
      "One-way communication, usually only between related (parent–child) processes",
      "It needs no kernel support"
    ],
    "answer": "C",
    "explanation": "A named pipe (FIFO) is the one that exists in the file system and can be used between unrelated processes."
  },
  {
    "id": "E3-Q15",
    "exam": 3,
    "no": 15,
    "chapter": "3",
    "level": "Application",
    "question": "How many times does the following C code print the string OS (assume every fork() succeeds)?",
    "code": "if (fork() == 0) {\n    fork();\n}\nprintf(\"OS\\n\");",
    "options": [
      "5 times",
      "4 times",
      "3 times",
      "2 times"
    ],
    "answer": "C",
    "explanation": "The parent gets PID > 0 and skips the if block: 1 process. The child gets 0 and calls fork() once more: 2 processes. Total 3 prints."
  },
  {
    "id": "E3-Q16",
    "exam": 3,
    "no": 16,
    "chapter": "4",
    "level": "Comprehension",
    "question": "What advantage does the One-to-One threading model have over the Many-to-One model?",
    "options": [
      "When one thread makes a blocking system call, the other threads in the process keep running normally",
      "It uses fewer kernel resources",
      "It limits the maximum number of threads to 10",
      "It needs no kernel support from the OS"
    ],
    "answer": "A",
    "explanation": "One-to-One maps each user thread to a kernel thread. So if one thread blocks on I/O or a system call, the kernel can still schedule other threads, which exploits multicore CPUs."
  },
  {
    "id": "E3-Q17",
    "exam": 3,
    "no": 17,
    "chapter": "4",
    "level": "Comprehension",
    "question": "How does deferred thread cancellation work?",
    "options": [
      "The target thread is stopped immediately regardless of what it is doing",
      "The target thread periodically checks and stops only at safe cancellation points",
      "It can be cancelled only when the whole process ends",
      "The thread is moved to another process"
    ],
    "answer": "B",
    "explanation": "Asynchronous cancellation is the one that stops immediately and may leave resources in an inconsistent state."
  },
  {
    "id": "E3-Q18",
    "exam": 3,
    "no": 18,
    "chapter": "4",
    "level": "Comprehension",
    "question": "What is Thread-Local Storage (TLS) used for?",
    "options": [
      "Sharing data among all threads",
      "Replacing the thread's stack",
      "Storing data private to each thread that persists across that thread's function calls",
      "Storing the thread's code"
    ],
    "answer": "C",
    "explanation": "Unlike local variables (which live only during one function call)."
  },
  {
    "id": "E3-Q19",
    "exam": 3,
    "no": 19,
    "chapter": "4",
    "level": "Comprehension",
    "question": "What characterizes a user-level thread?",
    "options": [
      "It is managed by a library in user space; switching threads is fast because it does not enter the kernel",
      "It always runs in parallel on several cores",
      "The kernel schedules each thread directly",
      "Each thread has its own address space"
    ],
    "answer": "A",
    "explanation": "Drawback: the kernel cannot see these threads, so one blocking call blocks the whole process (many-to- one model)."
  },
  {
    "id": "E3-Q20",
    "exam": 3,
    "no": 20,
    "chapter": "4",
    "level": "Application",
    "question": "A program has 40% of its workload that must run sequentially. According to Amdahl's law, even with an unlimited number of cores, the maximum speedup is:",
    "options": [
      "1.67x",
      "Unlimited",
      "5x",
      "2.5x"
    ],
    "answer": "D",
    "explanation": "As N → ∞, (1−S)/N → 0, so Speedupmax = 1/S = 1/0.4 = 2.5x."
  },
  {
    "id": "E3-Q21",
    "exam": 3,
    "no": 21,
    "chapter": "5",
    "level": "Comprehension",
    "question": "In the exponential-average formula for predicting the next CPU burst, τn+1 = α tn + (1 - α)τn, if α = 1, on what does the prediction τn+1 depend entirely?",
    "options": [
      "The long history of all previous bursts",
      "The actual length of the immediately preceding CPU burst (tn)",
      "The initial value τ0",
      "The number of processes waiting in the Ready Queue"
    ],
    "answer": "B",
    "explanation": "When α = 1 the formula becomes τn+1 = 1 · tn + 0 = tn: the prediction for the next burst equals exactly the actual run time of the previous one."
  },
  {
    "id": "E3-Q22",
    "exam": 3,
    "no": 22,
    "chapter": "5",
    "level": "Comprehension",
    "question": "Which problem does the 'Aging' technique in CPU scheduling aim to solve for good?",
    "options": [
      "Address collisions on the disk",
      "Stack buffer overflow in Pthreads",
      "Starvation (indefinite blocking) of low-priority processes",
      "RAM fragmentation"
    ],
    "answer": "C",
    "explanation": "Aging gradually raises the priority of processes that have waited a long time, ensuring every process eventually reaches a priority high enough to get the CPU."
  },
  {
    "id": "E3-Q23",
    "exam": 3,
    "no": 23,
    "chapter": "5",
    "level": "Comprehension",
    "question": "The main difference of the multilevel feedback queue (MLFQ) from the multilevel queue is:",
    "options": [
      "Processes are permanently assigned to a queue",
      "There is only one queue",
      "It never uses Round Robin",
      "Processes can move between queues, e.g. one that uses up its quantum is demoted to a lower queue"
    ],
    "answer": "D",
    "explanation": "MLFQ favors interactive/I/O-bound processes and can promote processes to prevent starvation."
  },
  {
    "id": "E3-Q24",
    "exam": 3,
    "no": 24,
    "chapter": "5",
    "level": "Comprehension",
    "question": "What is processor affinity for?",
    "options": [
      "Keeping a process on the same CPU to take advantage of data still in that CPU's cache",
      "Preventing a process from making system calls",
      "Raising the priority of system processes",
      "Spreading processes evenly across all CPUs at every scheduling"
    ],
    "answer": "A",
    "explanation": "Moving to another CPU loses the cached data already loaded."
  },
  {
    "id": "E3-Q25",
    "exam": 3,
    "no": 25,
    "chapter": "5",
    "level": "Advanced application",
    "question": "Given the processes in the table below, using SRTF (preemptive SJF), the average waiting time (AWT) is:",
    "table": {
      "head": [
        "Process",
        "Arrival (ms)",
        "Burst (ms)"
      ],
      "rows": [
        [
          "P1",
          "0",
          "8"
        ],
        [
          "P2",
          "2",
          "4"
        ],
        [
          "P3",
          "3",
          "2"
        ],
        [
          "P4",
          "5",
          "3"
        ]
      ]
    },
    "options": [
      "3.5 ms",
      "6 ms",
      "5.25 ms",
      "5.75 ms"
    ],
    "answer": "A",
    "explanation": "Gantt: P1(0–2) → P2(2–3) → P3(3–5) → P2(5–8) → P4(8–11) → P1(11–17). Waiting = Finish − Arrival − Burst → P1: 9, P2: 2, P3: 0, P4: 3. Average = 3.5 ms."
  },
  {
    "id": "E3-Q26",
    "exam": 3,
    "no": 26,
    "chapter": "6",
    "level": "Comprehension",
    "question": "In Peterson's solution for two processes (P0 and P1), what does the shared variable turn = i mean?",
    "options": [
      "It indicates that process Pi is in the critical section",
      "It counts the number of times Pi was interrupted",
      "It locks a system resource",
      "It indicates that process Pi yields priority for entering the critical section to the other process"
    ],
    "answer": "D",
    "explanation": "In Peterson's solution, when Pi sets turn = j (yielding), it signals that if both want to enter the CS, Pj goes first."
  },
  {
    "id": "E3-Q27",
    "exam": 3,
    "no": 27,
    "chapter": "6",
    "level": "Recall",
    "question": "What is a race condition?",
    "options": [
      "A deadlock caused by circular wait",
      "A situation where the result depends on the order in which concurrent processes access shared data",
      "A process that runs faster than others",
      "A scheduler that always prefers short jobs"
    ],
    "answer": "B",
    "explanation": "Without synchronization, interleaved updates of shared data can produce incorrect results."
  },
  {
    "id": "E3-Q28",
    "exam": 3,
    "no": 28,
    "chapter": "6",
    "level": "Application",
    "question": "Semaphore S is implemented with a waiting queue (wait: S−−, and if S < 0 the process blocks; signal: S++, and if S ≤ 0 one process is woken up). Initially S = 1. The following operations are executed in order: P1: wait → P2: wait → P3: wait → P1: signal → P4: wait. The resulting value of S and the number of blocked processes are:",
    "options": [
      "S = 2, 0 processes blocked",
      "S = -3, 3 processes blocked",
      "S = -2, 2 processes blocked",
      "S = -1, 1 processes blocked"
    ],
    "answer": "C",
    "explanation": "Each wait decrements by 1 and each signal increments by 1: 1 − 4 + 1 = -2. A negative value gives the number of waiting processes: 2."
  },
  {
    "id": "E3-Q29",
    "exam": 3,
    "no": 29,
    "chapter": "7",
    "level": "Comprehension",
    "question": "A system has 3 resource types A, B, C with total instances (12, 6, 9). The Allocation matrix is shown in the table. The Available vector is:",
    "table": {
      "head": [
        "Process",
        "Allocation (A B C)"
      ],
      "rows": [
        [
          "P0",
          "4 1 2"
        ],
        [
          "P1",
          "2 3 3"
        ],
        [
          "P2",
          "3 0 1"
        ],
        [
          "P3",
          "1 1 1"
        ]
      ]
    },
    "options": [
      "(2, 1, 2)",
      "(10, 5, 7)",
      "(3, 2, 3)",
      "(1, 0, 1)"
    ],
    "answer": "A",
    "explanation": "Available = Total − ΣAllocation = (12, 6, 9) − (10, 5, 7) = (2, 1, 2)."
  },
  {
    "id": "E3-Q30",
    "exam": 3,
    "no": 30,
    "chapter": "7",
    "level": "Comprehension",
    "question": "Which statement about an unsafe state is correct?",
    "options": [
      "The system is not necessarily deadlocked, but it may lead to deadlock",
      "The system is certainly deadlocked",
      "The system cannot allocate any more resources",
      "All processes have finished"
    ],
    "answer": "A",
    "explanation": "Deadlock ⊂ unsafe. The Banker's algorithm grants a request only if the resulting state remains safe."
  },
  {
    "id": "E3-Q31",
    "exam": 3,
    "no": 31,
    "chapter": "8",
    "level": "Comprehension",
    "question": "Free holes in address order: 100 KB, 420 KB, 260 KB, 700 KB, 300 KB. A process needs 250 KB. With First-Fit, the chosen hole is:",
    "options": [
      "260 KB",
      "100 KB",
      "700 KB",
      "420 KB"
    ],
    "answer": "D",
    "explanation": "First-Fit picks the first hole large enough when scanning from the start. Holes large enough: 420 KB, 260 KB, 700 KB, 300 KB → choose 420 KB, leaving 170 KB."
  },
  {
    "id": "E3-Q32",
    "exam": 3,
    "no": 32,
    "chapter": "8",
    "level": "Comprehension",
    "question": "The logical address space is 20 bits and the page size is 4 KB. The number of bits for the page number (p) and the maximum number of pages of a process are:",
    "options": [
      "p = 7 bits, 2^7 pages",
      "p = 8 bits, 8 pages",
      "p = 12 bits, 2^12 pages",
      "p = 8 bits, 2^8 pages"
    ],
    "answer": "D",
    "explanation": "Page size = 4 KB = 2^12 bytes → offset d = 12 bits. Page number p = 20 − 12 = 8 bits, so there are at most 2^8 pages."
  },
  {
    "id": "E3-Q33",
    "exam": 3,
    "no": 33,
    "chapter": "8",
    "level": "Comprehension",
    "question": "How is External Fragmentation in memory management defined?",
    "options": [
      "A bad-sector error on the hard disk",
      "The page table is too large to fit in RAM",
      "The total free memory is enough to satisfy a request, but it is split into many non-contiguous areas and cannot be used",
      "The memory allocated to a process is larger than what it actually needs"
    ],
    "answer": "C",
    "explanation": "External fragmentation occurs when the total free space in RAM is large enough for a process but is scattered in non-contiguous pieces, so contiguous allocation is impossible."
  },
  {
    "id": "E3-Q34",
    "exam": 3,
    "no": 34,
    "chapter": "8",
    "level": "Application",
    "question": "A paging system has page size = 4096 bytes and page table: page 0 → frame 3, page 1 → frame 8, page 2 → frame 1, page 3 → frame 6. The physical address corresponding to logical address 10000 is:",
    "options": [
      "14096",
      "5904",
      "4096",
      "26384"
    ],
    "answer": "B",
    "explanation": "p = ⌊10000/4096⌋ = 2, d = 10000 mod 4096 = 1808. Table lookup: page 2 → frame 1. Physical address = 1×4096 + 1808 = 5904."
  },
  {
    "id": "E3-Q35",
    "exam": 3,
    "no": 35,
    "chapter": "8",
    "level": "Application",
    "question": "A 60 MB process is swapped out to disk and then swapped back in. The disk transfer rate is 40 MB/s and the latency per transfer is 6 ms. The total swap time (swap out + swap in) is:",
    "options": [
      "3012 ms",
      "3000 ms",
      "3006 ms",
      "1506 ms"
    ],
    "answer": "A",
    "explanation": "One transfer = 60/40 s = 1500 ms + latency 6 ms = 1506 ms. Swap out + swap in = 2 × 1506 = 3012 ms."
  },
  {
    "id": "E3-Q36",
    "exam": 3,
    "no": 36,
    "chapter": "9",
    "level": "Comprehension",
    "question": "What is the purpose of zero-fill-on-demand?",
    "options": [
      "A frame given to a new page (heap, stack, bss) is zeroed before being allocated, so old data of another process cannot leak",
      "Physical memory is cleared at power-on and never cleared again",
      "All pages of a program are loaded into RAM in full at startup",
      "A replaced page is written as all zeros to the swap disk"
    ],
    "answer": "A",
    "explanation": "When a frame is given to an anonymous region (heap, stack, bss), the OS zeroes it on the first page fault, ensuring security without wasting work on pages that are never touched."
  },
  {
    "id": "E3-Q37",
    "exam": 3,
    "no": 37,
    "chapter": "9",
    "level": "Recall",
    "question": "What is the backing store (swap space) used for in virtual memory?",
    "options": [
      "It holds the pages that are not currently in RAM",
      "It caches TLB entries",
      "It stores the CPU registers",
      "It holds the page table of the kernel only"
    ],
    "answer": "A",
    "explanation": "Pages are read from and written to the backing store on page faults and replacements."
  },
  {
    "id": "E3-Q38",
    "exam": 3,
    "no": 38,
    "chapter": "9",
    "level": "Comprehension",
    "question": "What does increasing the page size usually lead to?",
    "options": [
      "No effect",
      "Complete elimination of page faults",
      "A smaller page table but more internal fragmentation",
      "A larger page table and less internal fragmentation"
    ],
    "answer": "C",
    "explanation": "This is the trade-off when choosing a page size."
  },
  {
    "id": "E3-Q39",
    "exam": 3,
    "no": 39,
    "chapter": "9",
    "level": "Comprehension",
    "question": "TLB reach is calculated as:",
    "options": [
      "Number of TLB entries × page size",
      "TLB lookup time × hit ratio",
      "RAM size ÷ number of TLB entries",
      "Number of TLB entries × PTE size"
    ],
    "answer": "A",
    "explanation": "A 64-entry TLB with 4 KB pages → reach = 256 KB."
  },
  {
    "id": "E3-Q40",
    "exam": 3,
    "no": 40,
    "chapter": "9",
    "level": "Advanced application",
    "question": "Page reference string: 0, 2, 1, 6, 4, 0, 1, 0, 3, 1, 2, 1. Memory has 4 page frames, initially empty. The number of page faults with FIFO is (counting the initial loads):",
    "options": [
      "6",
      "9",
      "8",
      "10"
    ],
    "answer": "B",
    "explanation": "Simulating FIFO with 4 frames gives 9 page faults. (For comparison: LRU = 8, OPT = 6.)"
  },
  {
    "id": "E3-Q41",
    "exam": 3,
    "no": 41,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "A file has the permission string -rw-rw-r-- . The equivalent octal chmod command is:",
    "options": [
      "chmod 764",
      "chmod 664",
      "chmod 466",
      "chmod 646"
    ],
    "answer": "B",
    "explanation": "Split into 3 groups: rw- = 6, rw- = 6, r-- = 4 (r=4, w=2, x=1) → 664."
  },
  {
    "id": "E3-Q42",
    "exam": 3,
    "no": 42,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "Direct Access (Random Access) to files is best suited to which kind of application?",
    "options": [
      "An MP3 player playing sequentially",
      "Database systems (DBMS) that need random reads/writes of fixed-size records",
      "A command that prints text to a printer",
      "A C compiler reading source code from start to end"
    ],
    "answer": "B",
    "explanation": "Direct Access lets you read/write blocks at any position by block number without reading the preceding blocks, which suits databases."
  },
  {
    "id": "E3-Q43",
    "exam": 3,
    "no": 43,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "UNIX consistency semantics specify that:",
    "options": [
      "Changes are visible only after the file is closed",
      "A write to an open file is immediately visible to other users who have the same file open",
      "Each user has an unsynchronized private copy",
      "A file never changes after creation"
    ],
    "answer": "B",
    "explanation": "Session semantics (AFS) are the ones where changes are visible only after closing the file."
  },
  {
    "id": "E3-Q44",
    "exam": 3,
    "no": 44,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "In UNIX, a file has link count = 3. After 2 of its names are deleted (unlinked), what happens?",
    "options": [
      "All the names become dangling links",
      "The file turns into a soft link",
      "The data remains, reachable through the remaining name (link count = 1)",
      "The data is deleted immediately"
    ],
    "answer": "C",
    "explanation": "The data is freed only when the link count reaches 0 (and no process has the file open)."
  },
  {
    "id": "E3-Q45",
    "exam": 3,
    "no": 45,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "UNIX does not allow hard links to directories (except . and ..) because:",
    "options": [
      "It avoids creating cycles in the directory tree",
      "Hard links use too much space",
      "Directories are read-only",
      "Directories have no i-node"
    ],
    "answer": "A",
    "explanation": "Soft links to directories are allowed."
  },
  {
    "id": "E3-Q46",
    "exam": 3,
    "no": 46,
    "chapter": "10B",
    "level": "Recall",
    "question": "What is a CRC (Cyclic Redundancy Check) used for in storage and file systems?",
    "options": [
      "Correcting every data error without any redundant data",
      "Detecting corrupted data: a check code is computed from a data block and stored; on read it is recomputed and compared",
      "Compressing files to save disk space",
      "Encrypting data so others cannot read it"
    ],
    "answer": "B",
    "explanation": "A CRC only detects (does not by itself correct) bit errors; if the CRC at read time differs from the stored one the data is corrupt, and a copy/RAID/parity can be used to recover."
  },
  {
    "id": "E3-Q47",
    "exam": 3,
    "no": 47,
    "chapter": "10B",
    "level": "Comprehension",
    "question": "Which technical characteristic describes the RAID 5 storage architecture?",
    "options": [
      "It requires at least 8 hard disks",
      "It provides no fault tolerance at all",
      "Data striping combined with distributed parity across all disks",
      "100% full data mirroring"
    ],
    "answer": "C",
    "explanation": "RAID 5 uses block-level striping and spreads fault-tolerant parity evenly over all disks; it survives the failure of at most 1 disk and keeps working normally."
  },
  {
    "id": "E3-Q48",
    "exam": 3,
    "no": 48,
    "chapter": "10B",
    "level": "Comprehension",
    "question": "What benefit does a journaling file system such as ext4 provide?",
    "options": [
      "It removes the need for disk scheduling",
      "It needs no block allocation",
      "It doubles disk capacity",
      "Fast recovery to a consistent state after a power failure thanks to logging transactions beforehand"
    ],
    "answer": "D",
    "explanation": "No need to scan the entire disk with fsck after every crash."
  },
  {
    "id": "E3-Q49",
    "exam": 3,
    "no": 49,
    "chapter": "10B",
    "level": "Application",
    "question": "An i-node has 12 direct pointers, 1 single indirect pointer. Block size = 4 KB, each pointer is 4 bytes. The maximum file size is approximately:",
    "options": [
      "8.047 MB",
      "8.094 MB",
      "2.047 MB",
      "4.047 MB"
    ],
    "answer": "D",
    "explanation": "Pointers per block = 4096/4 = 1024. Direct: 12×4 KB = 48 KB. Single indirect: 1024^1 × 4 KB = 4 MB. Total ≈ 4.047 MB."
  },
  {
    "id": "E3-Q50",
    "exam": 3,
    "no": 50,
    "chapter": "10B",
    "level": "Advanced application",
    "question": "A disk has cylinders 0–199. The head is at cylinder 50, moving toward cylinder 0. Request queue: 176, 79, 34, 60, 92, 11, 41, 114. The total number of cylinders the head moves under LOOK is:",
    "options": [
      "226",
      "510",
      "388",
      "204"
    ],
    "answer": "D",
    "explanation": "Service order: 50 → 41 → 34 → 11 → 60 → 79 → 92 → 114 → 176. Total distance = 204 cylinders."
  },
  {
    "id": "E4-Q1",
    "exam": 4,
    "no": 1,
    "chapter": "1",
    "level": "Recall",
    "question": "By the commonly used definition, what is the kernel?",
    "options": [
      "Every program that comes with the OS installation, including the browser",
      "The program that is always running on the computer, the core of the operating system",
      "The graphical user interface",
      "The system's C compiler"
    ],
    "answer": "B",
    "explanation": "System programs and applications run on top of the kernel."
  },
  {
    "id": "E4-Q2",
    "exam": 4,
    "no": 2,
    "chapter": "1",
    "level": "Comprehension",
    "question": "How does a multicore processor differ from a multiprocessor system with several single-core chips?",
    "options": [
      "Multicore chips never use caches",
      "Cores are on the same chip, so on-chip communication is faster and uses less power than communication between separate chips",
      "A multicore processor can run only one thread",
      "A multiprocessor system cannot share memory"
    ],
    "answer": "B",
    "explanation": "Putting several cores on one chip makes communication between them faster and more power-efficient."
  },
  {
    "id": "E4-Q3",
    "exam": 4,
    "no": 3,
    "chapter": "1",
    "level": "Comprehension",
    "question": "What is the essential difference between a Hardware Interrupt and a Software Trap/Exception?",
    "options": [
      "Interrupts never change the mode bit; traps always crash the operating system.",
      "Interrupts are handled by the BIOS; traps are handled by the C compiler.",
      "Interrupts occur only in User Mode; traps occur only in Kernel Mode.",
      "An interrupt arrives asynchronously from peripheral devices; a trap occurs synchronously from executing a CPU instruction (such as division by zero or a system call)."
    ],
    "answer": "D",
    "explanation": "A Hardware Interrupt occurs asynchronously from a signal from an external device (keyboard, disk, network card). A Software Trap occurs synchronously at the instruction the CPU is executing (math error, memory violation or a system call)."
  },
  {
    "id": "E4-Q4",
    "exam": 4,
    "no": 4,
    "chapter": "1",
    "level": "Comprehension",
    "question": "In which situation does the cache coherence problem arise?",
    "options": [
      "RAM is larger than the disk",
      "Several CPUs hold copies of the same data in their own caches and one copy is modified",
      "A process makes too many system calls",
      "There is only one CPU and one cache"
    ],
    "answer": "B",
    "explanation": "The hardware must ensure every CPU sees the latest value of shared data."
  },
  {
    "id": "E4-Q5",
    "exam": 4,
    "no": 5,
    "chapter": "1",
    "level": "Comprehension",
    "question": "What does the int 0x80 / syscall instruction do on x86 Linux?",
    "options": [
      "It raises a trap that switches from user mode to kernel mode to perform a system call",
      "It clears the entire CPU cache",
      "It disables all hardware interrupts",
      "It reboots the machine"
    ],
    "answer": "A",
    "explanation": "This is how an application legitimately \"knocks on the kernel's door\"."
  },
  {
    "id": "E4-Q6",
    "exam": 4,
    "no": 6,
    "chapter": "2",
    "level": "Recall",
    "question": "Which group does the system call ioctl() usually belong to?",
    "options": [
      "Process Control",
      "Information Maintenance",
      "Device Management",
      "Protection"
    ],
    "answer": "C",
    "explanation": "ioctl sends device-specific control commands to a device."
  },
  {
    "id": "E4-Q7",
    "exam": 4,
    "no": 7,
    "chapter": "2",
    "level": "Recall",
    "question": "The first user-space process after the kernel finishes booting (e.g. systemd) has PID:",
    "options": [
      "Random, differs on each boot",
      "2",
      "0",
      "1"
    ],
    "answer": "D",
    "explanation": "init/systemd always has PID 1 and is the ancestor of all user processes."
  },
  {
    "id": "E4-Q8",
    "exam": 4,
    "no": 8,
    "chapter": "2",
    "level": "Comprehension",
    "question": "Which statement correctly compares a System Program and a System Call?",
    "options": [
      "A System Program runs in Kernel Mode; a System Call runs in User Mode.",
      "The two concepts are exactly the same.",
      "A System Program provides a working environment and tools for users (such as the shell and file manager); it uses System Calls underneath to interact with the kernel.",
      "A System Call provides a convenient interface for users (such as ls, cp); a System Program is an API function running in the kernel."
    ],
    "answer": "C",
    "explanation": "System Programs (ls, cp, bash) are utility programs running in User Mode that call System Calls underneath to ask the kernel to do work."
  },
  {
    "id": "E4-Q9",
    "exam": 4,
    "no": 9,
    "chapter": "2",
    "level": "Comprehension",
    "question": "What is the most notable architectural advantage of the Microkernel model (such as Mach, QNX) over a Monolithic Kernel?",
    "options": [
      "High reliability and extensibility; if a service (such as the file service or a driver) crashes, the core kernel keeps running safely.",
      "No RAM is needed to run the operating system.",
      "Significantly faster system calls because there is no context-switch cost.",
      "The kernel source code is more complex and larger than a monolithic one."
    ],
    "answer": "A",
    "explanation": "A microkernel moves most services to user space. If a service (such as a device driver) crashes, it does not bring down the whole kernel."
  },
  {
    "id": "E4-Q10",
    "exam": 4,
    "no": 10,
    "chapter": "2",
    "level": "Comprehension",
    "question": "What role does GRUB play in the Linux boot process?",
    "options": [
      "Graphical window manager",
      "The first process, with PID = 1",
      "Hard-disk driver",
      "Boot loader: loads the kernel into memory and hands control to it"
    ],
    "answer": "D",
    "explanation": "Boot sequence: firmware → boot loader (GRUB) → kernel → init/systemd."
  },
  {
    "id": "E4-Q11",
    "exam": 4,
    "no": 11,
    "chapter": "3",
    "level": "Comprehension",
    "question": "When does a Zombie process occur in UNIX/Linux?",
    "options": [
      "A process consumes 100% of RAM.",
      "A child process has terminated (exit()), but its parent has not yet called wait() to read its exit status.",
      "A process hangs forever because of an infinite loop.",
      "The parent process terminates before the child."
    ],
    "answer": "B",
    "explanation": "A zombie is a terminated child whose PCB remains in the process table because the parent has not called wait() to reap it."
  },
  {
    "id": "E4-Q12",
    "exam": 4,
    "no": 12,
    "chapter": "3",
    "level": "Comprehension",
    "question": "How does a named pipe (FIFO) differ from an ordinary pipe?",
    "options": [
      "It has a name in the file system, so unrelated (non parent–child) processes can communicate",
      "It can be used only between a parent and its child",
      "It always goes over the network",
      "It cannot be read/written with read()/write()"
    ],
    "answer": "A",
    "explanation": "Created with mkfifo and persists until deleted."
  },
  {
    "id": "E4-Q13",
    "exam": 4,
    "no": 13,
    "chapter": "3",
    "level": "Comprehension",
    "question": "What characterizes an I/O-bound process?",
    "options": [
      "It spends most of its time waiting for I/O, and its CPU bursts are usually short",
      "It uses the CPU continuously with very long bursts",
      "It never performs I/O",
      "It always has the lowest priority"
    ],
    "answer": "A",
    "explanation": "A CPU-bound process is the opposite: long bursts, little I/O."
  },
  {
    "id": "E4-Q14",
    "exam": 4,
    "no": 14,
    "chapter": "3",
    "level": "Comprehension",
    "question": "With message passing using blocking send, what happens to the sending process?",
    "options": [
      "It moves to the Terminated state",
      "It is blocked until the message is received by the receiver (or mailbox)",
      "It continues running right after sending",
      "It is killed if the receiver is not ready"
    ],
    "answer": "B",
    "explanation": "With non-blocking send, the sender continues immediately after sending."
  },
  {
    "id": "E4-Q15",
    "exam": 4,
    "no": 15,
    "chapter": "3",
    "level": "Comprehension",
    "question": "What is the key difference between vfork() and fork()?",
    "options": [
      "The child runs independently in parallel with a completely separate copy of memory",
      "vfork() creates a thread, not a process",
      "The child shares the parent's address space and the parent is suspended until the child calls exec or exit",
      "vfork() always returns 0 to both parent and child"
    ],
    "answer": "C",
    "explanation": "vfork() copies no memory: the child borrows the parent's address space and the parent blocks until the child calls exec()/_exit(). The child should not modify the parent's data."
  },
  {
    "id": "E4-Q16",
    "exam": 4,
    "no": 16,
    "chapter": "4",
    "level": "Recall",
    "question": "What does pthread_exit() do?",
    "options": [
      "Creates a new thread",
      "Terminates the calling thread",
      "Terminates the whole process",
      "Waits for another thread to terminate"
    ],
    "answer": "B",
    "explanation": "pthread_join() is the function that waits for another thread."
  },
  {
    "id": "E4-Q17",
    "exam": 4,
    "no": 17,
    "chapter": "4",
    "level": "Comprehension",
    "question": "What does the OpenMP directive #pragma omp parallel do?",
    "options": [
      "It disables the CPU's multithreading.",
      "It creates a team of threads and runs the following code block in parallel on those threads.",
      "It moves the program to run on the GPU.",
      "It automatically encrypts the C source file."
    ],
    "answer": "B",
    "explanation": "OpenMP uses #pragma omp parallel to tell the compiler to create a thread team (parallel region) that executes the specified code region in parallel."
  },
  {
    "id": "E4-Q18",
    "exam": 4,
    "no": 18,
    "chapter": "4",
    "level": "Comprehension",
    "question": "In Java, the basic way to define the work of a thread is to:",
    "options": [
      "Declare a static variable",
      "Call fork() in the JVM",
      "Use #pragma omp parallel",
      "Implement the Runnable interface (run() method) or extend the Thread class"
    ],
    "answer": "D",
    "explanation": "Then call start() so the thread begins running run()."
  },
  {
    "id": "E4-Q19",
    "exam": 4,
    "no": 19,
    "chapter": "4",
    "level": "Comprehension",
    "question": "The fork-join model in parallel programming means:",
    "options": [
      "Two processes share a pipe",
      "Splitting a problem into subtasks that run in parallel and then waiting to merge their results",
      "Creating a child process and then replacing it with another program",
      "The child thread always runs before the parent thread"
    ],
    "answer": "B",
    "explanation": "Example: parallel merge sort."
  },
  {
    "id": "E4-Q20",
    "exam": 4,
    "no": 20,
    "chapter": "4",
    "level": "Application",
    "question": "An application has 30% sequential computation; the rest is perfectly parallelizable. According to Amdahl's law, the maximum speedup on 4 cores is about:",
    "options": [
      "2.8x",
      "2.11x",
      "3.33x",
      "4x"
    ],
    "answer": "B",
    "explanation": "Speedup = 1 / (S + (1−S)/N) = 1 / (0.3 + 0.7/4) = 1 / 0.475 ≈ 2.11x."
  },
  {
    "id": "E4-Q21",
    "exam": 4,
    "no": 21,
    "chapter": "5",
    "level": "Recall",
    "question": "Which task does the Earliest Deadline First (EDF) algorithm choose to run?",
    "options": [
      "The task whose deadline is nearest at the current time",
      "The task with the longest period",
      "The task with the longest burst",
      "The task that arrived in the system earliest"
    ],
    "answer": "A",
    "explanation": "Priorities change dynamically according to deadlines."
  },
  {
    "id": "E4-Q22",
    "exam": 4,
    "no": 22,
    "chapter": "5",
    "level": "Recall",
    "question": "What does the CPU–I/O burst cycle describe?",
    "options": [
      "Process execution alternates between a CPU burst and an I/O wait",
      "I/O devices take turns using the bus",
      "The CPU repeatedly reboots",
      "Processes alternate between kernel and user mode on every instruction"
    ],
    "answer": "A",
    "explanation": "A CPU-bound process has few long CPU bursts; an I/O-bound process has many short ones."
  },
  {
    "id": "E4-Q23",
    "exam": 4,
    "no": 23,
    "chapter": "5",
    "level": "Comprehension",
    "question": "In multiprocessor load balancing, pull migration is when:",
    "options": [
      "The kernel stops all CPUs to redistribute",
      "A process chooses its CPU when created",
      "A busy CPU pushes some processes away",
      "An idle CPU pulls a waiting process from a busy CPU's queue"
    ],
    "answer": "D",
    "explanation": "Push migration is when a busy CPU (or a periodic task) pushes processes away."
  },
  {
    "id": "E4-Q24",
    "exam": 4,
    "no": 24,
    "chapter": "5",
    "level": "Application",
    "question": "Using exponential averaging with α = 0.75 and initial prediction τ0 = 6 ms, the actual CPU bursts are 10, 2 ms in order. The predicted value τ2 is:",
    "options": [
      "2 ms",
      "6 ms",
      "3.75 ms",
      "9 ms"
    ],
    "answer": "C",
    "explanation": "τn+1 = α·tn + (1−α)·τn. τ1 = 0.75×10 + 0.25×6 = 9; τ2 = 0.75×2 + 0.25×9 = 3.75. The answer is 3.75 ms."
  },
  {
    "id": "E4-Q25",
    "exam": 4,
    "no": 25,
    "chapter": "5",
    "level": "Advanced application",
    "question": "Given the processes in the table below, using non-preemptive Priority (smaller number = higher priority), the average waiting time (AWT) is:",
    "table": {
      "head": [
        "Process",
        "Arrival (ms)",
        "Burst (ms)",
        "Priority"
      ],
      "rows": [
        [
          "P1",
          "0",
          "4",
          "2"
        ],
        [
          "P2",
          "1",
          "6",
          "4"
        ],
        [
          "P3",
          "2",
          "3",
          "1"
        ],
        [
          "P4",
          "4",
          "2",
          "3"
        ]
      ]
    },
    "options": [
      "3.25 ms",
      "3 ms",
      "6 ms",
      "5 ms"
    ],
    "answer": "A",
    "explanation": "Gantt: P1(0–4) → P3(4–7) → P4(7–9) → P2(9–15). Waiting = Finish − Arrival − Burst → P1: 0, P2: 8, P3: 2, P4: 3. Average = 3.25 ms."
  },
  {
    "id": "E4-Q26",
    "exam": 4,
    "no": 26,
    "chapter": "6",
    "level": "Comprehension",
    "question": "What does the operation x.wait() on a condition variable in a monitor do?",
    "options": [
      "It decrements x by 1 like a semaphore",
      "It disables all interrupts",
      "It suspends the calling process and releases the monitor until another process calls x.signal()",
      "It terminates the calling process"
    ],
    "answer": "C",
    "explanation": "Unlike a semaphore: signal() has no effect if nobody is waiting."
  },
  {
    "id": "E4-Q27",
    "exam": 4,
    "no": 27,
    "chapter": "6",
    "level": "Comprehension",
    "question": "In the Readers–Writers problem, what is the synchronization requirement?",
    "options": [
      "Only one reader may read at a time",
      "A reader must wait for all writers to finish before it can be created",
      "Writers and readers always run in parallel",
      "Many readers may read at the same time, but a writer must have exclusive access"
    ],
    "answer": "D",
    "explanation": "The simple version can starve writers."
  },
  {
    "id": "E4-Q28",
    "exam": 4,
    "no": 28,
    "chapter": "7",
    "level": "Comprehension",
    "question": "In a Resource Allocation Graph, which statement is TRUE?",
    "options": [
      "The graph never contains a cycle.",
      "A cycle is the only sufficient condition for deadlock in all cases.",
      "If the graph has NO cycle, the system is certainly NOT deadlocked.",
      "If the graph HAS a cycle and each resource has MULTIPLE instances, the system is certainly deadlocked."
    ],
    "answer": "C",
    "explanation": "No cycle in the RAG -> certainly no deadlock. With a cycle: single instance -> certainly deadlock; multiple instances -> only a necessary condition (deadlock may or may not occur)."
  },
  {
    "id": "E4-Q29",
    "exam": 4,
    "no": 29,
    "chapter": "7",
    "level": "Comprehension",
    "question": "Which of the following is a method of recovering after deadlock has occurred?",
    "options": [
      "Run the Banker's algorithm before each request",
      "Require processes to request all resources at once",
      "Number the resources in order",
      "Terminate one or more processes in the wait cycle, or preempt resources and roll back"
    ],
    "answer": "D",
    "explanation": "The other options are deadlock prevention/avoidance."
  },
  {
    "id": "E4-Q30",
    "exam": 4,
    "no": 30,
    "chapter": "7",
    "level": "Advanced application",
    "question": "Consider the Banker's algorithm with Available = (2, 2, 1) and the state in the table. Which of the following is a safe sequence?",
    "table": {
      "head": [
        "Process",
        "Allocation (A B C)",
        "Max (A B C)"
      ],
      "rows": [
        [
          "P0",
          "1 1 0",
          "2 2 1"
        ],
        [
          "P1",
          "0 1 2",
          "4 3 3"
        ],
        [
          "P2",
          "2 0 0",
          "3 2 1"
        ],
        [
          "P3",
          "1 0 1",
          "1 1 3"
        ]
      ]
    },
    "options": [
      "⟨P0, P1, P2, P3⟩",
      "⟨P1, P3, P2, P0⟩",
      "⟨P0, P2, P1, P3⟩",
      "⟨P3, P2, P1, P0⟩"
    ],
    "answer": "C",
    "explanation": "Need = Max − Allocation: P0(1 1 1); P1(4 2 1); P2(1 2 1); P3(0 1 2). Running the Safety algorithm: P0: Need (1,1,1) ≤ Work → Work = (3,3,1); P2: Need (1,2,1) ≤ Work → Work = (5,3,1); P1: Need (4,2,1) ≤ Work → Work = (5,4,3); P3: Need (0,1,2) ≤ Work → Work = (6,4,4). Safe sequence: ⟨P0, P2, P1, P3⟩. Every other sequence has a step where Need > Work."
  },
  {
    "id": "E4-Q31",
    "exam": 4,
    "no": 31,
    "chapter": "8",
    "level": "Comprehension",
    "question": "Free holes in address order: 400 KB, 120 KB, 550 KB, 230 KB, 310 KB. A process needs 220 KB. With Best-Fit, the chosen hole is:",
    "options": [
      "550 KB",
      "230 KB",
      "400 KB",
      "120 KB"
    ],
    "answer": "B",
    "explanation": "Best-Fit picks the smallest hole that is still ≥ the request. Holes large enough: 400 KB, 550 KB, 230 KB, 310 KB → choose 230 KB, leaving 10 KB."
  },
  {
    "id": "E4-Q32",
    "exam": 4,
    "no": 32,
    "chapter": "8",
    "level": "Application",
    "question": "Physical memory is 2 GB, the page (frame) size is 8 KB, and each entry of an Inverted Page Table is 4 bytes. The size of the inverted page table is:",
    "options": [
      "1 MB",
      "4 MB",
      "2 MB",
      "512 KB"
    ],
    "answer": "A",
    "explanation": "An IPT has one entry per physical frame: 2 GB / 8 KB = 262144 = 2^18 frames. Size = 262144 × 4 B = 1 MB (independent of the logical address-space size)."
  },
  {
    "id": "E4-Q33",
    "exam": 4,
    "no": 33,
    "chapter": "8",
    "level": "Recall",
    "question": "In segmentation, how is a logical address represented?",
    "options": [
      "As a cylinder and sector",
      "As a physical frame number",
      "As a single page number",
      "As a pair ⟨segment number, offset⟩"
    ],
    "answer": "D",
    "explanation": "The segment table maps the segment number to a base and limit; the offset must be less than the limit."
  },
  {
    "id": "E4-Q34",
    "exam": 4,
    "no": 34,
    "chapter": "8",
    "level": "Comprehension",
    "question": "When can compaction be performed?",
    "options": [
      "When addresses are fixed at compile time",
      "When the system uses a TLB",
      "When there is only one process",
      "When address binding is done dynamically at run time (execution-time binding)"
    ],
    "answer": "D",
    "explanation": "A process must be moved to a new location and the relocation register updated."
  },
  {
    "id": "E4-Q35",
    "exam": 4,
    "no": 35,
    "chapter": "8",
    "level": "Application",
    "question": "The TLB lookup time is 2 ns, memory access time is 120 ns and the TLB hit ratio is 99%. A single-level page table is stored in RAM. The EAT is:",
    "options": [
      "123.2 ns",
      "242 ns",
      "122 ns",
      "121.2 ns"
    ],
    "answer": "A",
    "explanation": "EAT = α(tTLB+tRAM) + (1−α)(tTLB+2tRAM) = 0.99×122 + 0.01×242 = 123.2 ns."
  },
  {
    "id": "E4-Q36",
    "exam": 4,
    "no": 36,
    "chapter": "9",
    "level": "Comprehension",
    "question": "What paradoxical situation does Belady's Anomaly describe?",
    "options": [
      "A full virtual memory crashes the machine.",
      "Adding CPU cores reduces application performance.",
      "Increasing disk capacity decreases access speed.",
      "Increasing the number of available RAM page frames INCREASES the number of page faults."
    ],
    "answer": "D",
    "explanation": "Belady's Anomaly occurs with FIFO: when more page frames are given to a process, the number of page faults does not drop but rises."
  },
  {
    "id": "E4-Q37",
    "exam": 4,
    "no": 37,
    "chapter": "9",
    "level": "Comprehension",
    "question": "How does the page-fault frequency (PFF) technique prevent thrashing?",
    "options": [
      "It decreases the time quantum",
      "It sets upper/lower bounds on the page-fault rate: above the upper bound allocate more frames, below the lower bound take frames away",
      "It increases the disk rotation speed",
      "It turns off virtual memory when there are many page faults"
    ],
    "answer": "B",
    "explanation": "If no frames are left to give, some process may have to be swapped out."
  },
  {
    "id": "E4-Q38",
    "exam": 4,
    "no": 38,
    "chapter": "9",
    "level": "Comprehension",
    "question": "What is prepaging?",
    "options": [
      "Writing every page to disk before shutdown",
      "Placing a page in the TLB before creating the page table",
      "Deleting a page before using it",
      "Loading in advance several pages expected to be needed, to reduce initial page faults"
    ],
    "answer": "D",
    "explanation": "Example: reloading the working set when a process is swapped in."
  },
  {
    "id": "E4-Q39",
    "exam": 4,
    "no": 39,
    "chapter": "9",
    "level": "Application",
    "question": "Proportional frame allocation: the system has 62 free frames, P1 needs 10 pages and P2 needs 127 pages. About how many frames does P1 get?",
    "options": [
      "57",
      "4",
      "31",
      "10"
    ],
    "answer": "B",
    "explanation": "a1 = 10/(10+127) × 62 ≈ 4.5 → about 4 frames; P2 ≈ 57 frames."
  },
  {
    "id": "E4-Q40",
    "exam": 4,
    "no": 40,
    "chapter": "9",
    "level": "Application",
    "question": "A buddy system manages a 512 KB region (initially one single block). A request asks for 70 KB. The size of the block allocated and the internal fragmentation are:",
    "options": [
      "70 KB, internal fragmentation 0 KB",
      "128 KB, internal fragmentation 58 KB",
      "64 KB, internal fragmentation 0 KB",
      "256 KB, internal fragmentation 186 KB"
    ],
    "answer": "B",
    "explanation": "The buddy system rounds up to a power of 2: 70 KB → 128 KB. Internal fragmentation = 128 − 70 = 58 KB. The 512 KB block is halved 2 times (512 → 128)."
  },
  {
    "id": "E4-Q41",
    "exam": 4,
    "no": 41,
    "chapter": "10A",
    "level": "Recall",
    "question": "Which of the following is NOT among the usual attributes of a file?",
    "options": [
      "The source code of the program that created the file",
      "Time of last modification",
      "Access permissions (protection)",
      "File size"
    ],
    "answer": "A",
    "explanation": "Attributes typically include name, type, location, size, protection, time and owner identification; they do not include the source code of the program that created the file."
  },
  {
    "id": "E4-Q42",
    "exam": 4,
    "no": 42,
    "chapter": "10A",
    "level": "Recall",
    "question": "Which weakness of the single-level directory does the Two-Level Directory overcome?",
    "options": [
      "Each user has a separate directory (UFD), so file names do not collide with other users' and users are better isolated.",
      "It completely removes the need to name files.",
      "It allows nested subdirectories of arbitrary depth.",
      "It allows two files with the same name in the same directory."
    ],
    "answer": "A",
    "explanation": "The root (MFD) points to each user's own directory (UFD); unlike a tree structure, a two-level structure does not allow arbitrarily nested subdirectories."
  },
  {
    "id": "E4-Q43",
    "exam": 4,
    "no": 43,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "After the command chmod 540 report.sh , the file's permission string is:",
    "options": [
      "-r-xr-----",
      "----r--r-x",
      "-r--r-----",
      "-r-x---r--"
    ],
    "answer": "A",
    "explanation": "5 = r-x, 4 = r--, 0 = --- → -r-xr-----."
  },
  {
    "id": "E4-Q44",
    "exam": 4,
    "no": 44,
    "chapter": "10A",
    "level": "Recall",
    "question": "What is a key property of a tree-structured directory?",
    "options": [
      "Files can have several parents",
      "There is only one directory for all users",
      "Every file has a unique absolute path name and directories can contain subdirectories",
      "Directories cannot be nested"
    ],
    "answer": "C",
    "explanation": "A tree allows grouping of files and unique path names, unlike single-level directories."
  },
  {
    "id": "E4-Q45",
    "exam": 4,
    "no": 45,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "How does indexed sequential access work?",
    "options": [
      "Look up an index to jump close to the wanted record, then read sequentially from there",
      "Overwrite the file on every read",
      "Only random reads, with no order",
      "Always read from the beginning of the file"
    ],
    "answer": "A",
    "explanation": "It combines the advantages of sequential and direct access."
  },
  {
    "id": "E4-Q46",
    "exam": 4,
    "no": 46,
    "chapter": "10B",
    "level": "Comprehension",
    "question": "Free blocks are managed with a bit vector (bitmap): one bit per disk block. For a disk with 200,000 blocks, the memory needed to store the bit vector is:",
    "options": [
      "200 KB",
      "27 KB",
      "25 KB",
      "12.5 KB"
    ],
    "answer": "C",
    "explanation": "Needs 200,000 bits = 200,000/8 = 25,000 bytes ≈ 25 KB."
  },
  {
    "id": "E4-Q47",
    "exam": 4,
    "no": 47,
    "chapter": "10B",
    "level": "Comprehension",
    "question": "For an SSD (NVM), which I/O scheduling algorithm does the OS usually choose, and why?",
    "options": [
      "C-SCAN, because an SSD reads in only one direction",
      "SSTF, because an SSD has a very large seek time",
      "SCAN, because an SSD spins faster than an HDD",
      "FCFS / NOOP, because an SSD has no mechanical head, so there is no seek time to optimize"
    ],
    "answer": "D",
    "explanation": "Access time is almost equal for all blocks on an SSD."
  },
  {
    "id": "E4-Q48",
    "exam": 4,
    "no": 48,
    "chapter": "10B",
    "level": "Comprehension",
    "question": "How does the LOOK algorithm differ from SCAN?",
    "options": [
      "LOOK serves in arrival order",
      "LOOK always picks the nearest request",
      "The head goes only as far as the farthest request in the current direction and then reverses, without travelling to the disk edge",
      "LOOK never changes direction"
    ],
    "answer": "C",
    "explanation": "Similarly, C-LOOK is the improved version of C-SCAN."
  },
  {
    "id": "E4-Q49",
    "exam": 4,
    "no": 49,
    "chapter": "10B",
    "level": "Application",
    "question": "An i-node has 8 direct pointers, 1 single indirect pointer, 1 double indirect pointer. Block size = 2 KB, each pointer is 8 bytes. The maximum file size is approximately:",
    "options": [
      "64.016 MB",
      "528 KB",
      "128.516 MB",
      "257.031 MB"
    ],
    "answer": "C",
    "explanation": "Pointers per block = 2048/8 = 256. Direct: 8×2 KB = 16 KB. Single indirect: 256^1 × 2 KB = 512 KB. Double indirect: 256^2 × 2 KB = 128 MB. Total ≈ 128.516 MB."
  },
  {
    "id": "E4-Q50",
    "exam": 4,
    "no": 50,
    "chapter": "10B",
    "level": "Advanced application",
    "question": "A disk has cylinders 0–199. The head is at cylinder 20, moving toward higher cylinders. Request queue: 10, 22, 20, 2, 40, 6, 38. The total number of cylinders the head moves under FCFS is:",
    "options": [
      "376",
      "60",
      "146",
      "58"
    ],
    "answer": "C",
    "explanation": "Service order: 20 → 10 → 22 → 20 → 2 → 40 → 6 → 38. Total distance = 146 cylinders."
  },
  {
    "id": "E5-Q1",
    "exam": 5,
    "no": 1,
    "chapter": "1",
    "level": "Recall",
    "question": "What is the fundamental difference between the Client-Server and Peer-to-Peer (P2P) models?",
    "options": [
      "In Client-Server all nodes are equal peers.",
      "Client-Server does not use a computer network.",
      "P2P always needs a central server to coordinate all requests.",
      "Client-Server has a central server providing services to clients; in P2P every node can both request and provide services."
    ],
    "answer": "D",
    "explanation": "Client-Server is centralized (easy to manage, but the server is a bottleneck); P2P is distributed, with no fixed central node."
  },
  {
    "id": "E5-Q2",
    "exam": 5,
    "no": 2,
    "chapter": "1",
    "level": "Recall",
    "question": "Which characteristic describes a batch operating system?",
    "options": [
      "Similar jobs are grouped and run one after another with no interaction from the user during execution",
      "Users interact with the system continuously through terminals",
      "Every job must finish within a hard deadline",
      "Many computers cooperate over a network"
    ],
    "answer": "A",
    "explanation": "Batch systems run grouped jobs without user interaction and aim at high CPU utilization rather than response time."
  },
  {
    "id": "E5-Q3",
    "exam": 5,
    "no": 3,
    "chapter": "1",
    "level": "Recall",
    "question": "What are the two main views of an operating system?",
    "options": [
      "The compiler view and the linker view",
      "The user view (convenience and ease of use) and the system view (resource allocator and control program)",
      "The kernel view and the shell view only",
      "The hardware view and the BIOS view"
    ],
    "answer": "B",
    "explanation": "For users the OS should be convenient; from the system side it allocates resources and controls programs to prevent errors and misuse."
  },
  {
    "id": "E5-Q4",
    "exam": 5,
    "no": 4,
    "chapter": "1",
    "level": "Comprehension",
    "question": "How does Asymmetric Multiprocessing work?",
    "options": [
      "There is exactly one CPU and several memories.",
      "All CPUs are peers and run kernel tasks.",
      "Each processor is assigned a specific task; a master processor controls the system and assigns work to the slave processors.",
      "CPUs never share memory."
    ],
    "answer": "C",
    "explanation": "Unlike SMP (all CPUs are equal), AMP has a master–slave relationship between processors."
  },
  {
    "id": "E5-Q5",
    "exam": 5,
    "no": 5,
    "chapter": "1",
    "level": "Application",
    "question": "A system has a cache with hit ratio h = 92%, cache access time 2 ns and RAM access time 90 ns. On a cache miss, the CPU checks the cache first and then accesses RAM. The effective access time (EAT) is:",
    "options": [
      "9.04 ns",
      "9.2 ns",
      "84.8 ns",
      "92 ns"
    ],
    "answer": "B",
    "explanation": "EAT = h·tc + (1−h)(tc + tRAM) = 0.92×2 + 0.08×(2+90) = 1.84 + 7.36 = 9.2 ns."
  },
  {
    "id": "E5-Q6",
    "exam": 5,
    "no": 6,
    "chapter": "2",
    "level": "Recall",
    "question": "What does the protection and security service of an OS provide?",
    "options": [
      "Control over access to resources by users and processes, and defense against invalid access attempts from outside",
      "Faster CPU scheduling",
      "Automatic backup of every file",
      "Translation of C code into machine code"
    ],
    "answer": "A",
    "explanation": "Protection controls access to resources inside the system; security defends the system against outside threats."
  },
  {
    "id": "E5-Q7",
    "exam": 5,
    "no": 7,
    "chapter": "2",
    "level": "Comprehension",
    "question": "To which functional group do the system calls open() , read() , write() , close() and lseek() belong?",
    "options": [
      "Device Management",
      "File Management",
      "Communication & Networking",
      "Process Control"
    ],
    "answer": "B",
    "explanation": "open , read , write and close directly create, read, write and close files in the file system."
  },
  {
    "id": "E5-Q8",
    "exam": 5,
    "no": 8,
    "chapter": "2",
    "level": "Comprehension",
    "question": "Which stage of software building combines object files ( .o / .obj ) and libraries into a single executable file?",
    "options": [
      "Interpreter",
      "Linker",
      "Compiler",
      "Loader"
    ],
    "answer": "B",
    "explanation": "The linker collects and links the intermediate machine-code files (.o) and static/dynamic libraries to produce the executable (.elf / .exe)."
  },
  {
    "id": "E5-Q9",
    "exam": 5,
    "no": 9,
    "chapter": "2",
    "level": "Comprehension",
    "question": "A program compiled for Linux usually does not run directly on Windows mainly because:",
    "options": [
      "Windows has no virtual RAM",
      "Linux does not use the C language",
      "The two OSes have different executable formats and system-call sets (different ABIs)",
      "The two machines always have different CPU architectures"
    ],
    "answer": "C",
    "explanation": "Same x86-64 CPU, but ELF vs PE and different system-call tables."
  },
  {
    "id": "E5-Q10",
    "exam": 5,
    "no": 10,
    "chapter": "2",
    "level": "Comprehension",
    "question": "Modern macOS and Windows are usually classified under which structure?",
    "options": [
      "Hybrid, combining monolithic and microkernel traits",
      "Two-tier layered system",
      "Monolithic without modules",
      "Pure microkernel"
    ],
    "answer": "A",
    "explanation": "macOS uses XNU (Mach + BSD); Windows NT is also a hybrid design."
  },
  {
    "id": "E5-Q11",
    "exam": 5,
    "no": 11,
    "chapter": "3",
    "level": "Recall",
    "question": "Where is memory allocated by malloc() located?",
    "options": [
      "Text",
      "In the PCB",
      "Heap",
      "Stack"
    ],
    "answer": "C",
    "explanation": "The heap is the dynamic-allocation region and grows toward higher addresses."
  },
  {
    "id": "E5-Q12",
    "exam": 5,
    "no": 12,
    "chapter": "3",
    "level": "Recall",
    "question": "Where is an initialized global variable (e.g. int count = 5; outside every function) stored?",
    "options": [
      "Stack",
      "Text section",
      "Heap",
      "Data section"
    ],
    "answer": "D",
    "explanation": "Text holds the code; Data holds global/static variables."
  },
  {
    "id": "E5-Q13",
    "exam": 5,
    "no": 13,
    "chapter": "3",
    "level": "Recall",
    "question": "What do the Linux ps command / pstree tree let you observe?",
    "options": [
      "The list of processes and the parent–child relationships among them",
      "The system calls that are waiting",
      "The disk's sector map",
      "The contents of the page table"
    ],
    "answer": "A",
    "explanation": "Every process (except PID 1) has a parent process."
  },
  {
    "id": "E5-Q14",
    "exam": 5,
    "no": 14,
    "chapter": "3",
    "level": "Recall",
    "question": "On a system with a single CPU, how many processes can be in the Running state at any one time?",
    "options": [
      "Exactly as many as there are Ready processes",
      "At most 1",
      "Always 2 (kernel and user)",
      "Unlimited"
    ],
    "answer": "B",
    "explanation": "The other processes must be Ready, Waiting, New or Terminated."
  },
  {
    "id": "E5-Q15",
    "exam": 5,
    "no": 15,
    "chapter": "3",
    "level": "Application",
    "question": "How many times does the following C code print the string OS (assume every fork() succeeds)?",
    "code": "pid_t p = fork();\nif (p > 0)\n    fork();\nfork();\nprintf(\"OS\\n\");",
    "options": [
      "6 times",
      "8 times",
      "5 times",
      "3 times"
    ],
    "answer": "A",
    "explanation": "After the first fork() there are a parent and a child. Only the parent forks again → 3 processes. All 3 call the last fork() → 6."
  },
  {
    "id": "E5-Q16",
    "exam": 5,
    "no": 16,
    "chapter": "4",
    "level": "Recall",
    "question": "Which multithreading model allows true parallelism on multicore machines but costs one kernel thread for each user thread?",
    "options": [
      "Many-to-One",
      "One-to-One",
      "Many-to-Many",
      "None of them"
    ],
    "answer": "B",
    "explanation": "Linux and Windows use One-to-One."
  },
  {
    "id": "E5-Q17",
    "exam": 5,
    "no": 17,
    "chapter": "4",
    "level": "Comprehension",
    "question": "In POSIX Pthreads programming on Linux, which function is called to wait for a thread to finish and reclaim its resources?",
    "options": [
      "pthread_join()",
      "pthread_create()",
      "pthread_exit()",
      "pthread_yield()"
    ],
    "answer": "A",
    "explanation": "pthread_join() blocks the caller until the specified thread terminates, similar to wait() for processes."
  },
  {
    "id": "E5-Q18",
    "exam": 5,
    "no": 18,
    "chapter": "4",
    "level": "Comprehension",
    "question": "Apple's Grand Central Dispatch (GCD) is an example of which technique?",
    "options": [
      "Implicit threading: the programmer submits tasks and the library manages the threads",
      "The many-to-one model",
      "Virtual memory",
      "Disk scheduling"
    ],
    "answer": "A",
    "explanation": "Similar to OpenMP, Intel TBB and Java executors."
  },
  {
    "id": "E5-Q19",
    "exam": 5,
    "no": 19,
    "chapter": "4",
    "level": "Comprehension",
    "question": "A global variable sum is incremented ( sum++ ) by two threads without synchronization. What can happen?",
    "options": [
      "Each thread has its own copy of sum so they do not affect each other",
      "The program always fails to compile",
      "A wrong result due to a race condition, because sum++ is a non-atomic read–add–write",
      "The operating system automatically locks global variables"
    ],
    "answer": "C",
    "explanation": "Threads share the Data segment, so a mutex or atomic operation is needed."
  },
  {
    "id": "E5-Q20",
    "exam": 5,
    "no": 20,
    "chapter": "4",
    "level": "Application",
    "question": "An application has 5% sequential computation; the rest is perfectly parallelizable. According to Amdahl's law, the maximum speedup on 16 cores is about:",
    "options": [
      "16x",
      "15.2x",
      "20x",
      "9.14x"
    ],
    "answer": "D",
    "explanation": "Speedup = 1 / (S + (1−S)/N) = 1 / (0.05 + 0.95/16) = 1 / 0.1094 ≈ 9.14x."
  },
  {
    "id": "E5-Q21",
    "exam": 5,
    "no": 21,
    "chapter": "5",
    "level": "Comprehension",
    "question": "In the exponential-average formula τn+1 = α tn + (1 - α) τn, if α = 0.5, what does the prediction mean?",
    "options": [
      "It ignores the most recent CPU burst completely",
      "It ignores past history completely",
      "A balanced weight: 50% on the most recent CPU burst (tn) and 50% on past history (τn)",
      "The prediction is always 0"
    ],
    "answer": "C",
    "explanation": "With alpha = 0.5 the formula gives equal weight (50%-50%) to the most recent actual burst tn and the historical estimate taun."
  },
  {
    "id": "E5-Q22",
    "exam": 5,
    "no": 22,
    "chapter": "5",
    "level": "Comprehension",
    "question": "For an interactive system, which criterion matters most?",
    "options": [
      "Page-table size",
      "Response time",
      "CPU utilization",
      "Throughput"
    ],
    "answer": "B",
    "explanation": "Users perceive the delay between typing and seeing a response."
  },
  {
    "id": "E5-Q23",
    "exam": 5,
    "no": 23,
    "chapter": "5",
    "level": "Comprehension",
    "question": "What does the dispatcher do?",
    "options": [
      "Chooses the victim page to replace",
      "Performs the context switch, switches to user mode and jumps to the right location in the program to resume it",
      "Creates a child process",
      "Reads a block from disk into the cache"
    ],
    "answer": "B",
    "explanation": "The scheduler selects the process; the dispatcher hands the CPU to it."
  },
  {
    "id": "E5-Q24",
    "exam": 5,
    "no": 24,
    "chapter": "5",
    "level": "Comprehension",
    "question": "When does priority inversion occur?",
    "options": [
      "A high-priority process must wait for a resource held by a low-priority process (which is itself preempted by a medium-priority process)",
      "A low-priority process never gets to run",
      "The scheduler reverses the order of the Ready queue",
      "Two processes have the same priority"
    ],
    "answer": "A",
    "explanation": "Solution: priority inheritance (temporarily raise the priority of the lock-holding process)."
  },
  {
    "id": "E5-Q25",
    "exam": 5,
    "no": 25,
    "chapter": "5",
    "level": "Advanced application",
    "question": "Given the processes in the table below, using Round Robin with time quantum q = 5 ms, the average waiting time (AWT) is:",
    "table": {
      "head": [
        "Process",
        "Arrival (ms)",
        "Burst (ms)"
      ],
      "rows": [
        [
          "P1",
          "0",
          "12"
        ],
        [
          "P2",
          "2",
          "4"
        ],
        [
          "P3",
          "3",
          "6"
        ]
      ]
    },
    "options": [
      "5.67 ms",
      "7.67 ms",
      "8 ms",
      "4.33 ms"
    ],
    "answer": "C",
    "explanation": "Gantt: P1(0–5) → P2(5–9) → P3(9–14) → P1(14–19) → P3(19–20) → P1(20–22). Waiting = Finish − Arrival − Burst → P1: 10, P2: 3, P3: 11. Average = 8 ms. (Convention: a newly arrived process enters the queue before the process whose quantum just expired.)"
  },
  {
    "id": "E5-Q26",
    "exam": 5,
    "no": 26,
    "chapter": "6",
    "level": "Comprehension",
    "question": "In the Dining Philosophers problem, deadlock occurs when:",
    "options": [
      "All five philosophers pick up their left chopstick at the same time and wait for the right one",
      "One philosopher eats too long",
      "There are more chopsticks than philosophers",
      "Only one philosopher is hungry"
    ],
    "answer": "A",
    "explanation": "Remedies: allow at most 4 to sit, or pick up both chopsticks at once, or let odd philosophers take left first and even ones right first."
  },
  {
    "id": "E5-Q27",
    "exam": 5,
    "no": 27,
    "chapter": "6",
    "level": "Comprehension",
    "question": "What is a semaphore initialized to 0 typically used for?",
    "options": [
      "Nothing: it always blocks forever",
      "Counting free page frames",
      "Protecting a critical section like a mutex",
      "Enforcing an execution order: process A waits until process B signals"
    ],
    "answer": "D",
    "explanation": "Example: S1 must run before S2 → put wait(sync) before S2 and end S1 with signal(sync)."
  },
  {
    "id": "E5-Q28",
    "exam": 5,
    "no": 28,
    "chapter": "6",
    "level": "Advanced application",
    "question": "Why can Peterson's solution fail on modern hardware, and what does a memory barrier do?",
    "options": [
      "Because the variable turn cannot be placed in shared memory",
      "Because Peterson works only for 3 or more processes",
      "Because modern CPUs support no read or write instructions at all",
      "Processors/compilers may reorder loads and stores so other processors see flag and turn in the wrong order; a memory barrier forces the ordering"
    ],
    "answer": "D",
    "explanation": "Instruction reordering is harmless for a single thread but breaks Peterson (e.g. turn is read before flag is written). A memory barrier forces memory writes to become visible to all CPUs in order."
  },
  {
    "id": "E5-Q29",
    "exam": 5,
    "no": 29,
    "chapter": "7",
    "level": "Comprehension",
    "question": "How do most popular OSes (Linux, Windows) handle deadlock?",
    "options": [
      "They always run the Banker's algorithm",
      "They detect it and automatically reboot the machine",
      "They ignore the problem (the ostrich algorithm) and leave it to programmers to avoid",
      "They forbid any process from holding more than one resource"
    ],
    "answer": "C",
    "explanation": "The general cost of prevention is too high compared with how rarely deadlock occurs."
  },
  {
    "id": "E5-Q30",
    "exam": 5,
    "no": 30,
    "chapter": "7",
    "level": "Comprehension",
    "question": "What is the difference between deadlock and starvation?",
    "options": [
      "Deadlock occurs only on single-core machines",
      "Deadlock: processes wait for each other forever; starvation: a process waits a very long time although the system keeps making progress",
      "The two concepts are exactly the same",
      "Starvation occurs only when there is a wait cycle"
    ],
    "answer": "B",
    "explanation": "Aging solves starvation, not deadlock."
  },
  {
    "id": "E5-Q31",
    "exam": 5,
    "no": 31,
    "chapter": "8",
    "level": "Comprehension",
    "question": "Free holes in address order: 250 KB, 800 KB, 180 KB, 640 KB, 330 KB. A process needs 300 KB. With Worst-Fit, the chosen hole is:",
    "options": [
      "800 KB",
      "330 KB",
      "250 KB",
      "180 KB"
    ],
    "answer": "A",
    "explanation": "Worst-Fit picks the largest hole. Holes large enough: 800 KB, 640 KB, 330 KB → choose 800 KB, leaving 500 KB."
  },
  {
    "id": "E5-Q32",
    "exam": 5,
    "no": 32,
    "chapter": "8",
    "level": "Comprehension",
    "question": "The logical address space is 36 bits and the page size is 16 KB. The number of bits for the page number (p) and the maximum number of pages of a process are:",
    "options": [
      "p = 22 bits, 22 pages",
      "p = 21 bits, 2^21 pages",
      "p = 14 bits, 2^14 pages",
      "p = 22 bits, 2^22 pages"
    ],
    "answer": "D",
    "explanation": "Page size = 16 KB = 2^14 bytes → offset d = 14 bits. Page number p = 36 − 14 = 22 bits, so there are at most 2^22 pages."
  },
  {
    "id": "E5-Q33",
    "exam": 5,
    "no": 33,
    "chapter": "8",
    "level": "Comprehension",
    "question": "Does paging eliminate internal fragmentation?",
    "options": [
      "Yes, but only when a TLB is used",
      "No, because a process's last page frame is usually not fully used",
      "No, and paging also causes large external fragmentation",
      "Yes, paging eliminates every kind of fragmentation"
    ],
    "answer": "B",
    "explanation": "Paging eliminates external fragmentation; internal fragmentation averages half a page per process."
  },
  {
    "id": "E5-Q34",
    "exam": 5,
    "no": 34,
    "chapter": "8",
    "level": "Comprehension",
    "question": "What problem does hierarchical (multi-level) paging solve?",
    "options": [
      "The TLB is too small",
      "Race conditions between threads",
      "A single-level page table is too large to be stored contiguously in memory",
      "External fragmentation of the disk"
    ],
    "answer": "C",
    "explanation": "The page table is split into pieces and only the needed pieces are kept."
  },
  {
    "id": "E5-Q35",
    "exam": 5,
    "no": 35,
    "chapter": "8",
    "level": "Application",
    "question": "A 250 MB process is swapped out to disk and then swapped back in. The disk transfer rate is 100 MB/s and the latency per transfer is 12 ms. The total swap time (swap out + swap in) is:",
    "options": [
      "5000 ms",
      "5024 ms",
      "5012 ms",
      "2512 ms"
    ],
    "answer": "B",
    "explanation": "One transfer = 250/100 s = 2500 ms + latency 12 ms = 2512 ms. Swap out + swap in = 2 × 2512 = 5024 ms."
  },
  {
    "id": "E5-Q36",
    "exam": 5,
    "no": 36,
    "chapter": "9",
    "level": "Comprehension",
    "question": "What notable advantage does the Slab Allocator in the Linux kernel offer for kernel memory allocation?",
    "options": [
      "It automatically encrypts the hard disk",
      "It speeds up the network link",
      "It completely replaces the FIFO algorithm",
      "It eliminates internal fragmentation by using pre-initialized caches of objects"
    ],
    "answer": "D",
    "explanation": "The Slab Allocator pre-creates caches of frequently used kernel objects (such as PCBs and inodes). When the kernel needs one, it takes a ready object without causing internal fragmentation."
  },
  {
    "id": "E5-Q37",
    "exam": 5,
    "no": 37,
    "chapter": "9",
    "level": "Comprehension",
    "question": "Why can the Optimal (OPT) page-replacement algorithm NOT be implemented in practice?",
    "options": [
      "It needs to know the entire future page-reference string to choose the page that will not be used for the longest time.",
      "It works only on systems with exactly 1 page frame.",
      "It requires virtual memory larger than 4 GB.",
      "It causes Belady's anomaly on every reference string."
    ],
    "answer": "A",
    "explanation": "OPT gives the fewest page faults and is used as a benchmark, but it needs knowledge of the future, so it is only theoretical."
  },
  {
    "id": "E5-Q38",
    "exam": 5,
    "no": 38,
    "chapter": "9",
    "level": "Comprehension",
    "question": "How can the LRU algorithm be implemented?",
    "options": [
      "Just scan the page frames randomly.",
      "With a time counter stored in each page-table entry, or a stack of page numbers where the page just used is moved to the top.",
      "Choose the page with the smallest page number.",
      "LRU cannot be implemented on any hardware."
    ],
    "answer": "B",
    "explanation": "LRU must track the order of recent use; both counters and stacks need hardware support and an update on every memory access."
  },
  {
    "id": "E5-Q39",
    "exam": 5,
    "no": 39,
    "chapter": "9",
    "level": "Application",
    "question": "Memory access time is 120 ns and the average page-fault service time is 12 ms. One out of every 4000 accesses causes a page fault. The effective access time (EAT) is approximately:",
    "options": [
      "0.12 µs",
      "0.312 µs",
      "31.2 µs",
      "3.12 µs"
    ],
    "answer": "D",
    "explanation": "p = 1/4000. EAT = (1−p)×120 + p×12×106 ns = 119.97 + 3000 ≈ 3120 ns ≈ 3.12 µs. Even a rare page fault slows the system down significantly."
  },
  {
    "id": "E5-Q40",
    "exam": 5,
    "no": 40,
    "chapter": "9",
    "level": "Advanced application",
    "question": "Page reference string: 6, 1, 6, 2, 3, 1, 4, 6, 2, 5, 1, 6. Memory has 3 page frames, initially empty. The number of page faults with LRU is (counting the initial loads):",
    "options": [
      "7",
      "10",
      "12",
      "11"
    ],
    "answer": "D",
    "explanation": "Simulating LRU with 3 frames gives 11 page faults. (For comparison: FIFO = 10, OPT = 7.)"
  },
  {
    "id": "E5-Q41",
    "exam": 5,
    "no": 41,
    "chapter": "10A",
    "level": "Recall",
    "question": "What is the biggest limitation of the Single-Level Directory structure?",
    "options": [
      "Only files smaller than 1 KB are supported.",
      "New files cannot be created.",
      "Files cannot be deleted.",
      "All files live in one directory, so names must be unique and it is hard to organize when there are many files or users."
    ],
    "answer": "D",
    "explanation": "A single level is simple but suffers name collisions between users and cannot group files; two-level and tree structures solve this."
  },
  {
    "id": "E5-Q42",
    "exam": 5,
    "no": 42,
    "chapter": "10A",
    "level": "Recall",
    "question": "What principle does Sequential Access follow?",
    "options": [
      "Only writing is allowed, no reading.",
      "The whole file is always read into RAM first.",
      "Jump directly to any block using its block number.",
      "Read/write records one after another from the beginning; the position pointer advances automatically after each operation."
    ],
    "answer": "D",
    "explanation": "Tape model: read next / write next; to go back you must reset or rewind."
  },
  {
    "id": "E5-Q43",
    "exam": 5,
    "no": 43,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "A file has the permission string -rwx--x--x . The equivalent octal chmod command is:",
    "options": [
      "chmod 117",
      "chmod 751",
      "chmod 711",
      "chmod 721"
    ],
    "answer": "C",
    "explanation": "Split into 3 groups: rwx = 7, --x = 1, --x = 1 (r=4, w=2, x=1) → 711."
  },
  {
    "id": "E5-Q44",
    "exam": 5,
    "no": 44,
    "chapter": "10A",
    "level": "Recall",
    "question": "Which file types does UNIX distinguish besides regular files?",
    "options": [
      "Only executables",
      "Only files bigger than 1 MB",
      "Only text and binary files",
      "Directories and special (device) files, among others"
    ],
    "answer": "D",
    "explanation": "In UNIX even devices appear as files (character and block special files)."
  },
  {
    "id": "E5-Q45",
    "exam": 5,
    "no": 45,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "What information does a File Control Block (FCB, an i-node in UNIX) hold?",
    "options": [
      "File metadata: owner, access permissions, size, times and the locations of data blocks on disk.",
      "The entire text contents of the file.",
      "The source code of the operating system.",
      "A list of every process that has ever opened the file."
    ],
    "answer": "A",
    "explanation": "The FCB/i-node stores metadata and pointers to data blocks; the file name is stored in the directory entry, not in the i-node."
  },
  {
    "id": "E5-Q46",
    "exam": 5,
    "no": 46,
    "chapter": "10B",
    "level": "Comprehension",
    "question": "Free blocks are managed with a bit vector (bitmap): one bit per disk block. For a disk with 80,000 blocks, the memory needed to store the bit vector is:",
    "options": [
      "10 KB",
      "5 KB",
      "80 KB",
      "12 KB"
    ],
    "answer": "A",
    "explanation": "Needs 80,000 bits = 80,000/8 = 10,000 bytes ≈ 10 KB."
  },
  {
    "id": "E5-Q47",
    "exam": 5,
    "no": 47,
    "chapter": "10B",
    "level": "Comprehension",
    "question": "What does the counting technique for free-space management store?",
    "options": [
      "A linked list of every free block",
      "A FAT table for every block",
      "The address of the first free block and the number of contiguous free blocks that follow",
      "One bit per block"
    ],
    "answer": "C",
    "explanation": "Efficient when free blocks usually come in contiguous runs."
  },
  {
    "id": "E5-Q48",
    "exam": 5,
    "no": 48,
    "chapter": "10B",
    "level": "Comprehension",
    "question": "In UNIX, where is a file's name stored?",
    "options": [
      "In the file's i-node",
      "In the first data block of the file",
      "In the directory entry; the i-node does not contain the file name",
      "In the superblock"
    ],
    "answer": "C",
    "explanation": "This is why one i-node can have several names (hard links)."
  },
  {
    "id": "E5-Q49",
    "exam": 5,
    "no": 49,
    "chapter": "10B",
    "level": "Application",
    "question": "An i-node has 12 direct pointers, 1 single indirect pointer. Block size = 4 KB, each pointer is 8 bytes. The maximum file size is approximately:",
    "options": [
      "4.047 MB",
      "2.047 MB",
      "4.094 MB",
      "1.047 MB"
    ],
    "answer": "B",
    "explanation": "Pointers per block = 4096/8 = 512. Direct: 12×4 KB = 48 KB. Single indirect: 512^1 × 4 KB = 2 MB. Total ≈ 2.047 MB."
  },
  {
    "id": "E5-Q50",
    "exam": 5,
    "no": 50,
    "chapter": "10B",
    "level": "Advanced application",
    "question": "A disk has cylinders 0–199. The head is at cylinder 70, moving toward higher cylinders. Request queue: 45, 120, 9, 180, 60, 150, 30. The total number of cylinders the head moves under C-SCAN (the return sweep from 199 to 0 is counted in the total) is:",
    "options": [
      "712",
      "232",
      "388",
      "319"
    ],
    "answer": "C",
    "explanation": "Service order: 70 → 120 → 150 → 180 → 199 → 0 → 9 → 30 → 45 → 60. Total distance = 388 cylinders."
  },
  {
    "id": "E6-Q1",
    "exam": 6,
    "no": 1,
    "chapter": "1",
    "level": "Comprehension",
    "question": "What is the role of a device driver?",
    "options": [
      "It translates logical addresses to physical addresses",
      "It compiles user programs",
      "It schedules CPU time among processes",
      "It is the kernel software that knows how to control one specific device controller and gives the OS a uniform interface to it"
    ],
    "answer": "D",
    "explanation": "Each device controller has a driver that hides device-specific details from the rest of the kernel."
  },
  {
    "id": "E6-Q2",
    "exam": 6,
    "no": 2,
    "chapter": "1",
    "level": "Recall",
    "question": "What is the most important requirement of a Hard Real-Time OS?",
    "options": [
      "Maximizing overall system throughput at any cost.",
      "A beautiful and smooth graphical user interface (GUI).",
      "Guaranteeing that every critical task completes correctly within a strict deadline.",
      "Hard-disk capacity above 1 TB."
    ],
    "answer": "C",
    "explanation": "Hard real-time: missing a deadline counts as system failure, so predictable timing matters more than throughput or the interface."
  },
  {
    "id": "E6-Q3",
    "exam": 6,
    "no": 3,
    "chapter": "1",
    "level": "Comprehension",
    "question": "How do Clustered Systems differ from Symmetric Multiprocessing (SMP) systems?",
    "options": [
      "A cluster cannot operate if one node fails.",
      "SMP uses distributed memory while a cluster uses centralized memory.",
      "Clustered Systems are used only for mobile devices.",
      "A cluster connects several independent computers (nodes) over a LAN/SAN that work together, while SMP has several CPUs sharing a bus and RAM in one machine."
    ],
    "answer": "D",
    "explanation": "Cluster = many independent machines, each with its own RAM, connected by a network and fault-tolerant (if one node fails, another takes over). SMP = several CPUs in one machine sharing RAM and bus."
  },
  {
    "id": "E6-Q4",
    "exam": 6,
    "no": 4,
    "chapter": "1",
    "level": "Comprehension",
    "question": "What is a Storage Area Network (SAN) mainly used for?",
    "options": [
      "Connecting several servers to shared storage devices over a dedicated high-speed network.",
      "Completely replacing RAM.",
      "Encrypting data in registers.",
      "Increasing the CPU clock speed."
    ],
    "answer": "A",
    "explanation": "A SAN provides block-level storage to many servers over a private network and is commonly used in clusters and data centers."
  },
  {
    "id": "E6-Q5",
    "exam": 6,
    "no": 5,
    "chapter": "1",
    "level": "Application",
    "question": "A system has a cache with hit ratio h = 85%, cache access time 2 ns and RAM access time 70 ns. On a cache miss, the CPU checks the cache first and then accesses RAM. The effective access time (EAT) is:",
    "options": [
      "12.5 ns",
      "72 ns",
      "61.5 ns",
      "12.2 ns"
    ],
    "answer": "A",
    "explanation": "EAT = h·tc + (1−h)(tc + tRAM) = 0.85×2 + 0.15×(2+70) = 1.7 + 10.8 = 12.5 ns."
  },
  {
    "id": "E6-Q6",
    "exam": 6,
    "no": 6,
    "chapter": "2",
    "level": "Comprehension",
    "question": "What is a core dump (crash dump) used for?",
    "options": [
      "Freeing unused page frames",
      "Capturing a process's memory image when it crashes so the failure can be analyzed with a debugger",
      "Encrypting the program's memory",
      "Speeding up process start-up"
    ],
    "answer": "B",
    "explanation": "OS debugging relies on logs and core dumps to find the cause of failures."
  },
  {
    "id": "E6-Q7",
    "exam": 6,
    "no": 7,
    "chapter": "2",
    "level": "Recall",
    "question": "Which OS service records how much of each resource each user has used?",
    "options": [
      "Communications",
      "Program execution",
      "Error detection",
      "Accounting"
    ],
    "answer": "D",
    "explanation": "Used for billing or usage statistics."
  },
  {
    "id": "E6-Q8",
    "exam": 6,
    "no": 8,
    "chapter": "2",
    "level": "Comprehension",
    "question": "When turning C source code into a running program, what is the main job of the Loader?",
    "options": [
      "Translate C source into an object file (.o).",
      "Link .o files and static libraries into a single executable.",
      "Check the syntax of C statements.",
      "Read the executable from disk, allocate RAM, load the code/data segments and set the PC to begin execution."
    ],
    "answer": "D",
    "explanation": "The compiler produces .o files, the linker builds the executable, and the loader puts it into memory and starts it."
  },
  {
    "id": "E6-Q9",
    "exam": 6,
    "no": 9,
    "chapter": "2",
    "level": "Comprehension",
    "question": "A user wants to automatically run a sequence of commands over and over. The most suitable facility the OS provides is:",
    "options": [
      "Call privileged instructions directly",
      "Reinstall the kernel",
      "Modify the interrupt vector table",
      "Write a shell script (a text file of commands) and have the shell execute it"
    ],
    "answer": "D",
    "explanation": "A command-line interface supports automation via scripts; a GUI is harder to automate."
  },
  {
    "id": "E6-Q10",
    "exam": 6,
    "no": 10,
    "chapter": "2",
    "level": "Comprehension",
    "question": "What does a Virtual Machine running on a hypervisor allow?",
    "options": [
      "Removing the need for physical RAM.",
      "Running several guest operating systems at the same time on one physical machine, each with its own virtualized resources.",
      "Making every application run in Kernel Mode.",
      "Running only a single operating system per machine."
    ],
    "answer": "B",
    "explanation": "The hypervisor virtualizes CPU, memory and devices so each VM believes it owns a machine; this lets several OSes share one real machine."
  },
  {
    "id": "E6-Q11",
    "exam": 6,
    "no": 11,
    "chapter": "3",
    "level": "Recall",
    "question": "What does fork() return when it fails (for example, out of memory)?",
    "options": [
      "Any positive number",
      "The parent's PID",
      "0 in the child process",
      "A negative number (−1) and no child process is created"
    ],
    "answer": "D",
    "explanation": "On success: the parent receives the child's PID (> 0) and the child receives 0."
  },
  {
    "id": "E6-Q12",
    "exam": 6,
    "no": 12,
    "chapter": "3",
    "level": "Comprehension",
    "question": "When the OS performs a Context Switch from process P1 to P2, where is P1's state saved?",
    "options": [
      "In a temporary file on the hard disk.",
      "In the interrupt vector table (IVT).",
      "In P1's Process Control Block (PCB).",
      "In the register holding P2's page-table pointer."
    ],
    "answer": "C",
    "explanation": "A context switch saves the old process's PC, registers and memory-management information in its PCB, then loads the state from the new process's PCB."
  },
  {
    "id": "E6-Q13",
    "exam": 6,
    "no": 13,
    "chapter": "3",
    "level": "Comprehension",
    "question": "Which of the following does not cause a context switch?",
    "options": [
      "A process performs an addition on its own registers",
      "The running process's time quantum expires",
      "A higher-priority process has just entered the Ready queue (preemptive scheduling)",
      "The running process waits to read from disk"
    ],
    "answer": "A",
    "explanation": "Ordinary arithmetic does not require OS intervention."
  },
  {
    "id": "E6-Q14",
    "exam": 6,
    "no": 14,
    "chapter": "3",
    "level": "Comprehension",
    "question": "In the Producer–Consumer problem using shared memory with a bounded buffer, when the buffer is full the producer must:",
    "options": [
      "Terminate the consumer process",
      "Wait until the consumer removes at least one item",
      "Overwrite the oldest item",
      "Automatically enlarge the buffer without limit"
    ],
    "answer": "B",
    "explanation": "Similarly, the consumer must wait when the buffer is empty."
  },
  {
    "id": "E6-Q15",
    "exam": 6,
    "no": 15,
    "chapter": "3",
    "level": "Recall",
    "question": "What does the getppid() function return?",
    "options": [
      "The PID of the calling process itself",
      "The PID of init/systemd, always 1",
      "The PID of the child just created",
      "The PID of the parent of the calling process"
    ],
    "answer": "D",
    "explanation": "getpid() returns the caller's own PID, getppid() returns its parent's PID. If the parent has exited, the orphan is adopted by init/systemd, so getppid() returns the adopter's PID."
  },
  {
    "id": "E6-Q16",
    "exam": 6,
    "no": 16,
    "chapter": "4",
    "level": "Comprehension",
    "question": "In the Many-to-Many threading model, which statement is TRUE?",
    "options": [
      "It does not support parallel execution on multicore CPUs.",
      "It is the easiest to implement and needs no kernel support.",
      "It maps m user threads onto n kernel threads (m ≥ n), optimizing resources and not blocking everything when one thread makes a blocking system call.",
      "Each user thread is mapped to exactly one kernel thread."
    ],
    "answer": "C",
    "explanation": "Many-to-Many multiplexes many user threads onto several kernel threads, so it can run in parallel without blocking the whole process; the cost is a more complex implementation."
  },
  {
    "id": "E6-Q17",
    "exam": 6,
    "no": 17,
    "chapter": "4",
    "level": "Recall",
    "question": "Which arguments does pthread_create() take?",
    "options": [
      "A process ID and a signal number",
      "A semaphore and a timeout",
      "A file descriptor and a buffer",
      "A thread identifier, thread attributes, the start routine, and an argument for that routine"
    ],
    "answer": "D",
    "explanation": "Signature: pthread_create(&tid, &attr, start_routine, arg)."
  },
  {
    "id": "E6-Q18",
    "exam": 6,
    "no": 18,
    "chapter": "4",
    "level": "Recall",
    "question": "What is the purpose of pthread_mutex_lock() ?",
    "options": [
      "To wait for a condition variable to be destroyed",
      "To create a new thread",
      "To acquire a mutex so that only one thread at a time executes the protected critical section",
      "To terminate a thread"
    ],
    "answer": "C",
    "explanation": "A thread that calls lock on an already held mutex blocks until the holder calls unlock."
  },
  {
    "id": "E6-Q19",
    "exam": 6,
    "no": 19,
    "chapter": "4",
    "level": "Comprehension",
    "question": "In a multithreaded process, where is a synchronous signal such as a divide-by-zero error normally delivered?",
    "options": [
      "To the thread that caused the event (the thread executing the faulting instruction).",
      "It is ignored entirely.",
      "Always to the first thread that was created.",
      "Always to all threads of every other process."
    ],
    "answer": "A",
    "explanation": "A synchronous signal results from one thread's own action, so it is delivered to that same thread; asynchronous signals may be sent to the process."
  },
  {
    "id": "E6-Q20",
    "exam": 6,
    "no": 20,
    "chapter": "4",
    "level": "Application",
    "question": "An application has 25% sequential computation; the rest is perfectly parallelizable. According to Amdahl's law, the maximum speedup on 6 cores is about:",
    "options": [
      "4.5x",
      "6x",
      "2.67x",
      "4x"
    ],
    "answer": "C",
    "explanation": "Speedup = 1 / (S + (1−S)/N) = 1 / (0.25 + 0.75/6) = 1 / 0.375 ≈ 2.67x."
  },
  {
    "id": "E6-Q21",
    "exam": 6,
    "no": 21,
    "chapter": "5",
    "level": "Recall",
    "question": "Which data structure does the Linux Completely Fair Scheduler (CFS) use to manage processes by virtual runtime (vruntime)?",
    "options": [
      "Two-dimensional array",
      "FIFO queue (First-In First-Out)",
      "Red-Black Tree",
      "Hash table"
    ],
    "answer": "C",
    "explanation": "CFS keeps runnable processes in a red-black tree keyed by vruntime; the process with the smallest vruntime (leftmost node) runs next."
  },
  {
    "id": "E6-Q22",
    "exam": 6,
    "no": 22,
    "chapter": "5",
    "level": "Comprehension",
    "question": "How does response time differ from turnaround time?",
    "options": [
      "They are the same",
      "Response time is from submission to the first response; turnaround time is from submission to completion",
      "Response time counts only I/O time",
      "Turnaround time is measured only for interactive systems"
    ],
    "answer": "B",
    "explanation": "Interactive systems care about response time; batch systems about turnaround time."
  },
  {
    "id": "E6-Q23",
    "exam": 6,
    "no": 23,
    "chapter": "5",
    "level": "Comprehension",
    "question": "In real-time scheduling, on what principle does the Rate-Monotonic (RMS) algorithm assign priorities to periodic tasks?",
    "options": [
      "The shorter the task's period (the higher its frequency), the higher its priority.",
      "The task with the farthest deadline goes first.",
      "Priorities are assigned randomly.",
      "The task with the longest execution time gets the highest priority."
    ],
    "answer": "A",
    "explanation": "RMS uses static priorities inversely proportional to the period; assigning by nearest deadline is EDF."
  },
  {
    "id": "E6-Q24",
    "exam": 6,
    "no": 24,
    "chapter": "5",
    "level": "Application",
    "question": "Using exponential averaging with α = 0.5 and initial prediction τ0 = 16 ms, the actual CPU bursts are 12, 6, 8 ms in order. The predicted value τ3 is:",
    "options": [
      "8 ms",
      "8.67 ms",
      "9 ms",
      "10 ms"
    ],
    "answer": "C",
    "explanation": "τn+1 = α·tn + (1−α)·τn. τ1 = 0.5×12 + 0.5×16 = 14; τ2 = 0.5×6 + 0.5×14 = 10; τ3 = 0.5×8 + 0.5×10 = 9. The answer is 9 ms."
  },
  {
    "id": "E6-Q25",
    "exam": 6,
    "no": 25,
    "chapter": "5",
    "level": "Advanced application",
    "question": "Given the processes in the table below, using SRTF (preemptive SJF), the average waiting time (AWT) is:",
    "table": {
      "head": [
        "Process",
        "Arrival (ms)",
        "Burst (ms)"
      ],
      "rows": [
        [
          "P1",
          "0",
          "5"
        ],
        [
          "P2",
          "1",
          "7"
        ],
        [
          "P3",
          "3",
          "2"
        ],
        [
          "P4",
          "4",
          "4"
        ]
      ]
    },
    "options": [
      "3.75 ms",
      "6.25 ms",
      "7 ms",
      "5.75 ms"
    ],
    "answer": "A",
    "explanation": "Gantt: P1(0–5) → P3(5–7) → P4(7–11) → P2(11–18). Waiting = Finish − Arrival − Burst → P1: 0, P2: 10, P3: 2, P4: 3. Average = 3.75 ms."
  },
  {
    "id": "E6-Q26",
    "exam": 6,
    "no": 26,
    "chapter": "6",
    "level": "Comprehension",
    "question": "What does the Bounded Waiting condition of the Critical Section problem guarantee?",
    "options": [
      "Exactly one process may be in the critical section at a time.",
      "A process outside the critical section must not prevent other processes from entering it.",
      "There is a bound on the number of times other processes may enter the critical section after a process has made a request, preventing starvation.",
      "The system automatically raises the CPU clock."
    ],
    "answer": "C",
    "explanation": "Mutual Exclusion means only one process is in the critical section at a time, and Progress means a process outside the critical section must not block others from entering; Bounded Waiting is what ensures no process waits indefinitely (no starvation)."
  },
  {
    "id": "E6-Q27",
    "exam": 6,
    "no": 27,
    "chapter": "6",
    "level": "Comprehension",
    "question": "How does a Monitor differ from a Semaphore in process synchronization?",
    "options": [
      "A Monitor is used only in distributed systems.",
      "A semaphore is a programming-language construct and a monitor is hardware.",
      "A Monitor is 100 times slower than a semaphore.",
      "A Monitor is an abstract data type (ADT) supported by the programming language that guarantees only one process runs inside it at a time, reducing programming errors compared with semaphores."
    ],
    "answer": "D",
    "explanation": "A monitor enforces mutual exclusion by itself; with semaphores the programmer must place wait/signal correctly, which is error-prone."
  },
  {
    "id": "E6-Q28",
    "exam": 6,
    "no": 28,
    "chapter": "6",
    "level": "Comprehension",
    "question": "How does a mutex lock differ from a counting semaphore?",
    "options": [
      "A mutex has only two states (locked/unlocked) and is used for mutual exclusion; a counting semaphore can count multiple units of a resource",
      "A mutex can be used only between processes on different machines",
      "A mutex is always faster because it need not be atomic",
      "A counting semaphore cannot cause deadlock"
    ],
    "answer": "A",
    "explanation": "A binary semaphore is equivalent to a mutex."
  },
  {
    "id": "E6-Q29",
    "exam": 6,
    "no": 29,
    "chapter": "7",
    "level": "Comprehension",
    "question": "How is deadlock detected when each resource type has a single instance?",
    "options": [
      "By checking whether the CPU is idle",
      "By counting free page frames",
      "By running the Banker's algorithm before every request",
      "By searching for a cycle in a wait-for graph"
    ],
    "answer": "D",
    "explanation": "A wait-for graph is the resource-allocation graph with resource nodes removed; a cycle means deadlock."
  },
  {
    "id": "E6-Q30",
    "exam": 6,
    "no": 30,
    "chapter": "7",
    "level": "Advanced application",
    "question": "Consider the Banker's algorithm with Available = (2, 3, 0) and the state in the table. Which of the following is a safe sequence?",
    "table": {
      "head": [
        "Process",
        "Allocation (A B C)",
        "Max (A B C)"
      ],
      "rows": [
        [
          "P0",
          "0 1 0",
          "7 5 3"
        ],
        [
          "P1",
          "3 0 2",
          "3 2 2"
        ],
        [
          "P2",
          "3 0 2",
          "9 0 2"
        ],
        [
          "P3",
          "2 1 1",
          "4 2 2"
        ]
      ]
    },
    "options": [
      "⟨P3, P2, P1, P0⟩",
      "⟨P1, P3, P0, P2⟩",
      "⟨P2, P0, P3, P1⟩",
      "⟨P0, P1, P2, P3⟩"
    ],
    "answer": "B",
    "explanation": "Need = Max − Allocation: P0(7 4 3); P1(0 2 0); P2(6 0 0); P3(2 1 1). Running the Safety algorithm: P1: Need (0,2,0) ≤ Work → Work = (5,3,2); P3: Need (2,1,1) ≤ Work → Work = (7,4,3); P0: Need (7,4,3) ≤ Work → Work = (7,5,3); P2: Need (6,0,0) ≤ Work → Work = (10,5,5). Safe sequence: ⟨P1, P3, P0, P2⟩. Every other sequence has a step where Need > Work."
  },
  {
    "id": "E6-Q31",
    "exam": 6,
    "no": 31,
    "chapter": "8",
    "level": "Application",
    "question": "Physical memory is 16 GB, the page (frame) size is 4 KB, and each entry of an Inverted Page Table is 8 bytes. The size of the inverted page table is:",
    "options": [
      "128 MB",
      "16 MB",
      "32 MB",
      "64 MB"
    ],
    "answer": "C",
    "explanation": "An IPT has one entry per physical frame: 16 GB / 4 KB = 4194304 = 2^22 frames. Size = 4194304 × 8 B = 32 MB (independent of the logical address-space size)."
  },
  {
    "id": "E6-Q32",
    "exam": 6,
    "no": 32,
    "chapter": "8",
    "level": "Comprehension",
    "question": "What is a notable feature of the Inverted Page Table architecture?",
    "options": [
      "It consumes a huge amount of RAM as the number of processes grows.",
      "There is exactly one page table for the whole system, with as many entries as physical frames in RAM, searched by the pair ⟨pid, page⟩.",
      "It cannot be applied to 64-bit systems.",
      "It creates a separate page table for each process."
    ],
    "answer": "B",
    "explanation": "An Inverted Page Table saves page-table memory but lookup is slower (a hash table is usually used)."
  },
  {
    "id": "E6-Q33",
    "exam": 6,
    "no": 33,
    "chapter": "8",
    "level": "Comprehension",
    "question": "For two different processes to share memory pages (Shared Pages) such as the libc library, which technical condition is mandatory?",
    "options": [
      "The shared page must be writable by all processes.",
      "The code in the shared page must be reentrant (read-only) and mapped to the same address in the page tables.",
      "The two processes must have the same PID.",
      "The Microkernel architecture must be used."
    ],
    "answer": "B",
    "explanation": "Non-self-modifying (reentrant) code lets many processes use a single copy without affecting each other."
  },
  {
    "id": "E6-Q34",
    "exam": 6,
    "no": 34,
    "chapter": "8",
    "level": "Comprehension",
    "question": "What does the ASID (Address-Space Identifier) in a TLB help with?",
    "options": [
      "It encrypts the TLB contents",
      "It increases the page size",
      "It distinguishes the TLB entries of different processes, so the whole TLB need not be flushed on a context switch",
      "It counts page faults"
    ],
    "answer": "C",
    "explanation": "Without an ASID the TLB must be flushed every time the process changes."
  },
  {
    "id": "E6-Q35",
    "exam": 6,
    "no": 35,
    "chapter": "8",
    "level": "Comprehension",
    "question": "What is the benefit of dynamic loading?",
    "options": [
      "It removes the need for a linker",
      "A routine is loaded into memory only when it is called, so unused routines never occupy memory",
      "Programs run without an address translation",
      "The whole program is loaded before it runs"
    ],
    "answer": "B",
    "explanation": "Dynamic loading saves memory when large parts of the code are rarely used."
  },
  {
    "id": "E6-Q36",
    "exam": 6,
    "no": 36,
    "chapter": "8",
    "level": "Application",
    "question": "The TLB lookup time is 25 ns, memory access time is 90 ns and the TLB hit ratio is 75%. A single-level page table is stored in RAM. The EAT is:",
    "options": [
      "112.5 ns",
      "137.5 ns",
      "115 ns",
      "205 ns"
    ],
    "answer": "B",
    "explanation": "EAT = α(tTLB+tRAM) + (1−α)(tTLB+2tRAM) = 0.75×115 + 0.25×205 = 137.5 ns."
  },
  {
    "id": "E6-Q37",
    "exam": 6,
    "no": 37,
    "chapter": "9",
    "level": "Comprehension",
    "question": "Which extra bit in the page table does the Second-Chance (Clock) page- replacement algorithm use?",
    "options": [
      "Reference bit (access bit)",
      "Sign bit",
      "Parity bit",
      "Dirty bit (modify bit)"
    ],
    "answer": "A",
    "explanation": "A page whose reference bit = 1 gets a second chance (the bit is cleared to 0 and the page skipped); a page with bit = 0 is chosen as the victim."
  },
  {
    "id": "E6-Q38",
    "exam": 6,
    "no": 38,
    "chapter": "9",
    "level": "Comprehension",
    "question": "How does Page Buffering support page replacement to reduce I/O waiting time?",
    "options": [
      "It doubles the CPU clock.",
      "It keeps a pool of free frames so the new page can be loaded immediately before the old victim page is written to disk.",
      "It automatically compresses RAM.",
      "It erases all data on the hard disk."
    ],
    "answer": "B",
    "explanation": "The process does not have to wait for the victim page to be written to disk before it continues; the write is done later."
  },
  {
    "id": "E6-Q39",
    "exam": 6,
    "no": 39,
    "chapter": "9",
    "level": "Comprehension",
    "question": "In a NUMA (Non-Uniform Memory Access) architecture, how should the OS preferably allocate RAM frames to a process?",
    "options": [
      "At random.",
      "From the farthest node (remote memory).",
      "Only from CPU 0's RAM.",
      "From the local memory node closest to the CPU running that process, to reduce access latency."
    ],
    "answer": "D",
    "explanation": "In NUMA, local memory is faster than memory on other nodes, so the OS tries to place data near the CPU that runs the process."
  },
  {
    "id": "E6-Q40",
    "exam": 6,
    "no": 40,
    "chapter": "9",
    "level": "Application",
    "question": "A buddy system manages a 1024 KB region (initially one single block). A request asks for 130 KB. The size of the block allocated and the internal fragmentation are:",
    "options": [
      "512 KB, internal fragmentation 382 KB",
      "256 KB, internal fragmentation 126 KB",
      "130 KB, internal fragmentation 0 KB",
      "128 KB, internal fragmentation 0 KB"
    ],
    "answer": "B",
    "explanation": "The buddy system rounds up to a power of 2: 130 KB → 256 KB. Internal fragmentation = 256 − 130 = 126 KB. The 1024 KB block is halved 2 times (1024 → 256)."
  },
  {
    "id": "E6-Q41",
    "exam": 6,
    "no": 41,
    "chapter": "10A",
    "level": "Recall",
    "question": "In UNIX, the abbreviated access-control scheme divides permissions among which three classes of users?",
    "options": [
      "Owner, Group, Others",
      "System, Application, Kernel",
      "Read, Write, Execute",
      "Admin, User, Guest"
    ],
    "answer": "A",
    "explanation": "Each class has 3 rwx bits, for 9 permission bits in total (e.g. rwxr-xr--)."
  },
  {
    "id": "E6-Q42",
    "exam": 6,
    "no": 42,
    "chapter": "10A",
    "level": "Recall",
    "question": "What is a file-name extension (such as .c, .exe, .pdf) usually used for?",
    "options": [
      "Determining the maximum size of the file.",
      "Hinting the file type so the OS and applications know which program is suitable to open or process it.",
      "Specifying when the file is deleted.",
      "Identifying the owner of the file."
    ],
    "answer": "B",
    "explanation": "An extension is only a naming convention for recognizing types; some OSes (UNIX) do not require it and use magic numbers inside the file."
  },
  {
    "id": "E6-Q43",
    "exam": 6,
    "no": 43,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "How does memory-mapping a file with the mmap() system call work?",
    "options": [
      "It maps a block of the file on disk directly into the process's virtual address space, so the file can be read/written like an array in RAM.",
      "It copies the entire file to a temporary SSD.",
      "It encrypts the file with AES.",
      "It converts the file's contents into C source code."
    ],
    "answer": "A",
    "explanation": "Accessing the mapped region causes page faults that load file data; no read()/write() call is needed for each operation."
  },
  {
    "id": "E6-Q44",
    "exam": 6,
    "no": 44,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "In what model does NFS (Network File System) let a client access files on a server over the network?",
    "options": [
      "It sends RPC (Remote Procedure Call) requests so the server performs the read/write operations and returns results to the client.",
      "It runs the application directly on the server.",
      "It uses Bluetooth to transfer the file.",
      "It copies the entire file to the client before opening."
    ],
    "answer": "A",
    "explanation": "NFS is built on RPC: file operations are executed remotely on the server."
  },
  {
    "id": "E6-Q45",
    "exam": 6,
    "no": 45,
    "chapter": "10A",
    "level": "Comprehension",
    "question": "After the command chmod 644 report.sh , the file's permission string is:",
    "options": [
      "-rwxr--r--",
      "-rw-r--r--",
      "-r--r--rw-",
      "-rw-rw-r--"
    ],
    "answer": "B",
    "explanation": "6 = rw-, 4 = r--, 4 = r-- → -rw-r--r--."
  },
  {
    "id": "E6-Q46",
    "exam": 6,
    "no": 46,
    "chapter": "10B",
    "level": "Recall",
    "question": "What is the seek time of a magnetic disk?",
    "options": [
      "The time to move the read/write arm to the cylinder holding the data",
      "The time to spin up the disk motor",
      "The time to wait for the disk to rotate to the right sector",
      "The time to transfer the data into RAM"
    ],
    "answer": "A",
    "explanation": "This is the component that disk-scheduling algorithms try to reduce."
  },
  {
    "id": "E6-Q47",
    "exam": 6,
    "no": 47,
    "chapter": "10B",
    "level": "Comprehension",
    "question": "Free blocks are managed with a bit vector (bitmap): one bit per disk block. For a disk with 320,000 blocks, the memory needed to store the bit vector is:",
    "options": [
      "40 KB",
      "320 KB",
      "20 KB",
      "42 KB"
    ],
    "answer": "A",
    "explanation": "Needs 320,000 bits = 320,000/8 = 40,000 bytes ≈ 40 KB."
  },
  {
    "id": "E6-Q48",
    "exam": 6,
    "no": 48,
    "chapter": "10B",
    "level": "Comprehension",
    "question": "What benefit does a Unified Buffer Cache provide in a modern OS?",
    "options": [
      "It increases screen resolution.",
      "It automatically encrypts the root directory.",
      "It unifies caching for both ordinary file I/O and memory-mapped I/O, avoiding two duplicate copies of the data in RAM.",
      "It automatically backs up data to a second disk."
    ],
    "answer": "C",
    "explanation": "Without a unified buffer cache, mmap data and read/write data would exist as two copies in RAM and would have to be kept in sync."
  },
  {
    "id": "E6-Q49",
    "exam": 6,
    "no": 49,
    "chapter": "10B",
    "level": "Application",
    "question": "The disk spins at 7200 RPM, average seek time is 8 ms and the transfer time of one block is 0.4 ms. The average time to access one block is:",
    "options": [
      "16.73 ms",
      "12.17 ms",
      "8.4 ms",
      "12.57 ms"
    ],
    "answer": "D",
    "explanation": "Access = seek + rotational latency + transfer = 8 + (60 000/7200)/2 + 0.4 = 8 + 4.17 + 0.4 = 12.57 ms."
  },
  {
    "id": "E6-Q50",
    "exam": 6,
    "no": 50,
    "chapter": "10B",
    "level": "Advanced application",
    "question": "A disk has cylinders 0–199. The head is at cylinder 53, moving toward higher cylinders. Request queue: 98, 183, 37, 122, 14, 124, 65, 67. The total number of cylinders the head moves under C-SCAN (the return sweep from 199 to 0 is counted in the total) is:",
    "options": [
      "331",
      "640",
      "382",
      "236"
    ],
    "answer": "C",
    "explanation": "Service order: 53 → 65 → 67 → 98 → 122 → 124 → 183 → 199 → 0 → 14 → 37. Total distance = 382 cylinders."
  }
]

export default osMock261
