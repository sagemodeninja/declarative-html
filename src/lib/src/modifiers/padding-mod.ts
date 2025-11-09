import { IView } from "../structs";

export const padding = (target: IView, ...paddings: number[]) => {
    const instance = target.instance;
    instance.style.padding = paddings.map(p => p + "px").join(" ");
    return target;
}


declare module "../index" {
    interface View {
        /**
         * Applies a padding to all sides of the view.
         */
        padding(all: number): this;

        /**
         * Applies a padding to the inline and block sides of the view.
         */
        padding(inline: number, block: number): this;

        /**
         * Applies a padding to view.
         */
        padding(top: number, right: number, bottom: number, left: number): this;
    }
}
