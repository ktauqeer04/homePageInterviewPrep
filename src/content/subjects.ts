export type Topic = {
  title: string
  slug: string
}

export type Subject = {
  title: string
  slug: string
  topics: Topic[]
}

function slugify(input: string) {
  return input
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function topic(title: string): Topic {
  return { title, slug: slugify(title) }
}

export const subjects: Subject[] = [
  {
    title: 'Object Oriented Programming',
    slug: 'object-oriented-programming',
    topics: [
      topic('Classes & Objects'),
      topic('Encapsulation & Access Modifiers'),
      topic('Abstraction'),
      topic('Inheritance'),
      topic('Polymorphism (Compile-time / Runtime)'),
      topic('Interfaces vs Abstract Classes'),
      topic('Constructors & Destructors'),
      topic('Method Overloading vs Overriding'),
      topic('Association, Aggregation, Composition'),
      topic('SOLID Principles'),
      topic('UML Basics (Class Diagrams)'),
      topic('Object Lifecycle & Memory Management'),
    ],
  },
  {
    title: 'Database Management System',
    slug: 'database-management-system',
    topics: [
      topic('DBMS Architecture & Components'),
      topic('Data Models (Relational / NoSQL)'),
      topic('ER Diagrams & Schema Design'),
      topic('Keys & Constraints (Primary / Foreign / Unique)'),
      topic('Normalization (1NF, 2NF, 3NF, BCNF)'),
      topic('SQL Basics (DDL, DML, DCL, TCL)'),
      topic('Joins, Subqueries, Aggregations'),
      topic('Indexing (B+ Trees, Hash Indexes)'),
      topic('Transactions & ACID Properties'),
      topic('Concurrency Control & Isolation Levels'),
    ],
  },
  {
    title: 'System Design',
    slug: 'system-design',
    topics: [
      topic('Functional vs Non-Functional Requirements'),
      topic('High-Level Design (HLD) vs Low-Level Design (LLD)'),
      topic('Scalability (Vertical vs Horizontal)'),
      topic('Load Balancing'),
      topic('Caching Strategies (Client / Server / CDN)'),
      topic('Database Scaling (Replication / Sharding)'),
      topic('Consistency Models & CAP Theorem'),
      topic('Microservices vs Monolith'),
      topic('API Design (REST / gRPC) & Versioning'),
      topic('Message Queues & Event-Driven Architecture'),
      topic('Rate Limiting, Throttling, Circuit Breakers'),
      topic('Monitoring, Logging & Observability'),
      topic('Fault Tolerance & Reliability'),
    ],
  },
  {
    title: 'Computer Networks',
    slug: 'computer-networks',
    topics: [
      topic('OSI & TCP/IP Layered Models'),
      topic('Physical Layer'),
      topic('Data Link Layer'),
      topic('Network Layer'),
      topic('Transport Layer (TCP vs UDP)'),
      topic('Application Layer (HTTP/HTTPS, DNS)'),
      topic('IP Addressing, Subnetting, CIDR'),
      topic('Routing & Switching'),
      topic('DNS, DHCP, ARP'),
      topic('NAT, Firewalls, VPN'),
      topic('Flow Control & Congestion Control'),
      topic('TLS/SSL & Network Security Basics'),
      topic('Network Performance (Latency, Bandwidth, Throughput)'),
    ],
  },
  {
    title: 'Design Patterns',
    slug: 'design-patterns',
    topics: [
      topic('Creational Patterns (Overview)'),
      topic('Singleton'),
      topic('Factory Method'),
      topic('Abstract Factory'),
      topic('Builder'),
      topic('Prototype'),
      topic('Structural Patterns (Overview)'),
      topic('Adapter'),
      topic('Decorator'),
      topic('Facade'),
      topic('Proxy'),
      topic('Composite'),
      topic('Behavioral Patterns (Overview)'),
      topic('Observer'),
      topic('Strategy'),
      topic('Command'),
      topic('State'),
      topic('Template Method'),
      topic('Iterator'),
      topic('Anti-Patterns & When Not To Use Patterns'),
    ],
  },
  {
    title: 'Data Structures and Algorithms',
    slug: 'data-structures-and-algorithms',
    topics: [
      topic('Big-O: Time & Space Complexity'),
      topic('Arrays & Strings'),
      topic('Linked Lists'),
      topic('Stacks & Queues'),
      topic('Hashing & Hash Tables'),
      topic('Trees (Binary Tree, BST)'),
      topic('Heaps & Priority Queues'),
      topic('Tries'),
      topic('Graphs (Representation)'),
      topic('Graph Traversal (BFS, DFS)'),
      topic('Sorting Algorithms'),
      topic('Searching Algorithms (Binary Search)'),
      topic('Recursion & Backtracking'),
      topic('Greedy Algorithms'),
      topic('Dynamic Programming'),
      topic('Shortest Paths (Dijkstra)'),
      topic('Minimum Spanning Tree (Kruskal/Prim)'),
    ],
  },
]

export function getSubjectBySlug(subjectSlug: string) {
  return subjects.find((s) => s.slug === subjectSlug)
}

