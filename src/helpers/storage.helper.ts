export const getFileExtension = async (fileName: string) => {
    try {
        const splitExt = fileName.split('.');
        if (splitExt.length < 2) throw new Error('Nama file tidak benar!');

        return '.' + splitExt[splitExt.length - 1];
    } catch (error) {
        throw new Error('tidak dapat mengambil extension file upload');
    }
};