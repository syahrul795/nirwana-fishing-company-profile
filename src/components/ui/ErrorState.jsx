import { TriangleAlert } from "lucide-react";

const ErrorState = ({
  title = "Terjadi Kesalahan",
  message = "Maaf, data tidak dapat dimuat saat ini. Silakan coba lagi.",
  onRetry,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="flex items-center justify-center w-20 h-20 rounded-full bg-red-100">
        <TriangleAlert className="w-10 h-10 text-red-500" />
      </div>

      <h2 className="mt-6 text-2xl font-bold text-deepNavy">
        {title}
      </h2>

      <p className="mt-2 max-w-md text-softGray leading-relaxed">
        {message}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-6 rounded-lg bg-oceanBlue px-6 py-3 font-medium text-white transition hover:bg-sky-600"
        >
          Coba Lagi
        </button>
      )}
    </div>
  );
};

export default ErrorState;