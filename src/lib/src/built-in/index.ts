import { view, View } from "..";
import { ViewChild } from "../structs";

/**
 * Declares a view that stacks it’s items vertically or horizontally.
 * @param direction The direction of the stack.
 * @param items The items of the stacked view.
 */
function stack(direction: string, ...items: ViewChild[]): View;

/**
 * Declares a view that stacks it's items vertically or horizontally.
 * @param items The items of the stacked view.
 */
function stack(...items: ViewChild[]): View;

function stack(directionOrChild: string | ViewChild, ...items: ViewChild[]) {
    if (typeof (directionOrChild) === "string") {
        return view(...items).css({
            display: "flex",
            flexDirection: directionOrChild === "vertical" ? "column" : "row",
        });
    } else {
        return view(directionOrChild, ...items).css({
            display: "flex",
            flexDirection: "column",
        });
    }
};

export { stack };
