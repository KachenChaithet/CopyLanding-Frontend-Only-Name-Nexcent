import { Facebook, Instagram, Send, Twitch, Youtube } from "lucide-react"

const icon = [
    { logo: <Instagram /> },
    { logo: <Facebook /> },
    { logo: <Youtube /> },
    { logo: <Twitch /> },

]

const Footer = () => {
    return (
        <>
            <div className="bg-[#263238] w-auto h-90 flex justify-center gap-40">
                <div className="mt-15">
                    <img src="/src/assets/LogoFooter.png" alt="LogoFooter" className="w-auto h-10" />
                    <div className="text-white flex flex-col gap-2 mt-8">
                        <h1>Copyright © 2020 Landify UI Kit.</h1>
                        <h1>All rights reserved</h1>
                    </div>
                    <div className="mt-8 flex gap-4">
                        {icon.map((item) => (
                            <div className="flex   ">
                                <div className="bg-[#4D4D4D] rounded-full w-10 h-10 flex justify-center items-center">
                                    <span className="text-white ">
                                        {item.logo}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Company */}
                <div className="mt-15">
                    <h1 className="text-2xl font-semibold text-white">Company</h1>
                    <ul className="mt-4 flex flex-col gap-2">
                        <li className="text-white font-light">About us</li>
                        <li className="text-white font-light">Blog</li>
                        <li className="text-white font-light">Contact us</li>
                        <li className="text-white font-light">Pricing</li>
                        <li className="text-white font-light">Testimonials</li>
                    </ul>

                </div>

                {/* Support */}
                <div className="mt-15">
                    <h1 className="text-2xl font-semibold text-white">Support</h1>
                    <ul className="mt-4 flex flex-col gap-2">
                        <li className="text-white font-light">Help center</li>
                        <li className="text-white font-light">Terms of service</li>
                        <li className="text-white font-light">Legal</li>
                        <li className="text-white font-light">Privacy policy</li>
                        <li className="text-white font-light">Status</li>
                    </ul>
                </div>

                {/* Stay up to date */}
                <div className="mt-15">
                    <h1 className="text-2xl font-semibold text-white">Stay up to date</h1>
                    <div className="bg-[#4D4D4D] rounded-md py-2 px-2 flex justify-center items-center mt-8">
                        <input type="text" className=" text-[#F5F7FA]" placeholder="Your email address " />
                        <button className="text-white"><Send /></button>
                    </div>

                </div>
            </div>
        </>
    )
}
export default Footer