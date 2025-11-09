import { View } from "../index";

export interface ViewBorder {
    width: number;
    color?: string;
    style?: "solid" | "dashed" | "dotted";
}

export type ViewBorderValue = number | ViewBorder;

export const border = (target: View, ...borders: ViewBorderValue[]) => {
    const style = target.instance.style;

    // Width
    style.borderWidth = borders.map(b => {
        const width = typeof b === "number" ? b : b.width;
        return width + "px";
    }).join(" ");

    // Style
    style.borderStyle = borders.map(b => {
        return typeof b === "number" ? "none" : b.style;
    }).join("");

    // Color
    style.borderColor = borders.map(b => {
        return typeof b === "number" ? "black" : b.color
    }).join("");

    return target;
}

declare module "../index" {
    interface View {
        /**
         * Applies a border to all sides of the view.
         */
        border(all: ViewBorderValue): this;

        /**
         * Applies a border to the inline and block sides of the view.
         */
        border(inline: ViewBorderValue, block: ViewBorderValue): this;

        /**
         * Applies a border to the view.
         */
        border(top: ViewBorderValue, right: ViewBorderValue, bottom: ViewBorderValue, left: ViewBorderValue): this;
    }
}
