import axios, { Axios } from "axios";

// API yang sedang berjalan menggunakan WOO WA

// export const sendWhatsAppMessage = async (message: string, phoneNumber: any) => {
//     let HttpClient = axios.create();
//     const rest = await HttpClient({
//         method : 'post',
//         url : 'https://apiweb.store/api/send-message',
//         data : {
//             "api_key" : "39ad4bced5b7ae115d09768de407fc78aaf0af57",
//             "receiver" : phoneNumber,
//             "data":{
//               "message": message
//             }
//           }
//     });
//     return rest.data['status'];
// }



// demo
// export const sendWhatsAppMessage = async (message: string, phoneNumber: any) => {
//   let HttpClient = axios.create();
//   const rest = await HttpClient({
//       method : 'post',
//       url : 'https://api.woo-wa.com/v2.0/demo',
//       headers : {
//         "Content-Type" : "application/json",
//         "Authorization" : "Basic dXNtYW5ydWJpYW50b3JvcW9kcnFvZHJiZWV3b293YToyNjM3NmVkeXV3OWUwcmkzNDl1ZA=="
//       },
//       data : {
//           "phone_no" : "+" + phoneNumber,
//           "key" : "db63f52c1a00d33cf143524083dd3ffd025d672e255cc688",
//           "message" : message
//         }
//   });
//   console.log('data API');
//   console.log(rest);
//   if (rest.data === 'Success') {
//     return true;
//   } else {
//     return false;
//   }
//   // return rest.data['status'];
// }

export const sendWhatsAppMessage = async (message: string, phoneNumber: any) => {
  let HttpClient = axios.create();
  const rest = await HttpClient({
      method : 'post',
      url : 'https://notifapi.com/send_message/send_message',
      headers : {
        "Content-Type" : "application/json",
        // "Authorization" : "Basic dXNtYW5ydWJpYW50b3JvcW9kcnFvZHJiZWV3b293YToyNjM3NmVkeXV3OWUwcmkzNDl1ZA=="
      },
      data : {
          "phone_no" : "+" + phoneNumber,
          "key" : "22c15cdffd7faccf535cc33324794a02",
          "skip_link" : false,
          "message" : message
        }
  });
  console.log('data API');
  console.log(rest);
  if (rest.data === 'success') {
    return true;
  } else {
    return false;
  }
  // return rest.data['status'];
}