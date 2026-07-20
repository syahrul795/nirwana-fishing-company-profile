import { PackageOpen } from "lucide-react";

const EmptyState = ({
  title = "Belum Ada Produk",
  message = "Produk yang kamu cari belum tersedia. Silakan cek kembali nanti atau pilih kategori lainnya.",
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="flex items-center justify-center w-20 h-20 rounded-full bg-slate-100">
        <PackageOpen className="w-10 h-10 text-softGray" />
      </div>

      <h2 className="mt-6 text-2xl font-bold text-deepNavy">
        {title}
      </h2>

      <p className="mt-2 max-w-md text-softGray leading-relaxed">
        {message}
      </p>
    </div>
  );
};

export default EmptyState;