class DocumentMemento {
    private state: string;

    constructor(state: string) {
        this.state = state;
    }

    getState(): string {
        return this.state;
    }
}

class TextDocument {
    private content: string = "";

    write(text: string): void {
        this.content += text;
    }

    print(): void {
        console.log(`Current Document: ${this.content}`);
    }

    save(): DocumentMemento {
        return new DocumentMemento(this.content);
    }

    restore(memento: DocumentMemento): void {
        this.content = memento.getState();
    }
}

class TextEditor {
    private document: TextDocument;
    private history: DocumentMemento[] = [];

    constructor(document: TextDocument) {
        this.document = document;
    }

    type(text: string): void {
        this.history.push(this.document.save());
        this.document.write(text);
    }

    undo(): void {
        if (this.history.length > 0) {
            const previousState = this.history.pop();
            if (previousState) {
                this.document.restore(previousState);
            }
        } else {
            console.log("Nothing to undo.");
        }
    }
}

const doc = new TextDocument();
const editor = new TextEditor(doc);

editor.type("Hello. ");
doc.print();

editor.type("This is the second sentence. ");
doc.print();

editor.undo();
console.log("After Undo:");
doc.print();