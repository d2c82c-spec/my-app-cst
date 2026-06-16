import DevelopmentCard from "./DevelopmentCard";


const blocks = [
    {
        title: "Frontend",
        description:
            "Desarrollo de interfaces modernas, rápidas y escalables usando React y Next.js.",

        technologies: [
            {
                name: "Next.js",
                image: "/../nextjs.svg",
            },
            {
                name: "React",
                image: "/../react.svg",
            },
            {
                name: "Tailwind CSS",
                image: "/../tailwind.svg",
            },
        ],
    },


    {
        title: "Backend",
        description:
            "Construcción de APIs robustas, seguras y preparadas para producción.",

        technologies: [
            {
                name: "Nest.js",
                image: "/../nestjs.svg",
            },
            {
                name: "Quarkus",
                image: "/../quarkus.svg",
            },
            {
                name: "Spring Boot",
                image: "/../spring.svg",
            },
        ],
    },
];


export default function DevelopmentSection() {
    return (
        <section
            className="
        mx-auto max-w-6xl
        px-6 py-16
      "
        >

            <h1
                className="
          mb-10 text-center
          text-4xl font-bold
          text-white
        "
            >
                Desarrollo Web
            </h1>


            <div
                className="
          grid gap-8
          md:grid-cols-2
        "
            >

                {blocks.map((block) => (
                    <DevelopmentCard
                        key={block.title}
                        {...block}
                    />
                ))}

            </div>

        </section>
    );
}