import { view, stack } from "../lib/dist/index.js";

stack("vertical", view("Item #1", view("?")), view("Item #2"))
    .border(2, 2, {
        width: 6,
        color: "red",
        style: "dotted"
    }, 1)
    .padding(16, 32, 4, 8);
