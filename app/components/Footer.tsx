import Link from "next/link";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-300">

            <div className="
        mx-auto max-w-7xl
        px-6 py-14
        grid gap-10
        md:grid-cols-3
      ">

                <div className="md:col-span-2">

                    <h2 className="
            text-3xl font-bold
            text-white
          ">
                        CST Campos
                    </h2>

                    <p className="
            mt-4 max-w-md
            text-zinc-400
            leading-relaxed
          ">
                        Desarrollo de soluciones web modernas,
                        aplicaciones escalables y sistemas
                        preparados para crecer.
                    </p>


                    {/* <div className="mt-6 flex gap-4">

                        <a
                            href="#"
                            className="
                flex h-10 w-10 items-center justify-center
                rounded-full bg-zinc-900
                hover:bg-zinc-800
                transition
              "
                        >
                            in
                        </a>


                        <a
                            href="#"
                            className="
                flex h-10 w-10 items-center justify-center
                rounded-full bg-zinc-900
                hover:bg-zinc-800
                transition
              "
                        >
                            GH
                        </a>

                    </div> */}

                </div>

                {/* <div>

                    <h3 className="
            mb-5 font-semibold
            text-white
          ">
                        Navegación
                    </h3>


                    <ul className="space-y-3">

                        <li>
                            <Link
                                href="/"
                                className="hover:text-white transition"
                            >
                                Inicio
                            </Link>
                        </li>


                        <li>
                            <Link
                                href="/developer"
                                className="hover:text-white transition"
                            >
                                Desarrollo web
                            </Link>
                        </li>


                        <li>
                            <Link
                                href="/contact"
                                className="hover:text-white transition"
                            >
                                Contacto
                            </Link>
                        </li>

                    </ul>

                </div> */}

                <div>

                    <h3 className="
            mb-5 font-semibold
            text-white
          ">
                        Servicios
                    </h3>


                    <ul className="space-y-3 text-zinc-400">

                        <li>
                            Frontend
                        </li>

                        <li>
                            Backend
                        </li>

                        <li>
                            APIs
                        </li>

                        <li>
                            Sistemas web
                        </li>

                    </ul>

                </div>


            </div>

            <div className="
        border-t border-zinc-800
        py-6
        text-center text-sm
        text-zinc-500
      ">

                © {year} CST Campos.
                Todos los derechos reservados.

            </div>


        </footer>
    );
}