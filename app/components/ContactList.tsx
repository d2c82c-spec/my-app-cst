import Image from "next/image";

type UserContact = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  whatsapp: string;
  email: string;
  phone: string;
};

const users: UserContact[] = [
  {
    id: "1",
    name: "Clinsmán Campos",
    role: "Desarrollador Full Stack",
    avatar: "/../vercel.svg",
    whatsapp: "51982424511",
    email: "ccc210496@icloud.com",
    phone: "+51982424511",
  },
  /* {
    id: "2",
    name: "Ana López",
    role: "Frontend Developer",
    avatar: "/profile2.jpg",
    whatsapp: "51988888888",
    email: "ana@correo.com",
    phone: "+51988888888",
  }, */
];

function Icon({ type }: { type: "wa" | "mail" | "phone" }) {
  switch (type) {
    case "wa":
      return (
        <Image
          src="/../whatsapp.svg"
          alt={"Whatsapp"}
          width={40}
          height={40}
        />
      );

    case "mail":
      return (
        <Image
          src="/../gmail.svg"
          alt={"gmail"}
          width={40}
          height={40}
        />
      );

    case "phone":
      return (
        <Image
          src="/../telefonica.svg"
          alt={"Telefonica"}
          width={40}
          height={40}
        />
      );
  }
}

function UserCard({ user }: { user: UserContact }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 text-white shadow-lg">

      {/* Header */}
      <div className="flex items-center gap-4">

        <div className="h-14 w-14 overflow-hidden rounded-full border border-zinc-700">
          <Image
            src={user.avatar}
            alt={user.name}
            width={60}
            height={60}
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <h3 className="font-semibold">{user.name}</h3>
          <p className="text-xs text-zinc-400">{user.role}</p>
        </div>

      </div>

      {/* Divider */}
      <div className="my-4 h-px bg-zinc-800" />

      {/* Contact info */}
      <div className="flex flex-col gap-2 text-sm">

        <a
          href={`https://wa.me/${user.whatsapp}`}
          target="_blank"
          className="flex items-center gap-2 rounded-lg p-2 hover:bg-zinc-950"
        >
          <Icon type="wa" />
          {user.phone}
        </a>

        <a
          href={`mailto:${user.email}`}
          className="flex items-center gap-2 rounded-lg p-2 hover:bg-zinc-950"
        >
          <Icon type="mail" />
          {user.email}
        </a>

        <a
          href={`tel:${user.phone}`}
          className="flex items-center gap-2 rounded-lg p-2 hover:bg-zinc-950"
        >
          <Icon type="phone" />
          {user.phone}
        </a>

      </div>

    </div>
  );
}

export default function UsersContactsGrid() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">

      <h1 className="mb-8 text-center text-3xl font-bold text-white">
        Directorio de Contactos
      </h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}

      </div>

    </section>
  );
}