import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const tools = ["VS Code", "Git/GitHub", "Figma", "Postman"];
const bidang = ["Frontend Web ", "Backend API", "UI/UX Design"];

const schema = z.object({
  nama: z.string().trim().min(3, "Nama minimal 3 karakter"),
  nis: z
    .string()
    .min(1, "NIS wajib diisi")
    .refine((v) => Number(v) >= 100, "NIS minimal 100"),
  umur: z
    .string()
    .min(1, "isi umur antum💀💀")
    .refine(
      (v) => Number(v) >= 15 && Number(v) <= 20,
      "Umur harus 15-20 tahun",
    ),
  jenisKelamin: z.string().min(1, "Pilih jenis kelamin"),
  bidang: z.string().min(1, "Pilih bidang"),
  tools: z.array(z.string()).min(1, "Pilih minimal 1 tools"),
  setuju: z.boolean().refine((v) => v, "Persetujuan wajib dicentang"),
});

type FormData = z.infer<typeof schema>;

export default function UJIAN_SAS_11() {
  const [hasil, setHasil] = useState<FormData | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      nama: "",
      nis: "",
      umur: "",
      jenisKelamin: "",
      bidang: "",
      tools: [],
      setuju: false,
    },
  });

  const onSubmit = (data: FormData) => setHasil(data);

  return (
    <main className="flex min-h-screen justify-center bg-green-400 p-4 text-gray-900">
      <div className="flex w-full max-w-xl flex-col gap-6 bg-white p-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Pendaftaran uji Sertifikat IT Santri
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-800">Nama Lengkap</label>
            <input
              {...register("nama")}
              className="bg-green-400 p-2 text-gray-900"
            />
            {errors.nama && (
              <p className="text-sm text-red-600">{errors.nama.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-800">NIS</label>
            <input
              type="number"
              {...register("nis")}
              className="bg-green-400 p-2 text-gray-900"
            />
            {errors.nis && (
              <p className="text-sm text-red-600">{errors.nis.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-800">Umur</label>
            <input
              type="number"
              {...register("umur")}
              className="bg-green-400 p-2 text-gray-900"
            />
            {errors.umur && (
              <p className="text-sm text-red-600">{errors.umur.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <p className="text-sm text-gray-800">Jenis Kelamin</p>
            <div className="flex flex-wrap gap-4">
              {["Laki-laki", "Perempuan"].map((item) => (
                <label
                  key={item}
                  className="flex items-center gap-2 bg-green-400 p-2 text-gray-800"
                >
                  <input
                    type="radio"
                    value={item}
                    {...register("jenisKelamin")}
                  />
                  {item}
                </label>
              ))}
            </div>
            {errors.jenisKelamin && (
              <p className="text-sm text-red-600">
                {errors.jenisKelamin.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-800">Bidang Sertifikasi</label>
            <select
              {...register("bidang")}
              className="bg-green-400 p-2 text-gray-900"
            >
              <option value="">Pilih bidang</option>
              {bidang.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            {errors.bidang && (
              <p className="text-sm text-red-600">{errors.bidang.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <p className="text-sm text-gray-800">Tools yang Dikuasai</p>
            <div className="flex flex-wrap gap-4">
              {tools.map((item) => (
                <label
                  key={item}
                  className="flex items-center gap-2 bg-green-400 p-2 text-gray-800"
                >
                  <input type="checkbox" value={item} {...register("tools")} />
                  {item}
                </label>
              ))}
            </div>
            {errors.tools && (
              <p className="text-sm text-red-600">{errors.tools.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="flex items-center gap-2 text-sm text-gray-800">
              <input type="checkbox" {...register("setuju")} />
              Saya menyetujui tata Tertib ujian sertifikasi IT
            </label>
            {errors.setuju && (
              <p className="text-sm text-red-600">{errors.setuju.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={!isValid}
            className={
              isValid
                ? "bg-green-600 p-2 text-white"
                : "bg-gray-300 p-2 text-gray-600"
            }
          >
            Kirim Pendaftaran Ujian
          </button>
        </form>

        {hasil && (
          <div className="flex flex-col gap-2 bg-green-400 p-4 text-gray-900">
            <h2 className="text-lg font-bold text-gray-900">
              Ringkasan Pendaftaran
            </h2>
            <p>Nama: {hasil.nama}</p>
            <p>NIS: {hasil.nis}</p>
            <p>Umur: {hasil.umur} tahun</p>
            <p>Jenis Kelamin: {hasil.jenisKelamin}</p>
            <p>Bidang: {hasil.bidang}</p>
            <p>Tools: {hasil.tools.join(", ")}</p>
            <p>Persetujuan: Disetujui</p>
          </div>
        )}
      </div>
    </main>
  );
}
