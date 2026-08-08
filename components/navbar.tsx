import Link from "next/link";

const Navbar = () => {
    return (
        <>
            <nav className="flex justify-between gap-4 p-12 shadow-emerald-700 border-15 border-emerald-700">
                <ul>
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/about">About</Link></li>
                    <li><Link href="/info">Info</Link></li>
                    <li><Link href="/book">Book</Link></li>
                    <li><Link href="/login">Login</Link></li>
                    <li><Link href="/register">Register</Link></li>
                </ul>
            </nav>
            <div>page</div>
        </>
    )
}
export default Navbar