export interface LessonContent {
  title: string
  introduction: string
  sections: Array<{
    heading: string
    content: string | string[]
    codeExample?: string
    language?: string
  }>
  keyPoints: string[]
  summary: string
}

export const systemDesignLessons: Record<string, LessonContent> = {
  'functional-vs-non-functional-requirements': {
    title: 'Functional vs Non-Functional Requirements',
    introduction:
      'Requirements are the foundation of any system design. Understanding the difference between functional and non-functional requirements is crucial for building systems that not only work correctly but also perform well, scale effectively, and meet user expectations.',
    sections: [
      {
        heading: 'What are Functional Requirements?',
        content: [
          'Functional requirements define what a system must do - the specific behaviors, functions, and features that the system needs to have.',
          'They describe the interactions between the system and its users or other systems, answering the question "What should the system do?"',
          'Functional requirements are usually expressed as user stories, use cases, or system capabilities that directly support business needs.',
          'These requirements are typically easier to test and validate because they produce visible, measurable outputs.',
        ],
      },
      {
        heading: 'Types of Functional Requirements',
        content: [
          'Authentication: User login with username/password, biometric verification, or multi-factor authentication',
          'Authorization: Define user access levels and permissions for different system features',
          'Data Processing: CRUD operations (Create, Read, Update, Delete) for managing data',
          'Business Logic: Calculations, validations, and rules that govern how data is processed',
          'Reporting: Generate reports based on specified criteria and user needs',
          'Integration: APIs and interfaces for communicating with external systems',
        ],
      },
      {
        heading: 'What are Non-Functional Requirements?',
        content: [
          'Non-functional requirements define how a system should behave - the quality attributes that constrain or describe the system\'s operation.',
          'They specify system properties like performance, reliability, scalability, and security rather than specific behaviors.',
          'Often called "quality attributes" or the "-ility" requirements (scalability, reliability, availability, maintainability).',
          'These requirements are harder to measure but are crucial for system success and user satisfaction.',
        ],
      },
      {
        heading: 'Types of Non-Functional Requirements',
        content: [
          'Performance: Response time, throughput, resource usage (e.g., pages load in under 3 seconds)',
          'Scalability: Ability to handle growth in users, data, or transactions',
          'Availability: System uptime percentage (e.g., 99.9% availability)',
          'Reliability: Mean time between failures (MTBF), error rates, fault tolerance',
          'Security: Authentication mechanisms, encryption, access control, protection against threats',
          'Maintainability: Ease of updates, debugging, and code modifications',
          'Usability: User interface design, accessibility standards, user experience',
        ],
      },
      {
        heading: 'Key Differences',
        content: [
          'Focus: Functional = "What the system does" vs Non-Functional = "How the system performs"',
          'Testability: Functional requirements are easier to test with clear pass/fail criteria',
          'Visibility: Functional requirements are directly visible to users; non-functional shape the experience',
          'Documentation: Functional in use cases/user stories; non-functional in technical specs/SLAs',
          'Impact: Functional drives features; non-functional influences architecture and design decisions',
        ],
      },
      {
        heading: 'Real-World Example',
        content:
          'Consider an e-commerce system like Amazon:',
        codeExample: `// Functional Requirements (What the system does):
// 1. Users can browse products by category
GET /api/products?category=electronics

// 2. Users can add items to shopping cart
POST /api/cart/items
{
  "productId": "12345",
  "quantity": 2
}

// 3. Users can place orders
POST /api/orders
{
  "cartId": "cart-789",
  "shippingAddress": {...},
  "paymentMethod": {...}
}

// 4. System sends order confirmation email
// Email service triggered after order placement

// Non-Functional Requirements (How the system performs):
// 1. Performance: Search results return in < 500ms
// 2. Scalability: Handle 1M concurrent users during sales
// 3. Availability: 99.99% uptime (max 52 mins downtime/year)
// 4. Security: PCI-DSS compliant for payment processing
// 5. Reliability: No data loss; all transactions are ACID-compliant
// 6. Usability: Mobile-responsive design, WCAG 2.1 accessibility`,
        language: 'javascript',
      },
      {
        heading: 'Common Challenges',
        content: [
          'Ambiguity: Vague requirements make it difficult to define system behavior and performance',
          'Changing Requirements: Business needs evolve, making it hard to maintain stable design',
          'Prioritization: Functional requirements often overshadow critical non-functional aspects',
          'Measurement: Non-functional attributes are harder to quantify and validate',
          'Trade-offs: Some requirements may conflict (e.g., security vs performance)',
        ],
      },
    ],
    keyPoints: [
      'Functional requirements define WHAT the system does; non-functional define HOW it performs',
      'Functional requirements are feature-focused and easier to test',
      'Non-functional requirements shape architecture decisions and user experience',
      'Both types are essential for system success - features without performance/reliability will fail',
      'Always clarify both types early in system design interviews',
    ],
    summary:
      'Functional requirements specify the features and behaviors a system must have, while non-functional requirements define the quality attributes and constraints. Together, they provide a complete picture of what needs to be built and how it should perform. Understanding both is essential for designing successful, scalable systems.',
  },

  'high-level-design-hld-vs-low-level-design-lld': {
    title: 'High-Level Design (HLD) vs Low-Level Design (LLD)',
    introduction:
      'System design happens at multiple levels of abstraction. High-Level Design focuses on the overall architecture and system structure, while Low-Level Design delves into implementation details of individual components. Understanding both is crucial for building well-architected systems.',
    sections: [
      {
        heading: 'What is High-Level Design (HLD)?',
        content: [
          'HLD provides a bird\'s-eye view of the system, defining the overall architecture and major components.',
          'It focuses on WHAT components are needed and HOW they interact, without diving into implementation details.',
          'Created by architects and senior engineers, HLD serves as a blueprint for the entire system.',
          'Think of HLD as the architectural blueprint of a building - it shows the structure, rooms, and layout, but not the electrical wiring or plumbing details.',
        ],
      },
      {
        heading: 'Components of High-Level Design',
        content: [
          'System Architecture: Overall structure including client-server architecture, microservices, etc.',
          'Major Modules: Key components and their responsibilities (e.g., authentication service, payment processor)',
          'Data Flow: How information moves between components',
          'Technology Stack: Programming languages, frameworks, databases, cloud platforms',
          'Integration Points: APIs, message queues, external services',
          'Scalability Strategy: Horizontal/vertical scaling approach',
          'Infrastructure: Servers, load balancers, CDNs, caching layers',
        ],
      },
      {
        heading: 'What is Low-Level Design (LLD)?',
        content: [
          'LLD translates high-level components into detailed implementation specifications.',
          'It focuses on HOW each component will be built - the actual code structure, algorithms, and data structures.',
          'Created by developers and tech leads, LLD serves as a detailed implementation guide.',
          'Think of LLD as the detailed construction plans - showing every wire, pipe, switch, and connection.',
        ],
      },
      {
        heading: 'Components of Low-Level Design',
        content: [
          'Class Diagrams: Detailed class structures with attributes and methods',
          'Database Schema: Table definitions, indexes, relationships, constraints',
          'API Contracts: Detailed request/response formats, endpoints, error codes',
          'Algorithms: Specific algorithms for business logic and data processing',
          'Data Structures: Exact implementation of data storage and manipulation',
          'Sequence Diagrams: Detailed interaction flows between objects',
          'Error Handling: Exception handling strategies and edge cases',
          'Code Organization: File structure, naming conventions, design patterns',
        ],
      },
      {
        heading: 'Key Differences',
        content: [
          'Scope: HLD covers entire system; LLD focuses on individual components',
          'Abstraction: HLD is high-level and conceptual; LLD is detailed and specific',
          'Audience: HLD for stakeholders/architects; LLD for developers/engineers',
          'Purpose: HLD ensures architectural soundness; LLD ensures accurate implementation',
          'Timing: HLD comes first; LLD follows after HLD approval',
          'Flexibility: HLD allows multiple implementation approaches; LLD specifies exact implementation',
        ],
      },
      {
        heading: 'HLD Example - E-commerce System',
        content:
          'High-level architecture diagram',
        codeExample: `┌─────────────┐
│   Users     │
└──────┬──────┘
       │
       ▼
┌─────────────────────────────┐
│   Load Balancer (AWS ELB)   │
└──────────┬──────────────────┘
           │
    ┌──────┴──────┐
    ▼             ▼
┌─────────┐   ┌─────────┐
│ Web API │   │ Web API │
│ Server  │   │ Server  │
└────┬────┘   └────┬────┘
     │             │
     └──────┬──────┘
            ▼
    ┌───────────────┐
    │ Service Layer │
    ├───────────────┤
    │ - Auth Svc    │
    │ - Product Svc │
    │ - Order Svc   │
    │ - Payment Svc │
    └───────┬───────┘
            │
    ┌───────┼───────┐
    ▼       ▼       ▼
┌────────┐ ┌─────┐ ┌────────┐
│ Redis  │ │ DB  │ │ S3/CDN │
│ Cache  │ │(SQL)│ │ Images │
└────────┘ └─────┘ └────────┘

Technology Stack:
- API: Node.js/Express
- Database: PostgreSQL with read replicas
- Cache: Redis for sessions and hot data
- Queue: RabbitMQ for async tasks
- Storage: AWS S3 + CloudFront CDN`,
        language: 'text',
      },
      {
        heading: 'LLD Example - Order Service',
        content:
          'Detailed class structure for Order Service',
        codeExample: `// Low-Level Design: Order Service Implementation

interface OrderRepository {
  create(order: Order): Promise<Order>;
  findById(id: string): Promise<Order | null>;
  updateStatus(id: string, status: OrderStatus): Promise<void>;
}

interface PaymentGateway {
  processPayment(amount: number, method: PaymentMethod): Promise<PaymentResult>;
}

enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

class Order {
  private id: string;
  private userId: string;
  private items: OrderItem[];
  private totalAmount: number;
  private status: OrderStatus;
  private createdAt: Date;

  constructor(userId: string, items: OrderItem[]) {
    this.id = generateUUID();
    this.userId = userId;
    this.items = items;
    this.totalAmount = this.calculateTotal();
    this.status = OrderStatus.PENDING;
    this.createdAt = new Date();
  }

  private calculateTotal(): number {
    return this.items.reduce((sum, item) => 
      sum + (item.price * item.quantity), 0
    );
  }

  public getId(): string { return this.id; }
  public getStatus(): OrderStatus { return this.status; }
  public setStatus(status: OrderStatus): void { 
    this.status = status; 
  }
}

class OrderService {
  constructor(
    private orderRepo: OrderRepository,
    private paymentGateway: PaymentGateway,
    private inventoryService: InventoryService,
    private notificationService: NotificationService
  ) {}

  async createOrder(userId: string, items: OrderItem[]): Promise<Order> {
    // 1. Validate inventory
    await this.inventoryService.checkAvailability(items);

    // 2. Create order
    const order = new Order(userId, items);
    await this.orderRepo.create(order);

    // 3. Process payment
    const paymentResult = await this.paymentGateway.processPayment(
      order.getTotalAmount(),
      PaymentMethod.CREDIT_CARD
    );

    // 4. Update order status based on payment
    if (paymentResult.success) {
      order.setStatus(OrderStatus.CONFIRMED);
      await this.orderRepo.updateStatus(order.getId(), OrderStatus.CONFIRMED);
      
      // 5. Send confirmation
      await this.notificationService.sendOrderConfirmation(order);
    } else {
      order.setStatus(OrderStatus.CANCELLED);
      throw new PaymentFailedError(paymentResult.errorMessage);
    }

    return order;
  }
}

// Database Schema (SQL)
/*
CREATE TABLE orders (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_user_id (user_id),
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
);

CREATE TABLE order_items (
  id VARCHAR(36) PRIMARY KEY,
  order_id VARCHAR(36) NOT NULL,
  product_id VARCHAR(36) NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);
*/`,
        language: 'typescript',
      },
    ],
    keyPoints: [
      'HLD defines overall system architecture; LLD specifies implementation details',
      'HLD comes first and guides LLD development',
      'HLD focuses on component interactions; LLD focuses on component internals',
      'Both are essential - HLD without LLD is just concepts; LLD without HLD leads to poor architecture',
      'In interviews, start with HLD, then dive into LLD for critical components',
    ],
    summary:
      'High-Level Design provides the architectural blueprint showing major components and their interactions, while Low-Level Design translates this into detailed implementation specifications with classes, algorithms, and data structures. Both levels are necessary for successful system development - HLD ensures architectural soundness while LLD ensures correct implementation.',
  },

  'scalability-vertical-vs-horizontal': {
    title: 'Scalability (Vertical vs Horizontal)',
    introduction:
      'Scalability is the ability of a system to handle increased load by adding resources. Understanding vertical and horizontal scaling strategies is fundamental to building systems that can grow to meet demand without performance degradation.',
    sections: [
      {
        heading: 'What is Scalability?',
        content: [
          'Scalability is a system\'s ability to handle growing amounts of work by adding resources.',
          'It\'s not just about growing - scalable systems can also scale down when demand decreases.',
          'Good scalability ensures consistent performance as user load, data volume, or transaction rates increase.',
          'Without scalability, systems experience crashes, slowdowns, or service degradation during peak usage.',
        ],
      },
      {
        heading: 'Vertical Scaling (Scaling Up)',
        content: [
          'Vertical scaling means adding more power to existing servers - upgrading CPU, RAM, storage, or network capacity.',
          'Also called "scaling up" - you make a single machine more powerful.',
          'Example: Upgrading from 8GB to 64GB RAM, or from 4 cores to 32 cores on a database server.',
          'Simple to implement because your application code doesn\'t need to change.',
        ],
      },
      {
        heading: 'Advantages of Vertical Scaling',
        content: [
          'Simplicity: No application code changes required, just upgrade hardware',
          'Lower Complexity: Single server means no distributed system complexities',
          'No Data Partitioning: All data remains on one machine, simplifying queries',
          'Consistency: Easier to maintain data consistency with a single source of truth',
          'Lower Licensing Costs: One server means one license for commercial software',
        ],
      },
      {
        heading: 'Disadvantages of Vertical Scaling',
        content: [
          'Hardware Limits: Physical limits to how much you can upgrade a single machine',
          'Downtime: Usually requires shutting down the server for hardware upgrades',
          'Single Point of Failure: If the server goes down, the entire system is unavailable',
          'Cost: High-end hardware becomes exponentially more expensive',
          'Limited Scalability: Eventually hits a ceiling where further scaling is impossible',
        ],
      },
      {
        heading: 'Horizontal Scaling (Scaling Out)',
        content: [
          'Horizontal scaling means adding more servers to distribute the workload.',
          'Also called "scaling out" - you add more machines rather than upgrading existing ones.',
          'Example: Adding 5 more web servers behind a load balancer instead of upgrading the existing one.',
          'Requires application to be designed for distributed architecture.',
        ],
      },
      {
        heading: 'Advantages of Horizontal Scaling',
        content: [
          'Unlimited Growth: Can keep adding servers as needed, no hard limits',
          'High Availability: If one server fails, others continue serving requests',
          'Cost-Effective: Use commodity hardware instead of expensive specialized machines',
          'No Downtime: Add servers while the system continues running',
          'Fault Tolerance: System continues operating even when individual nodes fail',
          'Geographic Distribution: Servers in multiple regions reduce latency for global users',
        ],
      },
      {
        heading: 'Disadvantages of Horizontal Scaling',
        content: [
          'Complexity: Requires load balancers, distributed data management, and coordination',
          'Data Consistency: Harder to maintain consistency across multiple servers',
          'Application Changes: Code must be designed to work in distributed environment',
          'Network Overhead: Communication between servers adds latency',
          'Debugging Difficulty: Issues harder to trace across multiple machines',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Comparing vertical and horizontal scaling approaches',
        codeExample: `// VERTICAL SCALING EXAMPLE
// Before: Single server with 8GB RAM, 4 CPU cores
// Database: PostgreSQL handling 1000 req/sec

// After: Same server upgraded to 64GB RAM, 32 CPU cores
// Database: PostgreSQL now handling 8000 req/sec

// No code changes needed!
app.get('/api/users', async (req, res) => {
  const users = await db.query('SELECT * FROM users');
  res.json(users);
});

// The same code runs faster on better hardware

// ============================================

// HORIZONTAL SCALING EXAMPLE
// Before: 1 web server handling 1000 req/sec
// After: 5 web servers behind load balancer, handling 5000 req/sec

// Step 1: Make application stateless
// BAD - stores session in memory (won't work across servers)
app.post('/login', (req, res) => {
  req.session.user = user; // Session stored in server memory
});

// GOOD - stores session in shared Redis
app.post('/login', async (req, res) => {
  await redisClient.set(\`session:\${sessionId}\`, JSON.stringify(user));
  res.cookie('sessionId', sessionId);
});

// Step 2: Configure load balancer
/*
Load Balancer Configuration (nginx):

upstream web_servers {
  server web1.example.com:3000;
  server web2.example.com:3000;
  server web3.example.com:3000;
  server web4.example.com:3000;
  server web5.example.com:3000;
}

server {
  listen 80;
  
  location / {
    proxy_pass http://web_servers;
    proxy_set_header Host $host;
  }
}
*/

// Step 3: Share state via external cache/database
class UserService {
  constructor(
    private db: Database,
    private cache: RedisClient
  ) {}

  async getUser(id: string) {
    // Check cache first (shared across all servers)
    const cached = await this.cache.get(\`user:\${id}\`);
    if (cached) return JSON.parse(cached);

    // If not in cache, query database (shared across all servers)
    const user = await this.db.query('SELECT * FROM users WHERE id = ?', [id]);
    
    // Store in cache for future requests
    await this.cache.set(\`user:\${id}\`, JSON.stringify(user), 'EX', 3600);
    
    return user;
  }
}

// Database Horizontal Scaling: Read Replicas
class DatabaseConnection {
  private master: Database; // For writes
  private replicas: Database[]; // For reads
  
  async write(query: string) {
    return await this.master.query(query);
  }
  
  async read(query: string) {
    // Distribute reads across replicas
    const replica = this.replicas[Math.floor(Math.random() * this.replicas.length)];
    return await replica.query(query);
  }
}`,
        language: 'typescript',
      },
      {
        heading: 'When to Use Each Approach',
        content: [
          'Use Vertical Scaling When: Small to medium applications, simple architecture, tight coupling acceptable, budget for high-end hardware, need strong consistency.',
          'Use Horizontal Scaling When: Large-scale applications, high availability required, cost-effective growth needed, global user base, can design for distributed systems.',
          'Hybrid Approach: Many systems use both - vertically scale each server to a reasonable size, then horizontally scale by adding more servers.',
        ],
      },
      {
        heading: 'Real-World Examples',
        content: [
          'Netflix: Horizontal scaling with thousands of servers handling millions of concurrent streams',
          'Twitter: Horizontal scaling to handle billions of tweets and timeline queries',
          'Small Business App: Vertical scaling from 4GB to 32GB RAM as user base grows',
          'Banking System: Hybrid approach - powerful servers for transactions (vertical) + read replicas for queries (horizontal)',
        ],
      },
    ],
    keyPoints: [
      'Vertical scaling = upgrading existing servers (scaling up)',
      'Horizontal scaling = adding more servers (scaling out)',
      'Vertical is simpler but has limits; horizontal is complex but unlimited',
      'Most large systems use hybrid approach: vertical scaling to a point, then horizontal',
      'Design for horizontal scaling early if you expect significant growth',
    ],
    summary:
      'Scalability is achieved through vertical scaling (upgrading existing servers) or horizontal scaling (adding more servers). Vertical scaling is simpler but limited by hardware constraints. Horizontal scaling offers unlimited growth and high availability but requires distributed system design. Modern large-scale systems typically use a hybrid approach, combining both strategies for optimal performance and cost-effectiveness.',
  },

  'load-balancing': {
    title: 'Load Balancing',
    introduction:
      'Load balancing is the process of distributing incoming network traffic across multiple servers to ensure no single server becomes overwhelmed. It\'s essential for building scalable, reliable systems that can handle high traffic while maintaining performance.',
    sections: [
      {
        heading: 'What is Load Balancing?',
        content: [
          'Load balancing distributes client requests across multiple servers to optimize resource utilization.',
          'Acts as a reverse proxy sitting between clients and backend servers.',
          'Ensures high availability by rerouting traffic if a server fails.',
          'Improves application responsiveness by preventing any single server from becoming a bottleneck.',
        ],
      },
      {
        heading: 'Why Load Balancing Matters',
        content: [
          'Scalability: Enables horizontal scaling by distributing load across multiple servers',
          'High Availability: System continues functioning even if some servers fail',
          'Performance: Faster response times by distributing requests efficiently',
          'Flexibility: Add or remove servers without downtime',
          'Maintenance: Perform server maintenance by taking nodes out of rotation temporarily',
        ],
      },
      {
        heading: 'Types of Load Balancing',
        content: [
          'Hardware Load Balancers: Physical devices (expensive, high-performance, like F5 or Cisco)',
          'Software Load Balancers: Applications running on standard servers (Nginx, HAProxy, Apache)',
          'DNS Load Balancing: DNS returns different IP addresses to distribute traffic',
          'Cloud Load Balancers: Managed services (AWS ELB, Google Cloud Load Balancing, Azure Load Balancer)',
        ],
      },
      {
        heading: 'Load Balancing Algorithms',
        content: [
          'Static algorithms don\'t consider current server state:',
          '• Round Robin: Distributes requests sequentially to each server in rotation',
          '• Weighted Round Robin: Assigns more requests to servers with higher capacity',
          '• IP Hash: Routes requests from same IP to same server for session persistence',
          '',
          'Dynamic algorithms adapt to current conditions:',
          '• Least Connections: Sends requests to server with fewest active connections',
          '• Weighted Least Connections: Considers both connections and server capacity',
          '• Least Response Time: Routes to server with fastest response time',
          '• Resource-Based: Considers CPU, memory usage before routing requests',
        ],
      },
      {
        heading: 'Load Balancing Layers',
        content: [
          'Layer 4 (Transport Layer): Routes based on IP address and TCP/UDP port',
          '• Fast and efficient',
          '• No inspection of packet content',
          '• Example: Distributing based on source IP',
          '',
          'Layer 7 (Application Layer): Routes based on content (HTTP headers, cookies, URL)',
          '• More intelligent routing decisions',
          '• Can route based on request path, user type, or content',
          '• Example: Route /api/* to API servers, /static/* to file servers',
        ],
      },
      {
        heading: 'Health Checks and Failover',
        content: [
          'Load balancers continuously monitor server health using health checks.',
          'Health checks: Periodic requests to verify server is responding correctly.',
          'If a server fails health checks, traffic is automatically rerouted to healthy servers.',
          'Server returns to rotation once it passes health checks again.',
          'Example: HTTP GET to /health endpoint every 10 seconds, expect 200 OK response.',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Load balancer configuration and implementation',
        codeExample: `// Nginx Load Balancer Configuration (Layer 7)
/*
upstream backend_servers {
  # Weighted Round Robin
  server web1.example.com:3000 weight=3; # More powerful server
  server web2.example.com:3000 weight=2;
  server web3.example.com:3000 weight=2;
  server web4.example.com:3000 weight=1; # Less powerful server
  
  # Health check settings
  # Check every 5 seconds, mark down after 2 failures
  # Mark up after 3 successful checks
}

server {
  listen 80;
  server_name example.com;
  
  location / {
    proxy_pass http://backend_servers;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    
    # Timeout settings
    proxy_connect_timeout 5s;
    proxy_send_timeout 10s;
    proxy_read_timeout 10s;
  }
  
  # Route API requests to different backend
  location /api/ {
    proxy_pass http://api_servers;
  }
  
  # Serve static files from CDN-like servers
  location /static/ {
    proxy_pass http://static_servers;
    proxy_cache static_cache;
    proxy_cache_valid 200 1h;
  }
}
*/

// Simple Load Balancer Implementation in Node.js
class LoadBalancer {
  private servers: Server[];
  private currentIndex: number = 0;
  
  constructor(servers: Server[]) {
    this.servers = servers;
    this.startHealthChecks();
  }
  
  // Round Robin Algorithm
  getNextServerRoundRobin(): Server {
    const availableServers = this.servers.filter(s => s.isHealthy);
    if (availableServers.length === 0) {
      throw new Error('No healthy servers available');
    }
    
    const server = availableServers[this.currentIndex % availableServers.length];
    this.currentIndex++;
    return server;
  }
  
  // Least Connections Algorithm
  getNextServerLeastConnections(): Server {
    const availableServers = this.servers.filter(s => s.isHealthy);
    if (availableServers.length === 0) {
      throw new Error('No healthy servers available');
    }
    
    return availableServers.reduce((min, server) => 
      server.activeConnections < min.activeConnections ? server : min
    );
  }
  
  // IP Hash Algorithm (for sticky sessions)
  getServerByIPHash(clientIP: string): Server {
    const hash = this.hashString(clientIP);
    const index = hash % this.servers.length;
    const server = this.servers[index];
    
    if (!server.isHealthy) {
      // Fallback to round robin if hashed server is down
      return this.getNextServerRoundRobin();
    }
    
    return server;
  }
  
  private hashString(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = ((hash << 5) - hash) + str.charCodeAt(i);
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash);
  }
  
  // Health Checks
  private startHealthChecks(): void {
    setInterval(() => {
      this.servers.forEach(async (server) => {
        try {
          const response = await fetch(\`\${server.url}/health\`);
          server.isHealthy = response.ok;
        } catch (error) {
          server.isHealthy = false;
          console.error(\`Health check failed for \${server.url}\`);
        }
      });
    }, 10000); // Check every 10 seconds
  }
  
  async handleRequest(req: Request): Promise<Response> {
    const server = this.getNextServerRoundRobin();
    server.activeConnections++;
    
    try {
      const response = await fetch(server.url + req.url, {
        method: req.method,
        headers: req.headers,
        body: req.body
      });
      
      return response;
    } finally {
      server.activeConnections--;
    }
  }
}

interface Server {
  url: string;
  isHealthy: boolean;
  activeConnections: number;
  weight?: number;
}

// Usage Example
const servers: Server[] = [
  { url: 'http://server1:3000', isHealthy: true, activeConnections: 0, weight: 3 },
  { url: 'http://server2:3000', isHealthy: true, activeConnections: 0, weight: 2 },
  { url: 'http://server3:3000', isHealthy: true, activeConnections: 0, weight: 2 }
];

const lb = new LoadBalancer(servers);

// Handle incoming request
app.use(async (req, res) => {
  const response = await lb.handleRequest(req);
  res.status(response.status).send(await response.text());
});`,
        language: 'typescript',
      },
      {
        heading: 'Session Persistence (Sticky Sessions)',
        content: [
          'Some applications require that a user\'s requests always go to the same server.',
          'Reasons: Session data stored in server memory, stateful connections (WebSockets).',
          'Implementation methods:',
          '• Cookie-based: Load balancer sets a cookie identifying the server',
          '• IP Hash: Same client IP always routes to same server',
          '• Session ID: Route based on session identifier in request',
          'Downside: Can lead to uneven load distribution if some users generate more traffic.',
        ],
      },
      {
        heading: 'Common Load Balancers',
        content: [
          'Nginx: Popular open-source web server and reverse proxy with load balancing',
          'HAProxy: High-performance TCP/HTTP load balancer',
          'AWS Elastic Load Balancer (ELB): Managed cloud load balancer (ALB, NLB, GLB)',
          'Google Cloud Load Balancing: Global load balancing across regions',
          'Azure Load Balancer: Layer 4 and Layer 7 load balancing in Azure',
          'Envoy: Modern proxy designed for cloud-native applications',
        ],
      },
    ],
    keyPoints: [
      'Load balancers distribute traffic across multiple servers for scalability and reliability',
      'Common algorithms: Round Robin, Least Connections, IP Hash, Weighted distributions',
      'Layer 4 balancing is faster; Layer 7 enables intelligent content-based routing',
      'Health checks ensure traffic only goes to healthy servers',
      'Essential component for high-availability, scalable systems',
    ],
    summary:
      'Load balancing distributes incoming traffic across multiple servers to optimize resource usage, maximize throughput, minimize response time, and avoid overload. Using algorithms like Round Robin, Least Connections, or IP Hash, load balancers ensure high availability and enable horizontal scaling. They are a critical component of modern distributed systems.',
  },

  'caching-strategies-client-server-cdn': {
    title: 'Caching Strategies (Client / Server / CDN)',
    introduction:
      'Caching stores frequently accessed data in faster storage layers to reduce latency and server load. Understanding where and how to cache is crucial for building performant, scalable systems. Caching can happen at multiple layers from the client browser to CDNs to application servers.',
    sections: [
      {
        heading: 'What is Caching?',
        content: [
          'Caching stores copies of data in temporary storage locations for faster access.',
          'Instead of fetching data from the original (slower) source every time, you retrieve it from the cache.',
          'Cache hit: Data found in cache (fast). Cache miss: Data not in cache, fetch from source (slower).',
          'Reduces latency, decreases database/API load, and improves user experience.',
        ],
      },
      {
        heading: 'Why Caching Matters',
        content: [
          'Performance: Dramatically faster response times (microseconds vs milliseconds)',
          'Cost Reduction: Fewer database queries and API calls reduce infrastructure costs',
          'Scalability: Handles more users without proportionally increasing backend load',
          'Availability: Can serve stale cached data if backend is temporarily unavailable',
          'User Experience: Faster page loads lead to better engagement and conversion rates',
        ],
      },
      {
        heading: 'Client-Side Caching',
        content: [
          'Caches data in the user\'s browser or device.',
          'Types:',
          '• Browser Cache: Stores static assets (images, CSS, JavaScript) using HTTP headers',
          '• LocalStorage/SessionStorage: Store application data in browser',
          '• Service Workers: Enable offline functionality and advanced caching strategies',
          '• IndexedDB: Large structured data storage in browser',
          '',
          'Advantages: Fastest possible access, reduces network requests, works offline',
          'Disadvantages: Limited control, cache invalidation challenges, storage limits',
        ],
      },
      {
        heading: 'Server-Side Caching',
        content: [
          'Caches data on application servers or dedicated cache servers.',
          'Types:',
          '• In-Memory Cache: Redis, Memcached for hot data and session storage',
          '• Application-Level Cache: Cache within application code (dictionaries, LRU caches)',
          '• Database Query Cache: Store results of expensive database queries',
          '• Full Page Cache: Cache entire rendered pages (works for static content)',
          '',
          'Advantages: Complete control, can invalidate immediately, shared across users',
          'Disadvantages: Requires infrastructure, adds complexity, cache warming needed',
        ],
      },
      {
        heading: 'CDN Caching',
        content: [
          'Content Delivery Networks cache content at edge locations globally.',
          'Stores static assets (images, videos, CSS, JavaScript) geographically close to users.',
          'How it works:',
          '1. User requests a file',
          '2. CDN checks if file exists in nearest edge location',
          '3. If yes (cache hit), serves immediately',
          '4. If no (cache miss), fetches from origin server, caches it, then serves',
          '',
          'Popular CDNs: Cloudflare, AWS CloudFront, Akamai, Fastly, Google Cloud CDN',
          'Advantages: Global low latency, reduces origin server load, handles traffic spikes',
          'Disadvantages: Cost, propagation delays for updates, less control',
        ],
      },
      {
        heading: 'Caching Strategies',
        content: [
          'Cache-Aside (Lazy Loading):',
          '• Application checks cache first',
          '• On miss, loads from database and stores in cache',
          '• Best for: Read-heavy workloads',
          '',
          'Write-Through:',
          '• Write to cache and database simultaneously',
          '• Ensures cache is always synchronized',
          '• Best for: Data consistency is critical',
          '',
          'Write-Behind (Write-Back):',
          '• Write to cache immediately, write to database asynchronously',
          '• Better write performance, risk of data loss',
          '• Best for: High write throughput needed',
          '',
          'Read-Through:',
          '• Cache automatically loads data from database on miss',
          '• Simpler application code',
          '• Best for: Consistent read patterns',
        ],
      },
      {
        heading: 'Cache Eviction Policies',
        content: [
          'Determines which items to remove when cache is full.',
          '',
          'LRU (Least Recently Used): Removes least recently accessed items',
          'LFU (Least Frequently Used): Removes least frequently accessed items',
          'FIFO (First In First Out): Removes oldest items first',
          'TTL (Time To Live): Items expire after specified time',
          'Random: Randomly selects items to evict',
          '',
          'Most common: LRU with TTL',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Caching implementation at different layers',
        codeExample: `// ===== CLIENT-SIDE CACHING =====

// 1. Browser Cache via HTTP Headers
app.get('/api/static/logo.png', (req, res) => {
  res.set({
    'Cache-Control': 'public, max-age=31536000', // Cache for 1 year
    'ETag': 'v1.2.3' // Version identifier
  });
  res.sendFile('logo.png');
});

// 2. LocalStorage Cache
class ClientCache {
  set(key: string, value: any, ttlMinutes: number) {
    const item = {
      value,
      expiry: Date.now() + ttlMinutes * 60 * 1000
    };
    localStorage.setItem(key, JSON.stringify(item));
  }

  get(key: string): any | null {
    const itemStr = localStorage.getItem(key);
    if (!itemStr) return null;

    const item = JSON.parse(itemStr);
    if (Date.now() > item.expiry) {
      localStorage.removeItem(key);
      return null;
    }
    return item.value;
  }
}

// Usage
const cache = new ClientCache();
const userData = cache.get('user-profile');
if (!userData) {
  const data = await fetch('/api/user').then(r => r.json());
  cache.set('user-profile', data, 30); // Cache for 30 minutes
}

// ===== SERVER-SIDE CACHING =====

// 1. Redis Cache (Cache-Aside Pattern)
import Redis from 'ioredis';

class UserService {
  private redis: Redis;
  private db: Database;

  async getUser(userId: string) {
    const cacheKey = \`user:\${userId}\`;
    
    // Try cache first
    const cached = await this.redis.get(cacheKey);
    if (cached) {
      console.log('Cache hit');
      return JSON.parse(cached);
    }
    
    console.log('Cache miss');
    // Not in cache, query database
    const user = await this.db.query('SELECT * FROM users WHERE id = ?', [userId]);
    
    // Store in cache for 1 hour
    await this.redis.setex(cacheKey, 3600, JSON.stringify(user));
    
    return user;
  }

  async updateUser(userId: string, data: any) {
    // Write-Through: Update both database and cache
    await this.db.query('UPDATE users SET ? WHERE id = ?', [data, userId]);
    
    const cacheKey = \`user:\${userId}\`;
    await this.redis.setex(cacheKey, 3600, JSON.stringify(data));
  }

  async deleteUser(userId: string) {
    await this.db.query('DELETE FROM users WHERE id = ?', [userId]);
    
    // Invalidate cache
    await this.redis.del(\`user:\${userId}\`);
  }
}

// 2. In-Memory LRU Cache
class LRUCache<K, V> {
  private cache: Map<K, V>;
  private maxSize: number;

  constructor(maxSize: number) {
    this.cache = new Map();
    this.maxSize = maxSize;
  }

  get(key: K): V | undefined {
    if (!this.cache.has(key)) return undefined;
    
    // Move to end (most recently used)
    const value = this.cache.get(key)!;
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  set(key: K, value: V): void {
    // Remove if exists to update position
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }
    
    // If full, remove least recently used (first item)
    if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    
    this.cache.set(key, value);
  }
}

// 3. API Response Caching Middleware
function cacheMiddleware(durationSeconds: number) {
  const cache = new Map();
  
  return async (req, res, next) => {
    const key = req.originalUrl;
    const cached = cache.get(key);
    
    if (cached && Date.now() < cached.expiry) {
      return res.json(cached.data);
    }
    
    // Intercept res.json to cache response
    const originalJson = res.json.bind(res);
    res.json = (data) => {
      cache.set(key, {
        data,
        expiry: Date.now() + durationSeconds * 1000
      });
      return originalJson(data);
    };
    
    next();
  };
}

// Usage
app.get('/api/products', cacheMiddleware(300), async (req, res) => {
  const products = await db.query('SELECT * FROM products');
  res.json(products);
});

// ===== CDN CACHING =====

// CloudFront (AWS CDN) Configuration Example
/*
{
  "Origins": [{
    "DomainName": "api.example.com",
    "Id": "api-origin"
  }],
  "DefaultCacheBehavior": {
    "TargetOriginId": "api-origin",
    "ViewerProtocolPolicy": "redirect-to-https",
    "CachePolicyId": "managed-caching-optimized",
    "Compress": true,
    "MinTTL": 0,
    "MaxTTL": 31536000,
    "DefaultTTL": 86400
  },
  "PriceClass": "PriceClass_All"
}
*/

// Set CDN-friendly cache headers
app.get('/api/blog-posts/:id', async (req, res) => {
  const post = await db.query('SELECT * FROM posts WHERE id = ?', [req.params.id]);
  
  res.set({
    'Cache-Control': 'public, max-age=3600, s-maxage=86400', // CDN caches longer
    'Vary': 'Accept-Encoding', // Cache different versions for compression
    'ETag': \`"\${post.version}"\` // For validation
  });
  
  res.json(post);
});`,
        language: 'typescript',
      },
      {
        heading: 'Cache Invalidation',
        content: [
          'Hardest problem in caching: "There are only two hard things in Computer Science: cache invalidation and naming things."',
          '',
          'Strategies:',
          '• TTL-based: Cache expires automatically after time period',
          '• Event-based: Invalidate cache when data changes',
          '• Version-based: Include version in cache key, bump on update',
          '• Tag-based: Group related cache entries, invalidate by tag',
          '',
          'Best practice: Use TTL as safety net + explicit invalidation on updates',
        ],
      },
      {
        heading: 'Cache Warming',
        content: [
          'Pre-populating cache with frequently accessed data before users request it.',
          'Prevents "cold start" problem where initial requests are slow.',
          'Strategies: Warmup job on deployment, background refresh, predictive pre-loading.',
          'Example: Pre-cache homepage data, trending products, user profiles for active users.',
        ],
      },
    ],
    keyPoints: [
      'Caching reduces latency and backend load by storing frequently accessed data',
      'Client-side: Browser cache, LocalStorage (fastest, but limited control)',
      'Server-side: Redis, Memcached (full control, shared across users)',
      'CDN: Global edge caching (best for static assets, reduces origin load)',
      'Cache invalidation is challenging - use TTL + explicit invalidation',
      'Choose cache-aside for flexibility, write-through for consistency',
    ],
    summary:
      'Caching is a critical technique for improving system performance and scalability. By storing data at multiple layers - client browsers, server memory, and CDN edge locations - you can dramatically reduce latency and backend load. Understanding when and how to cache, along with proper invalidation strategies, is essential for building high-performance distributed systems.',
  },

  'database-scaling-replication-sharding': {
    title: 'Database Scaling (Replication / Sharding)',
    introduction:
      'As applications grow, databases often become bottlenecks. Database scaling techniques like replication and sharding distribute data and queries across multiple database instances to handle increased load, improve performance, and ensure high availability.',
    sections: [
      {
        heading: 'Database Scaling Challenges',
        content: [
          'Single database limitations: CPU, memory, disk I/O, network bandwidth all have limits.',
          'Read/write bottlenecks: As traffic grows, a single database can\'t handle all queries.',
          'Storage constraints: Data volume grows beyond single server capacity.',
          'High availability: Single database is a single point of failure.',
          'Geographic distribution: Users worldwide need low-latency access.',
        ],
      },
      {
        heading: 'Database Replication',
        content: [
          'Replication copies data from one database (primary/master) to one or more databases (replicas/slaves).',
          'Purpose: Distribute read load, improve availability, create backups.',
          'All writes go to the primary; reads can be distributed across replicas.',
          'Data is synchronized from primary to replicas (typically milliseconds delay).',
        ],
      },
      {
        heading: 'Types of Replication',
        content: [
          'Primary-Replica (Master-Slave):',
          '• One primary handles all writes',
          '• Multiple replicas handle reads',
          '• Asynchronous or synchronous replication',
          '• Best for: Read-heavy workloads',
          '',
          'Primary-Primary (Master-Master):',
          '• Multiple primaries, each can handle reads and writes',
          '• More complex conflict resolution needed',
          '• Better write scalability',
          '• Best for: Multi-region deployments',
          '',
          'Synchronous vs Asynchronous:',
          '• Synchronous: Ensures replicas have data before write completes (slower, consistent)',
          '• Asynchronous: Faster writes, but temporary inconsistency possible (eventual consistency)',
        ],
      },
      {
        heading: 'Replication Benefits and Challenges',
        content: [
          'Benefits:',
          '• Improved read performance by distributing queries',
          '• High availability - if primary fails, promote a replica',
          '• Geographic distribution - place replicas near users',
          '• Backup and disaster recovery',
          '',
          'Challenges:',
          '• Replication lag - replicas may be slightly behind primary',
          '• Complexity in application logic - routing reads vs writes',
          '• Data consistency issues with async replication',
          '• Failover complexity when primary goes down',
        ],
      },
      {
        heading: 'Database Sharding',
        content: [
          'Sharding partitions data across multiple database instances (shards).',
          'Each shard holds a subset of the total data, not a full copy.',
          'Enables horizontal scaling for both reads and writes.',
          'Each shard operates independently - query routers direct requests to appropriate shard.',
        ],
      },
      {
        heading: 'Sharding Strategies',
        content: [
          'Hash-Based Sharding:',
          '• Hash user ID or key to determine shard',
          '• Example: shard = hash(user_id) % num_shards',
          '• Pros: Even distribution, simple logic',
          '• Cons: Hard to rebalance when adding shards, related data may scatter',
          '',
          'Range-Based Sharding:',
          '• Partition by key ranges (e.g., users A-M on shard1, N-Z on shard2)',
          '• Pros: Range queries stay within one shard, easy to add shards',
          '• Cons: Uneven distribution possible, hot spots if data skews',
          '',
          'Geographic Sharding:',
          '• Partition by location (US users → US shard, EU users → EU shard)',
          '• Pros: Low latency for regional users, compliance with data laws',
          '• Cons: Imbalanced load if user distribution uneven',
          '',
          'Directory-Based Sharding:',
          '• Lookup table maps keys to shards',
          '• Pros: Flexible, can rebalance easily',
          '• Cons: Lookup table is a bottleneck and single point of failure',
        ],
      },
      {
        heading: 'Sharding Benefits and Challenges',
        content: [
          'Benefits:',
          '• Scales both reads and writes horizontally',
          '• No single database bottleneck',
          '• Can add capacity by adding more shards',
          '• Isolates failures - one shard failure doesn\'t affect others',
          '',
          'Challenges:',
          '• Complex application logic - shard routing, cross-shard queries',
          '• Joins across shards are difficult and expensive',
          '• Resharding (rebalancing data) is complex',
          '• Transaction support limited - distributed transactions are hard',
          '• Choosing shard key is critical and hard to change',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Implementation of replication and sharding',
        codeExample: `// ===== DATABASE REPLICATION =====

// Primary-Replica Setup with Connection Pool
class DatabaseConnectionPool {
  private primary: Database;
  private replicas: Database[];
  private replicaIndex: number = 0;

  constructor(primaryConfig, replicaConfigs) {
    this.primary = new Database(primaryConfig);
    this.replicas = replicaConfigs.map(config => new Database(config));
  }

  // All writes go to primary
  async write(query: string, params: any[]): Promise<any> {
    return await this.primary.query(query, params);
  }

  // Reads distributed across replicas (Round Robin)
  async read(query: string, params: any[]): Promise<any> {
    if (this.replicas.length === 0) {
      return await this.primary.query(query, params);
    }

    const replica = this.replicas[this.replicaIndex];
    this.replicaIndex = (this.replicaIndex + 1) % this.replicas.length;
    
    try {
      return await replica.query(query, params);
    } catch (error) {
      // Fallback to primary if replica fails
      console.error('Replica query failed, falling back to primary');
      return await this.primary.query(query, params);
    }
  }
}

// Usage in application
class UserRepository {
  constructor(private db: DatabaseConnectionPool) {}

  // Read operation - goes to replica
  async getUser(userId: string) {
    return await this.db.read(
      'SELECT * FROM users WHERE id = ?',
      [userId]
    );
  }

  // Write operation - goes to primary
  async createUser(userData: any) {
    return await this.db.write(
      'INSERT INTO users SET ?',
      [userData]
    );
  }

  async updateUser(userId: string, updates: any) {
    return await this.db.write(
      'UPDATE users SET ? WHERE id = ?',
      [updates, userId]
    );
  }
}

// Handling Replication Lag
class UserService {
  constructor(private repo: UserRepository, private cache: Redis) {}

  async updateUserProfile(userId: string, updates: any) {
    // Write to primary
    await this.repo.updateUser(userId, updates);
    
    // Invalidate cache to avoid serving stale data from replica
    await this.cache.del(\`user:\${userId}\`);
    
    // Option 1: Read from primary immediately after write
    const user = await this.repo.db.write(
      'SELECT * FROM users WHERE id = ?',
      [userId]
    );
    
    // Option 2: Cache the updated data
    await this.cache.setex(\`user:\${userId}\`, 300, JSON.stringify(user));
    
    return user;
  }
}

// ===== DATABASE SHARDING =====

// Hash-Based Sharding Implementation
class ShardManager {
  private shards: Database[];
  private numShards: number;

  constructor(shardConfigs: DatabaseConfig[]) {
    this.shards = shardConfigs.map(config => new Database(config));
    this.numShards = this.shards.length;
  }

  // Hash function to determine shard
  private getShardIndex(key: string): number {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = ((hash << 5) - hash) + key.charCodeAt(i);
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash) % this.numShards;
  }

  getShard(key: string): Database {
    const index = this.getShardIndex(key);
    return this.shards[index];
  }

  async query(shardKey: string, query: string, params: any[]) {
    const shard = this.getShard(shardKey);
    return await shard.query(query, params);
  }

  // For queries that need to hit all shards
  async queryAllShards(query: string, params: any[]) {
    const promises = this.shards.map(shard => 
      shard.query(query, params)
    );
    const results = await Promise.all(promises);
    return results.flat(); // Combine results from all shards
  }
}

// Sharded User Repository
class ShardedUserRepository {
  constructor(private shardManager: ShardManager) {}

  async getUser(userId: string) {
    // Route to specific shard based on user ID
    return await this.shardManager.query(
      userId,
      'SELECT * FROM users WHERE id = ?',
      [userId]
    );
  }

  async createUser(userData: any) {
    const userId = userData.id;
    return await this.shardManager.query(
      userId,
      'INSERT INTO users SET ?',
      [userData]
    );
  }

  // Cross-shard query (expensive!)
  async getAllActiveUsers() {
    // This hits all shards - avoid if possible
    return await this.shardManager.queryAllShards(
      'SELECT * FROM users WHERE status = ?',
      ['active']
    );
  }

  // Better approach: Maintain global index or use aggregation service
  async getActiveUserCount() {
    const counts = await this.shardManager.queryAllShards(
      'SELECT COUNT(*) as count FROM users WHERE status = ?',
      ['active']
    );
    return counts.reduce((sum, result) => sum + result.count, 0);
  }
}

// Range-Based Sharding (Alternative)
class RangeShardManager {
  private shards: Array<{ min: string, max: string, db: Database }>;

  constructor(shardRanges) {
    // Example: [
    //   { min: 'A', max: 'M', db: shard1 },
    //   { min: 'N', max: 'Z', db: shard2 }
    // ]
    this.shards = shardRanges;
  }

  getShard(key: string): Database {
    const firstChar = key[0].toUpperCase();
    const shard = this.shards.find(s => 
      firstChar >= s.min && firstChar <= s.max
    );
    return shard ? shard.db : this.shards[0].db;
  }
}

// Consistent Hashing for Better Resharding
class ConsistentHashShardManager {
  private ring: Map<number, Database>;
  private shards: Database[];
  private virtualNodes: number = 150; // Virtual nodes per shard

  constructor(shards: Database[]) {
    this.shards = shards;
    this.ring = new Map();
    this.buildHashRing();
  }

  private hash(key: string): number {
    // Simple hash function
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = ((hash << 5) - hash) + key.charCodeAt(i);
    }
    return Math.abs(hash);
  }

  private buildHashRing(): void {
    // Create virtual nodes for each shard
    this.shards.forEach((shard, shardIndex) => {
      for (let i = 0; i < this.virtualNodes; i++) {
        const virtualKey = \`shard-\${shardIndex}-vnode-\${i}\`;
        const position = this.hash(virtualKey);
        this.ring.set(position, shard);
      }
    });
  }

  getShard(key: string): Database {
    const position = this.hash(key);
    
    // Find first node in ring >= position
    const sortedKeys = Array.from(this.ring.keys()).sort((a, b) => a - b);
    const index = sortedKeys.findIndex(k => k >= position);
    
    if (index === -1) {
      // Wrap around to first node
      return this.ring.get(sortedKeys[0])!;
    }
    
    return this.ring.get(sortedKeys[index])!;
  }
}`,
        language: 'typescript',
      },
      {
        heading: 'Choosing Between Replication and Sharding',
        content: [
          'Use Replication When:',
          '• Read-heavy workload (90%+ reads)',
          '• Data size fits on single server',
          '• Need high availability and disaster recovery',
          '• Geographic distribution for read performance',
          '',
          'Use Sharding When:',
          '• Data too large for single server',
          '• Write-heavy workload that single server can\'t handle',
          '• Need to scale beyond replica limits',
          '• Can partition data logically (by user, region, tenant)',
          '',
          'Use Both:',
          '• Large-scale systems often use both: shard for horizontal scaling, replicate each shard for read scaling and availability',
        ],
      },
      {
        heading: 'Real-World Examples',
        content: [
          'Instagram: Shards data by user ID, each shard has replicas for availability',
          'Twitter: Uses sharding for tweets, timeline data partitioned by user',
          'MongoDB: Built-in support for both replication (replica sets) and sharding',
          'YouTube: Video metadata sharded, with CDN for video content delivery',
        ],
      },
    ],
    keyPoints: [
      'Replication copies entire database to multiple servers for read scaling and availability',
      'Sharding partitions data across multiple servers for horizontal scaling of both reads and writes',
      'Replication is simpler but limited; sharding is complex but scales indefinitely',
      'Choose shard key carefully - it\'s hard to change and affects query patterns',
      'Large systems often combine both: replicate each shard for best of both worlds',
    ],
    summary:
      'Database scaling uses replication and sharding to handle growing data and traffic. Replication distributes read load and provides high availability by copying data to multiple servers. Sharding partitions data across servers to scale both reads and writes horizontally. While replication is simpler and suited for read-heavy workloads, sharding enables unlimited scaling at the cost of increased complexity. Most large-scale systems use both techniques together.',
  },
}