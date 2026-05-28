interface IImageLoadStrategy {
    load(href: string): void;
}

class FileLoadStrategy implements IImageLoadStrategy {
    load(href: string): void {
        console.log(`Loading image from local file system: ${href}`);
    }
}

class NetworkLoadStrategy implements IImageLoadStrategy {
    load(href: string): void {
        console.log(`Downloading image from network: ${href}`);
    }
}

abstract class LightNode {
    abstract get outerHTML(): string;
    abstract get innerHTML(): string;
}

class LightImageNode extends LightNode {
    href: string;
    private loadStrategy: IImageLoadStrategy;

    constructor(href: string) {
        super();
        this.href = href;
        if (this.href.startsWith("http")) {
            this.loadStrategy = new NetworkLoadStrategy();
        } else {
            this.loadStrategy = new FileLoadStrategy();
        }
    }

    load(): void {
        this.loadStrategy.load(this.href);
    }

    get outerHTML(): string {
        return `<img src="${this.href}" />`;
    }

    get innerHTML(): string {
        return "";
    }
}

const localImg = new LightImageNode("assets/photo.png");
const webImg = new LightImageNode("https://example.com/photo.png");

localImg.load();
webImg.load();