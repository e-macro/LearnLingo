import Link from "next/link"
import Button from "../Button/Button";

const Header = () => {
    return (
        <header className="flex justify-between mx-32 my-5 items-center">
            <Link href="/" className="flex gap-2">
                <svg height='28' width='28'>
                    <use href='/sprite.svg#icon-ukraine' />
                </svg>
                <h1 className="text-2xl font-bold">LearnLingo</h1>
            </Link>
            <nav className="flex gap-7">
                <Link href='/'>Home</Link>
                <Link href='/teachers'>Teachers</Link>
            </nav>
            <div className="flex gap-4">
                <button className="w-full flex gap-2 font-bold text-base items-center">
                    <svg width="20" height="20" className="stroke-dark-salmon fill-none" >
                        <use href='/sprite.svg#icon-login' />
                    </svg>
                    <span>Log in</span>
                </button>
                <button className="w-full px-10 py-3.5 bg-[#121417] text-white rounded-xl font-bold text-base">Registration</button>
            </div>
        </header>
    )
}

export default Header;