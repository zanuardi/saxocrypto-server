import {globalLogging} from '../global/global';

export const consoleDebug = async (error: any, functionName?: string, functionParams?: any) => {
    // soon nanti dibuat logging filenya disini
    if (globalLogging === 1) {
        console.log('******* ERROR *******');
        if (functionName) {
            console.log(' function process --->>>' + functionName);
            if (functionParams) {
                console.log('parameter function input::');
                console.log(functionParams);
                console.log('::::::::::::')
            } else {

            }
        }
        console.log(error);
        console.log('*********************');
    }

};