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

export const dbmsLessons: Record<string, LessonContent> = {
  'dbms-architecture-and-components': {
    title: 'DBMS Architecture & Components',
    introduction:
      'DBMS architecture defines the structure and organization of a database management system. Understanding the architecture helps in designing efficient database systems and optimizing performance.',
    sections: [
      {
        heading: 'What is DBMS Architecture?',
        content: [
          'DBMS architecture refers to the structural design and components that work together to manage and maintain databases effectively.',
          'It defines how data is organized, stored, accessed, and managed within the system.',
          'The architecture includes components like the database engine, query processor, storage manager, and transaction manager.',
        ],
      },
      {
        heading: 'Three-Level Architecture (ANSI/SPARC)',
        content: [
          'Internal/Physical Level: Deals with physical storage of data on disk, including file structures, indexes, and access paths. This layer is concerned with how data is actually stored.',
          'Conceptual/Logical Level: Defines the logical structure of the entire database, including tables, relationships, and constraints. It hides physical storage details and focuses on what data is stored.',
          'External/View Level: Provides customized views of the database for different users. Each user or application can have their own view without worrying about the complete database structure.',
        ],
      },
      {
        heading: 'Key Components of DBMS',
        content: [
          'Database Engine: The core component that handles data storage, retrieval, and management. It processes queries and enforces rules.',
          'Query Processor: Interprets and executes SQL queries by translating them into efficient execution plans. Includes the DML compiler and query optimizer.',
          'Storage Manager: Organizes how data is physically stored on disk and manages buffer pools, file organization, and disk space allocation.',
          'Transaction Manager: Ensures ACID properties are maintained and manages concurrent access to data.',
          'Metadata/Data Dictionary: Stores information about the database structure, tables, columns, constraints, and relationships.',
        ],
      },
      {
        heading: 'Tier Architecture',
        content: [
          '1-Tier Architecture: All components reside on a single system. Database, application, and user interface are on the same machine. Used mainly for development and testing.',
          '2-Tier Architecture: Client-server model where the client handles the user interface and the server manages the database. Direct communication between client and database.',
          '3-Tier Architecture: Adds an application/middleware layer between client and database. The presentation layer (client), application layer (business logic), and data layer (database) are separated. This improves scalability, security, and maintainability.',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Conceptual view of DBMS architecture layers:',
        codeExample: `// External Level - User Views
CREATE VIEW CustomerOrders AS
SELECT c.customer_name, o.order_id, o.order_date, o.total_amount
FROM Customers c
JOIN Orders o ON c.customer_id = o.customer_id;

// Conceptual Level - Logical Schema
CREATE TABLE Customers (
  customer_id INT PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE,
  created_date DATE
);

CREATE TABLE Orders (
  order_id INT PRIMARY KEY,
  customer_id INT,
  order_date DATE,
  total_amount DECIMAL(10, 2),
  FOREIGN KEY (customer_id) REFERENCES Customers(customer_id)
);

// Internal Level - Physical Storage (conceptual representation)
-- Index for faster lookups
CREATE INDEX idx_customer_email ON Customers(email);
CREATE INDEX idx_order_date ON Orders(order_date);

-- Partitioning for large tables (physical optimization)
-- This would be handled by the storage manager`,
        language: 'sql',
      },
    ],
    keyPoints: [
      'DBMS architecture separates physical storage from logical organization and user views',
      'Three-level architecture (internal, conceptual, external) provides data independence',
      'Key components include database engine, query processor, storage manager, and transaction manager',
      '3-tier architecture improves scalability and security by separating presentation, logic, and data layers',
    ],
    summary:
      'DBMS architecture defines how database systems are structured and organized. The three-level architecture provides data independence, while tier architecture determines how components are distributed. Understanding these concepts is essential for designing efficient and scalable database systems.',
  },
  'data-models-relational-nosql': {
    title: 'Data Models (Relational / NoSQL)',
    introduction:
      'Data models define how data is structured, stored, and manipulated in a database. The two main paradigms are relational databases (SQL) and NoSQL databases, each suited for different use cases.',
    sections: [
      {
        heading: 'Relational Data Model',
        content: [
          'The relational model organizes data into tables (relations) with rows (tuples) and columns (attributes).',
          'Data is structured and follows a predefined schema. Tables are linked through relationships using primary and foreign keys.',
          'Follows normalization rules to reduce redundancy and ensure data integrity.',
          'Supports ACID properties (Atomicity, Consistency, Isolation, Durability) for reliable transactions.',
          'Uses SQL (Structured Query Language) for data manipulation and querying.',
        ],
      },
      {
        heading: 'Characteristics of Relational Databases',
        content: [
          'Schema-on-Write: The schema must be defined upfront before storing any data.',
          'Vertical Scaling: Traditionally scales by adding more power to the existing hardware.',
          'Strong Consistency: Guarantees immediate consistency across all transactions.',
          'Complex Queries: Excellent support for complex joins, aggregations, and multi-table queries.',
          'Examples: MySQL, PostgreSQL, Oracle, SQL Server, SQLite.',
        ],
      },
      {
        heading: 'NoSQL Data Models',
        content: [
          'NoSQL databases provide flexible, schema-less data models optimized for specific use cases.',
          'Document-Based: Stores data as JSON/BSON documents (MongoDB, CouchDB). Great for hierarchical data.',
          'Key-Value: Simple key-value pairs for fast lookups (Redis, DynamoDB). Ideal for caching and sessions.',
          'Column-Family: Organizes data into column families (Cassandra, HBase). Optimized for write-heavy workloads and analytics.',
          'Graph: Stores nodes and edges to represent relationships (Neo4j). Perfect for social networks and recommendation systems.',
        ],
      },
      {
        heading: 'Key Differences',
        content: [
          'Data Structure: Relational uses fixed tables; NoSQL uses flexible models (documents, key-value, graphs)',
          'Schema: Relational requires predefined schema; NoSQL allows dynamic, schema-less design',
          'Scalability: Relational scales vertically; NoSQL scales horizontally across multiple servers',
          'Consistency: Relational follows ACID; NoSQL often follows BASE (Basically Available, Soft-state, Eventual consistency)',
          'Query Language: Relational uses SQL; NoSQL uses various query methods depending on the database type',
        ],
      },
      {
        heading: 'When to Use Each',
        content: [
          'Use Relational When: Data is structured and relationships are important, ACID compliance is critical, complex queries and joins are needed, data integrity is paramount (banking, finance)',
          'Use NoSQL When: Data is unstructured or semi-structured, horizontal scalability is required, schema flexibility is needed, high availability and performance are prioritized over immediate consistency (social media, IoT, real-time analytics)',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Comparison of relational and document-based models:',
        codeExample: `-- Relational Model (SQL)
CREATE TABLE Users (
  user_id INT PRIMARY KEY,
  username VARCHAR(50) NOT NULL,
  email VARCHAR(100) UNIQUE
);

CREATE TABLE Posts (
  post_id INT PRIMARY KEY,
  user_id INT,
  title VARCHAR(200),
  content TEXT,
  created_at TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

-- Query with JOIN
SELECT u.username, p.title, p.created_at
FROM Users u
JOIN Posts p ON u.user_id = p.user_id
WHERE u.user_id = 1;

// NoSQL Document Model (MongoDB)
// Data is denormalized and stored together
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "username": "john_doe",
  "email": "john@example.com",
  "posts": [
    {
      "post_id": 1,
      "title": "First Post",
      "content": "Hello World",
      "created_at": ISODate("2024-01-15T10:00:00Z")
    },
    {
      "post_id": 2,
      "title": "Second Post",
      "content": "Learning NoSQL",
      "created_at": ISODate("2024-01-16T14:30:00Z")
    }
  ]
}

// Query in MongoDB
db.users.find({ 
  username: "john_doe" 
}, { 
  username: 1, 
  "posts.title": 1, 
  "posts.created_at": 1 
})`,
        language: 'javascript',
      },
    ],
    keyPoints: [
      'Relational databases use structured tables with predefined schemas and support complex queries',
      'NoSQL databases offer flexible data models optimized for specific use cases',
      'Relational databases prioritize consistency and ACID compliance; NoSQL prioritizes availability and scalability',
      'Choose the data model based on your data structure, scalability needs, and consistency requirements',
    ],
    summary:
      'Relational and NoSQL databases represent different approaches to data modeling. Relational databases excel at structured data with complex relationships, while NoSQL databases provide flexibility and scalability for unstructured data. Understanding both models helps in choosing the right database for specific application requirements.',
  },
  'er-diagrams-and-schema-design': {
    title: 'ER Diagrams & Schema Design',
    introduction:
      'Entity-Relationship (ER) diagrams are visual tools used to design database schemas. They help in modeling the structure of a database by representing entities, attributes, and relationships, making it easier to plan and communicate database designs.',
    sections: [
      {
        heading: 'What is an ER Diagram?',
        content: [
          'An ER diagram is a visual representation of the database structure showing how entities relate to each other.',
          'Developed by Peter Chen in 1976, ER diagrams provide a unified view of data for database design.',
          'They are used to design or analyze relational databases by illustrating entities, relationships, and attributes.',
          'ER diagrams help in translating business requirements into database structures.',
        ],
      },
      {
        heading: 'Core Components',
        content: [
          'Entities: Objects or concepts about which data is stored (represented as rectangles). Examples: Customer, Product, Order.',
          'Attributes: Properties or characteristics of entities (represented as ovals). Examples: customer_name, email, price.',
          'Relationships: Associations between entities (represented as diamonds). Examples: "Customer places Order", "Student enrolls in Course".',
          'Primary Keys: Unique identifiers for entities (underlined in ER diagrams).',
          'Foreign Keys: Attributes that reference primary keys of other entities to establish relationships.',
        ],
      },
      {
        heading: 'Types of Relationships',
        content: [
          'One-to-One (1:1): Each entity in A is associated with at most one entity in B. Example: Person has one Passport.',
          'One-to-Many (1:N): Each entity in A can be associated with multiple entities in B, but each entity in B is associated with only one entity in A. Example: Customer places many Orders.',
          'Many-to-Many (M:N): Entities in both sets can be associated with multiple entities in the other set. Example: Students enroll in many Courses, and Courses have many Students.',
        ],
      },
      {
        heading: 'Cardinality Notation',
        content: [
          'Cardinality defines the numerical relationship between entities.',
          'Crow\'s Foot Notation: Uses symbols to represent relationships - one (|), many (crow\'s foot), zero or one (O|), zero or many (O<).',
          'Min-Max Notation: Shows minimum and maximum occurrences (e.g., 1..*, 0..1).',
          'Example: A Department has 1..* Employees (at least one employee, possibly more).',
        ],
      },
      {
        heading: 'Types of ER Diagrams',
        content: [
          'Conceptual ERD: High-level, abstract view showing main entities and relationships. No details about attributes or data types. Used for business analysis.',
          'Logical ERD: More detailed, includes entities, attributes, primary keys, and relationships. Independent of physical implementation.',
          'Physical ERD: Complete blueprint for database implementation. Includes data types, constraints, indexes, and all implementation details.',
        ],
      },
      {
        heading: 'Strong vs Weak Entities',
        content: [
          'Strong Entity: Can be uniquely identified by its own attributes. Has a primary key. Represented by single rectangle.',
          'Weak Entity: Cannot be uniquely identified by its own attributes alone. Depends on a strong entity (identifying entity). Represented by double rectangle. Example: A Room entity is weak without a Building entity.',
        ],
      },
      {
        heading: 'Schema Design Process',
        content: [
          '1. Identify Entities: Determine the main objects or concepts in your system.',
          '2. Define Attributes: List properties for each entity and identify primary keys.',
          '3. Establish Relationships: Determine how entities are related and define cardinality.',
          '4. Normalize the Design: Apply normalization rules to reduce redundancy.',
          '5. Review and Refine: Check for completeness, consistency, and efficiency.',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Converting an ER diagram to SQL schema:',
        codeExample: `-- ER Diagram Scenario:
-- Entities: Customer, Order, Product
-- Relationships: Customer (1) places (M) Order
--               Order (M) contains (M) Product (Many-to-Many)

-- Strong Entity: Customer
CREATE TABLE Customer (
  customer_id INT PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  phone VARCHAR(20),
  created_date DATE DEFAULT CURRENT_DATE
);

-- Strong Entity: Product
CREATE TABLE Product (
  product_id INT PRIMARY KEY,
  product_name VARCHAR(200) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  stock_quantity INT DEFAULT 0,
  category VARCHAR(50)
);

-- Strong Entity: Order (One-to-Many with Customer)
CREATE TABLE CustomerOrder (
  order_id INT PRIMARY KEY,
  customer_id INT NOT NULL,
  order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  total_amount DECIMAL(10, 2),
  status VARCHAR(20) DEFAULT 'Pending',
  FOREIGN KEY (customer_id) REFERENCES Customer(customer_id)
    ON DELETE CASCADE
);

-- Junction Table for Many-to-Many (Order-Product)
CREATE TABLE OrderItem (
  order_item_id INT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  unit_price DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES CustomerOrder(order_id)
    ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES Product(product_id)
    ON DELETE RESTRICT,
  UNIQUE(order_id, product_id)  -- Prevent duplicate products in same order
);

-- Weak Entity Example: Building and Room
CREATE TABLE Building (
  building_id INT PRIMARY KEY,
  building_name VARCHAR(100) NOT NULL,
  address VARCHAR(200)
);

CREATE TABLE Room (
  room_number VARCHAR(10),
  building_id INT,
  room_type VARCHAR(50),
  capacity INT,
  PRIMARY KEY (room_number, building_id),  -- Composite key
  FOREIGN KEY (building_id) REFERENCES Building(building_id)
    ON DELETE CASCADE
);`,
        language: 'sql',
      },
    ],
    keyPoints: [
      'ER diagrams visually represent database structure with entities, relationships, and attributes',
      'Three types of ER diagrams serve different purposes: conceptual, logical, and physical',
      'Relationships can be one-to-one, one-to-many, or many-to-many',
      'Proper schema design starts with ER modeling and follows with normalization',
    ],
    summary:
      'ER diagrams are essential tools for database design, providing a visual representation of data structures and relationships. By understanding entities, attributes, relationships, and cardinality, you can design efficient database schemas that accurately model real-world scenarios and support application requirements.',
  },
  'keys-and-constraints-primary-foreign-unique': {
    title: 'Keys & Constraints (Primary / Foreign / Unique)',
    introduction:
      'Database keys and constraints are fundamental concepts that ensure data integrity, enforce relationships, and maintain consistency. They define rules for organizing and validating data in relational databases.',
    sections: [
      {
        heading: 'What are Database Keys?',
        content: [
          'Keys are attributes or sets of attributes that uniquely identify rows in a table.',
          'They establish relationships between tables and ensure data integrity.',
          'Keys help in efficient data retrieval and maintaining referential integrity.',
          'Different types of keys serve different purposes in database design.',
        ],
      },
      {
        heading: 'Primary Key',
        content: [
          'A primary key uniquely identifies each row in a table. No two rows can have the same primary key value.',
          'Primary keys cannot contain NULL values - every row must have a valid primary key.',
          'A table can have only one primary key, but it can be composite (multiple columns).',
          'Primary keys are automatically indexed for faster data retrieval.',
          'Example: employee_id, student_id, order_id',
        ],
      },
      {
        heading: 'Foreign Key',
        content: [
          'A foreign key is a column (or set of columns) that references the primary key of another table.',
          'Foreign keys establish and enforce relationships between tables.',
          'They ensure referential integrity - you cannot insert a value that doesn\'t exist in the referenced table.',
          'Foreign keys can accept NULL values (unless specified NOT NULL).',
          'Cascade actions can be defined: ON DELETE CASCADE, ON UPDATE CASCADE, ON DELETE SET NULL, etc.',
        ],
      },
      {
        heading: 'Unique Key',
        content: [
          'A unique key ensures that all values in a column (or set of columns) are distinct.',
          'Unlike primary keys, unique keys can contain NULL values (usually one NULL is allowed).',
          'A table can have multiple unique constraints.',
          'Unique keys are automatically indexed for efficient lookups.',
          'Example: email addresses, SSN, username',
        ],
      },
      {
        heading: 'Other Types of Keys',
        content: [
          'Candidate Key: Any column or set of columns that can uniquely identify a row. One candidate key is chosen as the primary key.',
          'Composite Key: A key that consists of two or more columns to uniquely identify a row.',
          'Super Key: A set of one or more columns that can uniquely identify a row (includes candidate keys and any additional columns).',
          'Alternate Key: Candidate keys that were not chosen as the primary key.',
        ],
      },
      {
        heading: 'Database Constraints',
        content: [
          'NOT NULL: Ensures a column cannot have NULL values.',
          'UNIQUE: Ensures all values in a column are different.',
          'PRIMARY KEY: Combination of NOT NULL and UNIQUE. Uniquely identifies each row.',
          'FOREIGN KEY: Ensures referential integrity between tables.',
          'CHECK: Validates that values in a column meet a specific condition.',
          'DEFAULT: Provides a default value for a column when no value is specified.',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Demonstrating keys and constraints:',
        codeExample: `-- Primary Key Example
CREATE TABLE Employee (
  employee_id INT PRIMARY KEY,  -- Single column primary key
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  email VARCHAR(100) UNIQUE,  -- Unique constraint
  hire_date DATE DEFAULT CURRENT_DATE,
  salary DECIMAL(10, 2) CHECK (salary > 0),  -- CHECK constraint
  department_id INT
);

-- Composite Primary Key Example
CREATE TABLE Enrollment (
  student_id INT,
  course_id INT,
  enrollment_date DATE,
  grade VARCHAR(2),
  PRIMARY KEY (student_id, course_id),  -- Composite primary key
  CHECK (grade IN ('A', 'B', 'C', 'D', 'F'))
);

-- Foreign Key Example with Cascade Actions
CREATE TABLE Department (
  department_id INT PRIMARY KEY,
  department_name VARCHAR(100) NOT NULL UNIQUE,
  location VARCHAR(100)
);

-- Adding foreign key to Employee table
ALTER TABLE Employee
ADD CONSTRAINT fk_employee_department
FOREIGN KEY (department_id) 
REFERENCES Department(department_id)
ON DELETE SET NULL  -- Set to NULL if department is deleted
ON UPDATE CASCADE;  -- Update if department_id changes

-- Multiple Constraints Example
CREATE TABLE Product (
  product_id INT AUTO_INCREMENT PRIMARY KEY,
  product_name VARCHAR(200) NOT NULL,
  sku VARCHAR(50) UNIQUE NOT NULL,  -- Both UNIQUE and NOT NULL
  price DECIMAL(10, 2) CHECK (price >= 0),
  stock_quantity INT DEFAULT 0 CHECK (stock_quantity >= 0),
  category_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES Category(category_id)
    ON DELETE RESTRICT  -- Prevent deletion if products exist
);

-- Unique Constraint on Multiple Columns
CREATE TABLE UserLogin (
  user_id INT PRIMARY KEY,
  username VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL,
  UNIQUE (username, email)  -- Combination must be unique
);

-- Adding Constraints to Existing Tables
ALTER TABLE Employee
ADD CONSTRAINT unique_email UNIQUE (email);

ALTER TABLE Employee
ADD CONSTRAINT check_salary CHECK (salary BETWEEN 30000 AND 500000);`,
        language: 'sql',
      },
    ],
    keyPoints: [
      'Primary keys uniquely identify rows and cannot be NULL',
      'Foreign keys establish relationships and enforce referential integrity',
      'Unique constraints ensure distinct values but allow NULL',
      'Constraints validate data and maintain database integrity',
      'Proper use of keys and constraints prevents data inconsistencies',
    ],
    summary:
      'Keys and constraints are essential for maintaining data integrity in relational databases. Primary keys uniquely identify records, foreign keys establish relationships between tables, and various constraints enforce data validation rules. Understanding and properly implementing these concepts is crucial for designing robust and reliable database systems.',
  },
  'normalization-1nf-2nf-3nf-bcnf': {
    title: 'Normalization (1NF, 2NF, 3NF, BCNF)',
    introduction:
      'Database normalization is a systematic process of organizing data to reduce redundancy and improve data integrity. It involves decomposing tables into smaller, well-structured tables while preserving relationships through normal forms.',
    sections: [
      {
        heading: 'What is Normalization?',
        content: [
          'Normalization is the process of structuring a database to minimize redundancy and dependency.',
          'It organizes data into tables according to a series of normal forms, each with stricter requirements.',
          'The goal is to eliminate insertion, update, and deletion anomalies.',
          'Normalization improves data consistency, reduces storage space, and makes maintenance easier.',
        ],
      },
      {
        heading: 'First Normal Form (1NF)',
        content: [
          'A table is in 1NF if it meets these criteria:',
          '• All columns contain atomic (indivisible) values - no lists or arrays in a single cell',
          '• Each row is unique and can be identified by a primary key',
          '• Each column contains values of a single type',
          '• The order of rows and columns doesn\'t matter',
          'Example violation: A "phone_numbers" column containing "555-1234, 555-5678"',
          'Solution: Create separate rows for each phone number or a separate phone_numbers table.',
        ],
      },
      {
        heading: 'Second Normal Form (2NF)',
        content: [
          'A table is in 2NF if:',
          '• It is already in 1NF',
          '• All non-key attributes are fully functionally dependent on the entire primary key',
          '• Eliminates partial dependencies (when an attribute depends on only part of a composite primary key)',
          'Example violation: In a table with composite key (student_id, course_id), if student_name depends only on student_id',
          'Solution: Move partially dependent attributes to separate tables.',
        ],
      },
      {
        heading: 'Third Normal Form (3NF)',
        content: [
          'A table is in 3NF if:',
          '• It is already in 2NF',
          '• No transitive dependencies exist (non-key attributes should not depend on other non-key attributes)',
          '• Every non-key attribute must depend only on the primary key',
          'Example violation: employee_id → department_id → department_name (department_name depends on department_id, not directly on employee_id)',
          'Solution: Create a separate department table with department_id as the primary key.',
        ],
      },
      {
        heading: 'Boyce-Codd Normal Form (BCNF)',
        content: [
          'BCNF is a stricter version of 3NF, sometimes called 3.5NF:',
          '• A table is in BCNF if it is in 3NF',
          '• For every functional dependency X → Y, X must be a super key',
          '• Every determinant must be a candidate key',
          'BCNF resolves anomalies that can occur even in 3NF tables with multiple candidate keys.',
          'Most 3NF tables are already in BCNF, but not always.',
        ],
      },
      {
        heading: 'Benefits and Trade-offs',
        content: [
          'Benefits: Eliminates redundancy, prevents anomalies, improves data integrity, easier maintenance, better storage efficiency',
          'Trade-offs: More tables mean more joins, which can impact query performance. Sometimes denormalization is used for read-heavy applications.',
          'Best Practice: Normalize to 3NF or BCNF for transactional databases, consider denormalization for analytical/reporting databases.',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Normalization process from unnormalized to BCNF:',
        codeExample: `-- Unnormalized Table (Violates 1NF - has repeating groups)
-- StudentCourses: student_id, student_name, courses (comma-separated), instructors (comma-separated)

-- 1NF: Atomic values, each row unique
CREATE TABLE StudentCourses_1NF (
  student_id INT,
  student_name VARCHAR(100),
  course_id VARCHAR(10),
  course_name VARCHAR(100),
  instructor VARCHAR(100),
  PRIMARY KEY (student_id, course_id)
);

-- Problem: Partial dependency - student_name depends only on student_id
-- (not on the full composite key)

-- 2NF: Remove partial dependencies
CREATE TABLE Students (
  student_id INT PRIMARY KEY,
  student_name VARCHAR(100) NOT NULL
);

CREATE TABLE Courses (
  course_id VARCHAR(10) PRIMARY KEY,
  course_name VARCHAR(100) NOT NULL,
  instructor VARCHAR(100)
);

CREATE TABLE Enrollments (
  student_id INT,
  course_id VARCHAR(10),
  enrollment_date DATE,
  grade VARCHAR(2),
  PRIMARY KEY (student_id, course_id),
  FOREIGN KEY (student_id) REFERENCES Students(student_id),
  FOREIGN KEY (course_id) REFERENCES Courses(course_id)
);

-- Problem: Transitive dependency in Courses table
-- course_id → instructor_id → instructor_name
-- (instructor details depend on instructor_id, not directly on course_id)

-- 3NF: Remove transitive dependencies
CREATE TABLE Instructors (
  instructor_id INT PRIMARY KEY,
  instructor_name VARCHAR(100) NOT NULL,
  department VARCHAR(100)
);

CREATE TABLE Courses_3NF (
  course_id VARCHAR(10) PRIMARY KEY,
  course_name VARCHAR(100) NOT NULL,
  instructor_id INT,
  credits INT,
  FOREIGN KEY (instructor_id) REFERENCES Instructors(instructor_id)
);

-- BCNF Example: 
-- If a table has attributes (professor_id, course_id, department)
-- where {professor_id, course_id} is primary key
-- but professor_id → department (professor determines department)
-- This violates BCNF because professor_id is not a super key

-- Original (violates BCNF)
CREATE TABLE Teaching_BCNF_Violation (
  professor_id INT,
  course_id INT,
  department VARCHAR(50),
  PRIMARY KEY (professor_id, course_id)
);

-- BCNF Solution: Split into two tables
CREATE TABLE Professors (
  professor_id INT PRIMARY KEY,
  department VARCHAR(50)
);

CREATE TABLE Teaching_BCNF (
  professor_id INT,
  course_id INT,
  PRIMARY KEY (professor_id, course_id),
  FOREIGN KEY (professor_id) REFERENCES Professors(professor_id)
);`,
        language: 'sql',
      },
    ],
    keyPoints: [
      '1NF requires atomic values and unique rows with primary keys',
      '2NF eliminates partial dependencies on composite keys',
      '3NF removes transitive dependencies between non-key attributes',
      'BCNF ensures every determinant is a candidate key',
      'Normalization reduces redundancy but may require more joins',
    ],
    summary:
      'Normalization is a crucial process for designing efficient relational databases. By progressively applying normal forms (1NF, 2NF, 3NF, BCNF), we eliminate redundancy and anomalies, ensuring data integrity and consistency. While normalization improves data structure, it\'s important to balance normalization with performance requirements based on your application\'s needs.',
  },
  'sql-basics-ddl-dml-dcl-tcl': {
    title: 'SQL Basics (DDL, DML, DCL, TCL)',
    introduction:
      'SQL (Structured Query Language) is the standard language for managing relational databases. SQL commands are categorized into four main types: DDL, DML, DCL, and TCL, each serving specific purposes in database operations.',
    sections: [
      {
        heading: 'DDL - Data Definition Language',
        content: [
          'DDL commands define and modify the structure of database objects like tables, indexes, and schemas.',
          'CREATE: Creates new database objects (tables, databases, indexes, views)',
          'ALTER: Modifies existing database objects (add/drop columns, change data types)',
          'DROP: Deletes database objects permanently',
          'TRUNCATE: Removes all rows from a table but keeps the structure',
          'DDL commands are auto-committed - changes are permanent and cannot be rolled back.',
        ],
      },
      {
        heading: 'DML - Data Manipulation Language',
        content: [
          'DML commands manipulate data within existing database tables.',
          'SELECT: Retrieves data from one or more tables (also considered DQL - Data Query Language)',
          'INSERT: Adds new rows of data into a table',
          'UPDATE: Modifies existing data in a table',
          'DELETE: Removes rows from a table',
          'DML commands can be rolled back if used within a transaction.',
        ],
      },
      {
        heading: 'DCL - Data Control Language',
        content: [
          'DCL commands control access to data in the database.',
          'GRANT: Gives users specific privileges to database objects (SELECT, INSERT, UPDATE, DELETE, etc.)',
          'REVOKE: Removes previously granted privileges from users',
          'DCL ensures security by managing user permissions and access control.',
          'Example: GRANT SELECT ON employees TO user1; REVOKE INSERT ON employees FROM user2;',
        ],
      },
      {
        heading: 'TCL - Transaction Control Language',
        content: [
          'TCL commands manage transactions and ensure data consistency.',
          'COMMIT: Saves all changes made during the current transaction permanently',
          'ROLLBACK: Undoes all changes made during the current transaction',
          'SAVEPOINT: Creates a point within a transaction to which you can later roll back',
          'SET TRANSACTION: Sets properties for the current transaction (isolation level, read/write mode)',
          'TCL commands work with DML operations to ensure ACID properties.',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Examples of all SQL command categories:',
        codeExample: `-- ============================================
-- DDL (Data Definition Language)
-- ============================================

-- CREATE: Create a new database and table
CREATE DATABASE CompanyDB;

CREATE TABLE Employees (
  employee_id INT PRIMARY KEY AUTO_INCREMENT,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  email VARCHAR(100) UNIQUE,
  department VARCHAR(50),
  salary DECIMAL(10, 2),
  hire_date DATE
);

-- ALTER: Modify table structure
ALTER TABLE Employees
ADD COLUMN phone VARCHAR(20);

ALTER TABLE Employees
MODIFY COLUMN salary DECIMAL(12, 2);

ALTER TABLE Employees
DROP COLUMN phone;

-- TRUNCATE: Remove all rows but keep structure
TRUNCATE TABLE Employees;

-- DROP: Delete table permanently
DROP TABLE Employees;

-- ============================================
-- DML (Data Manipulation Language)
-- ============================================

-- INSERT: Add new records
INSERT INTO Employees (first_name, last_name, email, department, salary, hire_date)
VALUES ('John', 'Doe', 'john.doe@company.com', 'IT', 75000.00, '2024-01-15');

-- Insert multiple rows
INSERT INTO Employees (first_name, last_name, email, department, salary, hire_date)
VALUES 
  ('Jane', 'Smith', 'jane.smith@company.com', 'HR', 65000.00, '2024-02-01'),
  ('Bob', 'Johnson', 'bob.j@company.com', 'Sales', 70000.00, '2024-02-15');

-- SELECT: Retrieve data
SELECT * FROM Employees;

SELECT first_name, last_name, salary 
FROM Employees 
WHERE department = 'IT' AND salary > 70000;

-- UPDATE: Modify existing records
UPDATE Employees
SET salary = salary * 1.10
WHERE department = 'IT';

UPDATE Employees
SET department = 'Engineering'
WHERE employee_id = 1;

-- DELETE: Remove specific records
DELETE FROM Employees
WHERE hire_date < '2024-01-01';

-- ============================================
-- DCL (Data Control Language)
-- ============================================

-- GRANT: Give permissions to users
GRANT SELECT, INSERT ON Employees TO 'user1'@'localhost';

GRANT ALL PRIVILEGES ON CompanyDB.* TO 'admin_user'@'localhost';

-- REVOKE: Remove permissions
REVOKE INSERT ON Employees FROM 'user1'@'localhost';

REVOKE ALL PRIVILEGES ON CompanyDB.* FROM 'admin_user'@'localhost';

-- ============================================
-- TCL (Transaction Control Language)
-- ============================================

-- Start a transaction
START TRANSACTION;

-- Perform DML operations
INSERT INTO Employees (first_name, last_name, email, department, salary, hire_date)
VALUES ('Alice', 'Williams', 'alice.w@company.com', 'Finance', 80000.00, '2024-03-01');

UPDATE Employees
SET salary = 85000.00
WHERE email = 'alice.w@company.com';

-- Create a savepoint
SAVEPOINT before_delete;

DELETE FROM Employees
WHERE department = 'Sales';

-- Rollback to savepoint (undo delete)
ROLLBACK TO before_delete;

-- Commit all changes (make them permanent)
COMMIT;

-- Example of complete rollback
START TRANSACTION;
UPDATE Employees SET salary = 0;  -- Mistake!
ROLLBACK;  -- Undo all changes in this transaction`,
        language: 'sql',
      },
    ],
    keyPoints: [
      'DDL commands (CREATE, ALTER, DROP, TRUNCATE) define database structure',
      'DML commands (SELECT, INSERT, UPDATE, DELETE) manipulate data',
      'DCL commands (GRANT, REVOKE) control user permissions and access',
      'TCL commands (COMMIT, ROLLBACK, SAVEPOINT) manage transactions',
      'Understanding command categories helps in proper database management and security',
    ],
    summary:
      'SQL commands are categorized into DDL for structure definition, DML for data manipulation, DCL for access control, and TCL for transaction management. Mastering these categories is essential for effective database administration, development, and ensuring data integrity and security.',
  },
  'joins-subqueries-aggregations': {
    title: 'Joins, Subqueries, Aggregations',
    introduction:
      'Joins, subqueries, and aggregations are powerful SQL techniques for combining data from multiple tables, performing nested queries, and calculating summary statistics. These are essential for complex data analysis and reporting.',
    sections: [
      {
        heading: 'SQL Joins',
        content: [
          'Joins combine rows from two or more tables based on a related column between them.',
          'INNER JOIN: Returns only matching rows from both tables',
          'LEFT JOIN (LEFT OUTER JOIN): Returns all rows from the left table and matching rows from the right table. NULL for non-matching right table rows.',
          'RIGHT JOIN (RIGHT OUTER JOIN): Returns all rows from the right table and matching rows from the left table. NULL for non-matching left table rows.',
          'FULL JOIN (FULL OUTER JOIN): Returns all rows when there is a match in either table. NULL for non-matching rows.',
          'CROSS JOIN: Returns the Cartesian product of both tables (all possible combinations)',
          'SELF JOIN: Joins a table to itself to compare rows within the same table',
        ],
      },
      {
        heading: 'Subqueries',
        content: [
          'A subquery is a query nested inside another query (also called inner query or nested query).',
          'Subqueries can appear in SELECT, FROM, WHERE, and HAVING clauses.',
          'Scalar Subquery: Returns a single value. Used with comparison operators (=, <, >, etc.)',
          'Row Subquery: Returns a single row with multiple columns',
          'Table Subquery: Returns multiple rows and columns. Used with IN, EXISTS, ANY, ALL operators.',
          'Correlated Subquery: References columns from the outer query. Executed once for each row of the outer query.',
          'Non-Correlated Subquery: Independent of the outer query. Executed once.',
        ],
      },
      {
        heading: 'Aggregate Functions',
        content: [
          'Aggregate functions perform calculations on a set of values and return a single value.',
          'COUNT(): Counts the number of rows',
          'SUM(): Calculates the total sum of a numeric column',
          'AVG(): Calculates the average value',
          'MAX(): Returns the maximum value',
          'MIN(): Returns the minimum value',
          'GROUP BY: Groups rows that have the same values in specified columns',
          'HAVING: Filters groups based on aggregate conditions (WHERE filters rows before grouping)',
        ],
      },
      {
        heading: 'Common Table Expressions (CTEs)',
        content: [
          'CTEs provide a way to write auxiliary statements for use in a larger query.',
          'Defined using WITH clause, making complex queries more readable.',
          'Can be referenced multiple times in the main query.',
          'Useful for recursive queries and improving code maintainability.',
          'Example: WITH temp_table AS (SELECT ...) SELECT * FROM temp_table;',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Examples of joins, subqueries, and aggregations:',
        codeExample: `-- Sample Tables for Examples
CREATE TABLE Customers (
  customer_id INT PRIMARY KEY,
  customer_name VARCHAR(100),
  city VARCHAR(50)
);

CREATE TABLE Orders (
  order_id INT PRIMARY KEY,
  customer_id INT,
  order_date DATE,
  total_amount DECIMAL(10, 2)
);

CREATE TABLE Products (
  product_id INT PRIMARY KEY,
  product_name VARCHAR(100),
  price DECIMAL(10, 2)
);

CREATE TABLE OrderItems (
  order_id INT,
  product_id INT,
  quantity INT,
  PRIMARY KEY (order_id, product_id)
);

-- ============================================
-- JOINS
-- ============================================

-- INNER JOIN: Only customers with orders
SELECT c.customer_name, o.order_id, o.total_amount
FROM Customers c
INNER JOIN Orders o ON c.customer_id = o.customer_id;

-- LEFT JOIN: All customers, even those without orders
SELECT c.customer_name, o.order_id, o.total_amount
FROM Customers c
LEFT JOIN Orders o ON c.customer_id = o.customer_id;

-- Multiple JOINS: Get order details with product info
SELECT c.customer_name, o.order_id, p.product_name, oi.quantity
FROM Customers c
INNER JOIN Orders o ON c.customer_id = o.customer_id
INNER JOIN OrderItems oi ON o.order_id = oi.order_id
INNER JOIN Products p ON oi.product_id = p.product_id;

-- SELF JOIN: Find customers from the same city
SELECT c1.customer_name AS customer1, c2.customer_name AS customer2, c1.city
FROM Customers c1
INNER JOIN Customers c2 ON c1.city = c2.city AND c1.customer_id < c2.customer_id;

-- ============================================
-- SUBQUERIES
-- ============================================

-- Scalar Subquery: Find customers with above-average order amounts
SELECT customer_name
FROM Customers
WHERE customer_id IN (
  SELECT customer_id
  FROM Orders
  WHERE total_amount > (SELECT AVG(total_amount) FROM Orders)
);

-- Subquery in FROM clause (Derived Table)
SELECT city, AVG(order_count) AS avg_orders_per_customer
FROM (
  SELECT c.city, c.customer_id, COUNT(o.order_id) AS order_count
  FROM Customers c
  LEFT JOIN Orders o ON c.customer_id = o.customer_id
  GROUP BY c.city, c.customer_id
) AS customer_orders
GROUP BY city;

-- Correlated Subquery: Find customers who placed orders above their own average
SELECT c.customer_name, o.total_amount
FROM Customers c
INNER JOIN Orders o ON c.customer_id = o.customer_id
WHERE o.total_amount > (
  SELECT AVG(total_amount)
  FROM Orders o2
  WHERE o2.customer_id = c.customer_id
);

-- EXISTS: Find customers who have placed at least one order
SELECT customer_name
FROM Customers c
WHERE EXISTS (
  SELECT 1
  FROM Orders o
  WHERE o.customer_id = c.customer_id
);

-- ============================================
-- AGGREGATIONS
-- ============================================

-- Basic Aggregate Functions
SELECT 
  COUNT(*) AS total_orders,
  SUM(total_amount) AS total_revenue,
  AVG(total_amount) AS avg_order_value,
  MAX(total_amount) AS largest_order,
  MIN(total_amount) AS smallest_order
FROM Orders;

-- GROUP BY: Orders and revenue by customer
SELECT 
  c.customer_name,
  COUNT(o.order_id) AS order_count,
  SUM(o.total_amount) AS total_spent,
  AVG(o.total_amount) AS avg_order_value
FROM Customers c
LEFT JOIN Orders o ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.customer_name;

-- HAVING: Filter groups (customers with more than 2 orders)
SELECT 
  c.customer_name,
  COUNT(o.order_id) AS order_count
FROM Customers c
INNER JOIN Orders o ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.customer_name
HAVING COUNT(o.order_id) > 2;

-- ============================================
-- COMMON TABLE EXPRESSIONS (CTEs)
-- ============================================

-- CTE for better readability
WITH CustomerOrderStats AS (
  SELECT 
    c.customer_id,
    c.customer_name,
    COUNT(o.order_id) AS order_count,
    SUM(o.total_amount) AS total_spent
  FROM Customers c
  LEFT JOIN Orders o ON c.customer_id = o.customer_id
  GROUP BY c.customer_id, c.customer_name
)
SELECT 
  customer_name,
  order_count,
  total_spent,
  CASE
    WHEN total_spent > 1000 THEN 'Premium'
    WHEN total_spent > 500 THEN 'Regular'
    ELSE 'New'
  END AS customer_tier
FROM CustomerOrderStats
WHERE order_count > 0
ORDER BY total_spent DESC;

-- Multiple CTEs
WITH 
  MonthlyRevenue AS (
    SELECT 
      DATE_FORMAT(order_date, '%Y-%m') AS month,
      SUM(total_amount) AS monthly_total
    FROM Orders
    GROUP BY DATE_FORMAT(order_date, '%Y-%m')
  ),
  AvgRevenue AS (
    SELECT AVG(monthly_total) AS avg_monthly_revenue
    FROM MonthlyRevenue
  )
SELECT 
  mr.month,
  mr.monthly_total,
  ar.avg_monthly_revenue,
  mr.monthly_total - ar.avg_monthly_revenue AS difference
FROM MonthlyRevenue mr
CROSS JOIN AvgRevenue ar
ORDER BY mr.month;`,
        language: 'sql',
      },
    ],
    keyPoints: [
      'Joins combine data from multiple tables: INNER, LEFT, RIGHT, FULL, CROSS, SELF',
      'Subqueries nest queries within queries for complex filtering and calculations',
      'Aggregate functions (COUNT, SUM, AVG, MAX, MIN) summarize data',
      'GROUP BY groups rows; HAVING filters groups after aggregation',
      'CTEs improve query readability and enable complex data transformations',
    ],
    summary:
      'Joins, subqueries, and aggregations are fundamental SQL techniques for advanced data retrieval and analysis. Mastering these concepts enables you to combine data from multiple sources, perform complex calculations, and generate meaningful insights from relational databases.',
  },
  'indexing-b-trees-hash-indexes': {
    title: 'Indexing (B+ Trees, Hash Indexes)',
    introduction:
      'Database indexes are data structures that improve the speed of data retrieval operations. Understanding different index types, particularly B+ trees and hash indexes, is crucial for optimizing database performance.',
    sections: [
      {
        heading: 'What is an Index?',
        content: [
          'An index is a data structure that improves the speed of data retrieval operations on a database table.',
          'Indexes work like a book\'s index - they help you find information quickly without scanning every page.',
          'Indexes store a sorted copy of selected columns along with pointers to the actual data rows.',
          'Trade-off: Indexes speed up SELECT queries but slow down INSERT, UPDATE, and DELETE operations because the index must also be updated.',
          'Indexes consume additional storage space.',
        ],
      },
      {
        heading: 'B+ Tree Indexes',
        content: [
          'B+ trees are the most commonly used index structure in relational databases.',
          'Structure: Balanced tree where all data is stored in leaf nodes. Internal nodes only store keys for navigation.',
          'Leaf nodes are linked together, allowing efficient range queries and sequential access.',
          'Automatically rebalances itself when data is inserted or deleted, maintaining O(log n) search time.',
          'Benefits: Excellent for range queries (BETWEEN, <, >), sorted data retrieval (ORDER BY), and exact matches.',
          'All major databases (MySQL, PostgreSQL, Oracle, SQL Server) use B+ trees as the default index type.',
        ],
      },
      {
        heading: 'How B+ Trees Work',
        content: [
          'Root Node: Top of the tree, contains keys that direct searches to child nodes.',
          'Internal Nodes: Intermediate nodes that guide the search path. They contain keys and pointers to child nodes.',
          'Leaf Nodes: Bottom level containing actual data or pointers to data rows. All leaf nodes are at the same level.',
          'Search Process: Start at root, compare the search key with node keys, follow the appropriate pointer down the tree until reaching a leaf node.',
          'Insert/Delete: After modification, the tree may need to split or merge nodes to maintain balance.',
        ],
      },
      {
        heading: 'Hash Indexes',
        content: [
          'Hash indexes use a hash function to map keys to specific locations (buckets).',
          'How it works: Hash function takes the index key and computes a hash value that points directly to the data location.',
          'Benefits: Extremely fast for exact match lookups (equality comparisons) - O(1) average case.',
          'Limitations: Cannot be used for range queries, sorting, or pattern matching (LIKE). Only supports = and <> operators.',
          'Less commonly used than B+ trees. Supported in MySQL (MEMORY tables), PostgreSQL (explicitly), but not in all database systems.',
        ],
      },
      {
        heading: 'Index Types and Use Cases',
        content: [
          'Clustered Index: Determines the physical order of data in the table. Only one per table. Primary key is usually the clustered index.',
          'Non-Clustered Index: Separate structure from the data. Can have multiple per table. Contains pointers to data rows.',
          'Unique Index: Ensures all values in the indexed column(s) are unique.',
          'Composite Index: Index on multiple columns. Order of columns matters for query optimization.',
          'Full-Text Index: Specialized index for text searching and pattern matching.',
          'Partial Index: Index on a subset of rows (WHERE condition)',
        ],
      },
      {
        heading: 'When to Use Indexes',
        content: [
          'Create indexes on: Columns frequently used in WHERE clauses, columns used in JOIN conditions, columns used in ORDER BY or GROUP BY, foreign key columns',
          'Avoid indexes on: Small tables, columns with low cardinality (few distinct values), columns frequently updated, wide columns (large data types)',
          'Best Practice: Analyze query patterns, use EXPLAIN/EXPLAIN ANALYZE to understand query execution, monitor index usage, remove unused indexes',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Examples of creating and using indexes:',
        codeExample: `-- ============================================
-- Creating B+ Tree Indexes (Default)
-- ============================================

-- Single column index
CREATE INDEX idx_customer_email ON Customers(email);

-- Composite index (multiple columns)
-- Order matters! Good for (last_name) or (last_name, first_name) queries
CREATE INDEX idx_customer_name ON Customers(last_name, first_name);

-- Unique index
CREATE UNIQUE INDEX idx_product_sku ON Products(sku);

-- Index on foreign key for faster joins
CREATE INDEX idx_order_customer ON Orders(customer_id);

-- Partial index (PostgreSQL) - only index active users
CREATE INDEX idx_active_users ON Users(username) WHERE status = 'active';

-- ============================================
-- Creating Hash Indexes
-- ============================================

-- Hash index in PostgreSQL (explicit)
CREATE INDEX idx_user_id_hash ON Users USING HASH (user_id);

-- Hash index in MySQL (MEMORY table only)
CREATE TABLE SessionData (
  session_id VARCHAR(64) PRIMARY KEY,
  user_id INT,
  data TEXT,
  INDEX USING HASH (session_id)
) ENGINE=MEMORY;

-- ============================================
-- Index Usage Examples
-- ============================================

-- Query that benefits from B+ tree index
-- Uses idx_customer_email
SELECT * FROM Customers WHERE email = 'john@example.com';

-- Range query - B+ tree index is efficient
-- Uses idx_order_date
CREATE INDEX idx_order_date ON Orders(order_date);
SELECT * FROM Orders WHERE order_date BETWEEN '2024-01-01' AND '2024-12-31';

-- Composite index usage
-- Uses idx_customer_name efficiently
SELECT * FROM Customers 
WHERE last_name = 'Smith' AND first_name = 'John';

-- This also uses idx_customer_name (left-most prefix)
SELECT * FROM Customers WHERE last_name = 'Smith';

-- This CANNOT use idx_customer_name (skips left-most column)
SELECT * FROM Customers WHERE first_name = 'John';

-- ============================================
-- Analyzing Index Usage
-- ============================================

-- MySQL: Check if index is used
EXPLAIN SELECT * FROM Customers WHERE email = 'john@example.com';

-- PostgreSQL: Detailed query plan
EXPLAIN ANALYZE SELECT * FROM Orders WHERE order_date > '2024-01-01';

-- ============================================
-- Index Maintenance
-- ============================================

-- View all indexes on a table (MySQL)
SHOW INDEX FROM Customers;

-- View all indexes on a table (PostgreSQL)
SELECT indexname, indexdef 
FROM pg_indexes 
WHERE tablename = 'customers';

-- Drop an index
DROP INDEX idx_customer_email ON Customers;

-- Rebuild an index (useful for fragmented indexes)
ALTER TABLE Customers DROP INDEX idx_customer_name;
CREATE INDEX idx_customer_name ON Customers(last_name, first_name);

-- ============================================
-- Performance Comparison Example
-- ============================================

-- Without index (full table scan)
-- Execution time: ~500ms on 1 million rows
SELECT * FROM Orders WHERE customer_id = 12345;

-- With index on customer_id
CREATE INDEX idx_order_customer ON Orders(customer_id);
-- Execution time: ~5ms on 1 million rows (100x faster!)
SELECT * FROM Orders WHERE customer_id = 12345;

-- ============================================
-- Covering Index (includes all needed columns)
-- ============================================

-- Query needs customer_id, order_date, total_amount
CREATE INDEX idx_order_covering 
ON Orders(customer_id, order_date, total_amount);

-- This query can be satisfied entirely from the index
-- No need to access the actual table rows
SELECT order_date, total_amount 
FROM Orders 
WHERE customer_id = 12345;`,
        language: 'sql',
      },
    ],
    keyPoints: [
      'Indexes dramatically improve query performance but add overhead to write operations',
      'B+ trees are versatile, supporting exact matches, ranges, and sorting',
      'Hash indexes are fast for exact matches but cannot handle ranges or sorting',
      'Choose index columns based on query patterns and selectivity',
      'Monitor and maintain indexes regularly for optimal performance',
    ],
    summary:
      'Indexing is a critical optimization technique in database management. B+ trees provide balanced, versatile indexing suitable for most scenarios, while hash indexes offer ultra-fast exact match lookups. Understanding when and how to use indexes properly can dramatically improve database performance, but remember that indexes come with storage and maintenance costs.',
  },
  'transactions-and-acid-properties': {
    title: 'Transactions & ACID Properties',
    introduction:
      'Database transactions are sequences of operations performed as a single logical unit of work. ACID properties ensure transactions are processed reliably, maintaining data integrity even in the face of errors, crashes, or concurrent access.',
    sections: [
      {
        heading: 'What is a Transaction?',
        content: [
          'A transaction is a logical unit of work that contains one or more SQL statements.',
          'All statements in a transaction either complete successfully (commit) or fail together (rollback).',
          'Transactions ensure data consistency and integrity in multi-user database environments.',
          'Example: Transferring money between bank accounts requires debiting one account and crediting another - both must succeed or both must fail.',
        ],
      },
      {
        heading: 'A - Atomicity',
        content: [
          'Atomicity ensures that a transaction is treated as a single, indivisible unit.',
          'Either all operations in the transaction are completed successfully, or none of them are.',
          'If any operation fails, the entire transaction is rolled back to its initial state.',
          'Think of it as "all or nothing" - there\'s no partial completion.',
          'Implemented using transaction logs and rollback mechanisms.',
        ],
      },
      {
        heading: 'C - Consistency',
        content: [
          'Consistency ensures the database remains in a valid state before and after the transaction.',
          'All data must comply with defined rules, constraints, triggers, and cascades.',
          'Transactions must take the database from one consistent state to another consistent state.',
          'Example: If a constraint requires account balance >= 0, no transaction should violate this rule.',
          'The database enforces integrity constraints (primary keys, foreign keys, check constraints).',
        ],
      },
      {
        heading: 'I - Isolation',
        content: [
          'Isolation ensures that concurrent transactions don\'t interfere with each other.',
          'Each transaction should execute as if it\'s the only transaction running on the database.',
          'Prevents issues like dirty reads, non-repeatable reads, and phantom reads.',
          'Implemented using locks, timestamps, or multiversion concurrency control (MVCC).',
          'Isolation levels determine the degree of isolation (covered in next lesson).',
        ],
      },
      {
        heading: 'D - Durability',
        content: [
          'Durability guarantees that once a transaction is committed, its changes are permanent.',
          'Committed data survives system crashes, power failures, or other failures.',
          'Changes are written to non-volatile storage (disk) before commit confirmation.',
          'Implemented using write-ahead logging (WAL) and transaction logs.',
          'Database recovery mechanisms restore committed transactions after a crash.',
        ],
      },
      {
        heading: 'Transaction States',
        content: [
          'Active: Transaction is executing and operations are being performed',
          'Partially Committed: All operations executed, but not yet committed to disk',
          'Committed: Transaction completed successfully, changes are permanent',
          'Failed: Transaction cannot proceed or has encountered an error',
          'Aborted: Transaction rolled back, database restored to state before transaction began',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Examples demonstrating transactions and ACID properties:',
        codeExample: `-- ============================================
-- Basic Transaction Example
-- ============================================

-- Start a transaction
START TRANSACTION;  -- or BEGIN;

-- Perform operations
INSERT INTO Accounts (account_id, balance) VALUES (1, 1000);
INSERT INTO Accounts (account_id, balance) VALUES (2, 500);

-- Commit the transaction (make changes permanent)
COMMIT;

-- ============================================
-- Atomicity Example: Bank Transfer
-- ============================================

START TRANSACTION;

-- Debit from account 1
UPDATE Accounts 
SET balance = balance - 100 
WHERE account_id = 1;

-- Credit to account 2
UPDATE Accounts 
SET balance = balance + 100 
WHERE account_id = 2;

-- If any error occurs, rollback everything
-- Otherwise commit
COMMIT;

-- Example with error handling (pseudocode)
START TRANSACTION;

UPDATE Accounts SET balance = balance - 100 WHERE account_id = 1;

-- Check if debit succeeded
IF (@@ROWCOUNT = 0) THEN
    ROLLBACK;  -- Undo everything
    RAISE ERROR 'Account not found';
END IF;

UPDATE Accounts SET balance = balance + 100 WHERE account_id = 2;

-- Check if credit succeeded
IF (@@ROWCOUNT = 0) THEN
    ROLLBACK;  -- Undo everything
    RAISE ERROR 'Destination account not found';
END IF;

COMMIT;  -- Both operations succeeded

-- ============================================
-- Consistency Example
-- ============================================

-- Constraint ensures balance cannot be negative
ALTER TABLE Accounts 
ADD CONSTRAINT chk_balance CHECK (balance >= 0);

START TRANSACTION;

-- This will fail if it violates the constraint
UPDATE Accounts 
SET balance = balance - 1500  -- Trying to overdraw
WHERE account_id = 1 AND balance = 1000;

-- Transaction will be rolled back due to constraint violation
-- Database remains consistent

-- ============================================
-- Isolation Example (Concurrent Transactions)
-- ============================================

-- Transaction 1
START TRANSACTION;
SELECT balance FROM Accounts WHERE account_id = 1;  -- Read: 1000
UPDATE Accounts SET balance = balance - 100 WHERE account_id = 1;
-- Not yet committed

-- Transaction 2 (running concurrently)
START TRANSACTION;
SELECT balance FROM Accounts WHERE account_id = 1;  
-- Depending on isolation level:
-- - Might see 1000 (old value - isolation working)
-- - Might see 900 (dirty read - isolation not working)
-- - Might wait until Transaction 1 completes

-- ============================================
-- Durability Example
-- ============================================

START TRANSACTION;

INSERT INTO Orders (order_id, customer_id, total_amount)
VALUES (1001, 5, 250.00);

COMMIT;  -- Changes written to disk (WAL)

-- Even if system crashes immediately after COMMIT,
-- the order will be recovered when database restarts

-- ============================================
-- Savepoints (Partial Rollback)
-- ============================================

START TRANSACTION;

INSERT INTO Orders (order_id, customer_id, total_amount)
VALUES (1001, 5, 250.00);

SAVEPOINT after_order;

INSERT INTO OrderItems (order_id, product_id, quantity)
VALUES (1001, 101, 2);

INSERT INTO OrderItems (order_id, product_id, quantity)
VALUES (1001, 102, 1);

-- Error occurred, but we want to keep the order
ROLLBACK TO SAVEPOINT after_order;

-- Order is kept, but order items are rolled back
-- Now we can try inserting order items again

COMMIT;

-- ============================================
-- Autocommit vs Explicit Transactions
-- ============================================

-- Most databases have autocommit enabled by default
-- Each statement is automatically committed
INSERT INTO Customers (name) VALUES ('John Doe');  -- Auto-committed

-- Disable autocommit for explicit transaction control
SET AUTOCOMMIT = 0;  -- MySQL
BEGIN;  -- PostgreSQL

INSERT INTO Customers (name) VALUES ('Jane Smith');
-- Must explicitly commit or rollback
COMMIT;`,
        language: 'sql',
      },
    ],
    keyPoints: [
      'Atomicity: All or nothing - transactions either complete fully or not at all',
      'Consistency: Database remains in a valid state with all constraints satisfied',
      'Isolation: Concurrent transactions don\'t interfere with each other',
      'Durability: Committed changes survive system failures',
      'ACID properties ensure reliable and predictable database behavior',
    ],
    summary:
      'Transactions and ACID properties are fundamental to reliable database systems. They ensure data integrity, consistency, and reliability even in the presence of failures and concurrent access. Understanding ACID properties helps in designing robust applications and choosing appropriate isolation levels for different scenarios.',
  },
  'concurrency-control-and-isolation-levels': {
    title: 'Concurrency Control & Isolation Levels',
    introduction:
      'Concurrency control manages simultaneous database access by multiple transactions. Isolation levels define how transaction integrity is visible to other transactions, balancing consistency with performance in multi-user environments.',
    sections: [
      {
        heading: 'What is Concurrency Control?',
        content: [
          'Concurrency control ensures that multiple transactions can execute simultaneously without causing data inconsistencies.',
          'It manages the interaction between concurrent transactions to maintain database integrity.',
          'Two main approaches: Pessimistic (locks) and Optimistic (validation before commit).',
          'Proper concurrency control prevents anomalies like lost updates, dirty reads, and inconsistent data.',
        ],
      },
      {
        heading: 'Concurrency Problems',
        content: [
          'Dirty Read: Reading uncommitted data from another transaction. If the other transaction rolls back, the read data is invalid.',
          'Non-Repeatable Read: Reading the same data twice in a transaction gets different results because another transaction modified it in between.',
          'Phantom Read: Running the same query twice returns different rows because another transaction inserted or deleted rows.',
          'Lost Update: Two transactions read the same data, both modify it, and the second write overwrites the first without knowing about it.',
        ],
      },
      {
        heading: 'Isolation Levels',
        content: [
          'Isolation levels define the degree to which transactions are isolated from each other.',
          'Higher isolation = more consistency but lower concurrency and performance.',
          'Lower isolation = better performance but risk of data anomalies.',
          'SQL standard defines four isolation levels: Read Uncommitted, Read Committed, Repeatable Read, Serializable.',
        ],
      },
      {
        heading: 'Read Uncommitted',
        content: [
          'Lowest isolation level. Transactions can read uncommitted changes from other transactions.',
          'Allows: Dirty reads, non-repeatable reads, phantom reads',
          'Prevents: Nothing - no guarantees',
          'Use case: Scenarios where approximate data is acceptable (reporting, analytics)',
          'Highest performance, lowest consistency.',
        ],
      },
      {
        heading: 'Read Committed',
        content: [
          'Transactions can only read committed data. Default level in many databases (PostgreSQL, Oracle, SQL Server).',
          'Allows: Non-repeatable reads, phantom reads',
          'Prevents: Dirty reads',
          'Implementation: Shared locks released immediately after read; write locks held until commit.',
          'Good balance between performance and consistency for most applications.',
        ],
      },
      {
        heading: 'Repeatable Read',
        content: [
          'Ensures that if a transaction reads data, subsequent reads within the same transaction will see the same data.',
          'Allows: Phantom reads (in some databases)',
          'Prevents: Dirty reads, non-repeatable reads',
          'Implementation: Shared locks held until transaction end; write locks held until commit.',
          'Default in MySQL/InnoDB. Provides strong consistency for read operations.',
        ],
      },
      {
        heading: 'Serializable',
        content: [
          'Highest isolation level. Transactions execute as if they were serial (one after another).',
          'Allows: Nothing - complete isolation',
          'Prevents: All concurrency anomalies (dirty reads, non-repeatable reads, phantom reads)',
          'Implementation: Full locking or optimistic concurrency with validation.',
          'Lowest performance, highest consistency. Use for critical operations requiring absolute consistency.',
        ],
      },
      {
        heading: 'Locking Mechanisms',
        content: [
          'Shared Lock (S-Lock): Multiple transactions can read but not modify data. Also called read lock.',
          'Exclusive Lock (X-Lock): Only one transaction can access data for reading and writing. Also called write lock.',
          'Deadlock: Two or more transactions wait for each other to release locks. Database detects and resolves by aborting one transaction.',
          'Lock Granularity: Row-level (fine-grained, better concurrency), table-level (coarse-grained, simpler but less concurrent)',
        ],
      },
      {
        heading: 'MVCC (Multiversion Concurrency Control)',
        content: [
          'Alternative to locking used by PostgreSQL, InnoDB, Oracle.',
          'Each transaction sees a snapshot of data as it existed when the transaction started.',
          'Readers don\'t block writers, writers don\'t block readers.',
          'Multiple versions of data are maintained; old versions are eventually cleaned up.',
          'Provides high concurrency without traditional locking overhead.',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Examples of isolation levels and concurrency control:',
        codeExample: `-- ============================================
-- Setting Isolation Levels
-- ============================================

-- MySQL/MariaDB
SET SESSION TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;
SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;
SET SESSION TRANSACTION ISOLATION LEVEL REPEATABLE READ;
SET SESSION TRANSACTION ISOLATION LEVEL SERIALIZABLE;

-- PostgreSQL
SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;

-- Set for specific transaction
START TRANSACTION ISOLATION LEVEL SERIALIZABLE;
-- Perform operations
COMMIT;

-- ============================================
-- Dirty Read Example (Read Uncommitted)
-- ============================================

-- Transaction 1
SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;
START TRANSACTION;

UPDATE Accounts SET balance = balance + 1000 WHERE account_id = 1;
-- Not committed yet

-- Transaction 2 (concurrent)
SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;
START TRANSACTION;

SELECT balance FROM Accounts WHERE account_id = 1;
-- Will see the uncommitted +1000 (DIRTY READ)

-- Transaction 1 rolls back
ROLLBACK;  -- Transaction 1

-- Transaction 2 saw invalid data!

-- ============================================
-- Non-Repeatable Read Example
-- ============================================

-- Transaction 1
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
START TRANSACTION;

SELECT balance FROM Accounts WHERE account_id = 1;  -- Reads: 1000

-- Transaction 2 modifies and commits
START TRANSACTION;
UPDATE Accounts SET balance = 2000 WHERE account_id = 1;
COMMIT;

-- Transaction 1 reads again
SELECT balance FROM Accounts WHERE account_id = 1;  -- Reads: 2000
-- Different value! (NON-REPEATABLE READ)

COMMIT;

-- ============================================
-- Phantom Read Example
-- ============================================

-- Transaction 1
SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;
START TRANSACTION;

SELECT COUNT(*) FROM Orders WHERE customer_id = 5;  -- Returns: 3

-- Transaction 2 inserts and commits
START TRANSACTION;
INSERT INTO Orders (customer_id, total) VALUES (5, 100);
COMMIT;

-- Transaction 1 reads again
SELECT COUNT(*) FROM Orders WHERE customer_id = 5;  
-- In some databases: Returns 4 (PHANTOM READ)
-- In others (like MySQL): Still returns 3 (prevented by gap locks)

COMMIT;

-- ============================================
-- Serializable Example
-- ============================================

-- Transaction 1
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
START TRANSACTION;

SELECT SUM(balance) FROM Accounts;  -- Reads total balance

-- Transaction 2 tries to insert
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
START TRANSACTION;
INSERT INTO Accounts (account_id, balance) VALUES (999, 500);
-- This might block or fail with serialization error
-- depending on the database

COMMIT;  -- Transaction 1

-- ============================================
-- Explicit Locking
-- ============================================

-- Shared lock (for reading)
SELECT * FROM Products 
WHERE product_id = 101 
LOCK IN SHARE MODE;  -- MySQL
-- or
FOR SHARE;  -- PostgreSQL

-- Exclusive lock (for updating)
SELECT * FROM Products 
WHERE product_id = 101 
FOR UPDATE;

-- This prevents other transactions from modifying or locking the row
-- until the current transaction commits or rolls back

-- ============================================
-- Deadlock Example
-- ============================================

-- Transaction 1
START TRANSACTION;
UPDATE Accounts SET balance = balance - 100 WHERE account_id = 1;
-- Locks Account 1

-- Transaction 2
START TRANSACTION;
UPDATE Accounts SET balance = balance + 100 WHERE account_id = 2;
-- Locks Account 2

-- Transaction 1 tries to lock Account 2
UPDATE Accounts SET balance = balance + 100 WHERE account_id = 2;
-- WAITS for Transaction 2

-- Transaction 2 tries to lock Account 1
UPDATE Accounts SET balance = balance - 100 WHERE account_id = 1;
-- WAITS for Transaction 1

-- DEADLOCK! Database will detect and abort one transaction

-- ============================================
-- Handling Deadlocks
-- ============================================

-- Always acquire locks in the same order
START TRANSACTION;
-- Lock account with smaller ID first
UPDATE Accounts SET balance = balance - 100 
WHERE account_id = LEAST(1, 2);

UPDATE Accounts SET balance = balance + 100 
WHERE account_id = GREATEST(1, 2);
COMMIT;

-- ============================================
-- MVCC in Action (PostgreSQL)
-- ============================================

-- Transaction 1
BEGIN;
SELECT balance FROM Accounts WHERE account_id = 1;  -- Sees: 1000

-- Transaction 2
BEGIN;
UPDATE Accounts SET balance = 2000 WHERE account_id = 1;
COMMIT;

-- Transaction 1 still sees old version
SELECT balance FROM Accounts WHERE account_id = 1;  -- Still sees: 1000
-- MVCC provides snapshot isolation
COMMIT;

-- ============================================
-- Choosing Isolation Level
-- ============================================

-- Read Committed (default for most use cases)
-- Good for: Web applications, general CRUD operations
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;

-- Repeatable Read (when you need consistent reads)
-- Good for: Reports that must be consistent, batch processing
SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;

-- Serializable (when consistency is critical)
-- Good for: Financial transactions, inventory management
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;`,
        language: 'sql',
      },
    ],
    keyPoints: [
      'Concurrency control prevents data inconsistencies in multi-user environments',
      'Isolation levels balance consistency vs performance: Read Uncommitted, Read Committed, Repeatable Read, Serializable',
      'Higher isolation provides more consistency but reduces concurrency and performance',
      'Use locking or MVCC to implement isolation',
      'Choose isolation level based on application requirements and acceptable trade-offs',
    ],
    summary:
      'Concurrency control and isolation levels are critical for managing multiple simultaneous database transactions. Understanding the trade-offs between different isolation levels helps you choose the right balance between data consistency and system performance. Most applications use Read Committed as a good default, while critical operations may require Serializable isolation.',
  },
}