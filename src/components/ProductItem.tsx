import Image from "next/image";

export default function ProductItem({ name, description, picture }: { name: string, description: string, picture: string }) {
    return (
        <div className="rounded-2xl w-[300px] h-[300px] border border-2 shadow-lg delay-50 duration-300 ease-in-out
        hover:shadow-2xl hover:-translate-y-0.5 hover:scale-102 dark:border-white dark:shadow-sm dark:hover:shadow-lg dark:shadow-white">
            <div className="w-full h-[60%] relative rounded-t-2xl mt-0.5 dark:mt-0">
                <Image src={picture} alt="Picture" fill={true} className="object-cover rounded-t-lg"></Image>
            </div>
            <div className="w-full h-[15%] p-[10px] dark:text-white font-bold text-xl">{name}</div>
            <div className="w-full h-[10%] px-[10px] dark:text-white text-md">{description}</div>
        </div>
    );
}