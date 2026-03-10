import { message, notification } from "antd";
import Swal from "sweetalert2";
const Toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true
});

// export const showSuccess = (message, targetElement) => {
//     message.success({
//         target: document.getElementById(targetElement),
//         icon: 'success',
//         title: message
//     });
// };

export const showSuccess = (msg) => {
    message.success(msg);
};

// export const showError = (message, targetElement = null) => {
//     Swal.fire({
//         icon: 'error',
//         title: 'Error',
//         text: message,
//         target: targetElement ? document.getElementById(targetElement) || document.body : document.body,
//         showConfirmButton: true,
//         confirmButtonText: 'OK',
//     });
// };

export const showError = (message, description = "") => {
    notification.error({
        message: message || "Terjadi Kesalahan",
        description: description,
        placement: "top",
    });
};

export const showInfo = (message, targetElement) => {
    Swal.fire({
        icon: 'info',
        title: 'Information',
        text: message,
        target: document.getElementById(targetElement),
        confirmButtonText: 'OK',
    });
};
