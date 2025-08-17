const Hero = () => {
    return (
        <div className="bg-[#F5F7FA] mt-4 h-screen">
            <div className="flex justify-around pt-28">
                <div className="pt-18">
                    <h1 className="font-semibold  text-6xl">Lessons and insights</h1>
                    <h1 className="font-semibold text-6xl mt-2 text-[#43A046]">from 8 years</h1>
                    <h6 className="mt-5 text-[#89939E]">Where to grow your business as a photographer: site or social media?</h6>
                    <div className="">
                        <button className="bg-[#28CB8B] text-white mt-8 py-2 px-7 rounded-sm">Register</button>
                    </div>
                </div>
                <img src="/src/assets/fram.png" alt="" className="w-auto h-100" />

            </div>
        </div>
    )
}
export default Hero