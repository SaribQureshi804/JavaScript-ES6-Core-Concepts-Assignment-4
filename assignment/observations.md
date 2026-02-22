# Runtime Observations

This document records the observations made during the execution of the `assignment/index.js` script in Node.js.

## 1. The "Lost Context" Phenomenon
In **Task 1.1** and **Task 1.3**, we explicitly observed how `this` behaves when methods are detached from their objects.
- **Observation**: When `archer.shoot` was passed directly to `setTimeout`, the output was `undefined releases an arrow!` instead of `Legolas releases an arrow!`.
- **Reason**: The function reference was passed without its context. Inside `setTimeout`, `this` defaulted to the internal Timeout object (or global/undefined in different environments), which does not have a `name` property.
- **Fix**: Using `.bind(archer)` created a new function with `this` permanently locked to `archer`, correctly logging "Legolas".

## 2. Asynchronous Event Loop Order
In **Task 4.1**, we mixed synchronous `console.log` with a `setTimeout` of `0ms`.
- **Observation**:
    ```text
    [1] Sync Start
    [2] Sync End
    [3] Async Timeout (0ms delay) - Executed after sync stack
    ```
- **Reason**: Even with a 0ms delay, `setTimeout` places the callback in the **Macrotask Queue**. The JavaScript event loop must finish the current Synchronous Stack (Main Thread) before processing the queue. Thus, "Sync End" always appears before the timeout log.

## 3. Closure Encapsulation and Persistence
In **Task 2.1**, we created a `createVault` function.
- **Observation**: The `secretStash` variable was not accessible from the outside, but the returned function could correctly print and *modify* it across multiple calls.
    - Attempt 1: "Access Denied"
    - Attempt 2: "Initial Secret"
    - Attempt 3: "Updated Secret 0.07"
- **Reason**: The returned function formed a **closure**, retaining access to the scope in which it was created (`createVault`), keeping `secretStash` alive even after `createVault` finished execution.

## 4. OOP: Prototypes vs Classes
In **Section 3**, we compared Constructor Functions and ES6 Classes.
- **Observation**: Both produced objects that behaved identically in terms of output. However, checking `robo1.speak === robo2.speak` returned `true`.
- **Reason**: This confirms that despite creating two different instances (`robo1`, `robo2`), the method `speak` is not duplicated in memory for each instance. It sits on the **Prototype** (`Robot.prototype` or `RobotClass.prototype`), demonstrating memory efficiency in JavaScript's prototypal inheritance model.
