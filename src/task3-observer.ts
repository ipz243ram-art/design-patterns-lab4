abstract class LightNode {
    abstract get outerHTML(): string;
    abstract get innerHTML(): string;
}

class LightTextNode extends LightNode {
    private text: string;

    constructor(text: string) {
        super();
        this.text = text;
    }

    get outerHTML(): string { return this.text; }
    get innerHTML(): string { return this.text; }
}

class LightElementNode extends LightNode {
    tagName: string;
    displayType: string;
    closingType: string;
    cssClasses: string[] = [];
    private children: LightNode[] = [];
    private listeners: Record<string, Function[]> = {};

    constructor(tagName: string, displayType: string, closingType: string) {
        super();
        this.tagName = tagName;
        this.displayType = displayType;
        this.closingType = closingType;
    }

    add(node: LightNode): void {
        this.children.push(node);
    }

    addEventListener(event: string, callback: Function): void {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        this.listeners[event].push(callback);
    }

    dispatchEvent(event: string): void {
        if (this.listeners[event]) {
            this.listeners[event].forEach(callback => callback());
        }
    }

    get innerHTML(): string {
        return this.children.map(child => child.outerHTML).join('');
    }

    get outerHTML(): string {
        const classes = this.cssClasses.length > 0 ? ` class="${this.cssClasses.join(" ")}"` : "";
        if (this.closingType === "single") {
            return `<${this.tagName}${classes}/>`;
        } else {
            return `<${this.tagName}${classes}>${this.innerHTML}</${this.tagName}>`;
        }
    }
}

const button = new LightElementNode("button", "inline", "paired");
button.add(new LightTextNode("Click Me"));

button.addEventListener("click", () => console.log("Button was clicked!"));
button.addEventListener("mouseover", () => console.log("Mouse is over the button!"));

console.log(button.outerHTML);
button.dispatchEvent("click");
button.dispatchEvent("mouseover");