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

export const oopLessons: Record<string, LessonContent> = {
  'classes-and-objects': {
    title: 'Classes & Objects',
    introduction:
      'Classes and objects are the fundamental building blocks of object-oriented programming. Understanding them is crucial for mastering OOP concepts.',
    sections: [
      {
        heading: 'What is a Class?',
        content: [
          'A class is like a blueprint or template that defines what properties (data) and behaviors (methods) an object should have.',
          'Think of it like a cookie cutter: it tells you what shape the cookie will take, but it’s not a real cookie itself.',
          'The class defines attributes (also called properties or instance variables) — the data or state each object will store, and methods (or functions) — the behaviors or actions the objects can perform.',
        ],
      },
      {
        heading: 'What is an Object?',
        content: [
          'An object (or instance) is a concrete example built from that blueprint. Once you create an object from a class, you’re giving actual values to the attributes.',
          'Each object has its own state (attribute values) but shares the same behaviors defined by the class.',
          'Objects have three key characteristics: State (the data held in an object), Behavior (the actions/methods an object can perform), and Identity (what makes an object unique).',
        ],
      },
      {
        heading: 'Real-World Analogy',
        content:
          'Think of a class as a blueprint for a house. The blueprint describes rooms, windows, walls, etc. A specific house built from that blueprint is like an object. It follows the blueprint but has its own location, color, furniture—its own "state". Here, Class = blueprint, Object = actual house.',
      },
      {
        heading: 'Code Example',
        content:
          'Here\'s a simple example in JavaScript/TypeScript showing how to define a class and create objects:',
        codeExample: `class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return \`Hi, I'm \${this.name} and I'm \${this.age} years old.\`;
  }
}

// Creating objects (instances)
const alice = new Person("Alice", 30);
const bob = new Person("Bob", 25);

console.log(alice.greet()); // "Hi, I'm Alice and I'm 30 years old."
console.log(bob.greet());   // "Hi, I'm Bob and I'm 25 years old."`,
        language: 'javascript',
      },
      {
        heading: 'Key Components',
        content: [
          'Attributes/Properties: Variables that hold data (e.g., name, age, color)',
          'Methods: Functions that define what the object can do (e.g., drive(), eat(), calculate())',
          'Constructor: Special method to initialize newly made objects',
          'Identity: What makes each object unique—even if two objects have identical data, they are still different instances',
        ],
      },
    ],
    keyPoints: [
      'A class is a blueprint; an object is an instance built from that blueprint',
      'Objects share behavior but have their own states',
      'Classes group together data and functionality, improving structure, reusability, and maintainability',
      'You can create many objects from one class, each with different attribute values',
    ],
    summary:
      'Classes define the structure and behavior, while objects are concrete instances with actual data. Together, they form the foundation of object-oriented programming, enabling code organization, reusability, and maintainability.',
  },
  'encapsulation-and-access-modifiers': {
    title: 'Encapsulation & Access Modifiers',
    introduction:
      'Encapsulation is one of the four fundamental principles of OOP. It involves bundling data and methods together and controlling access to internal details through access modifiers.',
    sections: [
      {
        heading: 'What is Encapsulation?',
        content: [
          'Encapsulation means bundling data and behavior together and hiding internal details behind a clean interface.',
          'It protects the internal state of an object from being accessed or modified directly from outside the class.',
          'This is achieved by making fields private and providing public methods (getters/setters) to access or modify them.',
        ],
      },
      {
        heading: 'Access Modifiers',
        content: [
          'Access modifiers control which parts of your code can see or change a field or method.',
          'Public: Accessible from anywhere. Use for methods that need to be called from outside the class.',
          'Private: Only accessible within the same class. Use for internal implementation details.',
          'Protected: Accessible within the same class and its subclasses. Use when you want to allow inheritance but restrict external access.',
        ],
      },
      {
        heading: 'Benefits of Encapsulation',
        content: [
          'Data Protection: Prevents invalid states by controlling how data is accessed and modified',
          'Flexibility: Allows you to change internal implementation without affecting code that uses the class',
          'Maintainability: Makes code easier to maintain and debug by localizing changes',
          'Security: Prevents unauthorized access to sensitive data',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Here\'s an example showing encapsulation with access modifiers:',
        codeExample: `class BankAccount {
  private balance: number;  // Private field
  
  constructor(initialBalance: number) {
    this.balance = initialBalance;
  }
  
  // Public method to access balance
  public getBalance(): number {
    return this.balance;
  }
  
  // Public method to modify balance with validation
  public deposit(amount: number): void {
    if (amount > 0) {
      this.balance += amount;
    } else {
      throw new Error("Amount must be positive");
    }
  }
  
  public withdraw(amount: number): void {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
    } else {
      throw new Error("Invalid withdrawal amount");
    }
  }
}

// Usage
const account = new BankAccount(1000);
account.deposit(500);  // Valid
console.log(account.getBalance()); // 1500
// account.balance = -1000; // Error: Cannot access private field`,
        language: 'typescript',
      },
    ],
    keyPoints: [
      'Keep fields private and expose validated access through methods or properties',
      'This prevents invalid states and makes it easier to change the implementation later',
      'Encapsulation improves security, maintainability, and flexibility',
      'Use access modifiers appropriately: public for interface, private for implementation',
    ],
    summary:
      'Encapsulation protects data integrity by bundling data with methods and controlling access. Access modifiers (public, private, protected) enforce this protection, making code more secure, maintainable, and flexible.',
  },
  'abstraction': {
    title: 'Abstraction',
    introduction:
      'Abstraction is the concept of hiding complex implementation details and showing only essential features. It helps manage complexity by focusing on what an object does rather than how it does it.',
    sections: [
      {
        heading: 'What is Abstraction?',
        content: [
          'Abstraction means focusing on what an object does instead of how it does it. You hide complex details behind simple operations.',
          'It simplifies complex systems by modeling classes appropriate to the problem domain, suppressing unnecessary details.',
          'In OOP, abstraction is expressed with abstract classes, interfaces, and high-level APIs that hide low-level implementation details.',
        ],
      },
      {
        heading: 'Levels of Abstraction',
        content: [
          'High-level abstraction: Focuses on what needs to be done (e.g., "start the car")',
          'Low-level abstraction: Focuses on how it\'s done (e.g., "ignite fuel, turn starter motor, engage transmission")',
          'Good abstraction hides complexity and provides a simple interface',
        ],
      },
      {
        heading: 'Abstract Classes vs Interfaces',
        content: [
          'Abstract Classes: Can have both abstract methods (no implementation) and concrete methods. Cannot be instantiated directly.',
          'Interfaces: Define contracts that classes must implement. Typically contain only method signatures (in languages like Java, C#).',
          'Both provide abstraction by defining what must be done without specifying how.',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Example showing abstraction with an abstract class:',
        codeExample: `// Abstract class - cannot be instantiated
abstract class Vehicle {
  protected speed: number;
  
  constructor(speed: number) {
    this.speed = speed;
  }
  
  // Abstract method - must be implemented by subclasses
  abstract start(): void;
  
  // Concrete method - shared by all subclasses
  public getSpeed(): number {
    return this.speed;
  }
}

// Concrete implementation
class Car extends Vehicle {
  start(): void {
    console.log("Car engine started");
  }
}

class Bicycle extends Vehicle {
  start(): void {
    console.log("Pedaling started");
  }
}

// Usage
const car = new Car(60);
car.start(); // "Car engine started"
console.log(car.getSpeed()); // 60`,
        language: 'typescript',
      },
    ],
    keyPoints: [
      'Abstraction simplifies complex systems by hiding unnecessary details',
      'Focus on what an object does, not how it does it',
      'Abstract classes and interfaces are tools for implementing abstraction',
      'Good abstraction makes code easier to understand and maintain',
    ],
    summary:
      'Abstraction helps manage complexity by hiding implementation details and exposing only essential features. It allows developers to work with high-level concepts without worrying about low-level details, making code more maintainable and easier to understand.',
  },
  'inheritance': {
    title: 'Inheritance',
    introduction:
      'Inheritance is a mechanism where a new class (child/subclass) is created from an existing class (parent/superclass), inheriting its properties and methods while allowing for extension and modification.',
    sections: [
      {
        heading: 'What is Inheritance?',
        content: [
          'Inheritance lets one class (the child) reuse and extend the behavior of another class (the parent).',
          'The child class inherits all public and protected members of the parent class.',
          'It promotes code reuse and establishes an "is-a" relationship between classes.',
        ],
      },
      {
        heading: 'Types of Inheritance',
        content: [
          'Single Inheritance: A class inherits from only one parent class (most common)',
          'Multiple Inheritance: A class inherits from multiple parent classes (supported in C++, Python, but not Java or C#)',
          'Multilevel Inheritance: A class inherits from a parent, which itself inherits from another class',
          'Hierarchical Inheritance: Multiple classes inherit from the same parent class',
        ],
      },
      {
        heading: 'Benefits and Drawbacks',
        content: [
          'Benefits: Code reuse, easier maintenance, logical organization, polymorphism support',
          'Drawbacks: Tight coupling, can lead to deep inheritance hierarchies, may violate encapsulation',
          'Best Practice: Prefer composition over inheritance when relationships are flexible or change often',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Example demonstrating inheritance:',
        codeExample: `// Parent class
class Animal {
  protected name: string;
  
  constructor(name: string) {
    this.name = name;
  }
  
  public eat(): void {
    console.log(\`\${this.name} is eating\`);
  }
  
  public sleep(): void {
    console.log(\`\${this.name} is sleeping\`);
  }
}

// Child class inheriting from Animal
class Dog extends Animal {
  private breed: string;
  
  constructor(name: string, breed: string) {
    super(name); // Call parent constructor
    this.breed = breed;
  }
  
  public bark(): void {
    console.log(\`\${this.name} (a \${this.breed}) is barking\`);
  }
  
  // Override parent method
  public eat(): void {
    console.log(\`\${this.name} is eating dog food\`);
  }
}

// Usage
const dog = new Dog("Buddy", "Labrador");
dog.eat();   // "Buddy is eating dog food" (overridden)
dog.sleep(); // "Buddy is sleeping" (inherited)
dog.bark();  // "Buddy (a Labrador) is barking" (new method)`,
        language: 'typescript',
      },
    ],
    keyPoints: [
      'Use inheritance to model "is-a" relationships',
      'Prefer composition over inheritance when relationships are flexible or change often',
      'Inheritance promotes code reuse but can lead to tight coupling',
      'Child classes can override parent methods and add new functionality',
    ],
    summary:
      'Inheritance enables code reuse by allowing child classes to inherit and extend parent class functionality. While powerful, it should be used judiciously, with composition often being a better choice for flexible designs.',
  },
  'polymorphism-compile-time-runtime': {
    title: 'Polymorphism (Compile-time / Runtime)',
    introduction:
      'Polymorphism is the ability of objects of different types to be accessed through the same interface. It allows one interface to represent different underlying forms.',
    sections: [
      {
        heading: 'What is Polymorphism?',
        content: [
          'Polymorphism means "many forms" - the ability of different classes to be treated as instances of the same class through a common interface.',
          'It allows you to write code that works with objects of different types in a uniform way.',
          'There are two main types: Compile-time polymorphism (method overloading) and Runtime polymorphism (method overriding).',
        ],
      },
      {
        heading: 'Compile-time Polymorphism (Method Overloading)',
        content: [
          'Also known as static polymorphism or early binding.',
          'Occurs when multiple methods have the same name but different parameters (different number, types, or order).',
          'The compiler determines which method to call based on the arguments provided.',
          'Example: Having multiple constructors or methods with the same name but different signatures.',
        ],
      },
      {
        heading: 'Runtime Polymorphism (Method Overriding)',
        content: [
          'Also known as dynamic polymorphism or late binding.',
          'Occurs when a child class provides a specific implementation of a method that is already defined in its parent class.',
          'The method to call is determined at runtime based on the actual object type.',
          'Requires inheritance and method overriding.',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Example showing both types of polymorphism:',
        codeExample: `// Runtime Polymorphism (Method Overriding)
class Shape {
  public draw(): void {
    console.log("Drawing a shape");
  }
  
  public area(): number {
    return 0;
  }
}

class Circle extends Shape {
  private radius: number;
  
  constructor(radius: number) {
    super();
    this.radius = radius;
  }
  
  // Override parent method
  public draw(): void {
    console.log("Drawing a circle");
  }
  
  public area(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  private width: number;
  private height: number;
  
  constructor(width: number, height: number) {
    super();
    this.width = width;
    this.height = height;
  }
  
  // Override parent method
  public draw(): void {
    console.log("Drawing a rectangle");
  }
  
  public area(): number {
    return this.width * this.height;
  }
}

// Polymorphism in action
const shapes: Shape[] = [
  new Circle(5),
  new Rectangle(4, 6),
  new Circle(3)
];

// Same interface, different behaviors
shapes.forEach(shape => {
  shape.draw(); // Calls the appropriate draw() method
  console.log(\`Area: \${shape.area()}\`);
});`,
        language: 'typescript',
      },
    ],
    keyPoints: [
      'Polymorphism allows objects of different types to be treated uniformly through a common interface',
      'Compile-time polymorphism uses method overloading (same name, different parameters)',
      'Runtime polymorphism uses method overriding (child class provides specific implementation)',
      'Polymorphism enables flexible, extensible code design',
    ],
    summary:
      'Polymorphism allows different classes to be used interchangeably through a common interface. Compile-time polymorphism uses method overloading, while runtime polymorphism uses method overriding, enabling flexible and extensible code design.',
  },
  'interfaces-vs-abstract-classes': {
    title: 'Interfaces vs Abstract Classes',
    introduction:
      'Both interfaces and abstract classes provide abstraction in OOP, but they serve different purposes and have distinct characteristics. Understanding when to use each is crucial for good design.',
    sections: [
      {
        heading: 'What are Interfaces?',
        content: [
          'An interface defines a contract that classes must implement. It specifies what methods a class must have, but not how they are implemented.',
          'In languages like Java and C#, interfaces can only contain method signatures, constants, and default methods (in Java 8+).',
          'A class can implement multiple interfaces, providing flexibility in design.',
          'Interfaces cannot be instantiated directly.',
        ],
      },
      {
        heading: 'What are Abstract Classes?',
        content: [
          'An abstract class is a class that cannot be instantiated directly. It can contain both abstract methods (without implementation) and concrete methods (with implementation).',
          'Abstract classes can have instance variables, constructors, and both abstract and concrete methods.',
          'A class can only extend one abstract class (single inheritance).',
          'Abstract classes are useful when you want to provide a partial implementation that subclasses can extend.',
        ],
      },
      {
        heading: 'Key Differences',
        content: [
          'Inheritance: A class can implement multiple interfaces but extend only one abstract class',
          'Implementation: Interfaces typically have no implementation (except default methods), abstract classes can have both abstract and concrete methods',
          'Variables: Interfaces can only have constants, abstract classes can have instance variables',
          'Constructors: Interfaces cannot have constructors, abstract classes can',
          'Access Modifiers: Interface methods are public by default, abstract classes can have various access modifiers',
        ],
      },
      {
        heading: 'When to Use Interfaces',
        content: [
          'When you want to define a contract that multiple unrelated classes can implement',
          'When you need multiple inheritance of type (implementing multiple interfaces)',
          'When you want to ensure a class has certain capabilities without forcing a specific inheritance hierarchy',
          'Example: Comparable, Serializable interfaces in Java',
        ],
      },
      {
        heading: 'When to Use Abstract Classes',
        content: [
          'When you want to provide a base implementation that subclasses can extend',
          'When you have closely related classes that share common code',
          'When you want to control the inheritance hierarchy',
          'Example: Abstract collections, base service classes',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Example comparing interfaces and abstract classes:',
        codeExample: `// Interface - defines contract only
interface Flyable {
  fly(): void;
  getMaxAltitude(): number;
}

interface Swimmable {
  swim(): void;
}

// Abstract class - provides partial implementation
abstract class Animal {
  protected name: string;
  
  constructor(name: string) {
    this.name = name;
  }
  
  // Concrete method
  public getName(): string {
    return this.name;
  }
  
  // Abstract method - must be implemented by subclasses
  abstract makeSound(): void;
}

// Class implementing interface and extending abstract class
class Duck extends Animal implements Flyable, Swimmable {
  constructor(name: string) {
    super(name);
  }
  
  // Implement abstract method
  makeSound(): void {
    console.log("Quack!");
  }
  
  // Implement interface methods
  fly(): void {
    console.log(\`\${this.name} is flying\`);
  }
  
  getMaxAltitude(): number {
    return 1000;
  }
  
  swim(): void {
    console.log(\`\${this.name} is swimming\`);
  }
}

// Usage
const duck = new Duck("Donald");
duck.makeSound(); // "Quack!"
duck.fly();       // "Donald is flying"
duck.swim();      // "Donald is swimming"`,
        language: 'typescript',
      },
    ],
    keyPoints: [
      'Use interfaces when you need to define contracts for multiple unrelated classes',
      'Use abstract classes when you want to provide shared implementation',
      'Interfaces support multiple inheritance of type, abstract classes support single inheritance',
      'Choose based on whether you need implementation (abstract class) or just contracts (interface)',
    ],
    summary:
      'Interfaces define contracts without implementation, while abstract classes provide partial implementation. Use interfaces for flexibility and multiple inheritance, and abstract classes when you need to share common code among related classes.',
  },
  'constructors-destructors': {
    title: 'Constructors & Destructors',
    introduction:
      'Constructors and destructors are special methods that handle object creation and cleanup. Understanding them is essential for proper resource management and object initialization.',
    sections: [
      {
        heading: 'What is a Constructor?',
        content: [
          'A constructor is a special method that is automatically called when an object is created.',
          'It initializes the object\'s state by setting initial values for instance variables.',
          'Constructors have the same name as the class and typically don\'t have a return type.',
          'If no constructor is defined, a default constructor (with no parameters) is provided by the compiler.',
        ],
      },
      {
        heading: 'Types of Constructors',
        content: [
          'Default Constructor: Takes no parameters, initializes objects with default values',
          'Parameterized Constructor: Takes parameters to initialize objects with specific values',
          'Copy Constructor: Creates an object as a copy of another object (in C++)',
          'Constructor Overloading: Multiple constructors with different parameters',
        ],
      },
      {
        heading: 'What is a Destructor?',
        content: [
          'A destructor is a special method called when an object is destroyed or goes out of scope.',
          'It performs cleanup operations like releasing resources, closing files, or freeing memory.',
          'In languages like C++, destructors are explicitly defined. In Java and C#, garbage collection handles cleanup, but finalizers can be used.',
          'In JavaScript/TypeScript, there\'s no explicit destructor, but cleanup can be handled through methods or using try-finally blocks.',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Example showing constructors and cleanup:',
        codeExample: `class FileHandler {
  private filename: string;
  private fileHandle: any; // Simulated file handle
  
  // Constructor - initializes the object
  constructor(filename: string) {
    this.filename = filename;
    this.fileHandle = this.openFile(filename);
    console.log(\`File \${filename} opened\`);
  }
  
  // Simulated file opening
  private openFile(filename: string): any {
    // In real code, this would open a file
    return { name: filename, isOpen: true };
  }
  
  // Method to read file
  public read(): string {
    if (this.fileHandle.isOpen) {
      return \`Reading from \${this.filename}\`;
    }
    throw new Error("File is not open");
  }
  
  // Cleanup method (destructor-like in JS/TS)
  public close(): void {
    if (this.fileHandle.isOpen) {
      this.fileHandle.isOpen = false;
      console.log(\`File \${this.filename} closed\`);
    }
  }
}

// Usage with proper cleanup
const handler = new FileHandler("data.txt");
try {
  console.log(handler.read());
} finally {
  handler.close(); // Always cleanup
}

// In C++ style (for reference):
/*
class FileHandler {
  FileHandler(string filename) {
    // Constructor code
  }
  
  ~FileHandler() {
    // Destructor - automatically called
    // Cleanup code
  }
};
*/`,
        language: 'typescript',
      },
    ],
    keyPoints: [
      'Constructors initialize objects when they are created',
      'Destructors/finalizers handle cleanup when objects are destroyed',
      'Always ensure proper resource cleanup to prevent memory leaks',
      'Use constructor overloading to provide multiple ways to initialize objects',
    ],
    summary:
      'Constructors initialize objects with proper state, while destructors ensure proper cleanup. Proper use of both is essential for resource management and preventing memory leaks.',
  },
  'method-overloading-vs-overriding': {
    title: 'Method Overloading vs Overriding',
    introduction:
      'Method overloading and overriding are two important concepts in OOP that are often confused. Understanding the difference is crucial for effective object-oriented design.',
    sections: [
      {
        heading: 'Method Overloading',
        content: [
          'Method overloading occurs when multiple methods have the same name but different parameters (different number, types, or order).',
          'It provides compile-time polymorphism - the compiler determines which method to call based on the arguments.',
          'Overloaded methods must differ in their parameter list, not just return type.',
          'Common in languages like Java, C++, C#. JavaScript doesn\'t support true overloading but can simulate it.',
        ],
      },
      {
        heading: 'Method Overriding',
        content: [
          'Method overriding occurs when a child class provides a specific implementation of a method that is already defined in its parent class.',
          'It provides runtime polymorphism - the method to call is determined at runtime based on the actual object type.',
          'The overriding method must have the same name, return type, and parameters as the parent method.',
          'Requires inheritance and the @Override annotation (in Java) or override keyword (in C#).',
        ],
      },
      {
        heading: 'Key Differences',
        content: [
          'Overloading: Same class, different parameters, compile-time resolution',
          'Overriding: Different classes (parent-child), same signature, runtime resolution',
          'Overloading: Increases readability, provides flexibility',
          'Overriding: Enables polymorphism, allows customization',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Example demonstrating both concepts:',
        codeExample: `// Method Overloading (simulated in TypeScript)
class Calculator {
  // Different number of parameters
  add(a: number, b: number): number {
    return a + b;
  }
  
  add(a: number, b: number, c: number): number {
    return a + b + c;
  }
  
  // Different parameter types
  multiply(a: number, b: number): number {
    return a * b;
  }
  
  multiply(a: string, times: number): string {
    return a.repeat(times);
  }
}

// Method Overriding
class Animal {
  public makeSound(): void {
    console.log("Some generic animal sound");
  }
  
  public move(): void {
    console.log("Animal is moving");
  }
}

class Dog extends Animal {
  // Override parent method
  public makeSound(): void {
    console.log("Woof! Woof!");
  }
  
  // Override with additional functionality
  public move(): void {
    super.move(); // Call parent method
    console.log("Dog is running");
  }
  
  // New method specific to Dog
  public fetch(): void {
    console.log("Dog is fetching the ball");
  }
}

// Usage
const animal: Animal = new Dog();
animal.makeSound(); // "Woof! Woof!" (overridden method)
animal.move();      // "Animal is moving" + "Dog is running"`,
        language: 'typescript',
      },
    ],
    keyPoints: [
      'Overloading: Same method name, different parameters, within the same class',
      'Overriding: Same method signature, different implementation, in parent-child relationship',
      'Overloading is resolved at compile-time, overriding at runtime',
      'Both enhance code flexibility but serve different purposes',
    ],
    summary:
      'Method overloading provides multiple ways to call a method with different parameters, while method overriding allows child classes to customize parent class behavior. Understanding both is essential for effective OOP design.',
  },
  'association-aggregation-composition': {
    title: 'Association, Aggregation, Composition',
    introduction:
      'These three relationships describe how classes interact with each other. Understanding them helps in designing proper class relationships and avoiding common design mistakes.',
    sections: [
      {
        heading: 'Association',
        content: [
          'Association represents a general relationship between two classes where one class uses another.',
          'It can be bidirectional (both classes know about each other) or unidirectional (one class knows about the other).',
          'Association is a "uses-a" relationship - objects can exist independently.',
          'Example: A Student and a Teacher - they are associated but can exist independently.',
        ],
      },
      {
        heading: 'Aggregation',
        content: [
          'Aggregation is a special form of association representing a "has-a" relationship where the child can exist independently of the parent.',
          'It represents a whole-part relationship where the part can belong to multiple wholes.',
          'The lifetime of the child is not controlled by the parent.',
          'Example: A Department has many Employees - employees can exist without the department.',
        ],
      },
      {
        heading: 'Composition',
        content: [
          'Composition is a stronger form of aggregation representing a "has-a" relationship where the child cannot exist without the parent.',
          'It represents a whole-part relationship where the part belongs to only one whole.',
          'The lifetime of the child is controlled by the parent - when the parent is destroyed, the child is also destroyed.',
          'Example: A House has Rooms - rooms cannot exist without the house.',
        ],
      },
      {
        heading: 'Comparison Table',
        content: [
          'Association: Weak relationship, independent lifetimes, "uses-a"',
          'Aggregation: Medium relationship, child can exist independently, "has-a" (weak)',
          'Composition: Strong relationship, child cannot exist without parent, "has-a" (strong)',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Example demonstrating all three relationships:',
        codeExample: `// Association - Student uses Library
class Library {
  public borrowBook(bookName: string): void {
    console.log(\`Borrowing \${bookName}\`);
  }
}

class Student {
  private library: Library;
  
  constructor(library: Library) {
    this.library = library; // Association
  }
  
  public study(): void {
    this.library.borrowBook("OOP Guide");
  }
}

// Aggregation - Department has Employees (employees can exist independently)
class Employee {
  public name: string;
  
  constructor(name: string) {
    this.name = name;
  }
}

class Department {
  private employees: Employee[]; // Aggregation
  
  constructor() {
    this.employees = [];
  }
  
  public addEmployee(employee: Employee): void {
    this.employees.push(employee);
  }
  
  // Employee can exist without department
}

// Composition - House has Rooms (rooms cannot exist without house)
class Room {
  public roomType: string;
  
  constructor(roomType: string) {
    this.roomType = roomType;
  }
}

class House {
  private rooms: Room[]; // Composition
  
  constructor() {
    this.rooms = [
      new Room("Living Room"),  // Created with house
      new Room("Bedroom"),      // Cannot exist without house
      new Room("Kitchen")
    ];
  }
  
  // When house is destroyed, rooms are also destroyed
}

// Usage
const library = new Library();
const student = new Student(library); // Association

const emp1 = new Employee("Alice");
const emp2 = new Employee("Bob");
const dept = new Department();
dept.addEmployee(emp1); // Aggregation - employees exist independently
dept.addEmployee(emp2);

const house = new House(); // Composition - rooms created with house`,
        language: 'typescript',
      },
    ],
    keyPoints: [
      'Association: General "uses-a" relationship, independent objects',
      'Aggregation: "has-a" relationship, child can exist independently',
      'Composition: Strong "has-a" relationship, child cannot exist without parent',
      'Choose the relationship type based on object lifetimes and dependencies',
    ],
    summary:
      'Association, aggregation, and composition represent different strengths of relationships between classes. Understanding when to use each helps create proper class hierarchies and avoid design issues.',
  },
  'solid-principles': {
    title: 'SOLID Principles',
    introduction:
      'SOLID is an acronym for five design principles that make software designs more understandable, flexible, and maintainable. These principles are fundamental to good object-oriented design.',
    sections: [
      {
        heading: 'S - Single Responsibility Principle (SRP)',
        content: [
          'A class should have only one reason to change, meaning it should have only one job or responsibility.',
          'Each class should focus on a single functionality or concern.',
          'Benefits: Easier to understand, test, and maintain. Changes are isolated.',
          'Example: A User class should handle user data, not email sending or database operations.',
        ],
      },
      {
        heading: 'O - Open/Closed Principle (OCP)',
        content: [
          'Software entities should be open for extension but closed for modification.',
          'You should be able to add new functionality without changing existing code.',
          'Achieved through inheritance, interfaces, and polymorphism.',
          'Example: Adding new payment methods without modifying existing payment processing code.',
        ],
      },
      {
        heading: 'L - Liskov Substitution Principle (LSP)',
        content: [
          'Objects of a superclass should be replaceable with objects of its subclasses without breaking the application.',
          'Subclasses should extend the base class without changing its behavior.',
          'Violations lead to unexpected behavior and bugs.',
          'Example: A Square class should be substitutable for a Rectangle class if it extends it.',
        ],
      },
      {
        heading: 'I - Interface Segregation Principle (ISP)',
        content: [
          'Clients should not be forced to depend on interfaces they do not use.',
          'Create specific interfaces rather than one general-purpose interface.',
          'Prevents classes from implementing methods they don\'t need.',
          'Example: Separate interfaces for printing, scanning, and faxing instead of one multi-function interface.',
        ],
      },
      {
        heading: 'D - Dependency Inversion Principle (DIP)',
        content: [
          'High-level modules should not depend on low-level modules. Both should depend on abstractions.',
          'Depend on interfaces or abstract classes, not concrete implementations.',
          'Enables loose coupling and easier testing.',
          'Example: A service class depending on a database interface, not a specific database implementation.',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Example demonstrating SOLID principles:',
        codeExample: `// Single Responsibility Principle
class User {
  private name: string;
  private email: string;
  
  constructor(name: string, email: string) {
    this.name = name;
    this.email = email;
  }
  
  // User class only handles user data
  public getName(): string {
    return this.name;
  }
}

// Separate class for email operations (SRP)
class EmailService {
  public sendEmail(to: string, message: string): void {
    console.log(\`Sending email to \${to}: \${message}\`);
  }
}

// Open/Closed Principle - Open for extension
interface PaymentProcessor {
  processPayment(amount: number): void;
}

class CreditCardProcessor implements PaymentProcessor {
  processPayment(amount: number): void {
    console.log(\`Processing \${amount} via credit card\`);
  }
}

class PayPalProcessor implements PaymentProcessor {
  processPayment(amount: number): void {
    console.log(\`Processing \${amount} via PayPal\`);
  }
}

// Can add new processors without modifying existing code

// Interface Segregation Principle
interface Printer {
  print(): void;
}

interface Scanner {
  scan(): void;
}

// Separate interfaces instead of one large interface
class SimplePrinter implements Printer {
  print(): void {
    console.log("Printing...");
  }
}

class MultiFunctionDevice implements Printer, Scanner {
  print(): void {
    console.log("Printing...");
  }
  
  scan(): void {
    console.log("Scanning...");
  }
}

// Dependency Inversion Principle
interface Database {
  save(data: string): void;
}

class MySQLDatabase implements Database {
  save(data: string): void {
    console.log(\`Saving \${data} to MySQL\`);
  }
}

class UserService {
  private database: Database; // Depends on abstraction
  
  constructor(database: Database) {
    this.database = database;
  }
  
  public saveUser(user: User): void {
    this.database.save(user.getName());
  }
}`,
        language: 'typescript',
      },
    ],
    keyPoints: [
      'SRP: One class, one responsibility',
      'OCP: Open for extension, closed for modification',
      'LSP: Subclasses must be substitutable for their base classes',
      'ISP: Many specific interfaces are better than one general interface',
      'DIP: Depend on abstractions, not concretions',
    ],
    summary:
      'SOLID principles provide guidelines for creating maintainable, flexible, and robust object-oriented designs. Following these principles leads to better code quality and easier maintenance.',
  },
  'uml-basics-class-diagrams': {
    title: 'UML Basics (Class Diagrams)',
    introduction:
      'UML (Unified Modeling Language) class diagrams are a visual representation of the structure and relationships of classes in a system. They are essential for designing and communicating software architecture.',
    sections: [
      {
        heading: 'What is UML?',
        content: [
          'UML is a standardized modeling language used to visualize, specify, construct, and document software systems.',
          'Class diagrams are one of the most commonly used UML diagrams.',
          'They show classes, their attributes, methods, and relationships between classes.',
        ],
      },
      {
        heading: 'Basic Components',
        content: [
          'Class: Represented as a rectangle with three sections - class name, attributes, and methods',
          'Attributes: Properties or fields of the class (e.g., name: string, age: number)',
          'Methods: Functions or operations the class can perform (e.g., getName(), setAge())',
          'Visibility: + (public), - (private), # (protected), ~ (package)',
        ],
      },
      {
        heading: 'Relationships',
        content: [
          'Inheritance: Solid line with hollow arrow (Triangle) pointing to parent class',
          'Association: Solid line connecting classes (can have multiplicity like 1, *, 0..1)',
          'Aggregation: Hollow diamond on the whole side',
          'Composition: Filled diamond on the whole side',
          'Dependency: Dashed arrow (one class uses another)',
          'Realization/Implementation: Dashed line with hollow arrow (class implements interface)',
        ],
      },
      {
        heading: 'Example Class Diagram',
        content:
          'Text representation of a class diagram:',
        codeExample: `┌─────────────────────┐
│      Animal         │
├─────────────────────┤
│ - name: string      │
│ - age: number       │
├─────────────────────┤
│ + getName(): string │
│ + makeSound(): void │
└─────────────────────┘
         ▲
         │ (inheritance)
         │
┌─────────────────────┐
│        Dog          │
├─────────────────────┤
│ - breed: string     │
├─────────────────────┤
│ + bark(): void      │
│ + fetch(): void     │
└─────────────────────┘

Relationships:
- Animal ◄─── Dog (Inheritance)
- Dog ──◇─── Owner (Aggregation)
- House ──◆─── Room (Composition)
- Student ──→ Library (Association)
- Car ..> Engine (Dependency)`,
        language: 'text',
      },
      {
        heading: 'Multiplicity',
        content: [
          'Represents the number of instances of one class related to one instance of another class.',
          'Common notations: 1 (exactly one), * (zero or more), 0..1 (zero or one), 1..* (one or more)',
          'Example: One Department has many Employees (1 to *)',
        ],
      },
    ],
    keyPoints: [
      'UML class diagrams visualize class structure and relationships',
      'Use appropriate symbols for different relationship types',
      'Include visibility modifiers (+ public, - private, # protected)',
      'Show multiplicity to indicate cardinality of relationships',
    ],
    summary:
      'UML class diagrams provide a visual representation of system structure, making it easier to understand, design, and communicate software architecture. Mastering class diagrams is essential for effective software design.',
  },
  'object-lifecycle-and-memory-management': {
    title: 'Object Lifecycle & Memory Management',
    introduction:
      'Understanding object lifecycle and memory management is crucial for writing efficient programs. Different languages handle memory management differently, but the concepts are universal.',
    sections: [
      {
        heading: 'Object Lifecycle Stages',
        content: [
          'Creation: Object is instantiated using the new keyword or constructor',
          'Initialization: Constructor sets initial values, object becomes ready for use',
          'Usage: Object is actively used in the program',
          'Destruction: Object is no longer needed and memory is reclaimed',
        ],
      },
      {
        heading: 'Memory Management Approaches',
        content: [
          'Manual Management (C/C++): Developer explicitly allocates and deallocates memory using new/delete or malloc/free',
          'Automatic Garbage Collection (Java, C#, Python, JavaScript): Runtime automatically reclaims memory when objects are no longer referenced',
          'Reference Counting (Python, some JavaScript engines): Objects are deleted when reference count reaches zero',
          'Mark and Sweep (Java, C#): Periodically marks reachable objects and sweeps unreachable ones',
        ],
      },
      {
        heading: 'Garbage Collection',
        content: [
          'Automatic memory management that reclaims memory occupied by objects that are no longer in use',
          'Objects become eligible for garbage collection when they are no longer referenced',
          'Benefits: Prevents memory leaks, simplifies programming',
          'Drawbacks: Can cause pauses, less control over when memory is freed',
        ],
      },
      {
        heading: 'Memory Leaks',
        content: [
          'Occur when objects are no longer needed but still referenced, preventing garbage collection',
          'Common causes: Circular references, event listeners not removed, caches that grow indefinitely',
          'Prevention: Remove references when done, use weak references where appropriate, monitor memory usage',
        ],
      },
      {
        heading: 'Code Example',
        content:
          'Example showing object lifecycle:',
        codeExample: `class Resource {
  private name: string;
  private static activeResources: Resource[] = [];
  
  constructor(name: string) {
    this.name = name;
    Resource.activeResources.push(this);
    console.log(\`Resource \${name} created\`);
  }
  
  public use(): void {
    console.log(\`Using resource \${this.name}\`);
  }
  
  // Cleanup method (called explicitly or by destructor)
  public dispose(): void {
    const index = Resource.activeResources.indexOf(this);
    if (index > -1) {
      Resource.activeResources.splice(index, 1);
    }
    console.log(\`Resource \${this.name} disposed\`);
  }
  
  public static getActiveCount(): number {
    return Resource.activeResources.length;
  }
}

// Object lifecycle demonstration
function demonstrateLifecycle() {
  // 1. Creation
  const resource1 = new Resource("File1");
  const resource2 = new Resource("File2");
  
  // 2. Initialization (happens in constructor)
  console.log(\`Active resources: \${Resource.getActiveCount()}\`); // 2
  
  // 3. Usage
  resource1.use();
  resource2.use();
  
  // 4. Destruction/Disposal
  resource1.dispose();
  console.log(\`Active resources: \${Resource.getActiveCount()}\`); // 1
  
  // resource1 is now eligible for garbage collection (in GC languages)
  // In manual memory management, you would explicitly delete it
}

demonstrateLifecycle();

// Memory leak example (what to avoid)
class LeakyCache {
  private cache: Map<string, any> = new Map();
  
  public add(key: string, value: any): void {
    this.cache.set(key, value);
    // Problem: Cache never clears, grows indefinitely
  }
  
  // Solution: Add cleanup method
  public clear(): void {
    this.cache.clear();
  }
  
  // Or use WeakMap for automatic cleanup
}`,
        language: 'typescript',
      },
    ],
    keyPoints: [
      'Objects go through creation, initialization, usage, and destruction stages',
      'Different languages use different memory management strategies',
      'Garbage collection automates memory management but has trade-offs',
      'Memory leaks occur when objects remain referenced unnecessarily',
      'Always clean up resources explicitly when possible',
    ],
    summary:
      'Understanding object lifecycle and memory management is essential for writing efficient programs. Whether using manual management or garbage collection, proper resource cleanup prevents memory leaks and ensures optimal performance.',
  },
}
