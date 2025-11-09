import { html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";
import { IView, ViewChild, ViewRoot } from "./structs";
import { stack } from "./built-in";
import { padding, border, ViewBorderValue } from "./modifiers";

@customElement("view-element")
export class ViewElement extends LitElement {
    public render() {
        return html`<slot></slot>`;
    }
}

export class View implements IView {
    private readonly _instance: ViewElement;

    private _attached: boolean = false;

    public get instance() {
        return this._instance;
    }

    public constructor() {
        this._instance = document.createElement("view-element") as ViewElement;
    }

    public append(child: ViewChild) {
        if (!this._attached)
            this.attach();

        if (child instanceof View) {
            this._instance.appendChild(child.instance);
        } else if (typeof child === "string") {
            this._instance.textContent = child;
        } else {
            this._instance.appendChild(child as HTMLElement);
        }

        return this;
    }

    // Sets the margin of the view...
    public margin() { }

    public padding(...paddings: number[]) {
        return padding(this, ...paddings);
    }

    public border(...borders: ViewBorderValue[]) {
        return border(this, ...borders);
    }

    public css(styles: any) {
        Object.assign(this._instance.style, {
            ...styles,
        });
        return this;
    }

    public attach(root: ViewRoot = document.body) {
        const target = root instanceof HTMLElement ? root : root.instance;

        target.appendChild(this._instance);
        this._attached = true;

        return this;
    }
}

const view = (...children: ViewChild[]) => {
    const view = new View();

    for (const child of children) {
        if (child instanceof View)
            child.attach(view);

        view.append(child);
    }

    return view;
};

export { view, stack };
