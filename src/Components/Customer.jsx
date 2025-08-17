const Customer = () => {
    const logo = [
        { URL: "/src/assets/Logo1.png", text: 'Logo1' },
        { URL: "/src/assets/Logo2.png", text: 'Logo2' },
        { URL: "/src/assets/Logo3.png", text: 'Logo3' },
        { URL: "/src/assets/Logo4.png", text: 'Logo4' },
        { URL: "/src/assets/Logo5.png", text: 'Logo5' },
        { URL: "/src/assets/Logo6.png", text: 'Logo6' },
    ]
   
    return (
        <div className="bg-[#F5F7FA] h-90 mt-20 flex justify-center items-center gap-20">
            <img src="/src/assets/Customer.png" alt="" className="w-auto h-80"/>
            <div className="">
                <div className="w-190">
                    <h1 className=" text-[#717171]">Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue ultrices, quis tristique nulla sodales. Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim sapien, vitae placerat ante feugiat eget. Quisque vulputate odio neque, eget efficitur libero condimentum id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.</h1>
                </div>
                <h2 className="text-[#28CB8B] text-2xl font-semibold mt-2">Tim Smith</h2>
                <h1 className="font-light text-[#89939E] mt-2">British Dragon Boat Racing Association</h1>
                <div className="flex mt-6 gap-8 items-center">
                    {logo.map((item) => (
                        <img src={item.URL} alt={item.text} className="size-10 " />
                    ))}
                    <h1 className="text-[#28CB8B]  font-semibold">Meet all customers →</h1>
                </div>
            </div>
        </div>
    )
}
export default Customer