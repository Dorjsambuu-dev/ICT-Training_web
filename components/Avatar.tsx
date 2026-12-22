import Image from "next/image";

export default function Avatar({
  name,
  photo,
}: {
  name: string;
  photo?: string;
}) {
  if (photo) {
    return (
      <Image
        src={photo}
        alt={name}
        width={48}
        height={48}
        className="h-12 w-12 shrink-0 rounded-full object-cover"
      />
    );
  }

  // "Б. Мөнхбат" -> "М"
  const initial = name.split(" ").pop()?.charAt(0) ?? "";

  return (
    <div
      aria-hidden="true"
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 text-lg font-semibold text-white"
    >
      {initial}
    </div>
  );
}
