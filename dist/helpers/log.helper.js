"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.consoleDebug = void 0;
const global_1 = require("../global/global");
const consoleDebug = async (error, functionName, functionParams) => {
    if (global_1.globalLogging === 1) {
        console.log('******* ERROR *******');
        if (functionName) {
            console.log(' function process --->>>' + functionName);
            if (functionParams) {
                console.log('parameter function input::');
                console.log(functionParams);
                console.log('::::::::::::');
            }
            else {
            }
        }
        console.log(error);
        console.log('*********************');
    }
};
exports.consoleDebug = consoleDebug;
//# sourceMappingURL=log.helper.js.map