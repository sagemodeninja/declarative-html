import { view, stack } from "../lib/dist/index.js";

stack(
    "vertical",
    view("Item #1", view("?")),
    view("Item #2"))
    .border({
        width: 2,
        style: "dashed",
        color: "red",
    }, 1);
