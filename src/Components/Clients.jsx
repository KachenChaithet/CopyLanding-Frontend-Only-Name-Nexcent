
const Clients = () => {
    const logo = [
        { URL: "/src/assets/Logo1.png", text: 'Logo1' },
        { URL: "/src/assets/Logo2.png", text: 'Logo2' },
        { URL: "/src/assets/Logo3.png", text: 'Logo3' },
        { URL: "/src/assets/Logo4.png", text: 'Logo4' },
        { URL: "/src/assets/Logo5.png", text: 'Logo5' },
        { URL: "/src/assets/Logo6.png", text: 'Logo6' },
        { URL: "/src/assets/Logo7.png", text: 'Logo7' },
    ]
   
    return (
        <>
            <div className="flex-col mt-8  space-y-12">
                {/* title */}
                <div className="flex flex-col items-center gap-2  ">
                    <h1 className="text-4xl font-semibold">Our Clients</h1>
                    <h6 className="text-[#89939E]">We have been working with some Fortune 500+ clients</h6>
                </div>
                {/* Logo */}
                <div className="flex gap-28 justify-center">
                    {logo.map((item) => (
                        <img src={item.URL} alt={item.text} className="w-auto h-10" />
                    ))}
                </div>
            </div>
        </>
    )
}
export default Clients