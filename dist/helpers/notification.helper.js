"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendWhatsAppMessage = void 0;
const axios_1 = require("axios");
const sendWhatsAppMessage = async (message, phoneNumber) => {
    let HttpClient = axios_1.default.create();
    const rest = await HttpClient({
        method: 'post',
        url: 'https://notifapi.com/send_message/send_message',
        headers: {
            "Content-Type": "application/json",
        },
        data: {
            "phone_no": "+" + phoneNumber,
            "key": "22c15cdffd7faccf535cc33324794a02",
            "skip_link": false,
            "message": message
        }
    });
    console.log('data API');
    console.log(rest);
    if (rest.data === 'success') {
        return true;
    }
    else {
        return false;
    }
};
exports.sendWhatsAppMessage = sendWhatsAppMessage;
//# sourceMappingURL=notification.helper.js.map