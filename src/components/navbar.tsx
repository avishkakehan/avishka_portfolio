export default function Navbar(){
    return (
        <nav className="flex items-center justify-between px-8 py-8">
            <h1 className="text-xl font-bold text-white">
                AVISHKA<span className="text-purple-500"></span>
            </h1>
            <div className="flex gap-6 text-sm text-gray-300">
                <a href="#about">About</a>
                <a href="#skills">Skills</a>
                <a href="#projects">Projects</a>
                <a href="#journey">My Journey</a>
                <a href="#contact">Contact</a>
            </div>
        </nav>
    );
}