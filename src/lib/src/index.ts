import { html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";
import { ViewChild, ViewRoot } from "./structs";
import { stack } from "./built-in";

@customElement("view-element")
export class ViewElement extends LitElement {
    public render() {
        return html`<slot></slot>`;
    }
}

export class View {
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
            this._instance.appendChild(child);
        }

        return this;
    }

    // Sets the margin of the view...
    public margin() { }

    public border(...borders: ViewBorder[]) {
        const parse = (border: ViewBorder, side: string = ""): Partial<CSSStyleDeclaration> => {
            if (typeof border === "number") {
                return {
                    [`border${side}Width`]: border + "px",
                    [`border${side}Style`]: "solid",
                    [`border${side}Color`]: "black",
                }
            } else {
                return {
                    [`border${side}Width`]: border.width + "px",
                    [`border${side}Style`]: border.style ?? "solid",
                    [`border${side}Color`]: border.color ?? "black",
                }
            }
        };

        switch (borders.length) {
            case 1:
                Object.assign(this._instance.style, parse("", borders[0]));
                break;
            case 2:
                Object.assign(this._instance.style, {
                    ...parse(borders[0], "Inline"),
                    ...parse(borders[1], "Block")
                });
                break;
            case 4:
                Object.assign(this._instance.style, {
                    ...parse(borders[0], "Top"),
                    ...parse(borders[1], "Right"),
                    ...parse(borders[2], "Bottom"),
                    ...parse(borders[3], "Left")
                });
                break;
            default:
                throw new Error("Invalid signature for method border.");
        }

        return this;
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

type ViewBorder = number | ViewBorderValue;

interface ViewBorderValue {
    width: number;
    color?: string;
    style?: "solid" | "dashed" | "dotted";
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
