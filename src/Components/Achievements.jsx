const Achievements = () => {
    const icon = [
        { image: '/src/assets/iconAchievements1.png', number: '2,245,341', text: 'Members' },
        { image: '/src/assets/IconAchievements2.png', number: '46,328', text: 'Clubs' },
        { image: '/src/assets/IconAchievements3.png', number: '828,867', text: 'Event Bookings' },
        { image: '/src/assets/IconAchievements4.png', number: '1,926,436', text: 'Payments' },
    ]
    return (
        <>
            <div className="bg-[#F5F7FA] mt-40  h-80 flex justify-center gap-70 items-center shadow-2xl">
                <div className="">
                    <h1 className="text-4xl font-semibold ">
                        Helping a local
                    </h1>
                    <h1 className="text-4xl font-semibold text-[#28CB8B]">
                        business reinvent itself
                    </h1>
                    <h2>
                        We reached here with our hard work and dedication
                    </h2>
                </div>
                <div className="grid grid-cols-2 gap-x-18 gap-y-11 ">
                    {icon.map((item) => (
                        <div className="flex gap-2">
                            <img src={item.image} alt={item.text} className="size-10" />
                            <div className="">
                                <h1 className="font-bold text-2xl ">{item.number}</h1>
                                <h2 className="font-light ">{item.text}</h2>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}
export default Achievements