// ASSIGNMENT: JavaScript (ES6) Advanced Concepts

console.log('Starting Assignment Execution...');
console.log('==========================================');

function logSection(title) {
    console.log(`\n\n=== ${title} ===`);
    console.log('------------------------------------------');
}

function logTask(title) {
    console.log(`\n--- ${title} ---`);
}

// 
// SECTION 1: call, apply & bind
logSection('SECTION 1: call, apply & bind');

// --- Task 1.1 – Losing and Fixing this ---
logTask('Task 1.1: Losing and Fixing this');

const wizard = {
    name: 'Merlin',
    castSpell() {
        if (this && this.name) {
            console.log(`${this.name} casts a fireball!`);
        } else {
            console.log('Fizzle! "this" is lost (undefined or global).');
        }
    }
};

console.log('[1] Normal call:');
wizard.castSpell();

console.log('[2] Assigned to variable (context lost):');
const cast = wizard.castSpell;
try {
    cast(); 
} catch (e) {
    console.log('Error caught:', e.message);
}

console.log('[3] Fixed with .call():');
cast.call(wizard);


// --- Task 1.2 – call vs apply ---
logTask('Task 1.2: call vs apply');

function potionBrew(ingredient1, ingredient2, effect) {
    console.log(`${this.name} brews a potion with ${ingredient1} and ${ingredient2}. Effect: ${effect}`);
}

const witch = { name: 'Morgana' };

console.log('[1] Using .call():');
potionBrew.call(witch, 'Newt Eye', 'Frog Toe', 'Invisibility');

console.log('[2] Using .apply():');
const ingredients = ['Dragon Scale', 'Phoenix Feather', 'Strength'];
potionBrew.apply(witch, ingredients);


// --- Task 1.3 – bind and Delayed Execution ---
logTask('Task 1.3: bind and Delayed Execution');

const archer = {
    name: 'Legolas',
    shoot() {
        console.log(`${this.name} releases an arrow!`);
    }
};

console.log('[1] setTimeout without bind (will fail/undefined):');
setTimeout(archer.shoot, 500); 

console.log('[2] setTimeout WITH bind (scheduled for 1000ms):');
const boundShoot = archer.shoot.bind(archer);
setTimeout(() => {
    console.log('>> Executing bound function:');
    boundShoot();
}, 1000); 



// SECTION 2: Closures
logSection('SECTION 2: Closures');

// --- Task 2.1 – Closure Proof ---
logTask('Task 2.1: Closure Proof');

function createVault(passcode) {
    let secretStash = 'Initial Secret'; 
    
    return function(attempt) {
        if (attempt === passcode) {
            console.log(`Access Granted. Secret: ${secretStash}`);
            secretStash = 'Updated Secret ' + Math.random().toFixed(2);
        } else {
            console.log('Access Denied.');
        }
    };
}

const bankVault = createVault(1234);
console.log('Attempt 1 (Wrong code):');
bankVault();
console.log('Attempt 2 (Correct code):');
bankVault(1234);
console.log('Attempt 3 (Correct code, showing persistence):');
bankVault(1234);


// --- Task 2.2 – Independent Closures ---
logTask('Task 2.2: Independent Closures');

function createCounter(name) {
    let count = 0;
    return {
        increment() {
            count++;
            console.log(`${name} count: ${count}`);
        }
    };
}

const counterA = createCounter('Counter A');
const counterB = createCounter('Counter B');

console.log('Incrementing A:');
counterA.increment();
counterA.increment();
console.log('Incrementing B (should start at 1):');
counterB.increment();
console.log('Incrementing A again (should be 3):');
counterA.increment();


// SECTION 3: OOP in JavaScript
logSection('SECTION 3: OOP in JavaScript');

// --- Task 3.1 – Constructor Functions ---
logTask('Task 3.1: Constructor Functions');

function Robot(type) {
    this.type = type;
    this.activated = true;
}

Robot.prototype.speak = function() {
    console.log(`[Robot Prototype] I am a ${this.type} robot.`);
};

const robo1 = new Robot('Drone');
const robo2 = new Robot('Android');

