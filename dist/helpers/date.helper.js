"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dateFormat = exports.currentDateUnix = exports.currentDate = void 0;
const moment = require("moment");
const currentDate = async () => {
    return moment().format('YYYY-MM-DD HH:mm:ss');
};
exports.currentDate = currentDate;
const currentDateUnix = async () => {
    return moment().unix();
};
exports.currentDateUnix = currentDateUnix;
const dateFormat = async (dateInput) => {
    return moment(dateInput).format('YYYY-MM-DD');
};
exports.dateFormat = dateFormat;
//# sourceMappingURL=date.helper.js.map