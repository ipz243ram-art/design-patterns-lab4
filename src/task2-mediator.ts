interface ICommandCentre {
    requestLanding(aircraft: Aircraft): void;
    registerRunway(runway: Runway): void;
}

class CommandCentre implements ICommandCentre {
    private runways: Runway[] = [];

    registerRunway(runway: Runway): void {
        this.runways.push(runway);
    }

    requestLanding(aircraft: Aircraft): void {
        const availableRunway = this.runways.find(r => r.isAvailable);
        if (availableRunway) {
            availableRunway.isAvailable = false;
            console.log(`${aircraft.name} is landing on ${availableRunway.id}.`);
        } else {
            console.log(`${aircraft.name} must wait, no runways available.`);
        }
    }
}

class Aircraft {
    name: string;
    private commandCentre: ICommandCentre;

    constructor(name: string, commandCentre: ICommandCentre) {
        this.name = name;
        this.commandCentre = commandCentre;
    }

    land(): void {
        this.commandCentre.requestLanding(this);
    }
}

class Runway {
    id: string;
    isAvailable: boolean = true;

    constructor(id: string) {
        this.id = id;
    }
}

const centre = new CommandCentre();
const runway1 = new Runway("Runway 1");
const runway2 = new Runway("Runway 2");

centre.registerRunway(runway1);
centre.registerRunway(runway2);

const flight1 = new Aircraft("Boeing 737", centre);
const flight2 = new Aircraft("Airbus A320", centre);
const flight3 = new Aircraft("Cessna 172", centre);

flight1.land();
flight2.land();
flight3.land();