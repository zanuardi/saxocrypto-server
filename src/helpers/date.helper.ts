import * as moment from "moment";

export const currentDate = async ()=> {
    return moment().format('YYYY-MM-DD HH:mm:ss');
};


export const currentDateUnix = async ()=> {
    return moment().unix();
}


export const dateFormat = async (dateInput: string)=> {
    return moment(dateInput).format('YYYY-MM-DD');
}