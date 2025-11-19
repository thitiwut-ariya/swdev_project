import Image from "next/image";

export default function ProductItem({ name, description, picture }: { name: string, description: string, picture: string }) {
    return (
        <div className="rounded-2xl w-full border border-2 shadow-lg overflow-hidden transform-gpu transition duration-200 ease-in-out hover:shadow-2xl hover:-translate-y-0.5 hover:scale-102 dark:border-white dark:shadow-sm dark:hover:shadow-lg dark:shadow-white">
            <div className="relative w-full aspect-[325/227] bg-gray-100 dark:bg-neutral-800">
                <Image src={picture} alt="Picture" fill={true} className="object-cover"></Image>
            </div>
            <div className="p-2 sm:p-3 bg-white dark:bg-black">
                <div className="dark:text-white font-bold text-base sm:text-lg md:text-xl truncate">{name}</div>
                <div className="dark:text-white text-sm sm:text-md mt-1 line-clamp-3 text-gray-700 dark:text-gray-300">{description}</div>
            </div>
        </div>
    );
}