import * as readline from 'readline';

abstract class SupportHandler {
    protected nextHandler: SupportHandler | null = null;

    setNext(handler: SupportHandler): SupportHandler {
        this.nextHandler = handler;
        return handler;
    }

    abstract handle(request: number): void;
}

class RobotHandler extends SupportHandler {
    handle(request: number): void {
        if (request === 1) console.log("Robot: Your balance is 100 UAH.");
        else if (this.nextHandler) this.nextHandler.handle(request);
    }
}

class TechSupportHandler extends SupportHandler {
    handle(request: number): void {
        if (request === 2) console.log("Tech Support: Reboot your router.");
        else if (this.nextHandler) this.nextHandler.handle(request);
    }
}

class ManagerHandler extends SupportHandler {
    handle(request: number): void {
        if (request === 3) console.log("Manager: Your complaint is registered.");
        else if (this.nextHandler) this.nextHandler.handle(request);
    }
}

class OperatorHandler extends SupportHandler {
    handle(request: number): void {
        if (request === 4) console.log("Operator: Connecting you to a live person...");
        else {
            console.log("No valid option selected. Returning to main menu.");
            startMenu();
        }
    }
}

const robot = new RobotHandler();
const tech = new TechSupportHandler();
const manager = new ManagerHandler();
const operator = new OperatorHandler();

robot.setNext(tech).setNext(manager).setNext(operator);

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function startMenu() {
    console.log("\nSupport Menu:");
    console.log("1 - Check balance");
    console.log("2 - Technical issues");
    console.log("3 - File a complaint");
    console.log("4 - Speak to operator");
    console.log("5 - Exit");

    rl.question("Choose an option: ", (answer) => {
        const choice = parseInt(answer);
        if (choice === 5) {
            rl.close();
            return;
        }
        robot.handle(choice);
        if (choice >= 1 && choice <= 4) rl.close();
    });
}

startMenu();