console.log('Instance 1:');
robo1.speak();
console.log('Instance 2:');
robo2.speak();
console.log(`Shared Method Equality: ${robo1.speak === robo2.speak}`);


// --- Task 3.2 – ES6 Classes Comparison ---
logTask('Task 3.2: ES6 Classes Comparison');

class RobotClass {
    constructor(type) {
        this.type = type;
        this.activated = true;
    }

    speak() {
        console.log(`[ES6 Class] System Online: ${this.type}`);
    }
}

const botA = new RobotClass('Miner');
const botB = new RobotClass('Explorer');

botA.speak();
botB.speak();


// --- Task 3.3 – Inheritance & Method Overriding ---
logTask('Task 3.3: Inheritance & Method Overriding');

class Animal {
    constructor(name) {
        this.name = name;
    }
    
    makeSound() {
        console.log(`${this.name} makes a generic sound.`);
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }

    makeSound() {
       
        console.log('--- Overriding Method ---');
        super.makeSound(); 
        console.log(`${this.name} (the ${this.breed}) barks loudly!`);
    }
}

const myPet = new Dog('Rex', 'German Shepherd');
myPet.makeSound();


// SECTION 4: Asynchronous JavaScript
logSection('SECTION 4: Asynchronous JavaScript');

// --- Task 4.1 – Sync vs Async Execution Order ---
logTask('Task 4.1: Sync vs Async Execution Order');

console.log('[1] Sync Start');
setTimeout(() => {
    console.log('[3] Async Timeout (0ms delay) - Executed after sync stack');
}, 0);
console.log('[2] Sync End');


// --- Task 4.2 – Callback Hell Simulation ---
setTimeout(() => {
    logTask('Task 4.2: Callback Hell Simulation');

    function stepOne(callback) {
        setTimeout(() => {
            console.log('  [Callback] Step 1 complete');
            callback();
        }, 300);
    }

    function stepTwo(callback) {
        setTimeout(() => {
            console.log('    [Callback] Step 2 complete');
            callback();
        }, 300);
    }

    function stepThree(callback) {
        setTimeout(() => {
            console.log('      [Callback] Step 3 complete');
            callback();
        }, 300);
    }

    console.log('--- Starting Callback Hell ---');
    stepOne(() => {
        stepTwo(() => {
            stepThree(() => {
                console.log('        [Callback] Depth Reached: 3. Done.');
                
                startPromises();
            });
        });
    });

}, 1500); 


// --- Task 4.3 – Promises ---
function startPromises() {
    logTask('Task 4.3: Promises vs Callbacks');

    const stepPromise = (num) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log(`  [Promise] Step ${num} Resolved`);
                resolve();
            }, 300);
        });
    };

    console.log('--- Starting Promise Chain ---');
    stepPromise(1)
        .then(() => stepPromise(2))
        .then(() => stepPromise(3))
        .then(() => {
            console.log('      [Promise] All steps done cleanly.');
            
            // Start Final Project after promises
            startFinalProject();
        });
}


// FINAL PROJECT: Asynchronous Task Manager App
function startFinalProject() {
    logSection('FINAL PROJECT: Asynchronous Task Manager');

    class TaskManager {
        constructor() {
            let tasks = []; 
            this.addTask = function(taskName, duration) {
                tasks.push({ name: taskName, duration });
                console.log(`[Manager] Task added: ${taskName}`);
            };

            this.runAll = function() {
                console.log(`[Manager] Running ${tasks.length} tasks...`);
                
                tasks.forEach((task, index) => {
                    const execute = function() {
                        this.logCompletion(task.name, task.duration);
                    };

                    const boundExecute = execute.bind(this);

                    setTimeout(boundExecute, task.duration); 
                });
            };
        }

        logCompletion(name, duration) {
            console.log(`  > [Complete] ${name} (took ${duration}ms)`);
        }
    }

    console.log('--- Initializing Task Manager ---');
    const manager = new TaskManager();
    
    manager.addTask('Download File', 500);
    manager.addTask('Process Data', 1500);
    manager.addTask('Save to DB', 1000);

    console.log('--- Executing Tasks ---');
    manager.runAll();
}
