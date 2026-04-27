//global is used to cache things (like DB connection) inside a server so you don’t redo expensive work
import { Connection } from "mongoose";

declare global {
    var mongoose: {
        conn: Connection;
        promise: Promise<Connection>;
    };
}   
export {};



