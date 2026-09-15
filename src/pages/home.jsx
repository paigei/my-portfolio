export default function Home() {
  return (
    <section className="w-full min-h-screen bg-[#f8faf7] text-[#263331]">

      {/* HERO */}
      <div className="relative px-8 md:px-16 pt-20 pb-24">

        {/* Small decorative text */}
        <p className="text-sm tracking-[0.25em] uppercase text-[#5c8f89] mb-8">
          Computer Science × Design
        </p>

        {/* Main title */}
        <div className="max-w-5xl">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-[0.9]">
            Hi, I'm
            <br />
            <span className="text-[#6f9fb5]">
              Paige Inoue.
            </span>
          </h1>
        </div>

        {/* Description */}
        <div className="mt-10 max-w-xl ml-2">
          <p className="text-lg md:text-xl leading-relaxed text-[#526663]">
            I'm a computer science student interested in
            building thoughtful digital experiences through
            code, design, and creativity.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-8 ml-2">

          <a
            href="/projects"
            className="px-6 py-3 bg-[#7faeb8] text-white rounded-full
                       hover:bg-[#668f99] transition-colors"
          >
            View My Work
          </a>

          <a
            href="/art"
            className="px-6 py-3 border border-[#7faeb8]
                       text-[#52757d] rounded-full
                       hover:bg-[#e6f1f0] transition-colors"
          >
            Explore My Art
          </a>

        </div>
      </div>


      {/* INTRO / IMAGE SECTION */}
      <div className="grid md:grid-cols-2 gap-12 px-8 md:px-16 py-20 bg-[#e8f1ed]">

        <div className="flex items-center">
          <div className="max-w-lg">

            <p className="text-sm uppercase tracking-[0.2em] text-[#6b918b] mb-4">
              A little bit about me
            </p>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              I love finding a connection between code and art.
            </h2>

            <p className="mt-6 text-[#526663] leading-relaxed">
              I enjoy combining technical problem-solving with
              visual design. From building web applications to
              experimenting with illustration and layout, I aspire to build accessible
              and visually appealing applications.
            </p>

          </div>
        </div>


        {/* IMAGE PLACEHOLDER */}
        <div className="flex items-center justify-center">

          <div className="w-full max-w-md aspect-[4/3]
                          bg-[#b9d4d2]
                          rounded-[2rem]
                          flex items-center justify-center
                          rotate-2">

            <p className="text-[#52757d] text-sm uppercase tracking-widest">
              Your Image / Artwork
            </p>

          </div>

        </div>
      </div>


      {/* FEATURED WORK */}
      <div className="px-8 md:px-16 py-24">

        <div className="flex items-end justify-between mb-12">

          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#6b918b]">
              Selected work
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mt-2">
              Things I've made.
            </h2>
          </div>

          <a
            href="/projects"
            className="hidden md:block text-[#52757d] hover:underline"
          >
            View everything →
          </a>

        </div>


        {/* FEATURED WORK GRID */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Project */}
          <div className="group">

            <div className="aspect-[4/3] bg-[#d9e7ec]
                            rounded-3xl overflow-hidden
                            flex items-center justify-center
                            group-hover:rotate-1
                            transition-transform">

              <p className="text-[#6f8d96]">
                Project Image
              </p>

            </div>

            <h3 className="text-2xl font-semibold mt-4">
              In2Eat
            </h3>

            <p className="text-[#6b7d79] mt-1">
              Mobile app · React Native · Supabase
            </p>

          </div>


          {/* Art */}
          <div className="group">

            <div className="aspect-[4/3] bg-[#dce9df]
                            rounded-3xl overflow-hidden
                            flex items-center justify-center
                            group-hover:-rotate-1
                            transition-transform">

              <p className="text-[#72917d]">
                Artwork Image
              </p>

            </div>

            <h3 className="text-2xl font-semibold mt-4">
              Art & Design
            </h3>

            <p className="text-[#6b7d79] mt-1">
              Illustration · Graphic design · Experiments
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}