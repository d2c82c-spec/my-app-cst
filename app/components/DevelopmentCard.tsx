import Image from "next/image";

interface Props {
    title: string;
    description: string;
    technologies: {
        name: string;
        image: string;
    }[];
}

export default function DevelopmentCard({
    title,
    description,
    technologies,
}: Props) {
    return (
        <div
            className="
        rounded-2xl border border-zinc-800
        bg-zinc-900 p-6
        shadow-xl
        transition hover:-translate-y-1
      "
        >
            <h2 className="mb-3 text-2xl font-bold text-white">
                {title}
            </h2>

            <p className="mb-6 text-zinc-400">
                {description}
            </p>


            <div className="grid grid-cols-2 gap-4">
                {technologies.map((tech) => (
                    <div
                        key={tech.name}
                        className="
              flex items-center gap-3
              rounded-xl bg-zinc-800 p-3
            "
                    >
                        <Image
                            src={tech.image}
                            alt={tech.name}
                            width={40}
                            height={40}
                        />

                        <span className="text-sm text-zinc-200">
                            {tech.name}
                        </span>
                    </div>
                ))}
            </div>

        </div>
    );
}