const technicalQuestions = {
    "oops-concepts": [
      {
        question: "What are the four pillars of OOPS?",
        answer: "The four pillars are Encapsulation, Abstraction, Inheritance, and Polymorphism. These concepts ensure modular, reusable, and maintainable code.",
        company: ["TCS", "Wipro", "Microsoft"]
      },
      {
        question: "Explain the difference between class and object.",
        answer: "A class is a blueprint for creating objects. An object is an instance of a class with actual values assigned to attributes.",
        company: ["Deloitte", "Capgemini"]
      },
      {
        question: "What is Encapsulation? Give an example.",
        answer: "Encapsulation is wrapping data and methods into a single unit (class). For example, making variables private and accessing them via getters/setters.",
        company: ["Infosys", "Accenture"]
      },
      {
        question: "Differentiate between Abstraction and Encapsulation.",
        answer: "Abstraction hides implementation details and shows only functionality. Encapsulation binds data and methods together and restricts direct access.",
        company: ["Mindtree", "Cognizant"]
      },
      {
        question: "What is Polymorphism in OOP?",
        answer: "Polymorphism allows methods to take many forms. Types: Compile-time (method overloading) and Runtime (method overriding).",
        company: ["Microsoft", "TCS"]
      },
      {
        question: "What is Inheritance? Explain with types.",
        answer: "Inheritance allows one class to acquire properties of another. Types: Single, Multiple (via interfaces), Multilevel, Hierarchical, Hybrid.",
        company: ["Wipro", "HCL"]
      },
      {
        question: "What is method overloading?",
        answer: "Defining multiple methods with the same name but different parameter lists within the same class.",
        company: ["TCS", "Capgemini"]
      },
      {
        question: "What is method overriding?",
        answer: "When a subclass provides a specific implementation of a method already defined in its parent class.",
        company: ["Infosys", "Deloitte"]
      },
      {
        question: "Explain constructor overloading.",
        answer: "Constructor overloading means defining multiple constructors in a class with different parameter lists.",
        company: ["Accenture", "Cognizant"]
      },
      {
        question: "What is a virtual function?",
        answer: "A virtual function in C++ allows method overriding, enabling runtime polymorphism.",
        company: ["TCS", "Microsoft"]
      },
      {
        question: "What is pure virtual function and abstract class?",
        answer: "A pure virtual function is declared with =0. A class with at least one pure virtual function becomes abstract and cannot be instantiated.",
        company: ["Deloitte", "Wipro"]
      },
      {
        question: "Differentiate between interface and abstract class.",
        answer: "An interface contains only abstract methods (in Java before 8), while abstract class can have both abstract and concrete methods.",
        company: ["Infosys", "Capgemini"]
      },
      {
        question: "What is multiple inheritance?",
        answer: "When a class inherits from more than one base class. In Java, achieved using interfaces to avoid ambiguity.",
        company: ["Mindtree", "Microsoft"]
      },
      {
        question: "What is the diamond problem in inheritance?",
        answer: "When a class inherits from two classes that have a common base, leading to ambiguity in inheritance. Solved using virtual inheritance in C++.",
        company: ["Wipro", "TCS"]
      },
      {
        question: "What are access specifiers?",
        answer: "Keywords that define the scope of members: public, private, protected.",
        company: ["Accenture", "Infosys"]
      },
      {
        question: "What is dynamic binding?",
        answer: "When the method to be called is resolved at runtime using virtual functions.",
        company: ["Deloitte", "Microsoft"]
      },
      {
        question: "Difference between compile-time and runtime polymorphism.",
        answer: "Compile-time → Method overloading. Runtime → Method overriding.",
        company: ["TCS", "Capgemini"]
      },
      {
        question: "What is object slicing?",
        answer: "When an object of a derived class is assigned to a base class object, derived properties are sliced off.",
        company: ["Microsoft", "Infosys"]
      },
      {
        question: "What is operator overloading?",
        answer: "Defining new behavior for existing operators in C++. Example: + can be overloaded to add two objects.",
        company: ["HCL", "Capgemini"]
      },
      {
        question: "Can we override a static method in Java?",
        answer: "No, static methods belong to class not objects. They can be hidden but not overridden.",
        company: ["Wipro", "Infosys"]
      },
      {
        question: "What is a copy constructor?",
        answer: "A constructor which creates a new object as a copy of an existing object.",
        company: ["TCS", "Deloitte"]
      },
      {
        question: "Explain deep copy vs shallow copy.",
        answer: "Shallow copy copies references only. Deep copy duplicates the actual objects too.",
        company: ["Accenture", "Microsoft"]
      },
      {
        question: "What is final keyword in Java?",
        answer: "Used to declare constants, prevent inheritance of a class, or prevent overriding a method.",
        company: ["Infosys", "Capgemini"]
      },
      {
        question: "What is super keyword?",
        answer: "Used in Java to refer to the immediate parent class object or constructor.",
        company: ["TCS", "Wipro"]
      },
      {
        question: "Can a constructor be private?",
        answer: "Yes, for Singleton design pattern or utility classes.",
        company: ["Microsoft", "Accenture"]
      },
      {
        question: "What is the difference between ‘this’ and ‘super’ keyword?",
        answer: "this refers to current class instance, super refers to parent class instance.",
        company: ["Deloitte", "TCS"]
      },
      {
        question: "What is multiple dispatch?",
        answer: "Decision of which method to invoke based on run-time types of multiple arguments.",
        company: ["Microsoft", "Amazon"]
      },
      {
        question: "What is composition in OOP?",
        answer: "A design technique where one class contains objects of another class to reuse functionality.",
        company: ["Infosys", "Cognizant"]
      },
      {
        question: "Difference between aggregation and composition.",
        answer: "Aggregation: weak association (object can exist independently). Composition: strong association (lifecycle bound).",
        company: ["TCS", "Wipro"]
      },
      {
        question: "What are design patterns in OOP?",
        answer: "Reusable solutions to common software design problems, e.g., Singleton, Factory, Observer.",
        company: ["Microsoft", "Deloitte"]
      },
      {
        question: "What is the use of instanceof operator in Java?",
        answer: "Checks if an object is an instance of a specific class or subclass.",
        company: ["Wipro", "Accenture"]
      },
      {
        question: "Can we create object of abstract class?",
        answer: "No, but we can use abstract class references pointing to subclass objects.",
        company: ["TCS", "Capgemini"]
      },
      {
        question: "What is method hiding?",
        answer: "When a subclass defines a static method with same signature as parent class static method.",
        company: ["Infosys", "Deloitte"]
      },
      {
        question: "Difference between early binding and late binding.",
        answer: "Early binding: resolved at compile-time (overloading). Late binding: resolved at runtime (overriding).",
        company: ["Cognizant", "Microsoft"]
      },
      {
        question: "What are sealed classes (in Java 17)?",
        answer: "Sealed classes restrict which classes can inherit from them, ensuring controlled inheritance.",
        company: ["Microsoft", "Infosys"]
      },
      {
        question: "What is multiple polymorphism?",
        answer: "A feature where a method can operate on multiple data types via overloading/overriding.",
        company: ["Capgemini", "TCS"]
      },
      {
        question: "What is data hiding?",
        answer: "Restricting access to internal state of an object by declaring variables private and exposing via getters/setters.",
        company: ["Deloitte", "Wipro"]
      },
      {
        question: "What is garbage collection in Java?",
        answer: "Automatic memory management process that reclaims unused objects to free memory.",
        company: ["Infosys", "Microsoft"]
      },
      {
        question: "Explain SOLID principles in OOP.",
        answer: "SOLID stands for Single Responsibility, Open-Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion principles.",
        company: ["Microsoft", "Amazon", "Deloitte"]
      }
    ],
    "dbms": [
        {
          question: "What is DBMS?",
          answer: "DBMS (Database Management System) is software that stores, retrieves, and manages data efficiently. It provides a systematic way to create, read, update, and delete data while maintaining security and consistency.",
          company: ["TCS", "Wipro", "Accenture"]
        },
        {
          question: "Difference between DBMS and RDBMS.",
          answer: "DBMS stores data as files and does not enforce relationships between tables. RDBMS uses relational models (tables with rows and columns) and supports constraints and relationships like primary/foreign keys.",
          company: ["Deloitte", "Capgemini"]
        },
        {
          question: "What is normalization? Why is it used?",
          answer: "Normalization is the process of organizing data to reduce redundancy and improve data integrity. Example: dividing a table into smaller related tables. Normal forms range from 1NF to 5NF.",
          company: ["Infosys", "TCS"]
        },
        {
          question: "What is denormalization?",
          answer: "Denormalization is the process of combining normalized tables to improve read performance by reducing joins, at the cost of redundancy.",
          company: ["Microsoft", "Wipro"]
        },
        {
          question: "Explain different normal forms.",
          answer: "1NF: Atomic values. 2NF: No partial dependency. 3NF: No transitive dependency. BCNF: Each determinant must be a candidate key.",
          company: ["Deloitte", "Accenture"]
        },
        {
          question: "What are keys in DBMS?",
          answer: "Keys are attributes that uniquely identify rows. Types: Primary key, Candidate key, Super key, Alternate key, Foreign key, Composite key.",
          company: ["TCS", "Capgemini"]
        },
        {
          question: "Difference between primary key and unique key.",
          answer: "Primary key uniquely identifies a record and cannot be null. Unique key also ensures uniqueness but allows one NULL value.",
          company: ["Infosys", "HCL"]
        },
        {
          question: "What is a foreign key?",
          answer: "A foreign key is a field in one table that refers to the primary key of another table, enforcing referential integrity.",
          company: ["Wipro", "Accenture"]
        },
        {
          question: "What is SQL? Different types of SQL commands?",
          answer: "SQL (Structured Query Language) is used to interact with databases. Types: DDL (CREATE, ALTER, DROP), DML (INSERT, UPDATE, DELETE), DCL (GRANT, REVOKE), TCL (COMMIT, ROLLBACK).",
          company: ["TCS", "Deloitte"]
        },
        {
          question: "What are indexes in DBMS?",
          answer: "Indexes improve query speed by allowing fast retrieval of rows. Types: clustered, non-clustered, composite, unique.",
          company: ["Capgemini", "Microsoft"]
        },
        {
          question: "What is the difference between clustered and non-clustered index?",
          answer: "Clustered index sorts and stores rows physically in order (one per table). Non-clustered index maintains separate structure pointing to table data (multiple allowed).",
          company: ["Infosys", "Accenture"]
        },
        {
          question: "What are transactions in DBMS?",
          answer: "A transaction is a unit of work performed in DBMS. It ensures consistency using ACID properties (Atomicity, Consistency, Isolation, Durability).",
          company: ["Wipro", "TCS"]
        },
        {
          question: "What is ACID property?",
          answer: "ACID: Atomicity (all-or-nothing), Consistency (valid state maintained), Isolation (transactions don’t interfere), Durability (changes persist).",
          company: ["Deloitte", "Microsoft"]
        },
        {
          question: "What is deadlock in DBMS?",
          answer: "Deadlock occurs when two or more transactions hold locks on resources and wait for each other indefinitely.",
          company: ["Capgemini", "TCS"]
        },
        {
          question: "How can deadlocks be prevented?",
          answer: "Methods: Timeout, Resource ordering, Wait-die and wound-wait schemes, Deadlock detection and resolution.",
          company: ["Wipro", "Accenture"]
        },
        {
          question: "What are joins in SQL? Types of joins?",
          answer: "Joins combine rows from two or more tables. Types: INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN, CROSS JOIN, SELF JOIN.",
          company: ["Infosys", "Cognizant"]
        },
        {
          question: "What is the difference between INNER JOIN and OUTER JOIN?",
          answer: "INNER JOIN returns only matching rows. OUTER JOIN returns matching + non-matching rows (NULL filled).",
          company: ["Microsoft", "TCS"]
        },
        {
          question: "What is a view in SQL?",
          answer: "A view is a virtual table based on SQL query result. It provides abstraction and security but does not store data physically.",
          company: ["Deloitte", "Accenture"]
        },
        {
          question: "Difference between DELETE, TRUNCATE, and DROP.",
          answer: "DELETE removes specific rows (can rollback). TRUNCATE removes all rows (no rollback, faster). DROP deletes table structure entirely.",
          company: ["Infosys", "TCS"]
        },
        {
          question: "What is the difference between HAVING and WHERE?",
          answer: "WHERE filters rows before grouping. HAVING filters groups after aggregation (like with COUNT, SUM).",
          company: ["Wipro", "Capgemini"]
        },
        {
          question: "What is a stored procedure?",
          answer: "A stored procedure is a precompiled set of SQL statements stored in the database, improving performance and reusability.",
          company: ["Deloitte", "Microsoft"]
        },
        {
          question: "What is a trigger in DBMS?",
          answer: "A trigger is a stored procedure that automatically executes in response to specific events (INSERT, UPDATE, DELETE).",
          company: ["Infosys", "Accenture"]
        },
        {
          question: "What is the difference between UNION and UNION ALL?",
          answer: "UNION removes duplicates. UNION ALL keeps all records including duplicates, making it faster.",
          company: ["Capgemini", "Wipro"]
        },
        {
          question: "What is the difference between OLTP and OLAP?",
          answer: "OLTP: transactional databases with frequent inserts/updates. OLAP: analytical databases for complex queries and reporting.",
          company: ["TCS", "Microsoft"]
        },
        {
          question: "What is data integrity?",
          answer: "Data integrity ensures accuracy and consistency using constraints like NOT NULL, UNIQUE, CHECK, PRIMARY KEY, FOREIGN KEY.",
          company: ["Deloitte", "Infosys"]
        },
        {
          question: "Explain candidate key, super key, and alternate key.",
          answer: "Super key: any set of attributes uniquely identifying a row. Candidate key: minimal super key. Alternate key: candidate keys not chosen as primary key.",
          company: ["TCS", "Capgemini"]
        },
        {
          question: "What is indexing strategy?",
          answer: "Choosing the right columns for indexing based on queries (WHERE, JOIN, ORDER BY). Too many indexes can slow writes.",
          company: ["Microsoft", "Accenture"]
        },
        {
          question: "What is sharding in databases?",
          answer: "Sharding is horizontal partitioning of data across multiple servers to improve scalability.",
          company: ["Amazon", "Microsoft"]
        },
        {
          question: "What is partitioning in DBMS?",
          answer: "Partitioning divides large tables into smaller parts for performance. Types: range, list, hash, composite.",
          company: ["TCS", "Wipro"]
        },
        {
          question: "What is NoSQL? How is it different from SQL?",
          answer: "NoSQL databases store unstructured/semi-structured data (JSON, key-value, documents) while SQL databases use structured relational tables.",
          company: ["Microsoft", "Cognizant"]
        },
        {
          question: "What are transactions isolation levels?",
          answer: "Read Uncommitted, Read Committed, Repeatable Read, Serializable. They control concurrency issues like dirty reads and phantom reads.",
          company: ["Deloitte", "TCS"]
        },
        {
          question: "What are database anomalies?",
          answer: "Problems caused by poor schema design: Insertion anomaly, Update anomaly, Deletion anomaly.",
          company: ["Infosys", "Accenture"]
        },
        {
          question: "What is cursor in SQL?",
          answer: "A cursor allows row-by-row processing of query results, often used in stored procedures.",
          company: ["Capgemini", "Microsoft"]
        },
        {
          question: "Difference between horizontal and vertical scaling.",
          answer: "Horizontal scaling: adding more servers. Vertical scaling: increasing resources (CPU, RAM) of existing server.",
          company: ["Amazon", "Microsoft"]
        },
        {
          question: "What is materialized view?",
          answer: "A materialized view stores the query result physically and can be refreshed periodically for faster performance.",
          company: ["Oracle", "Infosys"]
        },
        {
          question: "What is schema in DBMS?",
          answer: "Schema is the structure/blueprint of the database defining tables, relationships, and constraints.",
          company: ["TCS", "Capgemini"]
        },
        {
          question: "What is data warehousing?",
          answer: "A system used for reporting and analysis of large historical data, often integrating multiple sources.",
          company: ["Deloitte", "Microsoft"]
        },
        {
          question: "What is ER model?",
          answer: "Entity-Relationship model is a diagrammatic representation of entities and their relationships in a database.",
          company: ["Infosys", "TCS"]
        },
        {
          question: "What are surrogate keys?",
          answer: "Surrogate keys are artificial keys (like auto-increment IDs) used instead of natural keys to uniquely identify rows.",
          company: ["Wipro", "Capgemini"]
        },
        {
          question: "What is database indexing trade-off?",
          answer: "Indexes speed up reads but slow down writes (INSERT, UPDATE, DELETE). Choosing right indexes is critical.",
          company: ["Microsoft", "Amazon"]
        }
      ],
      "operating-system": [
        {
          question: "What is an Operating System?",
          answer: "An Operating System (OS) is system software that manages computer hardware, software resources, and provides services for programs. Examples: Windows, Linux, macOS.",
          company: ["TCS", "Infosys", "Wipro"]
        },
        {
          question: "What are the main functions of an Operating System?",
          answer: "Functions: Process management, Memory management, File system management, Device management, Security & I/O management.",
          company: ["Deloitte", "Accenture"]
        },
        {
          question: "What is a process?",
          answer: "A process is a program under execution with its own memory space, program counter, and resources.",
          company: ["Microsoft", "TCS"]
        },
        {
          question: "Difference between process and thread.",
          answer: "Process: independent execution unit with its own memory. Thread: lightweight unit of a process, sharing memory and resources with other threads.",
          company: ["Wipro", "Capgemini"]
        },
        {
          question: "What is a kernel?",
          answer: "The kernel is the core of an OS, managing hardware and system calls. Types: Monolithic kernel, Microkernel, Hybrid kernel.",
          company: ["Microsoft", "Linux-based companies"]
        },
        {
          question: "What are system calls?",
          answer: "System calls are APIs provided by OS that allow programs to request services like file operations, process creation, and I/O handling.",
          company: ["Deloitte", "TCS"]
        },
        {
          question: "What is the difference between multitasking, multiprocessing, and multithreading?",
          answer: "Multitasking: multiple tasks on a single CPU. Multiprocessing: multiple CPUs working simultaneously. Multithreading: multiple threads inside a process running concurrently.",
          company: ["Accenture", "Microsoft"]
        },
        {
          question: "What is context switching?",
          answer: "Context switching is the process of saving the state of a running process and loading the state of the next process. It allows multitasking.",
          company: ["Capgemini", "Infosys"]
        },
        {
          question: "What are different process scheduling algorithms?",
          answer: "FCFS, SJF, Priority scheduling, Round Robin, Multilevel Queue Scheduling.",
          company: ["TCS", "Wipro"]
        },
        {
          question: "What is starvation and aging in OS?",
          answer: "Starvation: when a process never gets CPU because of low priority. Aging: gradually increasing priority of waiting processes to prevent starvation.",
          company: ["Infosys", "Accenture"]
        },
        {
          question: "What is a deadlock?",
          answer: "Deadlock is a situation where processes are stuck waiting for resources held by each other indefinitely.",
          company: ["Deloitte", "Capgemini"]
        },
        {
          question: "What are necessary conditions for deadlock?",
          answer: "Mutual exclusion, Hold & wait, No preemption, Circular wait.",
          company: ["Wipro", "TCS"]
        },
        {
          question: "What are methods to handle deadlock?",
          answer: "Prevention (eliminate conditions), Avoidance (Banker’s algorithm), Detection & recovery, Ignore (OST strategy).",
          company: ["Microsoft", "Accenture"]
        },
        {
          question: "What is virtual memory?",
          answer: "Virtual memory is a memory management technique that provides an illusion of a large memory by using disk space. Implemented via paging and segmentation.",
          company: ["Infosys", "Deloitte"]
        },
        {
          question: "What is paging?",
          answer: "Paging divides process memory into fixed-size pages and maps them to physical frames. Eliminates external fragmentation.",
          company: ["Capgemini", "TCS"]
        },
        {
          question: "What is segmentation?",
          answer: "Segmentation divides memory into variable-size segments (code, data, stack). Useful for logical partitioning.",
          company: ["Wipro", "Accenture"]
        },
        {
          question: "Difference between paging and segmentation.",
          answer: "Paging: fixed-size blocks, eliminates external fragmentation. Segmentation: variable-size blocks, suffers from external fragmentation but supports logical divisions.",
          company: ["TCS", "Microsoft"]
        },
        {
          question: "What is thrashing in OS?",
          answer: "Thrashing occurs when the CPU spends more time swapping pages than executing processes, reducing performance drastically.",
          company: ["Infosys", "Wipro"]
        },
        {
          question: "What are page replacement algorithms?",
          answer: "FIFO, LRU (Least Recently Used), Optimal Page Replacement, LFU (Least Frequently Used).",
          company: ["Capgemini", "Deloitte"]
        },
        {
          question: "What is a semaphore?",
          answer: "Semaphore is a synchronization tool (integer variable) used to control access to resources in concurrent systems. Types: Binary, Counting.",
          company: ["Microsoft", "TCS"]
        },
        {
          question: "Difference between binary and counting semaphore.",
          answer: "Binary semaphore: only 0 and 1, like a lock. Counting semaphore: allows multiple resources to be managed.",
          company: ["Accenture", "Infosys"]
        },
        {
          question: "What is a critical section?",
          answer: "Critical section is a part of code that accesses shared resources and must not be executed by more than one process/thread at a time.",
          company: ["Capgemini", "Wipro"]
        },
        {
          question: "What is mutex?",
          answer: "Mutex (Mutual Exclusion) is a locking mechanism allowing only one process/thread to access a resource at a time.",
          company: ["Microsoft", "TCS"]
        },
        {
          question: "What is difference between semaphore and mutex?",
          answer: "Mutex is a lock owned by a thread; semaphore is a signaling mechanism that can allow multiple accesses.",
          company: ["Accenture", "Infosys"]
        },
        {
          question: "What are different types of scheduling?",
          answer: "Long-term (job scheduling), Medium-term (suspend/resume), Short-term (CPU scheduling).",
          company: ["TCS", "Deloitte"]
        },
        {
          question: "What is demand paging?",
          answer: "Pages are loaded into memory only when required, reducing memory usage.",
          company: ["Capgemini", "Microsoft"]
        },
        {
          question: "What is the difference between hard and soft real-time systems?",
          answer: "Hard real-time: deadlines must be met (aircraft systems). Soft real-time: deadlines can be occasionally missed (multimedia).",
          company: ["Infosys", "Accenture"]
        },
        {
          question: "What is the difference between internal and external fragmentation?",
          answer: "Internal: unused memory inside allocated block. External: total free memory exists but is fragmented into non-contiguous blocks.",
          company: ["Wipro", "TCS"]
        },
        {
          question: "What is a page fault?",
          answer: "Page fault occurs when a process accesses a page not present in main memory, requiring OS to fetch it from disk.",
          company: ["Microsoft", "Capgemini"]
        },
        {
          question: "What is spooling in OS?",
          answer: "Spooling (Simultaneous Peripheral Operations On-Line) is buffering data for slow I/O devices like printers.",
          company: ["Infosys", "Wipro"]
        },
        {
          question: "What is a shell in OS?",
          answer: "A shell is an interface that takes commands from the user and passes them to the kernel for execution.",
          company: ["Linux companies", "TCS"]
        },
        {
          question: "Difference between monolithic and microkernel architecture.",
          answer: "Monolithic: all services run in kernel space (fast but less secure). Microkernel: minimal kernel, services run in user space (modular, secure).",
          company: ["Microsoft", "Deloitte"]
        },
        {
          question: "What is IPC (Inter-Process Communication)?",
          answer: "IPC allows processes to communicate and share data. Methods: Shared memory, Message passing, Pipes, Sockets.",
          company: ["Accenture", "TCS"]
        },
        {
          question: "What is demand vs pre-paging?",
          answer: "Demand paging loads pages when needed, pre-paging loads multiple pages in advance to reduce future page faults.",
          company: ["Wipro", "Infosys"]
        },
        {
          question: "What is buddy system in memory management?",
          answer: "Buddy system allocates memory by splitting blocks into halves until a suitable size is found. Helps reduce fragmentation.",
          company: ["Capgemini", "TCS"]
        },
        {
          question: "What are system programs in OS?",
          answer: "System programs provide a user interface and environment for application programs. Examples: compilers, loaders, editors.",
          company: ["Infosys", "Accenture"]
        },
        {
          question: "What is the difference between real-time and time-sharing OS?",
          answer: "Real-time OS guarantees task execution within deadlines. Time-sharing OS allows multiple users to share system resources interactively.",
          company: ["Microsoft", "TCS"]
        },
        {
          question: "What is the difference between preemptive and non-preemptive scheduling?",
          answer: "Preemptive: process can be interrupted and moved to ready queue. Non-preemptive: once a process starts, it cannot be stopped until completion or waiting.",
          company: ["Wipro", "Deloitte"]
        },
        {
          question: "What is swapping?",
          answer: "Swapping is moving processes between main memory and disk to manage limited memory resources.",
          company: ["Accenture", "TCS"]
        }
      ],
      "computer-networks": [
        {
          question: "What is a Computer Network?",
          answer: "A computer network is a collection of interconnected devices that can share resources and communicate with each other using standard protocols. Example: Internet, LAN in offices.",
          company: ["TCS", "Infosys"]
        },
        {
          question: "What are the different types of networks?",
          answer: "LAN (Local Area Network), MAN (Metropolitan Area Network), WAN (Wide Area Network), PAN (Personal Area Network), WLAN (Wireless LAN).",
          company: ["Wipro", "Accenture"]
        },
        {
          question: "What is the difference between LAN, MAN, and WAN?",
          answer: "LAN covers a small area like offices and homes, MAN covers a city, WAN covers large areas like countries. LAN is high speed, WAN is slower but covers longer distances.",
          company: ["Capgemini", "Cognizant"]
        },
        {
          question: "What is DNS?",
          answer: "DNS (Domain Name System) translates human-readable domain names like google.com into IP addresses that computers use to identify each other on the network.",
          company: ["Microsoft", "Deloitte"]
        },
        {
          question: "What is an IP address?",
          answer: "An IP address is a unique numerical label assigned to each device on a network. Example: IPv4 (32-bit), IPv6 (128-bit).",
          company: ["TCS", "Accenture"]
        },
        {
          question: "What is the difference between IPv4 and IPv6?",
          answer: "IPv4 is 32-bit addressing scheme (~4.3 billion addresses). IPv6 is 128-bit, supports vastly more addresses, improved security, and efficient routing.",
          company: ["Infosys", "Wipro"]
        },
        {
          question: "What is TCP/IP model?",
          answer: "TCP/IP model is a communication protocol stack with 4 layers: Application, Transport, Internet, and Network Access. It is the foundation of internet communication.",
          company: ["Cognizant", "Microsoft"]
        },
        {
          question: "What is OSI model?",
          answer: "OSI (Open Systems Interconnection) model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.",
          company: ["Deloitte", "Capgemini"]
        },
        {
          question: "Difference between OSI and TCP/IP model?",
          answer: "OSI has 7 layers while TCP/IP has 4 layers. OSI is conceptual, TCP/IP is practical and used in real-world networks like the Internet.",
          company: ["Accenture", "TCS"]
        },
        {
          question: "What is a MAC address?",
          answer: "A MAC (Media Access Control) address is a hardware address burned into NIC (Network Interface Card), used to uniquely identify devices at the Data Link layer.",
          company: ["Infosys", "HCL"]
        },
        {
          question: "What is ARP?",
          answer: "ARP (Address Resolution Protocol) is used to map an IP address to a MAC address within a local network.",
          company: ["Wipro", "Microsoft"]
        },
        {
          question: "What is DHCP?",
          answer: "DHCP (Dynamic Host Configuration Protocol) automatically assigns IP addresses, subnet masks, and other configuration parameters to devices on a network.",
          company: ["Capgemini", "TCS"]
        },
        {
          question: "What is a Router?",
          answer: "A router is a networking device that forwards data packets between different networks based on IP addresses.",
          company: ["Deloitte", "Accenture"]
        },
        {
          question: "What is a Switch?",
          answer: "A switch is a networking device that connects devices within a LAN and forwards frames based on MAC addresses.",
          company: ["Wipro", "TCS"]
        },
        {
          question: "Difference between Switch and Hub?",
          answer: "Hub broadcasts data to all devices, whereas Switch sends data only to the intended device (based on MAC address). Switch is more efficient.",
          company: ["Infosys", "Accenture"]
        },
        {
          question: "What is Firewall?",
          answer: "A firewall is a security device that monitors and filters incoming and outgoing network traffic based on security rules.",
          company: ["Microsoft", "Deloitte"]
        },
        {
          question: "What is VPN?",
          answer: "VPN (Virtual Private Network) provides secure, encrypted communication over a public network like the internet.",
          company: ["Cognizant", "TCS"]
        },
        {
          question: "What is NAT?",
          answer: "NAT (Network Address Translation) allows multiple devices on a private network to share a single public IP address.",
          company: ["Infosys", "Capgemini"]
        },
        {
          question: "Difference between TCP and UDP?",
          answer: "TCP is connection-oriented, reliable, slower (used in HTTP, FTP). UDP is connectionless, faster, less reliable (used in video streaming, gaming).",
          company: ["Deloitte", "Microsoft"]
        },
        {
          question: "What is a Subnet?",
          answer: "Subnetting divides a large network into smaller sub-networks to improve efficiency and security.",
          company: ["TCS", "Accenture"]
        },
        {
          question: "What is the difference between public and private IP?",
          answer: "Public IP is used to identify a device on the internet, while private IP is used within local networks and cannot be accessed directly from outside.",
          company: ["Infosys", "HCL"]
        },
        {
          question: "What is Bandwidth?",
          answer: "Bandwidth is the maximum data transfer rate of a network or internet connection, measured in Mbps or Gbps.",
          company: ["Capgemini", "TCS"]
        },
        {
          question: "What is Latency?",
          answer: "Latency is the delay between sending a request and receiving a response in a network, measured in milliseconds.",
          company: ["Accenture", "Wipro"]
        },
        {
          question: "What is Packet Switching?",
          answer: "Packet switching breaks data into packets and routes them independently over a network. It is efficient and used in the Internet.",
          company: ["Microsoft", "Deloitte"]
        },
        {
          question: "Difference between Circuit Switching and Packet Switching?",
          answer: "Circuit Switching establishes a dedicated path (used in telephony), Packet Switching divides data into packets (used in Internet). Packet switching is more efficient.",
          company: ["TCS", "Wipro"]
        },
        {
          question: "What is HTTP and HTTPS?",
          answer: "HTTP is Hypertext Transfer Protocol, used for communication on the web. HTTPS is HTTP + SSL/TLS, providing encryption and security.",
          company: ["Microsoft", "Infosys"]
        },
        {
          question: "What is FTP?",
          answer: "FTP (File Transfer Protocol) is used for transferring files between a client and a server over a network.",
          company: ["Accenture", "Capgemini"]
        },
        {
          question: "What is SMTP?",
          answer: "SMTP (Simple Mail Transfer Protocol) is used for sending emails between mail servers.",
          company: ["TCS", "Wipro"]
        },
        {
          question: "What is IMAP and POP3?",
          answer: "IMAP stores emails on the server and syncs across devices. POP3 downloads emails to a device and usually deletes them from the server.",
          company: ["Infosys", "Accenture"]
        },
        {
          question: "What is SSL/TLS?",
          answer: "SSL/TLS are cryptographic protocols that provide secure communication over the internet by encrypting data.",
          company: ["Microsoft", "Deloitte"]
        },
        {
          question: "What is Proxy Server?",
          answer: "A proxy server acts as an intermediary between a client and server, used for anonymity, security, and caching.",
          company: ["TCS", "Wipro"]
        },
        {
          question: "What is Ping command used for?",
          answer: "Ping is a network utility that checks connectivity between devices by sending ICMP echo requests and measuring response time.",
          company: ["Cognizant", "HCL"]
        },
        {
          question: "What is Traceroute?",
          answer: "Traceroute is a network diagnostic tool that shows the path taken by packets from source to destination.",
          company: ["Accenture", "Infosys"]
        },
        {
          question: "What is Load Balancer?",
          answer: "Load balancer distributes network traffic across multiple servers to ensure no single server is overwhelmed.",
          company: ["Microsoft", "Deloitte"]
        },
        {
          question: "What is DoS and DDoS attack?",
          answer: "DoS (Denial of Service) attack floods a server with traffic, making it unavailable. DDoS (Distributed DoS) uses multiple devices to launch the attack.",
          company: ["Infosys", "Capgemini"]
        },
        {
          question: "What is the difference between unicast, broadcast, and multicast?",
          answer: "Unicast: one-to-one communication. Broadcast: one-to-all. Multicast: one-to-many specific group communication.",
          company: ["TCS", "Wipro"]
        },
        {
          question: "What is ICMP?",
          answer: "ICMP (Internet Control Message Protocol) is used for error messages and operational queries (like Ping).",
          company: ["Cognizant", "Accenture"]
        },
        {
          question: "What is QoS in networking?",
          answer: "QoS (Quality of Service) is a set of technologies to manage network traffic and ensure priority for critical applications like video calls.",
          company: ["Microsoft", "Deloitte"]
        },
        {
          question: "What is Socket in networking?",
          answer: "A socket is an endpoint of a two-way communication link between two programs on a network (IP address + Port number).",
          company: ["TCS", "Infosys"]
        }
      ],
      "programming-fundamentals": [
        {
          question: "What is the difference between a compiler and an interpreter?",
          answer: "A compiler translates the entire source code into machine code before execution (e.g., C, C++). An interpreter translates and executes code line-by-line (e.g., Python, JavaScript). Compiler is faster in execution, interpreter is slower but flexible.",
          company: ["TCS", "Wipro", "Infosys"]
        },
        {
          question: "What are the differences between procedural and object-oriented programming?",
          answer: "Procedural programming focuses on functions and procedures (C), while OOP focuses on objects, classes, encapsulation, and inheritance (Java, C++). OOP provides modularity and reusability.",
          company: ["Deloitte", "Accenture"]
        },
        {
          question: "What is the difference between == and === in programming?",
          answer: "In languages like JavaScript, '==' checks value equality with type conversion, while '===' checks both value and type equality. Example: 5 == '5' is true, but 5 === '5' is false.",
          company: ["Microsoft", "Cognizant"]
        },
        {
          question: "What is the difference between static and dynamic typing?",
          answer: "Static typing (Java, C++) requires variable types at compile-time. Dynamic typing (Python, JavaScript) determines types at runtime. Static typing reduces runtime errors, dynamic typing increases flexibility.",
          company: ["Infosys", "Capgemini"]
        },
        {
          question: "What is recursion?",
          answer: "Recursion is a programming technique where a function calls itself until a base condition is met. Example: factorial calculation. It simplifies problems but may use more memory.",
          company: ["Wipro", "TCS"]
        },
        {
          question: "What are data types?",
          answer: "Data types specify the kind of values variables can store: Primitive types (int, float, char, boolean) and Non-primitive (arrays, classes, objects).",
          company: ["Accenture", "Deloitte"]
        },
        {
          question: "What is the difference between stack and heap memory?",
          answer: "Stack is used for static memory allocation (method calls, local variables). Heap is used for dynamic memory allocation (objects, arrays). Stack is faster, heap provides flexibility.",
          company: ["TCS", "Microsoft"]
        },
        {
          question: "What is the difference between call by value and call by reference?",
          answer: "In call by value, a copy of the variable is passed (original not modified). In call by reference, the actual variable address is passed (changes affect original).",
          company: ["Infosys", "Capgemini"]
        },
        {
          question: "What is an algorithm?",
          answer: "An algorithm is a step-by-step finite process to solve a problem or perform a task. Example: Binary Search, Sorting.",
          company: ["Wipro", "Cognizant"]
        },
        {
          question: "What are control structures?",
          answer: "Control structures dictate the flow of program execution: Sequential, Conditional (if-else, switch), Iterative (loops: for, while, do-while).",
          company: ["TCS", "Accenture"]
        },
        {
          question: "What is the difference between for, while, and do-while loops?",
          answer: "For loop: initialization, condition, increment. While loop: checks condition before execution. Do-while loop: executes at least once before checking condition.",
          company: ["Deloitte", "Infosys"]
        },
        {
          question: "What is the difference between break and continue?",
          answer: "Break terminates the loop entirely. Continue skips the current iteration and continues with the next one.",
          company: ["Accenture", "Wipro"]
        },
        {
          question: "What is the difference between global and local variables?",
          answer: "Local variables are declared inside a function and accessible only there. Global variables are declared outside functions and accessible throughout the program.",
          company: ["TCS", "Cognizant"]
        },
        {
          question: "What is the difference between pass by value and pass by reference?",
          answer: "Pass by value sends a copy of the variable, changes don’t affect the original. Pass by reference sends the variable’s memory address, changes reflect globally.",
          company: ["Microsoft", "Infosys"]
        },
        {
          question: "What is the difference between compile-time error and runtime error?",
          answer: "Compile-time errors occur during compilation (syntax errors). Runtime errors occur while the program is running (null pointer, divide by zero).",
          company: ["Wipro", "Capgemini"]
        },
        {
          question: "What is exception handling?",
          answer: "Exception handling deals with unexpected runtime errors using try, catch, throw, finally. Example: handling divide by zero or file not found errors.",
          company: ["Deloitte", "TCS"]
        },
        {
          question: "What is the difference between linear and binary search?",
          answer: "Linear search checks each element one by one (O(n)). Binary search works on sorted arrays, dividing search space in half (O(log n)).",
          company: ["Accenture", "Infosys"]
        },
        {
          question: "What is time complexity?",
          answer: "Time complexity measures the efficiency of an algorithm as input size grows, using Big O notation (O(1), O(n), O(n^2)).",
          company: ["Microsoft", "TCS"]
        },
        {
          question: "What is space complexity?",
          answer: "Space complexity measures the total memory space required by an algorithm, including input, auxiliary space, and program instructions.",
          company: ["Capgemini", "Wipro"]
        },
        {
          question: "What is the difference between array and linked list?",
          answer: "Array stores elements in contiguous memory, supports random access, but fixed size. Linked list uses nodes connected via pointers, dynamic size but slower access.",
          company: ["Infosys", "Cognizant"]
        },
        {
          question: "What is the difference between static and dynamic memory allocation?",
          answer: "Static allocation happens at compile-time (stack), dynamic allocation happens at runtime (heap, malloc/new).",
          company: ["TCS", "Accenture"]
        },
        {
          question: "What is modular programming?",
          answer: "Modular programming breaks programs into small, reusable, independent modules/functions. It improves maintainability and debugging.",
          company: ["Wipro", "Microsoft"]
        },
        {
          question: "What is the difference between compiler, assembler, and interpreter?",
          answer: "Compiler converts source to machine code. Assembler converts assembly code to machine code. Interpreter executes code line by line.",
          company: ["Infosys", "Capgemini"]
        },
        {
          question: "What is a variable?",
          answer: "A variable is a named memory location used to store data values that can change during execution.",
          company: ["Accenture", "Deloitte"]
        },
        {
          question: "What is a constant?",
          answer: "A constant is a fixed value that cannot be altered during execution. Declared using const/ final keywords depending on language.",
          company: ["TCS", "Wipro"]
        },
        {
          question: "What is type casting?",
          answer: "Type casting converts a variable from one data type to another, explicit (int to float) or implicit (small type to large type).",
          company: ["Microsoft", "Infosys"]
        },
        {
          question: "What is the difference between shallow copy and deep copy?",
          answer: "Shallow copy copies object references (changes reflect). Deep copy copies actual values, creating independent objects.",
          company: ["Accenture", "Capgemini"]
        },
        {
          question: "What are operators in programming?",
          answer: "Operators are special symbols to perform operations: Arithmetic (+, -), Relational (>, <), Logical (&&, ||), Bitwise (&, |), Assignment (=, +=).",
          company: ["Deloitte", "TCS"]
        },
        {
          question: "What is the difference between pre-increment and post-increment?",
          answer: "Pre-increment (++i) increases the value before using it, post-increment (i++) uses the value first then increments.",
          company: ["Infosys", "Wipro"]
        },
        {
          question: "What is a pointer?",
          answer: "A pointer is a variable that stores the memory address of another variable. Example: int *ptr = &x.",
          company: ["Microsoft", "TCS"]
        },
        {
          question: "What is null pointer?",
          answer: "A null pointer points to no valid memory location. Example: int *p = NULL; prevents accidental garbage access.",
          company: ["Accenture", "Wipro"]
        },
        {
          question: "What is dangling pointer?",
          answer: "A dangling pointer points to a memory location that has been freed or deleted, leading to undefined behavior.",
          company: ["Infosys", "Capgemini"]
        },
        {
          question: "What is memory leak?",
          answer: "A memory leak occurs when allocated memory is not freed, reducing available memory over time.",
          company: ["TCS", "Cognizant"]
        },
        {
          question: "What is the difference between structure and union?",
          answer: "Structure allocates separate memory for each member, union shares the same memory for all members (saves space).",
          company: ["Deloitte", "Infosys"]
        },
        {
          question: "What is the difference between source code, object code, and executable code?",
          answer: "Source code: human-readable program. Object code: compiled machine code. Executable code: final runnable program.",
          company: ["Capgemini", "Wipro"]
        },
        {
          question: "What is bitwise operator?",
          answer: "Bitwise operators perform operations on bits: AND (&), OR (|), XOR (^), NOT (~), shift operators (<<, >>).",
          company: ["Microsoft", "Accenture"]
        },
        {
          question: "What is a library function?",
          answer: "Library functions are predefined reusable functions provided by programming languages. Example: printf(), strlen(), sort().",
          company: ["TCS", "Wipro"]
        },
        {
          question: "What is recursion vs iteration?",
          answer: "Recursion solves problems by calling the function itself, while iteration uses loops. Recursion is elegant but can cause stack overflow, iteration is memory efficient.",
          company: ["Infosys", "Accenture"]
        },
        {
          question: "What is the difference between interpreted and compiled languages?",
          answer: "Compiled languages (C, C++) are faster but need compilation. Interpreted languages (Python, JavaScript) are slower but portable and easy to debug.",
          company: ["Cognizant", "Deloitte"]
        }
      ],
      "system-design": [
        {
          question: "What is system design?",
          answer: "System design is the process of defining the architecture, components, modules, interfaces, and data flow for a system to meet specified requirements. It includes high-level design (HLD) and low-level design (LLD).",
          company: ["TCS", "Infosys", "Accenture"]
        },
        {
          question: "What is the difference between monolithic and microservices architecture?",
          answer: "Monolithic architecture keeps all components in a single codebase. Microservices architecture breaks the system into small, independent services communicating via APIs. Microservices are more scalable and easier to maintain.",
          company: ["Microsoft", "Deloitte"]
        },
        {
          question: "What is load balancing?",
          answer: "Load balancing distributes network traffic across multiple servers to ensure no single server is overwhelmed. It improves availability, reliability, and scalability.",
          company: ["Wipro", "Cognizant"]
        },
        {
          question: "What is horizontal vs vertical scaling?",
          answer: "Horizontal scaling adds more machines/servers, vertical scaling increases resources (CPU, RAM) of a single machine. Horizontal scaling is preferred for large distributed systems.",
          company: ["Infosys", "Microsoft"]
        },
        {
          question: "What is a cache and why is it used?",
          answer: "Cache is a temporary storage layer that stores frequently accessed data to reduce latency and improve performance. Examples: Redis, Memcached.",
          company: ["TCS", "Accenture"]
        },
        {
          question: "What is CDN (Content Delivery Network)?",
          answer: "CDN is a distributed network of servers that deliver content from the closest location to the user, reducing latency and improving performance.",
          company: ["Microsoft", "Wipro"]
        },
        {
          question: "What is database sharding?",
          answer: "Sharding splits a large database into smaller parts called shards distributed across servers. It improves scalability and performance for high-traffic applications.",
          company: ["Deloitte", "Infosys"]
        },
        {
          question: "What is replication in databases?",
          answer: "Replication is the process of copying and maintaining the same data across multiple servers for high availability and fault tolerance.",
          company: ["Accenture", "TCS"]
        },
        {
          question: "What is the difference between SQL and NoSQL databases?",
          answer: "SQL databases are relational, schema-based (MySQL, PostgreSQL). NoSQL databases are non-relational, schema-less, designed for scalability (MongoDB, Cassandra).",
          company: ["Microsoft", "Cognizant"]
        },
        {
          question: "What is CAP theorem?",
          answer: "CAP theorem states that in a distributed system, you can only guarantee two out of three: Consistency, Availability, Partition tolerance.",
          company: ["Infosys", "Deloitte"]
        },
        {
          question: "What is consistency in distributed systems?",
          answer: "Consistency ensures all clients see the same data at the same time, even in a distributed environment.",
          company: ["Accenture", "TCS"]
        },
        {
          question: "What is eventual consistency?",
          answer: "Eventual consistency allows temporary differences in data across servers, but ensures that all nodes become consistent after some time.",
          company: ["Amazon", "Microsoft"]
        },
        {
          question: "What is rate limiting?",
          answer: "Rate limiting restricts the number of requests a user/system can make to an API within a time period, preventing abuse and server overload.",
          company: ["Infosys", "Cognizant"]
        },
        {
          question: "What is the difference between synchronous and asynchronous communication?",
          answer: "Synchronous communication requires both systems to be available simultaneously (e.g., HTTP request/response). Asynchronous allows delayed processing (e.g., message queues).",
          company: ["TCS", "Wipro"]
        },
        {
          question: "What is a message queue?",
          answer: "Message queue is a communication method for distributed systems where messages are stored until processed. Examples: RabbitMQ, Kafka.",
          company: ["Deloitte", "Microsoft"]
        },
        {
          question: "What is the difference between throughput and latency?",
          answer: "Throughput is the number of requests handled per second, while latency is the time taken to process a request. High throughput with low latency is ideal.",
          company: ["Accenture", "Wipro"]
        },
        {
          question: "What is fault tolerance?",
          answer: "Fault tolerance is the system’s ability to continue operating properly even when one or more components fail.",
          company: ["Cognizant", "TCS"]
        },
        {
          question: "What is high availability?",
          answer: "High availability ensures a system is continuously operational with minimal downtime, often achieved using redundancy and failover mechanisms.",
          company: ["Infosys", "Capgemini"]
        },
        {
          question: "What is the difference between API gateway and load balancer?",
          answer: "Load balancer distributes traffic across servers, while API gateway manages authentication, rate limiting, and request routing for microservices.",
          company: ["Microsoft", "Deloitte"]
        },
        {
          question: "What is database indexing?",
          answer: "Indexing creates a data structure to improve query performance by reducing the amount of data scanned. Common structures: B-tree, Hash index.",
          company: ["TCS", "Accenture"]
        },
        {
          question: "What is normalization and denormalization?",
          answer: "Normalization organizes data to reduce redundancy. Denormalization adds redundancy for faster read performance.",
          company: ["Infosys", "Cognizant"]
        },
        {
          question: "What is a distributed system?",
          answer: "A distributed system is a collection of independent computers that appear as a single system to the user. Example: Google search engine.",
          company: ["Microsoft", "Wipro"]
        },
        {
          question: "What is API rate throttling?",
          answer: "API throttling controls the number of requests to prevent misuse and balance server load.",
          company: ["Deloitte", "Capgemini"]
        },
        {
          question: "What is the difference between stateful and stateless systems?",
          answer: "Stateful systems keep track of past interactions, while stateless systems treat each request independently. Example: HTTP is stateless.",
          company: ["Accenture", "TCS"]
        },
        {
          question: "What is REST API?",
          answer: "REST API (Representational State Transfer) is an architectural style for designing APIs using HTTP methods (GET, POST, PUT, DELETE).",
          company: ["Infosys", "Wipro"]
        },
        {
          question: "What is gRPC?",
          answer: "gRPC is a high-performance RPC framework that uses HTTP/2 and protocol buffers for efficient client-server communication.",
          company: ["Microsoft", "Cognizant"]
        },
        {
          question: "What is database partitioning?",
          answer: "Partitioning splits a database into smaller, independent parts for better performance and manageability. Example: range partitioning, hash partitioning.",
          company: ["Deloitte", "Accenture"]
        },
        {
          question: "What is data replication vs sharding?",
          answer: "Replication copies the same data to multiple servers for availability, while sharding splits data into parts across servers for scalability.",
          company: ["Infosys", "Capgemini"]
        },
        {
          question: "What is the difference between synchronous replication and asynchronous replication?",
          answer: "Synchronous replication ensures data is written to all replicas before confirming success. Asynchronous replication confirms success immediately, syncing later.",
          company: ["TCS", "Microsoft"]
        },
        {
          question: "What is eventual consistency vs strong consistency?",
          answer: "Strong consistency guarantees all users see the same data immediately, while eventual consistency allows temporary differences.",
          company: ["Amazon", "Accenture"]
        },
        {
          question: "What is an API gateway?",
          answer: "An API gateway acts as a single entry point for client requests, handling routing, security, and load distribution for microservices.",
          company: ["Infosys", "Deloitte"]
        },
        {
          question: "What is the difference between OLTP and OLAP systems?",
          answer: "OLTP (Online Transaction Processing) handles frequent transactional queries (banking). OLAP (Online Analytical Processing) handles complex analytical queries (reporting, BI).",
          company: ["Capgemini", "TCS"]
        },
        {
          question: "What is caching strategy write-through vs write-back?",
          answer: "Write-through updates cache and database simultaneously. Write-back updates cache first and writes to DB later. Write-through is safer, write-back is faster.",
          company: ["Microsoft", "Wipro"]
        },
        {
          question: "What is the difference between session and token-based authentication?",
          answer: "Session authentication stores user state on the server, token-based (JWT, OAuth) stores state in the client, making it more scalable.",
          company: ["Accenture", "Deloitte"]
        },
        {
          question: "What is data lake vs data warehouse?",
          answer: "Data lake stores raw, unstructured, semi-structured data. Data warehouse stores structured, processed data for analytics.",
          company: ["Infosys", "Cognizant"]
        },
        {
          question: "What is service discovery in microservices?",
          answer: "Service discovery automatically detects network locations of microservices to enable communication. Example: Eureka, Consul.",
          company: ["TCS", "Wipro"]
        },
        {
          question: "What is circuit breaker pattern?",
          answer: "Circuit breaker prevents repeated failures by stopping calls to a failing service until it recovers, improving fault tolerance.",
          company: ["Deloitte", "Microsoft"]
        },
        {
          question: "What is the difference between strong coupling and loose coupling?",
          answer: "Strong coupling means components are highly dependent. Loose coupling means components are independent, making systems more scalable and maintainable.",
          company: ["Accenture", "Capgemini"]
        },
        {
          question: "What is a proxy server?",
          answer: "A proxy server sits between client and server, forwarding requests, caching responses, and adding security.",
          company: ["Infosys", "Cognizant"]
        }
      ]
  };
  
  export default technicalQuestions;