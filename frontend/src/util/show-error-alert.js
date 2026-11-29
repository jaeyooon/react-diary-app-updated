import Swal from "sweetalert2";

// 서버 요청이 실패했을 때 보여주는 알림창
export const showErrorAlert = (title) =>
  Swal.fire({
    icon: "error",
    title,
    text: "잠시 후 다시 시도해 주세요.",
    confirmButtonColor: "#0eb1d2",
    confirmButtonText: "확인",
  });
