"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFileExtension = void 0;
const getFileExtension = async (fileName) => {
    try {
        const splitExt = fileName.split('.');
        if (splitExt.length < 2)
            throw new Error('Nama file tidak benar!');
        return '.' + splitExt[splitExt.length - 1];
    }
    catch (error) {
        throw new Error('tidak dapat mengambil extension file upload');
    }
};
exports.getFileExtension = getFileExtension;
//# sourceMappingURL=storage.helper.js.map