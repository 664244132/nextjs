import Counter from "@/components/Counter";
import Image from "next/image";

const fetchTodo = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
    const data = await res.json();
    return data;
}

const aboutPage = async () => {

    // await new Promise(resolve => setTimeout(resolve, 1000));
    const data = await fetchTodo();
    console.log("data", data);

    return (
        <div>aboutpage
            <Counter />

            <p>This is the about page.</p>

            <ul>
                {data.map((item: { id: number, title: string }) => {
                    return <li key={item.id}>{item.title}</li>;
                })}
            </ul>

            <Image
                src="https://images-ext-1.discordapp.net/external/D4lYAPnaxQPOL9mVEhJuoLUaB3qsVHVGGcn0l4v0Lus/https/images.dmc.tv/wallpaper/raw/13856.jpg?format=webp&width=1024&height=640"
                alt="next.js Logo"
                width={300}
                height={300}
            />

        </div>
    );
};
export default aboutPage;