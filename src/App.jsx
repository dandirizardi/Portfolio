import DataImage from "./data";
import { listTools, listProyek, listSertifikat } from "./data";

function App() {
  return (
    <>
      <div className="hero grid md:grid-cols-2 space-x-2 pt-10 items-center xl:gap-0 gap-6 grid-cols-1">
        <div className="animate__animated animate__fadeInUp animate__delay-3s">
          <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
            <img
              src={DataImage.HeroImage}
              alt="Hero Image"
              className="w-10 rounded-md "
              loading="lazy"
            />
            <q>
              Continuous Learner in Technology | Enthusiastic about Innovation🚀
            </q>
          </div>
          <h1 className="text-5xl/tight font-bold mb-6 ">
            Hii, Saya Dandi Rizardi
          </h1>
          <div className="">
            <p className="text-base/loose mb-6 opacity-50 text-justify">
              Saya fresh graduate yang senang belajar hal baru dan eksplorasi
              berbagai bidang. Saya memiliki pengalaman akademik maupun kegiatan
              non-akademik yang melatih keterampilan komunikasi, kerja tim, dan
              manajemen waktu. Saya terbiasa mengerjakan proyek baik secara
              individu maupun kolaboratif, serta berkomitmen untuk memberikan
              hasil kerja yang rapi, tepat waktu, dan bermanfaat.{" "}
            </p>

            <div className="flex items-center sm:gap-4 gap-2">
              <a
                href=""
                className="bg-violet-700 p-4 rounded-2xl hover:bg-violet-600"
              >
                Lihat Project <i className="ri-download-line ri-lg"></i>
              </a>
              {/* <a
                href="#proyek"
                className="bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-600"
              >
                Lihat Project <i className="ri-arrow-down-line ri-lg"></i>
              </a> */}
            </div>
          </div>
        </div>
        <img
          src={DataImage.HeroImage}
          alt="Hero Image"
          className="rounded-md w-[500px] md:ml-auto animate__animated animate__fadeInUp animate__delay-4s"
          loading="lazy"
        />
      </div>

      {/* Tentang */}
      <div className="tentang mt-32 py-10" id="tentang">
        <div
          className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg"
          data-aos="fade-up"
          data-aos-duration="2000"
          data-aos-once="true"
        >
          <img
            src={DataImage.HeroImage}
            alt="image"
            className="w-12 rounded-md mb-10 sm:hidden"
            loading="lazy"
          />
          <p className="text-base/loose mb-10 text-center">
            🚀 Portofolio ini berisi kumpulan pengalaman, proyek, dan aktivitas
            yang pernah saya ikuti selama kuliah, program pengembangan diri,
            serta kegiatan pribadi. Saya berharap portofolio ini dapat
            memberikan gambaran yang jelas tentang kemampuan, minat, dan potensi
            saya sebagai seorang fresh graduate yang siap untuk menghadapi
            tantangan di dunia kerja.
          </p>

          <div className="flex items-center justify-between">
            <img
              src={DataImage.HeroImage}
              alt="image"
              className="w-12 rounded-md sm:block hidden"
              loading="lazy"
            />
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-4xl mb-1 ">
                  4 <span className="text-violet-500">+</span>
                </h1>
                <p>Proyek Selesai</p>
              </div>
              <div>
                <div>
                  <h1 className="text-4xl mb-1">
                    1 <span className="text-violet-500">+</span>
                  </h1>
                  <p>Tahun Pengalaman</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="tools mt-32 ">
          <h1
            className="text-4xl/snug font-bold mb-4"
            data-aos="fade-up"
            data-aos-duration="2000"
            data-aos-once="true"
          >
            Tools yang di pakai
          </h1>
          <p
            className=" xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50"
            data-aos="fade-up"
            data-aos-duration="2000"
            data-aos-delay="300"
            data-aos-once="true"
          >
            Berikut ini beberapa tools yang baisa saya pakai untuk pembuatan
            website ataupun design
          </p>
          <div className="toolsbox mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
            {listTools.map((tool) => (
              <div
                className="flex items-center gap-2 p-3 border border-zinc-600 rounded-md hover:bg-zinc-800 group"
                key={tool.id}
                data-aos="fade-up"
                data-aos-duration="2000"
                data-aos-delay={tool.dad}
                data-aos-once="true"
              >
                <img
                  src={tool.gambar}
                  alt="Tools Image"
                  className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900"
                />
                <div>
                  <h4 className="font-bold ">{tool.nama}</h4>
                  <p className="opacity-50">{tool.ket}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Tentang */}

      {/* Proyek */}
      <div className="proyek mt-32 py-10" id="proyek">
        <h1
          className="text-center text-4xl font-bold mb-2"
          data-aos="fade-up"
          data-aos-duration="2000"
          data-aos-once="true"
        >
          Proyek
        </h1>
        <p
          className="text-base/loose text-center opacity-50"
          data-aos="fade-up"
          data-aos-duration="2000"
          data-aos-delay="300"
          data-aos-once="true"
        >
          {" "}
          Berikut ini beberapa proyek yang telah saya buat.
        </p>
        <div className="Proyek Box mt-14 grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-4 ">
          {listProyek.map((proyek) => (
            <div
              key={proyek.id}
              className="p-4 bg-zinc-800 rounded-md"
              data-aos="fade-up"
              data-aos-duration="2000"
              data-aos-delay={proyek.dad}
              data-aos-once="true"
            >
              <img src={proyek.gambar} alt="Proyek Image" className="" />
              <div>
                <h1 className="text-2xl font-bold my-4 ">{proyek.nama}</h1>
                <p className="text-base/loose mb-4">{proyek.desk}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {proyek.tools.map((tool, index) => (
                  <p
                    className="py-1 px-3 border border-zinc-500 bg-zinc-600 rounded-md font-semibold"
                    key={index}
                  >
                    {tool}
                  </p>
                ))}
              </div>
              {/* <div className="mt-8 text-center">
                <a
                  href=""
                  className="bg-violet-700 p-3 rounded-lg block border border-zinc-600 hover:bg-violet-600"
                >
                  Lihat Website
                </a>
              </div> */}
            </div>
          ))}
        </div>
      </div>
      {/* Proyek */}
      {/* Setifikat */}
      <div className="proyek mt-32 py-10" id="sertifikat">
        <h1
          className="text-center text-4xl font-bold mb-2"
          data-aos="fade-up"
          data-aos-duration="2000"
          data-aos-once="true"
        >
          Sertifikat
        </h1>
        <p
          className="text-base/loose text-center opacity-50"
          data-aos="fade-up"
          data-aos-duration="2000"
          data-aos-delay="300"
          data-aos-once="true"
        >
          {" "}
          Berikut ini beberapa beberapa sertifikat yang telah saya dapatkan.
        </p>
        <div className="Sertifikat Box mt-14 grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-4 ">
          {listSertifikat.map((sertif) => (
            <div
              key={sertif.id}
              className="p-4 bg-zinc-800 rounded-md"
              data-aos="fade-up"
              data-aos-duration="2000"
              data-aos-delay={sertif.dad}
              data-aos-once="true"
            >
              <img
                src={sertif.gambar}
                alt="Sertifikat Image"
                className="rounded-md"
              />
              <div>
                <h1 className="text-xl font-bold my-4">{sertif.nama}</h1>
                <p className="text-sm mb-2 text-zinc-300">
                  {sertif.penyelenggara}
                </p>
                <p className="text-base/loose mb-4 text-justify">{sertif.desk}</p>
              </div>
              {/* <div className="mt-6 text-center">
                <a
                  href={sertif.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-violet-700 p-3 rounded-lg block border border-zinc-600 hover:bg-violet-600"
                >
                  Lihat Sertifikat
                </a>
              </div> */}
            </div>
          ))}
        </div>
      </div>

      {/* Sertifikat */}
      {/* Kontak */}
      <div className="kontak mt-32 sm:p-10 p-0" id="kontak">
        <h1
          className="text-4xl mb-2 font-bold text-center"
          data-aos="fade-up"
          data-aos-duration="3000"
          data-aos-delay="300"
          data-aos-once="true"
        >
          Kontak
        </h1>
        <p
          className="text-base/loose text-center mb-10 opacity-50"
          data-aos="fade-up"
          data-aos-duration="3000"
          data-aos-delay="300"
          data-aos-once="true"
        >
          Jika Anda tertarik untuk bekerja sama atau memiliki pertanyaan lebih
          lanjut mengenai portofolio saya, jangan ragu untuk menghubungi saya
          melalui kontak di bawah ini
        </p>
        <form
          action="https://formsubmit.co/dandirizardi36@gmail.com"
          method="POST"
          className="bg-zinc-800 p-10 sm:w-fit w-full mx-auto rounded-md"
          autoComplete="off"
          data-aos="fade-up"
          data-aos-duration="3000"
          data-aos-delay="500"
          data-aos-once="true"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Nama Lengkap</label>
              <input
                type="text"
                name="nama"
                placeholder="Masukan Nama.."
                required
                className="border border-zinc-500 p-2 rounded-md"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Masukan Email.."
                className="border border-zinc-500 p-2 rounded-md"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold" htmlFor="pesan">
                Pesan
              </label>
              <textarea
                name="pesan"
                id="pesan"
                cols="45"
                rows="7"
                className="border border-zinc-500 p-2 rounded-md"
                placeholder="Pesan.."
                required
              />
            </div>
            <div className="text-center">
              <button
                className="font-semibold bg-violet-700 p-3 rounded-lg w-full cursor-pointer border border-zinc-600 hover:bg-violet-600"
                type="submit"
              >
                Kirim Pesan
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Kontak */}
    </>
  );
}

export default App;
