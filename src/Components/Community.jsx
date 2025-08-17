const Community = () => {
    const info = [
        { URL: '/src/assets/Icon1.png', title: 'Membership Organisations', text: 'Our membership management software provides full automation of membership renewals and payments' },
        { URL: '/src/assets/Icon2.png', title: 'National Associations', text: 'Our membership management software provides full automation of membership renewals and payments' },
        { URL: '/src/assets/Icon3.png', title: 'Clubs And Groups', text: 'Our membership management software provides full automation of membership renewals and payments' },
    ]

    return (
        <div className="flex flex-col items-center mt-20">
            {/* Title */}
            <div className="text-center">
                <h1 className="font-semibold text-4xl">
                    Manage your entire community<br />
                    <span className="block">in a single system</span>
                </h1>
                <h6 className="mt-2 text-[#89939E]">Who is Nextcent suitable for?</h6>
            </div>

            {/* Info */}
            <div className="flex flex-wrap justify-center gap-12 mt-8 max-w-5xl">
                <div className="flex  justify-center gap-12 mt-8 ">
                    {info.map((item) => (
                        <div key={item.title} className="text-center flex flex-col items-center max-w-xs">
                            <img src={item.URL} alt={item.title} className="w-16 h-auto" />
                            <h1 className="mt-4 font-bold text-2xl">{item.title}</h1>
                            <h6 className="mt-2 text-[#89939E]">{item.text}</h6>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
export default Community
