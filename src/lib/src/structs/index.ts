import { ViewElement } from "..";

export interface IView {
    instance: ViewElement;
}

export type ViewRoot = IView | HTMLElement;

export type ViewChild = string | HTMLElement | IView;
