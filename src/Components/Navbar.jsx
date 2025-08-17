const Navbar = () => {
    return (
        <>
            <div className="flex justify-between pt-4 px-28 items-center">
                <img src="/src/assets/Logo.png" alt="" className="h-6 w-auto" />
                <ul className="flex gap-6   items-center font-medium">
                    <li>Home</li>
                    <li>Features</li>
                    <li>Community</li>
                    <li>Blog</li>
                    <li>Pricing</li>
                    <li className="bg-[#28CB8B] p-3 px-8 rounded-sm text-white">Register Now </li>
                </ul>
            </div>
        </>
    )
}
export default Navbar