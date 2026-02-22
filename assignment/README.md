# JavaScript Advanced Concepts Assignment

A complete solution for the Advanced JavaScript Concepts assignment, implemented in plain ES6+ without external libraries.

## Project Structure
```text
/assignment
├── index.js          # Main executable combining all tasks
├── observations.md   # Analysis of runtime behaviors
└── README.md         # This file
```

## How to Run
1. Ensure you have **Node.js** installed.
2. Open a terminal in the project root.
3. Run the following command:
   ```bash
   node assignment/index.js
   ```
4. Watch the console output for real-time execution of tasks.

## Concepts Demonstrated

### 1. `call`, `apply`, `bind`
- **Context Manipulation**: Fixing `this` loss using `.call()` and `.bind()`.
- **Argument Passing**: Difference between `.call()` (arg list) and `.apply()` (arg array).
- **Delayed Execution**: using `.bind()` to preset context for `setTimeout`.

### 2. Closures
- **Data Privacy**: Creating private variables (`secretStash`) accessible only via returned functions.
- **Factory Pattern**: Generating independent counters with their own isolated state.

### 3. Object-Oriented Programming (OOP)
- **Prototypes**: Constructor functions with shared prototype methods.
- **ES6 Classes**: Modern syntax for class definition and inheritance.
- **Polymorphism**: Overriding `makeSound` in a child class (`Dog`) while calling `super`.

### 4. Asynchronous JavaScript
- **Event Loop**: Proving that `setTimeout(..., 0)` runs after synchronous code.
- **Callback Hell**: Managing nested asynchronous operations.
- **Promises**: Cleaning up async flows with `.then()` chains.

## Final Project: Async Task Manager
A `TaskManager` class that:
- Uses a private task list.
- Queues tasks with different durations.
- Executes them asynchronously.
- Uses `.bind(this)` to ensure the logging method works correctly within the async callback.

## Challenges Faced
- **Managing Execution Order**: Since JavaScript matches non-blocking I/O, simply writing code linearly in `index.js` resulted in interleaved logs. I utilized nested strategies and chained timeouts to ensure the console output remained readable and structured section-by-section.
- **`this` in Arrow Functions vs Standard Functions**: Carefully choosing between arrow functions (which lexically bind `this`) and standard functions (which need explicit binding) to demonstrate the specific requirements of the assignment.
