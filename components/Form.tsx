'use client'
import { createBook } from "@/utils/actions";
import { useActionState } from "react";

const Form = () => {
    const [message, formAction, isPending] = useActionState(createBook, null);

    return (
        <div>
            {message && <p className="text bg-green-400">{message}</p>}
            <form action={formAction}>
                <div className="p-3">
                    <label htmlFor="title">Title:</label>
                    <input
                        type="text"
                        id="title"
                        className="border"
                        name="title"
                        defaultValue="Nodejs"
                    />
                </div>

                <div className="p-3">
                    <label htmlFor="price">Price:</label>
                    <input
                        type="number"
                        id="price"
                        className="border"
                        name="price"
                        placeholder="Enter price"
                        defaultValue="100"
                    />
                </div>

                <div className="p-3">
                    <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded" disabled={isPending}>
                        {isPending ? "sending" : "sent!"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Form;