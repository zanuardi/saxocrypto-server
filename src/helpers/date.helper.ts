import * as moment from 'moment-timezone';

export const currentDate = async ()=> {
    return moment().format('YYYY-MM-DD HH:mm:ss');
};


export const currentDateUnix = async ()=> {
    return moment().unix();
}


export const dateFormat = async (dateInput: string)=> {
    return moment(dateInput).format('YYYY-MM-DD');
}

export const toWIB = (dateInput: Date) => {
  return moment(dateInput)
    .tz('Asia/Jakarta')
    .format('YYYY-MM-DD HH:mm:ss');
};